const fs = require("fs");
const path = require("path");
const { GtfsStore } = require("../src/gtfs");

const ROOT = path.join(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DIST_DIR = path.join(ROOT, "dist");
const DATA_DIR = path.join(DIST_DIR, "data");
const ROUTES_DIR = path.join(DATA_DIR, "routes");
const VENDOR_DIR = path.join(DIST_DIR, "vendor");

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function safeRouteFileName(routeId) {
  return encodeURIComponent(String(routeId)).replace(/%/g, "_");
}

async function build() {
  const forceRefresh = process.argv.includes("--refresh");
  const t0 = Date.now();

  const gtfs = new GtfsStore(process.env.GTFS_URL || "https://tvv.fra1.digitaloceanspaces.com/225.zip");
  await gtfs.load(forceRefresh);

  // Clean dist
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(ROUTES_DIR, { recursive: true });
  fs.mkdirSync(VENDOR_DIR, { recursive: true });

  // Copy public assets
  copyRecursive(PUBLIC_DIR, DIST_DIR);

  // Stamp build version on HTML assets & Service Worker cache name so GitHub Pages updates apply immediately
  const buildId = Date.now().toString(36);
  const indexHtmlPath = path.join(DIST_DIR, "index.html");
  let indexHtml = fs.readFileSync(indexHtmlPath, "utf8");
  indexHtml = indexHtml
    .replace("./styles.css", `./styles.css?v=${buildId}`)
    .replace("./gtfs-rt-decoder.js", `./gtfs-rt-decoder.js?v=${buildId}`)
    .replace("./schedule-engine.js", `./schedule-engine.js?v=${buildId}`)
    .replace("./app.js", `./app.js?v=${buildId}`);
  fs.writeFileSync(indexHtmlPath, indexHtml);

  const swPath = path.join(DIST_DIR, "sw.js");
  let swCode = fs.readFileSync(swPath, "utf8");
  swCode = swCode.replace(/const CACHE_NAME = "[^"]+";/, `const CACHE_NAME = "jouko-pwa-${buildId}";`);
  fs.writeFileSync(swPath, swCode);

  // Copy mqtt.min.js browser bundle locally (no external CDN dependency)
  const mqttSrc = path.join(ROOT, "node_modules", "mqtt", "dist", "mqtt.min.js");
  if (!fs.existsSync(mqttSrc)) {
    throw new Error("Missing node_modules/mqtt/dist/mqtt.min.js — run npm install first.");
  }
  fs.copyFileSync(mqttSrc, path.join(VENDOR_DIR, "mqtt.min.js"));

  // Prevent GitHub Pages Jekyll processing
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "");

  // 1. Write routes.json & per-route details
  const routesSummary = gtfs.routesList.map((r) => {
    const details = gtfs.routeDetails.get(r.id);
    const fileKey = safeRouteFileName(r.id);
    if (details) {
      fs.writeFileSync(path.join(ROUTES_DIR, `${fileKey}.json`), JSON.stringify(details));
    }
    return {
      ...r,
      fileKey,
      directions: (details?.directions || []).map((d) => ({
        directionId: d.directionId,
        headsign: d.headsign,
        origin: d.origin,
        label: d.label,
      })),
    };
  });
  fs.writeFileSync(path.join(DATA_DIR, "routes.json"), JSON.stringify({ routes: routesSummary }));

  // 2. Write stops.json
  const compactStops = gtfs.stopsList.map((s) => ({
    id: s.id,
    code: s.code || undefined,
    name: s.name,
    lat: Math.round(s.lat * 1e5) / 1e5,
    lon: Math.round(s.lon * 1e5) / 1e5,
    routes: s.routes,
  }));
  fs.writeFileSync(path.join(DATA_DIR, "stops.json"), JSON.stringify({ stops: compactStops }));

  // 3. Write compact schedules.json for 100% client-side departures & live delay estimation
  const serviceIds = [...new Set([...gtfs.calendars.keys(), ...gtfs.calendarDates.keys()])];
  const serviceIndex = new Map(serviceIds.map((id, i) => [id, i]));

  const routeIds = gtfs.routesList.map((r) => r.id);
  const routeIndex = new Map(routeIds.map((id, i) => [id, i]));

  const stopIds = gtfs.stopsList.map((s) => s.id);
  const stopIndex = new Map(stopIds.map((id, i) => [id, i]));

  const headsignList = [];
  const headsignIndex = new Map();
  function getHeadsignIdx(hs) {
    const val = hs || "";
    if (!headsignIndex.has(val)) {
      headsignIndex.set(val, headsignList.length);
      headsignList.push(val);
    }
    return headsignIndex.get(val);
  }

  // Calendars array: [daysBitmask (Mon=1..Sun=64), startDate, endDate]
  const calendarsArr = serviceIds.map((sid) => {
    const c = gtfs.calendars.get(sid);
    if (!c) return null;
    let mask = 0;
    if (c.monday) mask |= 1;
    if (c.tuesday) mask |= 2;
    if (c.wednesday) mask |= 4;
    if (c.thursday) mask |= 8;
    if (c.friday) mask |= 16;
    if (c.saturday) mask |= 32;
    if (c.sunday) mask |= 64;
    return [mask, c.startDate, c.endDate];
  });

  // Calendar date exceptions: { [serviceIdx]: { [yyyymmdd]: 1|2 } }
  const calendarDatesObj = {};
  for (const [sid, exMap] of gtfs.calendarDates.entries()) {
    const sIdx = serviceIndex.get(sid);
    if (sIdx === undefined) continue;
    const obj = {};
    for (const [date, exType] of exMap.entries()) obj[date] = exType;
    calendarDatesObj[sIdx] = obj;
  }

  // Trips: map tripId -> [routeIdx, serviceIdx, directionId, headsignIdx, flatStopTimes]
  // flatStopTimes: [stopIdx, seq, depSec, ...] (3 numbers per stop)
  const tripsObj = {};
  for (const [tripId, trip] of gtfs.trips.entries()) {
    const rIdx = routeIndex.get(trip.routeId);
    const sIdx = serviceIndex.get(trip.serviceId);
    const stList = gtfs.tripStopTimes.get(tripId);
    if (rIdx === undefined || sIdx === undefined || !stList || stList.length === 0) continue;

    const flat = [];
    for (const st of stList) {
      const stIdx = stopIndex.get(st.stopId);
      if (stIdx === undefined) continue;
      flat.push(stIdx, st.seq, st.depSec);
    }
    if (flat.length === 0) continue;
    tripsObj[tripId] = [rIdx, sIdx, trip.directionId, getHeadsignIdx(trip.headsign), flat];
  }

  const schedulesPayload = {
    routeIds,
    stopIds,
    headsigns: headsignList,
    calendars: calendarsArr,
    calendarDates: calendarDatesObj,
    trips: tripsObj,
  };
  const schedJson = JSON.stringify(schedulesPayload);
  fs.writeFileSync(path.join(DATA_DIR, "schedules.json"), schedJson);

  // 4. Write meta.json
  fs.writeFileSync(
    path.join(DATA_DIR, "meta.json"),
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      gtfsLoadedAt: gtfs.loadedAt,
      routesCount: routesSummary.length,
      stopsCount: compactStops.length,
      tripsCount: Object.keys(tripsObj).length,
    })
  );

  const routesSizeKb = (fs.statSync(path.join(DATA_DIR, "routes.json")).size / 1024).toFixed(1);
  const stopsSizeKb = (fs.statSync(path.join(DATA_DIR, "stops.json")).size / 1024).toFixed(1);
  const schedSizeKb = (Buffer.byteLength(schedJson) / 1024).toFixed(1);

  console.log(
    `[BUILD] Built static PWA in dist/ in ${Date.now() - t0}ms\n` +
      `        routes.json: ${routesSizeKb} KB | stops.json: ${stopsSizeKb} KB | schedules.json: ${schedSizeKb} KB`
  );
}

build().catch((err) => {
  console.error("[BUILD] Failed:", err);
  process.exit(1);
});
