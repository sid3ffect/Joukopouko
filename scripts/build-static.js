const fs = require("fs");
const path = require("path");
const { GtfsStore } = require("../src/gtfs");

const ROOT = path.join(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DIST_DIR = path.join(ROOT, "dist");
const DATA_DIR = path.join(DIST_DIR, "data");
const VENDOR_DIR = path.join(DIST_DIR, "vendor");
const STOP_BUCKET_COUNT = 128;

const CITIES = [
  {
    id: "lappeenranta",
    name: "Lappeenranta",
    brandSubtitle: "Lappeenrannan seudun joukkoliikenne",
    authorityName: "Jouko",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/225.zip",
    cacheFile: "225.zip",
    mqttTopic: "/gtfsrt/vp/Lappeenranta/#",
    digitransitFeed: "Lappeenranta",
    center: [28.1887, 61.0587],
    zoom: 12.6,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Keskusta, Yliopisto, Lavolankatu)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 5, Yliopisto)...",
    addressPlaceholder: "Kirjoita osoite (esim. Skinnarilankatu 34)...",
  },
  {
    id: "lahti",
    name: "Lahti",
    brandSubtitle: "Lahden seudun liikenne (LSL)",
    authorityName: "LSL",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/223.zip",
    cacheFile: "223.zip",
    mqttTopic: "/gtfsrt/vp/Lahti/#",
    digitransitFeed: "Lahti",
    center: [25.6612, 60.9827],
    zoom: 12.4,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Kauppatori, Matkakeskus, Mukkula)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 4, Kauppatori)...",
    addressPlaceholder: "Kirjoita osoite (esim. Aleksanterinkatu 10)...",
  },
  {
    id: "jyvaskyla",
    name: "Jyväskylä",
    brandSubtitle: "Jyväskylän seudun joukkoliikenne (Linkki)",
    authorityName: "Linkki",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/209.zip",
    cacheFile: "209.zip",
    mqttTopic: "/gtfsrt/vp/LINKKI/#",
    digitransitFeed: "LINKKI",
    center: [25.7473, 62.2426],
    zoom: 12.5,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Keskusta, Mattilanniemi, Keltinmäki)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 12, Keskusta)...",
    addressPlaceholder: "Kirjoita osoite (esim. Kauppakatu 20)...",
  },
  {
    id: "tampere",
    name: "Tampere",
    brandSubtitle: "Tampereen seudun joukkoliikenne (Nysse)",
    authorityName: "Nysse",
    gtfsUrl: "https://data.itsfactory.fi/journeys/files/gtfs/latest/gtfs_tampere.zip",
    cacheFile: "tampere.zip",
    mqttTopic: "/gtfsrt/vp/tampere/#",
    digitransitFeed: "tampere",
    center: [23.761, 61.4978],
    zoom: 12.4,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Keskustori, Hervanta, Sorin aukio)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 3, Hervanta)...",
    addressPlaceholder: "Kirjoita osoite (esim. Hämeenkatu 10)...",
  },
  {
    id: "oulu",
    name: "Oulu",
    brandSubtitle: "Oulun joukkoliikenne (OSL)",
    authorityName: "OSL",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/229.zip",
    cacheFile: "229.zip",
    mqttTopic: "/gtfsrt/vp/OULU/#",
    digitransitFeed: "OULU",
    center: [25.4719, 65.0121],
    zoom: 12.3,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Rotuaari, Yliopisto, Tuira)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2, Yliopisto)...",
    addressPlaceholder: "Kirjoita osoite (esim. Kirkkokatu 10)...",
  },
  {
    id: "kuopio",
    name: "Kuopio",
    brandSubtitle: "Kuopion seudun joukkoliikenne (Vilkku)",
    authorityName: "Vilkku",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/221.zip",
    cacheFile: "221.zip",
    mqttTopic: "/gtfsrt/vp/Kuopio/#",
    digitransitFeed: "Kuopio",
    center: [27.6782, 62.8924],
    zoom: 12.5,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Keskusta, KYS, Petonen)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 4, 5, Petonen)...",
    addressPlaceholder: "Kirjoita osoite (esim. Kauppakatu 20)...",
  },
  {
    id: "joensuu",
    name: "Joensuu",
    brandSubtitle: "Joensuun seudun joukkoliikenne (JOJO)",
    authorityName: "JOJO",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/207.zip",
    cacheFile: "207.zip",
    mqttTopic: "/gtfsrt/vp/Joensuu/#",
    digitransitFeed: "Joensuu",
    center: [29.7636, 62.601],
    zoom: 12.5,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Keskusta, Rantakylä, Yliopisto)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2, Rantakylä)...",
    addressPlaceholder: "Kirjoita osoite (esim. Siltakatu 10)...",
  },
  {
    id: "kouvola",
    name: "Kouvola",
    brandSubtitle: "Kouvolan joukkoliikenne (Koutsi)",
    authorityName: "Koutsi",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/219.zip",
    cacheFile: "219.zip",
    mqttTopic: "/gtfsrt/vp/Kouvola/#",
    digitransitFeed: "Kouvola",
    center: [26.7042, 60.8679],
    zoom: 12.5,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Matkakeskus, Kuusankoski, Veturi)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2, Veturi)...",
    addressPlaceholder: "Kirjoita osoite (esim. Kouvolankatu 15)...",
  },
  {
    id: "kotka",
    name: "Kotka",
    brandSubtitle: "Kotkan seudun liikenne (Jonnejaminne)",
    authorityName: "Kotka",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/217.zip",
    cacheFile: "217.zip",
    mqttTopic: "/gtfsrt/vp/Kotka/#",
    digitransitFeed: "Kotka",
    center: [26.9458, 60.4664],
    zoom: 12.4,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Kotkansaari, Karhula, Mussalo)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 12, Karhula)...",
    addressPlaceholder: "Kirjoita osoite (esim. Keskuskatu 10)...",
  },
  {
    id: "mikkeli",
    name: "Mikkeli",
    brandSubtitle: "Mikkelin joukkoliikenne (Wali)",
    authorityName: "Wali",
    gtfsUrl: "https://tvv.fra1.digitaloceanspaces.com/227.zip",
    cacheFile: "227.zip",
    mqttTopic: "/gtfsrt/vp/Mikkeli/#",
    digitransitFeed: "Mikkeli",
    center: [27.2721, 61.6887],
    zoom: 12.7,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Hallitustori, Matkakeskus, Rantakylä)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2, Rantakylä)...",
    addressPlaceholder: "Kirjoita osoite (esim. Porrassalmenkatu 20)...",
  },
];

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

function hashStopBucket(stopId) {
  const s = String(stopId);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % STOP_BUCKET_COUNT;
}

async function buildCity(city, forceRefresh) {
  const cityDir = path.join(DATA_DIR, city.id);
  const routesDir = path.join(cityDir, "routes");
  const bucketsDir = path.join(cityDir, "stop-buckets");
  fs.mkdirSync(routesDir, { recursive: true });
  fs.mkdirSync(bucketsDir, { recursive: true });

  const gtfs = new GtfsStore(city.gtfsUrl, city.cacheFile);
  await gtfs.load(forceRefresh, 14);

  // Build shared compact dictionaries for schedules
  const serviceIds = [...new Set([...gtfs.calendars.keys(), ...gtfs.calendarDates.keys()])];
  const serviceIndex = new Map(serviceIds.map((id, i) => [id, i]));

  const routeIds = gtfs.routesList.map((r) => r.id);
  const routeIndex = new Map(routeIds.map((id, i) => [id, i]));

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

  // Calendars: [daysBitmask, startDate, endDate]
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

  const calendarDatesObj = {};
  for (const [sid, exMap] of gtfs.calendarDates.entries()) {
    const sIdx = serviceIndex.get(sid);
    if (sIdx === undefined) continue;
    const obj = {};
    for (const [date, exType] of exMap.entries()) obj[date] = exType;
    calendarDatesObj[sIdx] = obj;
  }

  // Partition stop departures into 128 small deduplicated buckets ({ t: [...tripIds], s: { [stopId]: [...] } })
  const stopBuckets = Array.from({ length: STOP_BUCKET_COUNT }, () => ({
    t: [],
    tMap: new Map(),
    s: {},
  }));
  const tripsByRoute = new Map(); // routeId -> { [tripId]: [stopId, seq, depSec, ...] }

  for (const [tripId, trip] of gtfs.trips.entries()) {
    const rIdx = routeIndex.get(trip.routeId);
    const sIdx = serviceIndex.get(trip.serviceId);
    const stList = gtfs.tripStopTimes.get(tripId);
    if (rIdx === undefined || sIdx === undefined || !stList || stList.length === 0) continue;

    const hsIdx = getHeadsignIdx(trip.headsign);
    const flatRouteStops = [];

    for (let i = 0; i < stList.length; i++) {
      const st = stList[i];
      flatRouteStops.push(st.stopId, st.seq, st.depSec);

      // Skip final alighting-only stop from departures
      const isLast = stList.length > 1 && i === stList.length - 1;
      if (isLast) continue;

      const bIdx = hashStopBucket(st.stopId);
      const bucket = stopBuckets[bIdx];
      let tIdx = bucket.tMap.get(tripId);
      if (tIdx === undefined) {
        tIdx = bucket.t.length;
        bucket.t.push(tripId);
        bucket.tMap.set(tripId, tIdx);
      }
      let arr = bucket.s[st.stopId];
      if (!arr) {
        arr = [];
        bucket.s[st.stopId] = arr;
      }
      // Tuple per stop departure: [tripIdIdx, routeIdx, serviceIdx, headsignIdx, seq, depSec]
      arr.push([tIdx, rIdx, sIdx, hsIdx, st.seq, st.depSec]);
    }

    let rMap = tripsByRoute.get(trip.routeId);
    if (!rMap) {
      rMap = {};
      tripsByRoute.set(trip.routeId, rMap);
    }
    rMap[tripId] = flatRouteStops;
  }

  // 1. Write routes.json + per-route detail files (including route's trip timings for live bus delay!)
  const routesSummary = gtfs.routesList.map((r) => {
    const details = gtfs.routeDetails.get(r.id);
    const fileKey = safeRouteFileName(r.id);
    if (details) {
      const routePayload = {
        ...details,
        trips: tripsByRoute.get(r.id) || {},
      };
      fs.writeFileSync(path.join(routesDir, `${fileKey}.json`), JSON.stringify(routePayload));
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
  fs.writeFileSync(path.join(cityDir, "routes.json"), JSON.stringify({ routes: routesSummary }));

  // 2. Write stops.json
  const compactStops = gtfs.stopsList.map((s) => ({
    id: s.id,
    code: s.code || undefined,
    name: s.name,
    lat: Math.round(s.lat * 1e5) / 1e5,
    lon: Math.round(s.lon * 1e5) / 1e5,
    routes: s.routes,
  }));
  fs.writeFileSync(path.join(cityDir, "stops.json"), JSON.stringify({ stops: compactStops }));

  // 3. Write calendars.json (tiny shared dictionary for stop buckets)
  fs.writeFileSync(
    path.join(cityDir, "calendars.json"),
    JSON.stringify({
      bucketCount: STOP_BUCKET_COUNT,
      routeIds,
      headsigns: headsignList,
      calendars: calendarsArr,
      calendarDates: calendarDatesObj,
    })
  );

  // 4. Write compact deduplicated stop buckets
  let maxBucketKb = 0;
  let totalBucketKb = 0;
  for (let i = 0; i < STOP_BUCKET_COUNT; i++) {
    const json = JSON.stringify({ t: stopBuckets[i].t, s: stopBuckets[i].s });
    const kb = Buffer.byteLength(json) / 1024;
    if (kb > maxBucketKb) maxBucketKb = kb;
    totalBucketKb += kb;
    fs.writeFileSync(path.join(bucketsDir, `${i}.json`), json);
  }

  const routesKb = (fs.statSync(path.join(cityDir, "routes.json")).size / 1024).toFixed(1);
  const stopsKb = (fs.statSync(path.join(cityDir, "stops.json")).size / 1024).toFixed(1);
  console.log(
    `[BUILD:${city.id}] routes.json: ${routesKb} KB | stops.json: ${stopsKb} KB | ${STOP_BUCKET_COUNT} stop buckets: avg ${(totalBucketKb / STOP_BUCKET_COUNT).toFixed(1)} KB (max ${maxBucketKb.toFixed(1)} KB)`
  );

  return {
    id: city.id,
    name: city.name,
    brandSubtitle: city.brandSubtitle,
    authorityName: city.authorityName,
    mqttTopic: city.mqttTopic,
    digitransitFeed: city.digitransitFeed,
    center: city.center,
    zoom: city.zoom,
    stopPlaceholder: city.stopPlaceholder,
    routePlaceholder: city.routePlaceholder,
    addressPlaceholder: city.addressPlaceholder,
    routesCount: routesSummary.length,
    stopsCount: compactStops.length,
  };
}

async function build() {
  const forceRefresh = process.argv.includes("--refresh");
  const t0 = Date.now();

  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(VENDOR_DIR, { recursive: true });

  // Copy public assets
  copyRecursive(PUBLIC_DIR, DIST_DIR);

  // Stamp build version on HTML assets & Service Worker cache name
  const buildId = Date.now().toString(36);
  const indexHtmlPath = path.join(DIST_DIR, "index.html");
  let indexHtml = fs.readFileSync(indexHtmlPath, "utf8");
  indexHtml = indexHtml
    .replace("./styles.css", `./styles.css?v=${buildId}`)
    .replace("./gtfs-rt-decoder.js", `./gtfs-rt-decoder.js?v=${buildId}`)
    .replace("./schedule-engine.js", `./schedule-engine.js?v=${buildId}`)
    .replace("./digitransit.js", `./digitransit.js?v=${buildId}`)
    .replace("./voxel-3d.js", `./voxel-3d.js?v=${buildId}`)
    .replace("./app.js", `./app.js?v=${buildId}`);
  fs.writeFileSync(indexHtmlPath, indexHtml);

  const swPath = path.join(DIST_DIR, "sw.js");
  let swCode = fs.readFileSync(swPath, "utf8");
  swCode = swCode.replace(/const CACHE_NAME = "[^"]+";/, `const CACHE_NAME = "repa-pwa-${buildId}";`);
  fs.writeFileSync(swPath, swCode);

  // Copy mqtt.min.js locally
  const mqttSrc = path.join(ROOT, "node_modules", "mqtt", "dist", "mqtt.min.js");
  if (!fs.existsSync(mqttSrc)) {
    throw new Error("Missing node_modules/mqtt/dist/mqtt.min.js — run npm install first.");
  }
  fs.copyFileSync(mqttSrc, path.join(VENDOR_DIR, "mqtt.min.js"));
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "");

  // Build each city
  const citiesMeta = [];
  for (const city of CITIES) {
    citiesMeta.push(await buildCity(city, forceRefresh));
  }

  fs.writeFileSync(
    path.join(DATA_DIR, "cities.json"),
    JSON.stringify({
      defaultCity: "lappeenranta",
      generatedAt: new Date().toISOString(),
      cities: citiesMeta,
    })
  );

  console.log(`[BUILD] Repa multi-city static PWA built in ${Date.now() - t0}ms`);
}

build().catch((err) => {
  console.error("[BUILD] Failed:", err);
  process.exit(1);
});
