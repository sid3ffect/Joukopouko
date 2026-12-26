// Multi-city client-side GTFS schedule engine (deduplicated sharded stop buckets + vehicle upcoming stops timeline).
// Zero backend required — works 100% statically on GitHub Pages / Cloudflare Pages.
(function (root) {
  const TIMEZONE = "Europe/Helsinki";
  const WEEKDAY_BIT = {
    Mon: 1,
    Tue: 2,
    Wed: 4,
    Thu: 8,
    Fri: 16,
    Sat: 32,
    Sun: 64,
  };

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
    return {
      yyyymmdd: `${parts.year}${parts.month}${parts.day}`,
      weekdayBit: WEEKDAY_BIT[parts.weekday] || 1,
      secondsSinceMidnight: hour * 3600 + minute * 60 + second,
    };
  }

  function formatSecondsHHMM(sec) {
    const normalized = ((sec % 86400) + 86400) % 86400;
    const h = Math.floor(normalized / 3600);
    const m = Math.floor((normalized % 3600) / 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function naturalRouteSort(a, b) {
    const re = /^(\d+)([A-Za-z]*)$/;
    const ma = re.exec(a.routeShortName || "");
    const mb = re.exec(b.routeShortName || "");
    if (ma && mb) {
      const diff = parseInt(ma[1], 10) - parseInt(mb[1], 10);
      if (diff !== 0) return diff;
      return ma[2].localeCompare(mb[2], "fi");
    }
    if (ma) return -1;
    if (mb) return 1;
    return (a.routeShortName || "").localeCompare(b.routeShortName || "", "fi");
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

  function hashStopBucket(stopId, bucketCount) {
    const s = String(stopId);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % bucketCount;
  }

  const MAX_BUCKET_CACHE = 48;

  class ScheduleEngine {
    constructor() {
      this.cityId = null;
      this.calendarsData = null;
      this.calendarsPromise = null;
      this.bucketCache = new Map();
      this.tripTimings = new Map(); // tripId -> [stopId, seq, depSec, ...]
    }

    setCity(cityId) {
      if (this.cityId === cityId) return;
      this.cityId = cityId;
      this.calendarsData = null;
      this.calendarsPromise = null;
      this.bucketCache.clear();
      this.tripTimings.clear();
    }

    _cacheBucket(cacheKey, bucketObj) {
      if (this.bucketCache.has(cacheKey)) {
        this.bucketCache.delete(cacheKey);
      }
      this.bucketCache.set(cacheKey, bucketObj);
      while (this.bucketCache.size > MAX_BUCKET_CACHE) {
        const oldestKey = this.bucketCache.keys().next().value;
        this.bucketCache.delete(oldestKey);
      }
    }

    registerRouteTrips(tripsObj) {
      if (!tripsObj) return;
      for (const [tripId, flat] of Object.entries(tripsObj)) {
        this.tripTimings.set(tripId, flat);
      }
    }

    async ensureCalendarsLoaded(cityId) {
      if (this.cityId !== cityId) this.setCity(cityId);
      if (this.calendarsData) return true;
      if (this.calendarsPromise) return this.calendarsPromise;

      const targetCity = cityId;
      this.calendarsPromise = fetch(`./data/${encodeURIComponent(targetCity)}/calendars.json`)
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((json) => {
          if (this.cityId === targetCity) {
            this.calendarsData = json;
            return true;
          }
          return false;
        })
        .catch((err) => {
          if (this.cityId === targetCity) {
            this.calendarsPromise = null;
          }
          console.warn("[ScheduleEngine] calendars load failed:", err);
          return false;
        });

      return this.calendarsPromise;
    }

    async loadStopBucket(cityId, stopId) {
      const ok = await this.ensureCalendarsLoaded(cityId);
      if (!ok || !this.calendarsData || this.cityId !== cityId) return null;
      const bucketCount = this.calendarsData.bucketCount || 128;
      const bIdx = hashStopBucket(stopId, bucketCount);
      const cacheKey = `${cityId}:${bIdx}`;

      let bucketObj = this.bucketCache.get(cacheKey);
      if (bucketObj) {
        // Refresh LRU position on hit
        this._cacheBucket(cacheKey, bucketObj);
      } else {
        try {
          const res = await fetch(`./data/${encodeURIComponent(cityId)}/stop-buckets/${bIdx}.json`);
          if (!res.ok) return null;
          bucketObj = await res.json();
          if (this.cityId !== cityId) return null;
          this._cacheBucket(cacheKey, bucketObj);
        } catch {
          return null;
        }
      }

      // Supports deduplicated { t, s } format (and legacy flat map)
      if (bucketObj && bucketObj.t && bucketObj.s) {
        const rows = bucketObj.s[stopId] || [];
        return { tripIds: bucketObj.t, rows };
      }
      return { tripIds: null, rows: (bucketObj && bucketObj[stopId]) || [] };
    }

    getActiveServiceSet(dateInfo) {
      const active = new Set();
      if (!this.calendarsData) return active;
      const { calendars, calendarDates } = this.calendarsData;
      const { yyyymmdd, weekdayBit } = dateInfo;

      for (let i = 0; i < calendars.length; i++) {
        const cal = calendars[i];
        if (cal && yyyymmdd >= cal[1] && yyyymmdd <= cal[2] && (cal[0] & weekdayBit) !== 0) {
          active.add(i);
        }
      }
      for (const [sIdxStr, exMap] of Object.entries(calendarDates || {})) {
        const sIdx = parseInt(sIdxStr, 10);
        const ex = exMap[yyyymmdd];
        if (ex === 1) active.add(sIdx);
        else if (ex === 2) active.delete(sIdx);
      }
      return active;
    }

    estimateTripDelaySeconds(vehicle, stopsById) {
      if (!vehicle || !vehicle.tripId) return null;
      const flat = this.tripTimings.get(vehicle.tripId);
      if (!flat || flat.length === 0) return null;

      let matchOffset = -1;
      if (vehicle.currentStopSequence != null) {
        for (let i = 0; i < flat.length; i += 3) {
          if (flat[i + 1] === vehicle.currentStopSequence) {
            matchOffset = i;
            break;
          }
        }
      }
      if (matchOffset === -1 && vehicle.stopId) {
        for (let i = 0; i < flat.length; i += 3) {
          if (flat[i] === vehicle.stopId) {
            matchOffset = i;
            break;
          }
        }
      }
      if (matchOffset === -1) return null;

      const nowInfo = getHelsinkiDateInfo(
        vehicle.timestamp ? new Date(vehicle.timestamp * 1000) : new Date()
      );
      let nowSec = nowInfo.secondsSinceMidnight;
      const curDepSec = flat[matchOffset + 2];
      if (curDepSec >= 86400 && nowSec < 18000) nowSec += 86400;

      let expectedSec = curDepSec;
      if (vehicle.currentStatus === "IN_TRANSIT_TO" && matchOffset >= 3) {
        const prevStopId = flat[matchOffset - 3];
        const nextStopId = flat[matchOffset];
        const prevStop = stopsById.get(prevStopId);
        const nextStop = stopsById.get(nextStopId);
        const prevDepSec = flat[matchOffset - 1];
        if (prevStop && nextStop) {
          const dPrev = haversineMeters(vehicle.lat, vehicle.lon, prevStop.lat, prevStop.lon);
          const dNext = haversineMeters(vehicle.lat, vehicle.lon, nextStop.lat, nextStop.lon);
          const ratio = dPrev + dNext > 1 ? dPrev / (dPrev + dNext) : 0.5;
          expectedSec = prevDepSec + ratio * (curDepSec - prevDepSec);
        }
      }

      const delay = Math.round(nowSec - expectedSec);
      if (Math.abs(delay) > 2100) return null;
      return delay;
    }

    // Upcoming stops timeline for a live bus card (#10)
    getVehicleUpcomingStops(vehicle, stopsById, limit = 5) {
      if (!vehicle || !vehicle.tripId) return [];
      const flat = this.tripTimings.get(vehicle.tripId);
      if (!flat || flat.length === 0) return [];

      let startOffset = -1;
      if (vehicle.currentStopSequence != null) {
        for (let i = 0; i < flat.length; i += 3) {
          if (flat[i + 1] >= vehicle.currentStopSequence) {
            startOffset = i;
            break;
          }
        }
      }
      if (startOffset === -1 && vehicle.stopId) {
        for (let i = 0; i < flat.length; i += 3) {
          if (flat[i] === vehicle.stopId) {
            startOffset = i;
            break;
          }
        }
      }
      if (startOffset === -1) return [];

      const delaySec = this.estimateTripDelaySeconds(vehicle, stopsById) || 0;
      const nowInfo = getHelsinkiDateInfo(new Date());
      let nowSec = nowInfo.secondsSinceMidnight;
      if (flat[startOffset + 2] >= 86400 && nowSec < 18000) nowSec += 86400;

      const out = [];
      for (let i = startOffset; i < flat.length && out.length < limit; i += 3) {
        const stopId = flat[i];
        const seq = flat[i + 1];
        const schedSec = flat[i + 2];
        const estSec = schedSec + delaySec;
        const stopObj = stopsById.get(stopId);
        const mins = Math.max(0, Math.round((estSec - nowSec) / 60));
        out.push({
          stopId,
          stopName: stopObj ? stopObj.name : stopId,
          seq,
          minutesUntil: mins,
          estimatedTime: formatSecondsHHMM(estSec),
          scheduledTime: formatSecondsHHMM(schedSec),
          isTerminus: i === flat.length - 3,
          isNext: i === startOffset,
        });
      }
      return out;
    }

    async getStopDepartures(
      cityId,
      stopId,
      liveVehiclesMap,
      routesById,
      stopsById,
      limitPerRoute = 5,
      routeFilter = null
    ) {
      const stop = stopsById.get(stopId);
      if (!stop) return null;

      const bucketData = await this.loadStopBucket(cityId, stopId);
      if (!bucketData || !this.calendarsData) return null;

      const { tripIds, rows } = bucketData;
      const now = new Date();
      const todayInfo = getHelsinkiDateInfo(now);
      const yesterdayInfo = getHelsinkiDateInfo(new Date(now.getTime() - 86400 * 1000));
      const todayServices = this.getActiveServiceSet(todayInfo);
      const yesterdayServices = this.getActiveServiceSet(yesterdayInfo);

      const liveByTrip = new Map();
      if (liveVehiclesMap) {
        for (const v of liveVehiclesMap.values()) {
          if (v.tripId) liveByTrip.set(v.tripId, v);
        }
      }

      const nowSec = todayInfo.secondsSinceMidnight;
      const upcoming = [];

      for (const tuple of rows) {
        const [rawTripRef, routeIdx, serviceIdx, headsignIdx, seq, depSec] = tuple;
        const tripId = tripIds ? tripIds[rawTripRef] : rawTripRef;
        const routeId = this.calendarsData.routeIds[routeIdx];
        if (routeFilter && routeId !== routeFilter) continue;

        let effectiveDepSec = null;
        if (todayServices.has(serviceIdx)) {
          effectiveDepSec = depSec;
        } else if (nowSec < 18000 && depSec >= 86400 && yesterdayServices.has(serviceIdx)) {
          effectiveDepSec = depSec - 86400;
        } else {
          continue;
        }

        const liveVehicle = liveByTrip.get(tripId);
        let realtime = false;
        let delaySec = 0;
        let estimatedSec = effectiveDepSec;

        if (liveVehicle) {
          if (liveVehicle.currentStopSequence != null && liveVehicle.currentStopSequence > seq) {
            continue;
          }
          realtime = true;
          const estDelay = this.estimateTripDelaySeconds(liveVehicle, stopsById);
          if (estDelay !== null) {
            delaySec = estDelay;
            estimatedSec = effectiveDepSec + delaySec;
          }
        }

        const minutesUntil = Math.round((estimatedSec - nowSec) / 60);
        if (minutesUntil < -1 || minutesUntil > 360) continue;

        const route = routesById.get(routeId);
        const headsign = this.calendarsData.headsigns[headsignIdx] || route?.longName || "";

        upcoming.push({
          tripId,
          routeId,
          routeShortName: route?.shortName || routeId,
          headsign,
          scheduledTime: formatSecondsHHMM(effectiveDepSec),
          estimatedTime: formatSecondsHHMM(estimatedSec),
          minutesUntil: Math.max(0, minutesUntil),
          realtime,
          delayMinutes: Math.round(delaySec / 60),
          sortSec: estimatedSec,
        });
      }

      upcoming.sort((a, b) => a.sortSec - b.sortSec);

      const grouped = new Map();
      for (const item of upcoming) {
        let grp = grouped.get(item.routeId);
        if (!grp) {
          grp = {
            routeId: item.routeId,
            routeShortName: item.routeShortName,
            headsign: item.headsign,
            departures: [],
          };
          grouped.set(item.routeId, grp);
        }
        if (grp.departures.length < limitPerRoute) {
          grp.departures.push(item);
        }
      }

      const byRoute = [...grouped.values()].sort(naturalRouteSort);
      return { stop, byRoute, next: upcoming[0] || null };
    }
  }

  root.ScheduleEngine = ScheduleEngine;
  root.haversineMeters = haversineMeters;
})(typeof window !== "undefined" ? window : globalThis);
