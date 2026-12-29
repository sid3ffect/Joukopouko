// Digitransit v2 GraphQL (Service Alerts + Door-to-Door Routing) & Geocoding v1 client
// Works 100% client-side from GitHub Pages (CORS: *) or via an optional custom proxy URL.
(function (root) {
  const DEFAULT_API_KEY = "3d0fed71ad8b4c7ea2bd8adfbd0b5055";
  const DEFAULT_BASE_URL = "https://api.digitransit.fi";

  function getApiKey() {
    return DEFAULT_API_KEY;
  }

  function setApiKey() {
    // API key UI removed; default subscription key is used automatically.
  }

  function stripFeedPrefix(gtfsId) {
    if (!gtfsId) return "";
    const idx = String(gtfsId).indexOf(":");
    return idx >= 0 ? String(gtfsId).slice(idx + 1) : String(gtfsId);
  }

  // Google Encoded Polyline decoder -> MapLibre [lon, lat] coordinates
  function decodePolyline(encoded) {
    if (!encoded) return [];
    const coords = [];
    let index = 0;
    let lat = 0;
    let lon = 0;
    while (index < encoded.length) {
      let b;
      let shift = 0;
      let result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      lat += result & 1 ? ~(result >> 1) : result >> 1;

      shift = 0;
      result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      lon += result & 1 ? ~(result >> 1) : result >> 1;

      coords.push([lon / 1e5, lat / 1e5]);
    }
    return coords;
  }

  function pickFinnish(translations, fallback) {
    if (Array.isArray(translations) && translations.length > 0) {
      const fi = translations.find((t) => t.language === "fi" && t.text);
      if (fi) return fi.text.trim();
      const any = translations.find((t) => t.text);
      if (any) return any.text.trim();
    }
    return (fallback || "").trim();
  }

  async function graphqlQuery(query, variables = null) {
    const key = getApiKey();
    const headers = { "Content-Type": "application/json" };
    if (key) headers["digitransit-subscription-key"] = key;

    const body = variables ? { query, variables } : { query };
    let res;
    try {
      res = await fetch(`${DEFAULT_BASE_URL}/routing/v2/finland/gtfs/v1`, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      });
    } catch {
      throw new Error("Reittipalveluun ei saatu yhteyttä. Tarkista verkkoyhteys.");
    }
    if (!res.ok) {
      if (res.status === 429) {
        throw new Error("Reittipalvelussa on juuri nyt ruuhkaa. Yritä hetken kuluttua uudelleen.");
      }
      if (res.status >= 500) {
        throw new Error("Reittipalvelu ei ole juuri nyt käytettävissä. Yritä hetken kuluttua uudelleen.");
      }
      throw new Error("Reittipalveluun ei saatu yhteyttä.");
    }
    const json = await res.json();
    if (json.errors && json.errors.length && !json.data) {
      throw new Error("Reittitietojen haku ei onnistunut. Yritä hetken kuluttua uudelleen.");
    }
    return json.data || {};
  }

  const ALERTS_QUERY = `
    query CityAlerts($feeds: [String!]) {
      alerts(feeds: $feeds) {
        alertHeaderText
        alertDescriptionText
        alertSeverityLevel
        alertEffect
        effectiveStartDate
        effectiveEndDate
        feed
        alertHeaderTextTranslations { text language }
        alertDescriptionTextTranslations { text language }
        entities {
          __typename
          ... on Route { gtfsId shortName }
          ... on Stop { gtfsId name code lat lon }
        }
      }
    }
  `;

  async function fetchCityAlerts(feedIds) {
    const feeds = (feedIds || []).filter(Boolean);
    if (feeds.length === 0) {
      return {
        list: [],
        byRouteId: new Map(),
        byRouteShortName: new Map(),
        byStopId: new Map(),
        cityWide: [],
      };
    }

    const data = await graphqlQuery(ALERTS_QUERY, { feeds });
    const rawAlerts = data.alerts || [];
    const nowSec = Math.floor(Date.now() / 1000);
    const seen = new Set();
    const list = [];
    const byRouteId = new Map();
    const byRouteShortName = new Map();
    const byStopId = new Map();
    const cityWide = [];

    for (const a of rawAlerts) {
      if (a.effectiveEndDate && a.effectiveEndDate < nowSec - 300) continue;
      if (a.effectiveStartDate && a.effectiveStartDate > nowSec + 86400 * 3) continue;

      const header = pickFinnish(a.alertHeaderTextTranslations, a.alertHeaderText);
      const description = pickFinnish(a.alertDescriptionTextTranslations, a.alertDescriptionText);
      if (!header && !description) continue;

      const dedupKey = `${a.feed}|${header}|${description.slice(0, 80)}`;
      if (seen.has(dedupKey)) continue;
      seen.add(dedupKey);

      const routes = [];
      const stops = [];
      for (const ent of a.entities || []) {
        if (ent.__typename === "Route") {
          const rid = stripFeedPrefix(ent.gtfsId);
          routes.push({ id: rid, shortName: ent.shortName || rid });
        } else if (ent.__typename === "Stop") {
          const sid = stripFeedPrefix(ent.gtfsId);
          stops.push({
            id: sid,
            name: ent.name || sid,
            code: ent.code || "",
            lat: typeof ent.lat === "number" ? ent.lat : null,
            lon: typeof ent.lon === "number" ? ent.lon : null,
          });
        }
      }

      const item = {
        id: "al_" + list.length,
        header: header || description.slice(0, 70),
        description: description && description !== header ? description : "",
        severity: a.alertSeverityLevel || "INFO",
        effect: a.alertEffect || "OTHER_EFFECT",
        feed: a.feed || "",
        startSec: a.effectiveStartDate || null,
        endSec: a.effectiveEndDate || null,
        isUpcoming: Boolean(a.effectiveStartDate && a.effectiveStartDate > nowSec + 600),
        routes,
        stops,
        isCityWide: routes.length === 0 && stops.length === 0,
      };
      list.push(item);

      if (item.isCityWide) cityWide.push(item);

      for (const r of routes) {
        if (!byRouteId.has(r.id)) byRouteId.set(r.id, []);
        byRouteId.get(r.id).push(item);
        if (r.shortName) {
          const k = String(r.shortName).toUpperCase();
          if (!byRouteShortName.has(k)) byRouteShortName.set(k, []);
          byRouteShortName.get(k).push(item);
        }
      }

      for (const s of stops) {
        if (!byStopId.has(s.id)) byStopId.set(s.id, []);
        byStopId.get(s.id).push(item);
      }
    }

    // Active alerts first, severe/no-service before info
    const rank = (x) => {
      let score = x.isUpcoming ? 10 : 0;
      if (x.effect === "NO_SERVICE" || x.severity === "SEVERE") score -= 3;
      else if (x.effect === "DETOUR" || x.effect === "SIGNIFICANT_DELAYS" || x.severity === "WARNING") score -= 2;
      return score;
    };
    list.sort((a, b) => rank(a) - rank(b));

    return { list, byRouteId, byRouteShortName, byStopId, cityWide };
  }

  async function geocodeAutocomplete(query, focusLat, focusLon, size = 6) {
    const q = (query || "").trim();
    if (q.length < 2) return [];
    const params = new URLSearchParams({
      text: q,
      size: String(size),
      lang: "fi",
    });
    if (typeof focusLat === "number" && typeof focusLon === "number") {
      params.set("focus.point.lat", String(focusLat));
      params.set("focus.point.lon", String(focusLon));
    }
    const headers = {};
    const key = getApiKey();
    if (key) headers["digitransit-subscription-key"] = key;

    let res;
    try {
      res = await fetch(`${DEFAULT_BASE_URL}/geocoding/v1/autocomplete?${params.toString()}`, { headers });
    } catch {
      throw new Error("Osoitehakuun ei saatu yhteyttä. Tarkista verkkoyhteys.");
    }
    if (!res.ok) {
      if (res.status === 429) {
        throw new Error("Osoitehaussa on juuri nyt ruuhkaa. Yritä hetken kuluttua uudelleen.");
      }
      throw new Error("Osoitehakuun ei saatu yhteyttä.");
    }
    const data = await res.json();
    return (data.features || [])
      .filter((f) => f.geometry && Array.isArray(f.geometry.coordinates))
      .map((f) => {
        const p = f.properties || {};
        const title = p.name || p.label || q;
        const subParts = [p.neighbourhood, p.localadmin || p.locality].filter(
          (x) => x && x.toLowerCase() !== title.toLowerCase()
        );
        return {
          title,
          subtitle: subParts.join(", ") || p.label || "",
          fullAddress: p.label || title,
          lon: f.geometry.coordinates[0],
          lat: f.geometry.coordinates[1],
          layer: p.layer || "",
        };
      });
  }

  const PLAN_QUERY = `
    query PlanTrip(
      $fromLat: CoordinateValue!
      $fromLon: CoordinateValue!
      $toLat: CoordinateValue!
      $toLon: CoordinateValue!
      $dateTime: PlanDateTimeInput
      $first: Int
      $last: Int
      $after: String
      $before: String
    ) {
      planConnection(
        origin: { location: { coordinate: { latitude: $fromLat, longitude: $fromLon } } }
        destination: { location: { coordinate: { latitude: $toLat, longitude: $toLon } } }
        dateTime: $dateTime
        first: $first
        last: $last
        after: $after
        before: $before
      ) {
        pageInfo {
          startCursor
          endCursor
          hasNextPage
          hasPreviousPage
        }
        edges {
          node {
            start
            end
            duration
            walkDistance
            legs {
              mode
              realTime
              start {
                scheduledTime
                estimated { time delay }
              }
              end {
                scheduledTime
                estimated { time delay }
              }
              duration
              distance
              from {
                name
                lat
                lon
                stop { gtfsId code }
              }
              to {
                name
                lat
                lon
                stop { gtfsId code }
              }
              route {
                gtfsId
                shortName
                mode
              }
              trip {
                tripHeadsign
              }
              alerts {
                alertHeaderText
                alertHeaderTextTranslations { text language }
              }
              legGeometry {
                points
              }
            }
          }
        }
      }
    }
  `;

  function parseLegTimeMs(timeObj) {
    if (!timeObj) return { effectiveMs: 0, scheduledMs: 0, delayMin: 0 };
    const schedMs = timeObj.scheduledTime ? Date.parse(timeObj.scheduledTime) : 0;
    const estMs = timeObj.estimated?.time ? Date.parse(timeObj.estimated.time) : schedMs;
    const delayMin = schedMs && estMs ? Math.round((estMs - schedMs) / 60000) : 0;
    return { effectiveMs: estMs || schedMs, scheduledMs: schedMs || estMs, delayMin };
  }

  async function planDoorToDoor({
    fromLat,
    fromLon,
    toLat,
    toLon,
    mode = "now",
    isoTime = null,
    first = 6,
    last = null,
    after = null,
    before = null,
  }) {
    const dt =
      mode === "arrive" && isoTime
        ? { latestArrival: isoTime }
        : { earliestDeparture: isoTime || new Date().toISOString() };

    const vars = { fromLat, fromLon, toLat, toLon };
    if (after) {
      vars.after = after;
      vars.first = first || 6;
    } else if (before) {
      vars.before = before;
      vars.last = last || first || 5;
    } else {
      vars.dateTime = dt;
      vars.first = first || 6;
    }

    const data = await graphqlQuery(PLAN_QUERY, vars);

    const conn = data.planConnection || {};
    const rawPageInfo = conn.pageInfo || {};
    const pageInfo = {
      startCursor: rawPageInfo.startCursor || null,
      endCursor: rawPageInfo.endCursor || null,
      hasNextPage: Boolean(rawPageInfo.hasNextPage && rawPageInfo.endCursor),
      hasPreviousPage: Boolean(rawPageInfo.hasPreviousPage && rawPageInfo.startCursor),
    };
    const edges = conn.edges || [];
    const itineraries = edges.map((edge, idx) => {
      const n = edge.node;
      const legs = (n.legs || []).map((leg) => {
        const s = parseLegTimeMs(leg.start);
        const e = parseLegTimeMs(leg.end);
        const legAlerts = (leg.alerts || [])
          .map((al) => pickFinnish(al.alertHeaderTextTranslations, al.alertHeaderText))
          .filter(Boolean);
        return {
          mode: leg.mode,
          realTime: Boolean(leg.realTime),
          startMs: s.effectiveMs,
          scheduledStartMs: s.scheduledMs,
          startDelayMin: s.delayMin,
          endMs: e.effectiveMs,
          scheduledEndMs: e.scheduledMs,
          endDelayMin: e.delayMin,
          durationMin: Math.max(1, Math.round((leg.duration || 0) / 60)),
          durationSec: Math.round(leg.duration || 0),
          distanceM: Math.round(leg.distance || 0),
          from: {
            name: leg.from?.name || "",
            lat: leg.from?.lat,
            lon: leg.from?.lon,
            stopId: stripFeedPrefix(leg.from?.stop?.gtfsId),
            code: leg.from?.stop?.code || "",
          },
          to: {
            name: leg.to?.name || "",
            lat: leg.to?.lat,
            lon: leg.to?.lon,
            stopId: stripFeedPrefix(leg.to?.stop?.gtfsId),
            code: leg.to?.stop?.code || "",
          },
          routeId: stripFeedPrefix(leg.route?.gtfsId),
          routeShortName: leg.route?.shortName || "",
          routeMode: leg.route?.mode || leg.mode,
          headsign: leg.trip?.tripHeadsign || "",
          alerts: [...new Set(legAlerts)],
          coords: decodePolyline(leg.legGeometry?.points),
        };
      });

      // Analyze live transfer buffers between consecutive transit legs
      const transfers = [];
      const transitIndices = [];
      legs.forEach((l, i) => {
        if (l.mode !== "WALK") transitIndices.push(i);
      });
      for (let t = 0; t < transitIndices.length - 1; t++) {
        const prevIdx = transitIndices[t];
        const nextIdx = transitIndices[t + 1];
        const prevLeg = legs[prevIdx];
        const nextLeg = legs[nextIdx];
        let walkSec = 0;
        for (let k = prevIdx + 1; k < nextIdx; k++) {
          if (legs[k].mode === "WALK") walkSec += legs[k].durationSec;
        }
        const rawGapSec = Math.round((nextLeg.startMs - prevLeg.endMs) / 1000);
        const spareSec = rawGapSec - walkSec;
        const gapMin = Math.round(rawGapSec / 60);
        const spareMin = Math.floor(spareSec / 60);
        const status = spareMin >= 3 ? "ok" : spareMin >= 1 ? "tight" : "risk";
        const delayedImpact = prevLeg.endDelayMin >= 2 || nextLeg.startDelayMin <= -2;

        transfers.push({
          afterLegIndex: prevIdx,
          beforeLegIndex: nextIdx,
          stopName: prevLeg.to.name || nextLeg.from.name,
          nextRoute: nextLeg.routeShortName,
          nextHeadsign: nextLeg.headsign,
          gapMin,
          walkMin: Math.round(walkSec / 60),
          spareMin,
          status,
          delayedImpact,
          realtime: prevLeg.realTime || nextLeg.realTime,
        });
      }

      let worstTransferStatus = null;
      if (transfers.some((tr) => tr.status === "risk")) worstTransferStatus = "risk";
      else if (transfers.some((tr) => tr.status === "tight")) worstTransferStatus = "tight";
      else if (transfers.length > 0) worstTransferStatus = "ok";

      const startMs = legs[0]?.startMs || Date.parse(n.start);
      const endMs = legs[legs.length - 1]?.endMs || Date.parse(n.end);

      return {
        id: `it_${startMs}_${idx}`,
        startMs,
        endMs,
        durationMin: Math.max(1, Math.round((endMs - startMs) / 60000) || Math.round((n.duration || 0) / 60)),
        walkMeters: Math.round(n.walkDistance || 0),
        hasRealtime: legs.some((l) => l.realTime),
        alertsCount: legs.reduce((acc, l) => acc + l.alerts.length, 0),
        legs,
        transfers,
        worstTransferStatus,
      };
    });

    return { itineraries, pageInfo };
  }

  root.DigitransitApi = {
    DEFAULT_API_KEY,
    DEFAULT_BASE_URL,
    getApiKey,
    setApiKey,
    decodePolyline,
    fetchCityAlerts,
    geocodeAutocomplete,
    planDoorToDoor,
  };
})(typeof window !== "undefined" ? window : globalThis);
