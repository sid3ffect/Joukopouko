const fs = require("fs");
const path = require("path");
const AdmZip = require("adm-zip");

const CACHE_DIR = path.join(__dirname, "..", ".cache");
const CACHE_FILE = path.join(CACHE_DIR, "225.zip");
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

function parseCsv(text) {
  const cleaned = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
  const lines = cleaned.split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    const cols = parseCsvLine(line);
    const obj = {};
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = cols[j] !== undefined ? cols[j] : "";
    }
    rows.push(obj);
  }
  return rows;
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

function formatSecondsHHMM(sec) {
  const normalized = ((sec % 86400) + 86400) % 86400;
  const h = Math.floor(normalized / 3600);
  const m = Math.floor((normalized % 3600) / 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function getHelsinkiDateInfo(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  const hour = parts.hour === "24" ? 0 : parseInt(parts.hour, 10);
  const minute = parseInt(parts.minute, 10);
  const second = parseInt(parts.second, 10);
  const yyyymmdd = `${parts.year}${parts.month}${parts.day}`;
  const weekdayMap = {
    Mon: "monday",
    Tue: "tuesday",
    Wed: "wednesday",
    Thu: "thursday",
    Fri: "friday",
    Sat: "saturday",
    Sun: "sunday",
  };
  return {
    yyyymmdd,
    weekday: weekdayMap[parts.weekday],
    secondsSinceMidnight: hour * 3600 + minute * 60 + second,
  };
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

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

class GtfsStore {
  constructor(gtfsUrl) {
    this.gtfsUrl = gtfsUrl || "https://tvv.fra1.digitaloceanspaces.com/225.zip";
    this.loadedAt = null;
    this.routes = new Map();
    this.routesList = [];
    this.stops = new Map();
    this.stopsList = [];
    this.trips = new Map();
    this.tripStopTimes = new Map(); // trip_id -> [{ stopId, seq, arrSec, depSec }]
    this.stopDeparturesIndex = new Map(); // stop_id -> [{ tripId, routeId, directionId, headsign, serviceId, seq, depSec, arrSec }]
    this.shapes = new Map(); // shape_id -> [[lat, lon], ...]
    this.calendars = new Map();
    this.calendarDates = new Map(); // service_id -> Map(yyyymmdd -> exception_type)
    this.routeDetails = new Map(); // route_id -> { directions: [...] }
  }

  async ensureZipFile(forceRefresh = false) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    let useCache = false;
    if (!forceRefresh && fs.existsSync(CACHE_FILE)) {
      const stat = fs.statSync(CACHE_FILE);
      if (Date.now() - stat.mtimeMs < MAX_CACHE_AGE_MS && stat.size > 10000) {
        useCache = true;
      }
    }
    if (!useCache) {
      console.log(`[GTFS] Downloading ${this.gtfsUrl} ...`);
      const res = await fetch(this.gtfsUrl, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) {
        if (fs.existsSync(CACHE_FILE)) {
          console.warn(`[GTFS] Download failed (${res.status}), falling back to cached zip.`);
          return CACHE_FILE;
        }
        throw new Error(`GTFS download failed: ${res.status}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(CACHE_FILE, buf);
      console.log(`[GTFS] Saved ${(buf.length / 1024).toFixed(0)} KB to cache.`);
    }
    return CACHE_FILE;
  }

  async load(forceRefresh = false) {
    const start = Date.now();
    const zipPath = await this.ensureZipFile(forceRefresh);
    const zip = new AdmZip(zipPath);
    const readTxt = (name) => {
      const entry = zip.getEntry(name);
      return entry ? entry.getData().toString("utf8") : "";
    };

    // 1. Routes
    const routes = new Map();
    for (const r of parseCsv(readTxt("routes.txt"))) {
      routes.set(r.route_id, {
        id: r.route_id,
        shortName: r.route_short_name || r.route_id,
        longName: r.route_long_name || "",
        color: r.route_color ? `#${r.route_color}` : "#E6007E",
      });
    }

    // 2. Stops
    const stops = new Map();
    for (const s of parseCsv(readTxt("stops.txt"))) {
      const lat = parseFloat(s.stop_lat);
      const lon = parseFloat(s.stop_lon);
      if (Number.isNaN(lat) || Number.isNaN(lon)) continue;
      stops.set(s.stop_id, {
        id: s.stop_id,
        code: s.stop_code || "",
        name: s.stop_name || s.stop_id,
        lat,
        lon,
        zone: s.zone_id || "",
      });
    }

    // 3. Calendars & exceptions
    const calendars = new Map();
    for (const c of parseCsv(readTxt("calendar.txt"))) {
      calendars.set(c.service_id, {
        monday: c.monday === "1",
        tuesday: c.tuesday === "1",
        wednesday: c.wednesday === "1",
        thursday: c.thursday === "1",
        friday: c.friday === "1",
        saturday: c.saturday === "1",
        sunday: c.sunday === "1",
        startDate: c.start_date,
        endDate: c.end_date,
      });
    }

    const calendarDates = new Map();
    for (const cd of parseCsv(readTxt("calendar_dates.txt"))) {
      if (!calendarDates.has(cd.service_id)) calendarDates.set(cd.service_id, new Map());
      calendarDates.get(cd.service_id).set(cd.date, parseInt(cd.exception_type, 10));
    }

    // 4. Shapes
    const rawShapes = new Map();
    for (const sh of parseCsv(readTxt("shapes.txt"))) {
      const lat = parseFloat(sh.shape_pt_lat);
      const lon = parseFloat(sh.shape_pt_lon);
      const seq = parseInt(sh.shape_pt_sequence, 10);
      if (Number.isNaN(lat) || Number.isNaN(lon)) continue;
      if (!rawShapes.has(sh.shape_id)) rawShapes.set(sh.shape_id, []);
      rawShapes.get(sh.shape_id).push([seq, lat, lon]);
    }
    const shapes = new Map();
    for (const [shapeId, pts] of rawShapes.entries()) {
      pts.sort((a, b) => a[0] - b[0]);
      // Round coordinates slightly for compact JSON payload
      shapes.set(
        shapeId,
        pts.map((p) => [Math.round(p[1] * 1e5) / 1e5, Math.round(p[2] * 1e5) / 1e5])
      );
    }

    // 5. Trips
    const trips = new Map();
    for (const t of parseCsv(readTxt("trips.txt"))) {
      trips.set(t.trip_id, {
        id: t.trip_id,
        routeId: t.route_id,
        serviceId: t.service_id,
        headsign: t.trip_headsign || "",
        directionId: t.direction_id !== "" ? parseInt(t.direction_id, 10) : 0,
        shapeId: t.shape_id || "",
      });
    }

    // 6. Stop times
    const tripStopTimes = new Map();
    const stopDeparturesIndex = new Map();
    const stopRouteSet = new Map(); // stopId -> Set(routeId)

    for (const st of parseCsv(readTxt("stop_times.txt"))) {
      const trip = trips.get(st.trip_id);
      if (!trip) continue;
      const arrSec = parseGtfsTimeToSeconds(st.arrival_time);
      const depSec = parseGtfsTimeToSeconds(st.departure_time);
      const seq = parseInt(st.stop_sequence, 10);
      if (depSec === null) continue;

      if (!tripStopTimes.has(st.trip_id)) tripStopTimes.set(st.trip_id, []);
      tripStopTimes.get(st.trip_id).push({
        stopId: st.stop_id,
        seq,
        arrSec: arrSec !== null ? arrSec : depSec,
        depSec,
      });

      if (!stopDeparturesIndex.has(st.stop_id)) stopDeparturesIndex.set(st.stop_id, []);
      stopDeparturesIndex.get(st.stop_id).push({
        tripId: st.trip_id,
        routeId: trip.routeId,
        directionId: trip.directionId,
        headsign: st.stop_headsign || trip.headsign,
        serviceId: trip.serviceId,
        seq,
        arrSec: arrSec !== null ? arrSec : depSec,
        depSec,
      });

      if (!stopRouteSet.has(st.stop_id)) stopRouteSet.set(st.stop_id, new Set());
      stopRouteSet.get(st.stop_id).add(trip.routeId);
    }

    for (const list of tripStopTimes.values()) {
      list.sort((a, b) => a.seq - b.seq);
    }

    // 7. Pre-compute canonical direction info (shape + ordered stops + headsign) per route
    // Pick the most frequent shape pattern for each (routeId, directionId) pair so rare variants don't dominate
    const routeDirPatterns = new Map(); // `${routeId}:${dir}` -> Map(shapeKey -> { count, trip, stopCount })
    for (const trip of trips.values()) {
      const key = `${trip.routeId}:${trip.directionId}`;
      const stList = tripStopTimes.get(trip.id);
      if (!stList || stList.length < 2) continue;
      if (!routeDirPatterns.has(key)) routeDirPatterns.set(key, new Map());
      const patMap = routeDirPatterns.get(key);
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
            dirStops.push({ id: s.id, name: s.name, lat: s.lat, lon: s.lon, seq: item.seq });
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
      routeDetails.set(route.id, {
        ...route,
        directions,
      });
    }

    // Attach served route short names to stops
    const stopsList = [];
    for (const s of stops.values()) {
      const rIds = stopRouteSet.get(s.id);
      if (!rIds || rIds.size === 0) continue; // skip unused stops
      const routeShortNames = [...rIds]
        .map((id) => routes.get(id)?.shortName || id)
        .sort((a, b) => naturalRouteSort({ shortName: a }, { shortName: b }));
      const enriched = { ...s, routes: routeShortNames };
      stops.set(s.id, enriched);
      stopsList.push(enriched);
    }

    this.routes = routes;
    this.routesList = [...routes.values()].sort(naturalRouteSort);
    this.stops = stops;
    this.stopsList = stopsList;
    this.trips = trips;
    this.tripStopTimes = tripStopTimes;
    this.stopDeparturesIndex = stopDeparturesIndex;
    this.shapes = shapes;
    this.calendars = calendars;
    this.calendarDates = calendarDates;
    this.routeDetails = routeDetails;
    this.loadedAt = new Date().toISOString();

    console.log(
      `[GTFS] Loaded ${this.routesList.length} routes, ${this.stopsList.length} active stops, ${this.trips.size} trips in ${Date.now() - start}ms`
    );
  }

  getActiveServiceIds(dateInfo) {
    const active = new Set();
    const { yyyymmdd, weekday } = dateInfo;

    for (const [serviceId, cal] of this.calendars.entries()) {
      if (yyyymmdd >= cal.startDate && yyyymmdd <= cal.endDate && cal[weekday]) {
        active.add(serviceId);
      }
    }
    for (const [serviceId, exMap] of this.calendarDates.entries()) {
      const ex = exMap.get(yyyymmdd);
      if (ex === 1) active.add(serviceId);
      else if (ex === 2) active.delete(serviceId);
    }
    return active;
  }

  estimateTripDelaySeconds(vehicle) {
    if (!vehicle || !vehicle.tripId) return null;
    const stopTimes = this.tripStopTimes.get(vehicle.tripId);
    if (!stopTimes || stopTimes.length === 0) return null;

    // Match current stop in trip
    let idx = -1;
    if (vehicle.currentStopSequence != null) {
      idx = stopTimes.findIndex((st) => st.seq === vehicle.currentStopSequence);
    }
    if (idx === -1 && vehicle.stopId) {
      idx = stopTimes.findIndex((st) => st.stopId === vehicle.stopId);
    }
    if (idx === -1) return null;

    const nowInfo = getHelsinkiDateInfo(
      vehicle.timestamp ? new Date(vehicle.timestamp * 1000) : new Date()
    );
    let nowSec = nowInfo.secondsSinceMidnight;
    const curStopTime = stopTimes[idx];
    // Handle after-midnight GTFS trips (> 24:00:00)
    if (curStopTime.arrSec >= 86400 && nowSec < 18000) {
      nowSec += 86400;
    }

    let expectedSec = curStopTime.arrSec;
    if (vehicle.currentStatus === "IN_TRANSIT_TO" && idx > 0) {
      const prevSt = stopTimes[idx - 1];
      const prevStop = this.stops.get(prevSt.stopId);
      const nextStop = this.stops.get(curStopTime.stopId);
      if (prevStop && nextStop) {
        const dPrev = haversineMeters(vehicle.lat, vehicle.lon, prevStop.lat, prevStop.lon);
        const dNext = haversineMeters(vehicle.lat, vehicle.lon, nextStop.lat, nextStop.lon);
        const ratio = dPrev + dNext > 1 ? dPrev / (dPrev + dNext) : 0.5;
        expectedSec = prevSt.depSec + ratio * (curStopTime.arrSec - prevSt.depSec);
      }
    }

    const delay = Math.round(nowSec - expectedSec);
    // Guard against bogus outlier values (> 35 min off)
    if (Math.abs(delay) > 2100) return null;
    return delay;
  }

  getStopDepartures(stopId, liveVehiclesMap, limitPerRoute = 5, routeFilter = null) {
    const stop = this.stops.get(stopId);
    if (!stop) return null;

    const allDeps = this.stopDeparturesIndex.get(stopId) || [];
    const now = new Date();
    const todayInfo = getHelsinkiDateInfo(now);
    const yesterdayInfo = getHelsinkiDateInfo(new Date(now.getTime() - 86400 * 1000));

    const todayServices = this.getActiveServiceIds(todayInfo);
    const yesterdayServices = this.getActiveServiceIds(yesterdayInfo);

    // Index live vehicles by tripId
    const liveByTrip = new Map();
    if (liveVehiclesMap) {
      for (const v of liveVehiclesMap.values()) {
        if (v.tripId) liveByTrip.set(v.tripId, v);
      }
    }

    const nowSec = todayInfo.secondsSinceMidnight;
    const upcoming = [];

    for (const dep of allDeps) {
      if (routeFilter && dep.routeId !== routeFilter) continue;

      let effectiveDepSec = null;
      if (todayServices.has(dep.serviceId)) {
        effectiveDepSec = dep.depSec;
      } else if (
        nowSec < 18000 &&
        dep.depSec >= 86400 &&
        yesterdayServices.has(dep.serviceId)
      ) {
        effectiveDepSec = dep.depSec - 86400;
      } else {
        continue;
      }

      // Skip final alighting stop (bus terminates here and doesn't board)
      const tripSts = this.tripStopTimes.get(dep.tripId);
      if (tripSts && tripSts.length > 1 && tripSts[tripSts.length - 1].seq === dep.seq) {
        continue;
      }

      const liveVehicle = liveByTrip.get(dep.tripId);
      let realtime = false;
      let delaySec = 0;
      let estimatedSec = effectiveDepSec;

      if (liveVehicle) {
        // If bus already passed this stop sequence, skip it
        if (
          liveVehicle.currentStopSequence != null &&
          liveVehicle.currentStopSequence > dep.seq
        ) {
          continue;
        }
        const estDelay = this.estimateTripDelaySeconds(liveVehicle);
        if (estDelay !== null) {
          realtime = true;
          delaySec = estDelay;
          estimatedSec = effectiveDepSec + delaySec;
        }
      }

      const minutesUntil = Math.round((estimatedSec - nowSec) / 60);
      // Include departures from 1 min ago up to 6 hours ahead
      if (minutesUntil < -1 || minutesUntil > 360) continue;

      const route = this.routes.get(dep.routeId);
      upcoming.push({
        tripId: dep.tripId,
        routeId: dep.routeId,
        routeShortName: route?.shortName || dep.routeId,
        headsign: dep.headsign || route?.longName || "",
        scheduledTime: formatSecondsHHMM(effectiveDepSec),
        estimatedTime: formatSecondsHHMM(estimatedSec),
        minutesUntil: Math.max(0, minutesUntil),
        realtime,
        delayMinutes: Math.round(delaySec / 60),
        vehicleId: liveVehicle?.vehicleId || null,
        sortSec: estimatedSec,
      });
    }

    upcoming.sort((a, b) => a.sortSec - b.sortSec);

    // Group by routeShortName (matching Jouko screenshot #2!)
    const groupedMap = new Map();
    for (const item of upcoming) {
      if (!groupedMap.has(item.routeId)) {
        groupedMap.set(item.routeId, {
          routeId: item.routeId,
          routeShortName: item.routeShortName,
          headsign: item.headsign,
          departures: [],
        });
      }
      const grp = groupedMap.get(item.routeId);
      if (grp.departures.length < limitPerRoute) {
        grp.departures.push(item);
      }
    }

    const byRoute = [...groupedMap.values()].sort((a, b) =>
      naturalRouteSort({ shortName: a.routeShortName }, { shortName: b.routeShortName })
    );

    return {
      stop: {
        id: stop.id,
        code: stop.code,
        name: stop.name,
        lat: stop.lat,
        lon: stop.lon,
      },
      generatedAt: now.toISOString(),
      byRoute,
      chronological: upcoming.slice(0, 12),
    };
  }
}

module.exports = { GtfsStore };
