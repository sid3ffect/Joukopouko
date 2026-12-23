// Client-side GTFS schedule engine for 100% static PWA hosting (GitHub Pages / Cloudflare Pages).
// Computes upcoming departures and live GPS-based delay estimates in Europe/Helsinki time.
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

  class ScheduleEngine {
    constructor() {
      this.loaded = false;
      this.loadingPromise = null;
      this.data = null;
      this.stopIdxById = new Map();
      this.stopDepsIndex = new Map(); // stopIdx -> [{ tripId, routeIdx, serviceIdx, headsignIdx, seq, depSec, isLast }]
    }

    async ensureLoaded(url = "./data/schedules.json") {
      if (this.loaded) return true;
      if (this.loadingPromise) return this.loadingPromise;

      this.loadingPromise = fetch(url)
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((json) => {
          this.data = json;
          this.stopIdxById.clear();
          json.stopIds.forEach((id, idx) => this.stopIdxById.set(id, idx));

          this.stopDepsIndex.clear();
          for (const [tripId, tuple] of Object.entries(json.trips)) {
            const [routeIdx, serviceIdx, , headsignIdx, flat] = tuple;
            const totalStops = flat.length / 3;
            for (let i = 0; i < flat.length; i += 3) {
              const stopIdx = flat[i];
              const seq = flat[i + 1];
              const depSec = flat[i + 2];
              const isLast = totalStops > 1 && i === flat.length - 3;
              if (isLast) continue; // skip final alighting-only stop
              let list = this.stopDepsIndex.get(stopIdx);
              if (!list) {
                list = [];
                this.stopDepsIndex.set(stopIdx, list);
              }
              list.push({ tripId, routeIdx, serviceIdx, headsignIdx, seq, depSec });
            }
          }
          this.loaded = true;
          return true;
        })
        .catch((err) => {
          this.loadingPromise = null;
          console.warn("[ScheduleEngine] Load failed:", err);
          return false;
        });

      return this.loadingPromise;
    }

    getActiveServiceSet(dateInfo) {
      const active = new Set();
      const { calendars, calendarDates } = this.data;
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
      if (!this.loaded || !vehicle || !vehicle.tripId) return null;
      const tuple = this.data.trips[vehicle.tripId];
      if (!tuple) return null;
      const flat = tuple[4];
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
        const targetStopIdx = this.stopIdxById.get(vehicle.stopId);
        if (targetStopIdx !== undefined) {
          for (let i = 0; i < flat.length; i += 3) {
            if (flat[i] === targetStopIdx) {
              matchOffset = i;
              break;
            }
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
        const prevStopId = this.data.stopIds[flat[matchOffset - 3]];
        const nextStopId = this.data.stopIds[flat[matchOffset]];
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

    getStopDepartures(stopId, liveVehiclesMap, routesById, stopsById, limitPerRoute = 5) {
      if (!this.loaded) return null;
      const stop = stopsById.get(stopId);
      const stopIdx = this.stopIdxById.get(stopId);
      if (!stop || stopIdx === undefined) return null;

      const deps = this.stopDepsIndex.get(stopIdx) || [];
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

      for (const dep of deps) {
        let effectiveDepSec = null;
        if (todayServices.has(dep.serviceIdx)) {
          effectiveDepSec = dep.depSec;
        } else if (nowSec < 18000 && dep.depSec >= 86400 && yesterdayServices.has(dep.serviceIdx)) {
          effectiveDepSec = dep.depSec - 86400;
        } else {
          continue;
        }

        const liveVehicle = liveByTrip.get(dep.tripId);
        let realtime = false;
        let delaySec = 0;
        let estimatedSec = effectiveDepSec;

        if (liveVehicle) {
          if (
            liveVehicle.currentStopSequence != null &&
            liveVehicle.currentStopSequence > dep.seq
          ) {
            continue;
          }
          const estDelay = this.estimateTripDelaySeconds(liveVehicle, stopsById);
          if (estDelay !== null) {
            realtime = true;
            delaySec = estDelay;
            estimatedSec = effectiveDepSec + delaySec;
          }
        }

        const minutesUntil = Math.round((estimatedSec - nowSec) / 60);
        if (minutesUntil < -1 || minutesUntil > 360) continue;

        const routeId = this.data.routeIds[dep.routeIdx];
        const route = routesById.get(routeId);
        const headsign = this.data.headsigns[dep.headsignIdx] || route?.longName || "";

        upcoming.push({
          tripId: dep.tripId,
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
      return {
        stop,
        byRoute,
      };
    }
  }

  root.ScheduleEngine = ScheduleEngine;
})(typeof window !== "undefined" ? window : globalThis);
