const fs = require("fs");
const path = require("path");
const AdmZip = require("adm-zip");

const CACHE_DIR = path.join(__dirname, "..", ".cache");
const MAX_CACHE_AGE_MS = 12 * 60 * 60 * 1000; // 12 hours
const TIMEZONE = "Europe/Helsinki";

function parseCsvLine(line) {
  const result = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      result.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  result.push(cur);
  return result;
}

// Memory-efficient line-by-line CSV scanner (handles 180+ MB stop_times.txt cleanly!)
function forEachCsvRow(text, onRow) {
  if (!text) return;
  let pos = text.charCodeAt(0) === 0xfeff ? 1 : 0;
  const len = text.length;
  let nl = text.indexOf("\n", pos);
  if (nl === -1) return;
  const headerLine = text.slice(pos, nl).replace(/\r$/, "");
  const headers = parseCsvLine(headerLine);
  const headerIdx = {};
  for (let i = 0; i < headers.length; i++) headerIdx[headers[i]] = i;

  pos = nl + 1;
  while (pos < len) {
    nl = text.indexOf("\n", pos);
    const end = nl === -1 ? len : nl;
    const rawLine =
      end > pos && text.charCodeAt(end - 1) === 13
        ? text.slice(pos, end - 1)
        : text.slice(pos, end);
    pos = nl === -1 ? len : nl + 1;
    if (!rawLine) continue;
    onRow(parseCsvLine(rawLine), headerIdx);
  }
}

function parseGtfsTimeToSeconds(str) {
  if (!str) return null;
  const parts = str.split(":");
  if (parts.length < 2) return null;
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  const s = parts[2] ? parseInt(parts[2], 10) : 0;
  if (Number.isNaN(h) || Number.isNaN(m) || Number.isNaN(s)) return null;
  return h * 3600 + m * 60 + s;
}

function formatYyyymmddHelsinki(date) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  return `${parts.year}${parts.month}${parts.day}`;
}

function naturalRouteSort(a, b) {
  const re = /^(\d+)([A-Za-z]*)$/;
  const ma = re.exec(a.shortName || a.id);
  const mb = re.exec(b.shortName || b.id);
  if (ma && mb) {
    const numDiff = parseInt(ma[1], 10) - parseInt(mb[1], 10);
    if (numDiff !== 0) return numDiff;
    return ma[2].localeCompare(mb[2], "fi");
  }
  if (ma) return -1;
  if (mb) return 1;
  return (a.shortName || a.id).localeCompare(b.shortName || b.id, "fi");
}

class GtfsStore {
  constructor(gtfsUrl, cacheFileName = "225.zip") {
    this.gtfsUrl = gtfsUrl || "https://tvv.fra1.digitaloceanspaces.com/225.zip";
    this.cacheFile = path.join(CACHE_DIR, cacheFileName);
    this.loadedAt = null;
    this.routes = new Map();
    this.routesList = [];
    this.stops = new Map();
    this.stopsList = [];
    this.trips = new Map();
    this.tripStopTimes = new Map();
    this.shapes = new Map();
    this.calendars = new Map();
    this.calendarDates = new Map();
    this.routeDetails = new Map();
  }

  async ensureZipFile(forceRefresh = false) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    let useCache = false;
    if (!forceRefresh && fs.existsSync(this.cacheFile)) {
      const stat = fs.statSync(this.cacheFile);
      if (Date.now() - stat.mtimeMs < MAX_CACHE_AGE_MS && stat.size > 10000) {
        useCache = true;
      }
    }
    if (!useCache) {
      console.log(`[GTFS] Downloading ${this.gtfsUrl} ...`);
      const res = await fetch(this.gtfsUrl, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) {
        if (fs.existsSync(this.cacheFile)) {
          console.warn(`[GTFS] Download failed (${res.status}), falling back to cached zip.`);
          return this.cacheFile;
        }
        throw new Error(`GTFS download failed: ${res.status}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(this.cacheFile, buf);
      console.log(`[GTFS] Saved ${(buf.length / 1024).toFixed(0)} KB to ${path.basename(this.cacheFile)}.`);
    }
    return this.cacheFile;
  }

  async load(forceRefresh = false, windowDays = 45) {
    const start = Date.now();
    const zipPath = await this.ensureZipFile(forceRefresh);
    const zip = new AdmZip(zipPath);
    const readTxt = (name) => {
      const entry = zip.getEntry(name);
      return entry ? entry.getData().toString("utf8") : "";
    };

    // Date window: keep services active from yesterday through today + windowDays
    const now = Date.now();
    const minDate = formatYyyymmddHelsinki(new Date(now - 86400 * 1000));
    const maxDate = formatYyyymmddHelsinki(new Date(now + windowDays * 86400 * 1000));

    // 1. Calendars & exceptions (filter to relevant service window so giant seasonal zips stay lean!)
    const calendars = new Map();
    const relevantServices = new Set();

    forEachCsvRow(readTxt("calendar.txt"), (cols, h) => {
      const sid = cols[h.service_id];
      const startDate = cols[h.start_date];
      const endDate = cols[h.end_date];
      if (!sid) return;
      if (endDate >= minDate && startDate <= maxDate) {
        relevantServices.add(sid);
        calendars.set(sid, {
          monday: cols[h.monday] === "1",
          tuesday: cols[h.tuesday] === "1",
          wednesday: cols[h.wednesday] === "1",
          thursday: cols[h.thursday] === "1",
          friday: cols[h.friday] === "1",
          saturday: cols[h.saturday] === "1",
          sunday: cols[h.sunday] === "1",
          startDate,
          endDate,
        });
      }
    });

    const calendarDates = new Map();
    forEachCsvRow(readTxt("calendar_dates.txt"), (cols, h) => {
      const sid = cols[h.service_id];
      const date = cols[h.date];
      const ex = parseInt(cols[h.exception_type], 10);
      if (!sid || !date) return;
      if (ex === 1 && date >= minDate && date <= maxDate) {
        relevantServices.add(sid);
      }
      if (date >= minDate && date <= maxDate) {
        if (!calendarDates.has(sid)) calendarDates.set(sid, new Map());
        calendarDates.get(sid).set(date, ex);
      }
    });

    // Fallback: if no calendars matched (e.g. off-season), keep all
    const filterByWindow = relevantServices.size > 0;

    // 2. Routes
    const routes = new Map();
    forEachCsvRow(readTxt("routes.txt"), (cols, h) => {
      const id = cols[h.route_id];
      if (!id) return;
      const rType = parseInt(cols[h.route_type], 10);
      const isTram = rType === 0 || (rType >= 900 && rType <= 907);
      routes.set(id, {
        id,
        shortName: cols[h.route_short_name] || id,
        longName: cols[h.route_long_name] || "",
        color: cols[h.route_color] ? `#${cols[h.route_color]}` : "#E6007E",
        mode: isTram ? "TRAM" : "BUS",
        bikesAllowed: h.bikes_allowed !== undefined && cols[h.bikes_allowed] === "1",
        wheelchairAccessible: false,
      });
    });

    // 3. Stops
    const stops = new Map();
    forEachCsvRow(readTxt("stops.txt"), (cols, h) => {
      const id = cols[h.stop_id];
      const lat = parseFloat(cols[h.stop_lat]);
      const lon = parseFloat(cols[h.stop_lon]);
      if (!id || Number.isNaN(lat) || Number.isNaN(lon)) return;
      stops.set(id, {
        id,
        code: cols[h.stop_code] || "",
        name: cols[h.stop_name] || id,
        lat,
        lon,
      });
    });

    // 4. Trips (only relevant services + track shapes & accessibility metadata)
    const trips = new Map();
    const neededShapes = new Set();
    const routeAccessStats = new Map(); // routeId -> { total, wc, bikes }
    forEachCsvRow(readTxt("trips.txt"), (cols, h) => {
      const tripId = cols[h.trip_id];
      const serviceId = cols[h.service_id];
      const routeId = cols[h.route_id];
      if (!tripId || !routeId) return;
      if (filterByWindow && !relevantServices.has(serviceId)) return;
      const shapeId = cols[h.shape_id] || "";
      if (shapeId) neededShapes.add(shapeId);
      const wc = h.wheelchair_accessible !== undefined && cols[h.wheelchair_accessible] === "1";
      const bk = h.bikes_allowed !== undefined && cols[h.bikes_allowed] === "1";
      let st = routeAccessStats.get(routeId);
      if (!st) {
        st = { total: 0, wc: 0, bikes: 0 };
        routeAccessStats.set(routeId, st);
      }
      st.total++;
      if (wc) st.wc++;
      if (bk) st.bikes++;
      trips.set(tripId, {
        id: tripId,
        routeId,
        serviceId,
        headsign: cols[h.trip_headsign] || "",
        directionId: cols[h.direction_id] !== "" ? parseInt(cols[h.direction_id], 10) : 0,
        shapeId,
      });
    });

    for (const [rId, st] of routeAccessStats.entries()) {
      const r = routes.get(rId);
      if (!r || st.total === 0) continue;
      if (st.wc > 0) r.wheelchairAccessible = true;
      if (st.bikes > 0) r.bikesAllowed = true;
    }

    // 5. Shapes (only shapes referenced by kept trips)
    const rawShapes = new Map();
    forEachCsvRow(readTxt("shapes.txt"), (cols, h) => {
      const shapeId = cols[h.shape_id];
      if (!shapeId || !neededShapes.has(shapeId)) return;
      const lat = parseFloat(cols[h.shape_pt_lat]);
      const lon = parseFloat(cols[h.shape_pt_lon]);
      const seq = parseInt(cols[h.shape_pt_sequence], 10);
      if (Number.isNaN(lat) || Number.isNaN(lon)) return;
      let pts = rawShapes.get(shapeId);
      if (!pts) {
        pts = [];
        rawShapes.set(shapeId, pts);
      }
      pts.push([seq, lat, lon]);
    });

    const shapes = new Map();
    for (const [shapeId, pts] of rawShapes.entries()) {
      pts.sort((a, b) => a[0] - b[0]);
      shapes.set(
        shapeId,
        pts.map((p) => [Math.round(p[1] * 1e5) / 1e5, Math.round(p[2] * 1e5) / 1e5])
      );
    }

    // 6. Stop times — stream line-by-line & skip trips not in `trips` BEFORE full parsing!
    const tripStopTimes = new Map();
    const stopRouteSet = new Map();
    const stEntry = zip.getEntry("stop_times.txt");
    if (stEntry) {
      const stText = stEntry.getData().toString("utf8");
      let pos = stText.charCodeAt(0) === 0xfeff ? 1 : 0;
      const len = stText.length;
      let nl = stText.indexOf("\n", pos);
      const headerCols = parseCsvLine(stText.slice(pos, nl).replace(/\r$/, ""));
      const idxTrip = headerCols.indexOf("trip_id");
      const idxDep = headerCols.indexOf("departure_time");
      const idxArr = headerCols.indexOf("arrival_time");
      const idxStop = headerCols.indexOf("stop_id");
      const idxSeq = headerCols.indexOf("stop_sequence");

      pos = nl + 1;
      while (pos < len) {
        nl = stText.indexOf("\n", pos);
        const end = nl === -1 ? len : nl;
        const lineEnd = end > pos && stText.charCodeAt(end - 1) === 13 ? end - 1 : end;
        const line = stText.slice(pos, lineEnd);
        pos = nl === -1 ? len : nl + 1;
        if (!line) continue;

        // Fast pre-check on first column if trip_id is column 0
        if (idxTrip === 0) {
          let firstEnd = line.indexOf(",");
          if (firstEnd === -1) continue;
          let rawTrip = line.slice(0, firstEnd);
          if (rawTrip.charCodeAt(0) === 34) rawTrip = rawTrip.slice(1, -1);
          if (!trips.has(rawTrip)) continue;
        }

        const cols = parseCsvLine(line);
        const tripId = cols[idxTrip];
        const trip = trips.get(tripId);
        if (!trip) continue;

        const depSec = parseGtfsTimeToSeconds(cols[idxDep] || cols[idxArr]);
        const stopId = cols[idxStop];
        const seq = parseInt(cols[idxSeq], 10);
        if (depSec === null || !stopId) continue;

        let list = tripStopTimes.get(tripId);
        if (!list) {
          list = [];
          tripStopTimes.set(tripId, list);
        }
        list.push({ stopId, seq, depSec });

        let rSet = stopRouteSet.get(stopId);
        if (!rSet) {
          rSet = new Set();
          stopRouteSet.set(stopId, rSet);
        }
        rSet.add(trip.routeId);
      }
    }

    for (const list of tripStopTimes.values()) {
      list.sort((a, b) => a.seq - b.seq);
    }

    // 7. Canonical direction shapes & stops per route (most frequent pattern wins)
    const routeDirPatterns = new Map();
    for (const trip of trips.values()) {
      const key = `${trip.routeId}:${trip.directionId}`;
      const stList = tripStopTimes.get(trip.id);
      if (!stList || stList.length < 2) continue;
      let patMap = routeDirPatterns.get(key);
      if (!patMap) {
        patMap = new Map();
        routeDirPatterns.set(key, patMap);
      }
      const patKey = trip.shapeId || `${stList[0].stopId}->${stList[stList.length - 1].stopId}`;
      let pat = patMap.get(patKey);
      if (!pat) {
        pat = { count: 0, trip, stopCount: stList.length, headsigns: new Map() };
        patMap.set(patKey, pat);
      }
      pat.count++;
      if (stList.length > pat.stopCount) {
        pat.trip = trip;
        pat.stopCount = stList.length;
      }
      if (trip.headsign) {
        pat.headsigns.set(trip.headsign, (pat.headsigns.get(trip.headsign) || 0) + 1);
      }
    }

    const routeDirBestTrip = new Map();
    for (const [key, patMap] of routeDirPatterns.entries()) {
      let best = null;
      for (const pat of patMap.values()) {
        if (
          !best ||
          pat.count > best.count ||
          (pat.count === best.count && pat.stopCount > best.stopCount)
        ) {
          best = pat;
        }
      }
      if (best) routeDirBestTrip.set(key, best);
    }

    const routeDetails = new Map();
    const activeRoutes = [];
    for (const route of routes.values()) {
      const directions = [];
      for (const dir of [0, 1]) {
        const entry = routeDirBestTrip.get(`${route.id}:${dir}`);
        if (!entry) continue;
        const stList = tripStopTimes.get(entry.trip.id) || [];
        const firstStop = stops.get(stList[0]?.stopId);
        const lastStop = stops.get(stList[stList.length - 1]?.stopId);
        let topHeadsign = entry.trip.headsign;
        let maxCount = 0;
        for (const [hs, cnt] of entry.headsigns.entries()) {
          if (cnt > maxCount) {
            maxCount = cnt;
            topHeadsign = hs;
          }
        }
        const dirStops = [];
        const seenStops = new Set();
        for (const item of stList) {
          const s = stops.get(item.stopId);
          if (s && !seenStops.has(s.id)) {
            seenStops.add(s.id);
            dirStops.push({
              id: s.id,
              name: s.name,
              lat: Math.round(s.lat * 1e5) / 1e5,
              lon: Math.round(s.lon * 1e5) / 1e5,
              seq: item.seq,
            });
          }
        }
        let shape = entry.trip.shapeId ? shapes.get(entry.trip.shapeId) : null;
        if (!shape || shape.length < 2) {
          shape = dirStops.map((s) => [s.lat, s.lon]);
        }
        directions.push({
          directionId: dir,
          headsign: topHeadsign || lastStop?.name || "",
          origin: firstStop?.name || "",
          label:
            firstStop && (topHeadsign || lastStop)
              ? `${firstStop.name} → ${topHeadsign || lastStop.name}`
              : topHeadsign || route.longName,
          shape,
          stops: dirStops,
        });
      }
      if (directions.length > 0) {
        routeDetails.set(route.id, { ...route, directions });
        activeRoutes.push(route);
      }
    }

    const stopsList = [];
    for (const s of stops.values()) {
      const rIds = stopRouteSet.get(s.id);
      if (!rIds || rIds.size === 0) continue;
      const routeShortNames = [...rIds]
        .map((id) => routes.get(id)?.shortName || id)
        .sort((a, b) => naturalRouteSort({ shortName: a }, { shortName: b }));
      const enriched = { ...s, routes: routeShortNames };
      stops.set(s.id, enriched);
      stopsList.push(enriched);
    }

    this.routes = routes;
    this.routesList = activeRoutes.sort(naturalRouteSort);
    this.stops = stops;
    this.stopsList = stopsList;
    this.trips = trips;
    this.tripStopTimes = tripStopTimes;
    this.shapes = shapes;
    this.calendars = calendars;
    this.calendarDates = calendarDates;
    this.routeDetails = routeDetails;
    this.loadedAt = new Date().toISOString();

    console.log(
      `[GTFS] ${path.basename(this.cacheFile)}: ${this.routesList.length} routes, ${this.stopsList.length} active stops, ${this.trips.size} trips in ${Date.now() - start}ms`
    );
  }
}

module.exports = { GtfsStore };
