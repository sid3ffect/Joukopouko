const DEFAULT_CITIES = [
  {
    id: "lappeenranta",
    name: "Lappeenranta",
    brandSubtitle: "Lappeenrannan seudun joukkoliikenne",
    authorityName: "Jouko",
    mqttTopic: "/gtfsrt/vp/Lappeenranta/#",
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
    mqttTopic: "/gtfsrt/vp/Lahti/#",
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
    mqttTopic: "/gtfsrt/vp/LINKKI/#",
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
    mqttTopic: "/gtfsrt/vp/tampere/#",
    center: [23.761, 61.4978],
    zoom: 12.4,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Keskustori, Hervanta, Sorin aukio)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 3, Hervanta)...",
    addressPlaceholder: "Kirjoita osoite (esim. Hämeenkatu 10)...",
  },
];

const CITY_STORAGE_KEY = "jouko_selected_city";
const ROUTE_PLACES_STORAGE_KEY = "jouko_route_places_v1";
const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/bright";
const MQTT_WSS_URL = "wss://mqtt.digitransit.fi:443/";
const STALE_VEHICLE_MS = 90 * 1000;
const GLIDE_DURATION_MS = 850;

const scheduleEngine = new window.ScheduleEngine();

function getSavedCityId() {
  try {
    return localStorage.getItem(CITY_STORAGE_KEY) || "lappeenranta";
  } catch {
    return "lappeenranta";
  }
}

function saveCityId(cityId) {
  try {
    localStorage.setItem(CITY_STORAGE_KEY, cityId);
  } catch {
    // Ignore private-mode storage errors
  }
}

function loadRoutePlacesStore() {
  try {
    const raw = localStorage.getItem(ROUTE_PLACES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persistRoutePlacesStore(store) {
  try {
    localStorage.setItem(ROUTE_PLACES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore private-mode storage errors
  }
}

const initialCityObj =
  DEFAULT_CITIES.find((c) => c.id === getSavedCityId()) || DEFAULT_CITIES[0];

const state = {
  cities: [...DEFAULT_CITIES],
  currentCity: initialCityObj,
  routes: [],
  routesById: new Map(),
  routesByShortName: new Map(),
  routeDetailsCache: new Map(), // `${cityId}:${routeId}` -> details
  stops: [],
  stopsById: new Map(),
  vehicles: new Map(),
  selectedRouteId: null,
  selectedRouteDetails: null,
  selectedDirection: "all", // "all" | 0 | 1
  selectedVehicleId: null,
  followingVehicleId: null,
  selectedStopId: null,
  showAllStops: true,
  onlyActiveRoutes: false,
  routePlaces: loadRoutePlacesStore(), // `${cityId}:${routeId}` -> [{ id, label, address, lat, lon }]
  activePlaceId: null,
  userPos: null,
  mqttConnected: false,
  subscribedTopic: null,
  mapLoaded: false,
  cityLoadSeq: 0,
};

const els = {
  menuBtn: document.getElementById("menuBtn"),
  menuOverlay: document.getElementById("menuOverlay"),
  closeMenuBtn: document.getElementById("closeMenuBtn"),
  cityList: document.getElementById("cityList"),
  brandBtn: document.getElementById("brandBtn"),
  headerTitle: document.getElementById("headerTitle"),
  headerCity: document.getElementById("headerCity"),
  liveBadge: document.getElementById("liveBadge"),
  liveCount: document.getElementById("liveCount"),
  stopSearchBtn: document.getElementById("stopSearchBtn"),
  directionBar: document.getElementById("directionBar"),
  directionToggleBtn: document.getElementById("directionToggleBtn"),
  directionLabel: document.getElementById("directionLabel"),
  clearRouteBtn: document.getElementById("clearRouteBtn"),
  routeChipsStrip: document.getElementById("routeChipsStrip"),
  followBanner: document.getElementById("followBanner"),
  followBannerText: document.getElementById("followBannerText"),
  stopFollowBtn: document.getElementById("stopFollowBtn"),
  infoCard: document.getElementById("infoCard"),
  infoCardTitle: document.getElementById("infoCardTitle"),
  infoCardSubtitle: document.getElementById("infoCardSubtitle"),
  infoCardBody: document.getElementById("infoCardBody"),
  closeInfoCardBtn: document.getElementById("closeInfoCardBtn"),
  toggleStopsBtn: document.getElementById("toggleStopsBtn"),
  locateBtn: document.getElementById("locateBtn"),
  selectRouteBtn: document.getElementById("selectRouteBtn"),
  routeModal: document.getElementById("routeModal"),
  closeRouteModalBtn: document.getElementById("closeRouteModalBtn"),
  routeSearchInput: document.getElementById("routeSearchInput"),
  onlyActiveRoutesBtn: document.getElementById("onlyActiveRoutesBtn"),
  onlyActiveRoutesLabel: document.getElementById("onlyActiveRoutesLabel"),
  routeList: document.getElementById("routeList"),
  stopModal: document.getElementById("stopModal"),
  closeStopModalBtn: document.getElementById("closeStopModalBtn"),
  stopSearchInput: document.getElementById("stopSearchInput"),
  stopList: document.getElementById("stopList"),
  placeModal: document.getElementById("placeModal"),
  placeModalTitle: document.getElementById("placeModalTitle"),
  closePlaceModalBtn: document.getElementById("closePlaceModalBtn"),
  placeLabelInput: document.getElementById("placeLabelInput"),
  placeAddressInput: document.getElementById("placeAddressInput"),
  placeUseGpsBtn: document.getElementById("placeUseGpsBtn"),
  placeResultsList: document.getElementById("placeResultsList"),
  toast: document.getElementById("toast"),
};

// MapLibre GL Vector Map (centered immediately on saved city!)
const map = new maplibregl.Map({
  container: "map",
  style: MAP_STYLE_URL,
  center: state.currentCity.center,
  zoom: state.currentCity.zoom,
  minZoom: 8.5,
  maxZoom: 18.5,
  pitchWithRotate: false,
  dragRotate: false,
  touchPitch: false,
  attributionControl: false,
});

map.addControl(
  new maplibregl.AttributionControl({
    compact: true,
    customAttribution: "Live GPS: Digitransit / Waltti",
  }),
  "bottom-left"
);

if (map.touchZoomRotate && map.touchZoomRotate.disableRotation) {
  map.touchZoomRotate.disableRotation();
}

const busMarkers = new Map();
const savedPlaceMarkers = [];
let placeSearchTimer = null;
let mqttClient = null;
let userMarker = null;
let stopRefreshTimer = null;
let toastTimer = null;
let renderScheduled = false;
let animFrameId = null;

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2600);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeRouteFileName(routeId) {
  return encodeURIComponent(String(routeId)).replace(/%/g, "_");
}

function emptyFeatureCollection() {
  return { type: "FeatureCollection", features: [] };
}

// Initialize WebGL layers once map style loads
map.on("load", () => {
  state.mapLoaded = true;

  map.addSource("route-lines", { type: "geojson", data: emptyFeatureCollection() });
  map.addSource("route-stops", { type: "geojson", data: emptyFeatureCollection() });
  map.addSource("all-stops", { type: "geojson", data: emptyFeatureCollection() });

  map.addLayer({
    id: "route-lines-secondary",
    type: "line",
    source: "route-lines",
    filter: ["==", ["get", "secondary"], true],
    layout: { "line-join": "round", "line-cap": "round" },
    paint: {
      "line-color": "#9d174d",
      "line-width": ["interpolate", ["linear"], ["zoom"], 10, 3, 14, 4.5, 17, 6],
      "line-opacity": 0.65,
    },
  });

  map.addLayer({
    id: "route-lines-primary",
    type: "line",
    source: "route-lines",
    filter: ["!=", ["get", "secondary"], true],
    layout: { "line-join": "round", "line-cap": "round" },
    paint: {
      "line-color": "#E6007E",
      "line-width": ["interpolate", ["linear"], ["zoom"], 10, 3.5, 14, 5.5, 17, 7.5],
      "line-opacity": 0.9,
    },
  });

  map.addLayer({
    id: "all-stops-layer",
    type: "circle",
    source: "all-stops",
    minzoom: 13.8,
    paint: {
      "circle-radius": [
        "interpolate",
        ["linear"],
        ["zoom"],
        13.8,
        ["case", ["==", ["get", "selected"], true], 7.5, 4.8],
        16,
        ["case", ["==", ["get", "selected"], true], 9, 6.8],
      ],
      "circle-color": ["case", ["==", ["get", "selected"], true], "#111318", "#E6007E"],
      "circle-stroke-color": "#ffffff",
      "circle-stroke-width": 2,
      "circle-opacity": 0.95,
    },
  });

  map.addLayer({
    id: "route-stops-layer",
    type: "circle",
    source: "route-stops",
    paint: {
      "circle-radius": [
        "interpolate",
        ["linear"],
        ["zoom"],
        10,
        ["case", ["==", ["get", "selected"], true], 7, 4.5],
        13,
        ["case", ["==", ["get", "selected"], true], 8.5, 6.2],
        16,
        ["case", ["==", ["get", "selected"], true], 9.5, 7.5],
      ],
      "circle-color": ["case", ["==", ["get", "selected"], true], "#111318", "#E6007E"],
      "circle-stroke-color": "#ffffff",
      "circle-stroke-width": 2.2,
      "circle-opacity": 0.96,
    },
  });

  const handleStopClick = (e) => {
    const feat = e.features && e.features[0];
    if (!feat || !feat.properties?.id) return;
    e.originalEvent.stopPropagation();
    openStopCard(feat.properties.id);
  };

  map.on("click", "route-stops-layer", handleStopClick);
  map.on("click", "all-stops-layer", handleStopClick);

  for (const layerId of ["route-stops-layer", "all-stops-layer"]) {
    map.on("mouseenter", layerId, () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", layerId, () => {
      map.getCanvas().style.cursor = "";
    });
  }

  map.on("click", (e) => {
    const hits = map.queryRenderedFeatures(e.point, {
      layers: ["route-stops-layer", "all-stops-layer"],
    });
    if (hits.length === 0) closeInfoCard();
  });

  updateAllStopsSource();
  if (state.selectedRouteDetails) {
    renderSelectedRouteOverlay();
  }
});

map.on("dragstart", () => {
  if (state.followingVehicleId) stopFollowingBus();
});

// Geographic interpolation loop (smooth driving glide with zero zoom drift!)
function ensureGlideLoop() {
  if (animFrameId !== null) return;
  const tick = (now) => {
    let anyActive = false;
    for (const entry of busMarkers.values()) {
      const elapsed = now - entry.animStart;
      if (elapsed < GLIDE_DURATION_MS) {
        const t = Math.max(0, Math.min(1, elapsed / GLIDE_DURATION_MS));
        entry.curLon = entry.fromLon + (entry.toLon - entry.fromLon) * t;
        entry.curLat = entry.fromLat + (entry.toLat - entry.fromLat) * t;
        entry.marker.setLngLat([entry.curLon, entry.curLat]);
        anyActive = true;
      } else if (entry.curLon !== entry.toLon || entry.curLat !== entry.toLat) {
        entry.curLon = entry.toLon;
        entry.curLat = entry.toLat;
        entry.marker.setLngLat([entry.curLon, entry.curLat]);
      }
    }
    if (anyActive) {
      animFrameId = requestAnimationFrame(tick);
    } else {
      animFrameId = null;
    }
  };
  animFrameId = requestAnimationFrame(tick);
}

function createBusMarkerEntry(v, isSelected, showHalo) {
  const el = document.createElement("div");
  el.className = "bus-marker-el";

  const isTram = v.mode === "TRAM";
  const wrap = document.createElement("div");
  wrap.className = `bus-badge-wrap${isSelected ? " selected" : ""}${isTram ? " is-tram" : ""}`;

  const halo = document.createElement("div");
  halo.className = "bus-gps-halo";
  halo.style.display = showHalo ? "" : "none";

  const headingRing = document.createElement("div");
  headingRing.className = "bus-heading-ring";
  const arrow = document.createElement("div");
  arrow.className = "bus-heading-arrow";
  headingRing.appendChild(arrow);
  if (v.bearing !== null && v.bearing !== undefined) {
    headingRing.style.display = "";
    headingRing.style.transform = `rotate(${v.bearing}deg)`;
  } else {
    headingRing.style.display = "none";
  }

  const pill = document.createElement("div");
  const num = String(v.routeShortName || "?");
  pill.className = `bus-pill${num.length >= 3 ? " wide" : ""}`;
  pill.textContent = num;

  wrap.appendChild(halo);
  wrap.appendChild(headingRing);
  wrap.appendChild(pill);
  el.appendChild(wrap);

  el.addEventListener("click", (e) => {
    e.stopPropagation();
    openBusCard(v.vehicleId);
  });

  const marker = new maplibregl.Marker({ element: el, anchor: "center" })
    .setLngLat([v.lon, v.lat])
    .addTo(map);

  el.style.zIndex = isSelected ? "20" : "10";

  return {
    marker,
    el,
    wrap,
    halo,
    headingRing,
    pill,
    curLon: v.lon,
    curLat: v.lat,
    fromLon: v.lon,
    fromLat: v.lat,
    toLon: v.lon,
    toLat: v.lat,
    animStart: performance.now() - GLIDE_DURATION_MS,
  };
}

function updateBusMarkerEntry(entry, v, isSelected, showHalo) {
  const num = String(v.routeShortName || "?");
  if (entry.pill.textContent !== num) {
    entry.pill.textContent = num;
    entry.pill.className = `bus-pill${num.length >= 3 ? " wide" : ""}`;
  }
  const isTram = v.mode === "TRAM";
  entry.wrap.className = `bus-badge-wrap${isSelected ? " selected" : ""}${isTram ? " is-tram" : ""}`;
  entry.halo.style.display = showHalo ? "" : "none";
  entry.el.style.zIndex = isSelected ? "20" : "10";

  if (v.bearing !== null && v.bearing !== undefined) {
    entry.headingRing.style.display = "";
    entry.headingRing.style.transform = `rotate(${v.bearing}deg)`;
  } else {
    entry.headingRing.style.display = "none";
  }

  if (entry.toLon !== v.lon || entry.toLat !== v.lat) {
    const distDeg = Math.hypot(v.lon - entry.curLon, v.lat - entry.curLat);
    if (distDeg > 0.015) {
      entry.curLon = entry.fromLon = entry.toLon = v.lon;
      entry.curLat = entry.fromLat = entry.toLat = v.lat;
      entry.animStart = performance.now() - GLIDE_DURATION_MS;
      entry.marker.setLngLat([v.lon, v.lat]);
    } else {
      entry.fromLon = entry.curLon;
      entry.fromLat = entry.curLat;
      entry.toLon = v.lon;
      entry.toLat = v.lat;
      entry.animStart = performance.now();
      ensureGlideLoop();
    }
  }
}

function clearAllBusMarkers() {
  for (const entry of busMarkers.values()) {
    entry.marker.remove();
  }
  busMarkers.clear();
  state.vehicles.clear();
}

function shouldShowVehicle(v) {
  if (!state.selectedRouteId) return true;
  if (v.routeId !== state.selectedRouteId && v.routeShortName !== state.selectedRouteId) {
    return false;
  }
  if (state.selectedDirection !== "all" && v.directionId !== state.selectedDirection) {
    return false;
  }
  return true;
}

function getVisibleRouteVehicles() {
  const list = [];
  for (const v of state.vehicles.values()) {
    if (shouldShowVehicle(v)) list.push(v);
  }
  return list;
}

function scheduleVehicleRender() {
  if (renderScheduled) return;
  renderScheduled = true;
  setTimeout(() => {
    renderScheduled = false;
    renderVehicles();
  }, 250);
}

function renderVehicles() {
  const visibleIds = new Set();
  const visibleList = [];

  for (const v of state.vehicles.values()) {
    if (!shouldShowVehicle(v)) continue;
    visibleIds.add(v.vehicleId);
    visibleList.push(v);

    const isSelected =
      state.selectedVehicleId === v.vehicleId || state.followingVehicleId === v.vehicleId;
    const showHalo = Boolean(state.selectedRouteId) || isSelected;

    let entry = busMarkers.get(v.vehicleId);
    if (!entry) {
      entry = createBusMarkerEntry(v, isSelected, showHalo);
      busMarkers.set(v.vehicleId, entry);
    } else {
      updateBusMarkerEntry(entry, v, isSelected, showHalo);
    }
  }

  for (const [id, entry] of busMarkers.entries()) {
    if (!visibleIds.has(id)) {
      entry.marker.remove();
      busMarkers.delete(id);
    }
  }

  if (state.mqttConnected) {
    els.liveCount.textContent = `${visibleIds.size} ajossa`;
  }

  if (state.selectedRouteId) {
    renderRouteChipsStrip(visibleList);
  }

  if (state.followingVehicleId) {
    const followed = state.vehicles.get(state.followingVehicleId);
    if (followed) {
      map.easeTo({ center: [followed.lon, followed.lat], duration: 700 });
    }
  }

  if (state.selectedVehicleId) {
    const cur = state.vehicles.get(state.selectedVehicleId);
    if (cur) renderBusCardContent(cur);
  }

  if (!els.routeModal.classList.contains("hidden")) {
    renderRouteList(els.routeSearchInput.value);
  }
}

function renderRouteChipsStrip(vehiclesOnRoute = getVisibleRouteVehicles()) {
  if (!state.selectedRouteId) {
    els.routeChipsStrip.innerHTML = "";
    return;
  }

  // Preserve horizontal swipe position across live GPS refreshes!
  const prevScrollLeft = els.routeChipsStrip.scrollLeft;

  const places = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);

  let html = "";

  // 1. Saved addresses first (instant 1-tap zoom)
  for (const p of places) {
    const activeClass = state.activePlaceId === p.id ? " active" : "";
    html += `<button class="place-chip${activeClass}" data-place-id="${escapeHtml(p.id)}" title="${escapeHtml(p.address)}">
      <span>📍 ${escapeHtml(p.label)}</span>
    </button>`;
  }

  // 2. Live GPS buses in selected direction
  if (!state.mqttConnected && vehiclesOnRoute.length === 0) {
    html += `<span class="live-bus-empty">Yhdistetään GPS…</span>`;
  } else if (vehiclesOnRoute.length > 0) {
    const sorted = [...vehiclesOnRoute].sort((a, b) =>
      (a.headsign || "").localeCompare(b.headsign || "", "fi")
    );
    html += sorted
      .map((v) => {
        const isFollowing = state.followingVehicleId === v.vehicleId;
        const dest = v.headsign ? `→ ${escapeHtml(v.headsign)}` : `Bussi #${escapeHtml(v.vehicleId)}`;
        const speed = v.speedKmh > 0 ? ` · ${v.speedKmh} km/h` : " · Pysäkillä";
        return `<button class="live-bus-chip${isFollowing ? " following" : ""}" data-vid="${escapeHtml(v.vehicleId)}" title="Keskitä ja seuraa tätä bussia GPS:llä">
          <span class="chip-dot"></span>
          <span>${dest}${speed}</span>
        </button>`;
      })
      .join("");
  } else if (places.length === 0) {
    html += `<span class="live-bus-empty">Ei busseja tähän suuntaan</span>`;
  }

  // 3. Whole route & add address controls
  if (places.length > 0) {
    html += `<button class="place-chip fit-chip" id="fitWholeRouteBtn" title="Näytä koko reitti kartalla">Koko reitti</button>`;
  }
  html += `<button class="place-chip add-chip" id="openPlaceModalBtn" title="Lisää tai muokkaa linjan osoitteita">+ Osoite</button>`;

  els.routeChipsStrip.innerHTML = html;
  els.routeChipsStrip.scrollLeft = prevScrollLeft;

  els.routeChipsStrip.querySelectorAll(".place-chip[data-place-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const place = places.find((x) => x.id === btn.dataset.placeId);
      if (place) focusSavedPlace(place, true);
    });
  });

  els.routeChipsStrip.querySelectorAll(".live-bus-chip[data-vid]").forEach((btn) => {
    btn.addEventListener("click", () => focusAndFollowBus(btn.dataset.vid));
  });

  const fitBtn = document.getElementById("fitWholeRouteBtn");
  if (fitBtn) fitBtn.addEventListener("click", fitSelectedRouteBounds);

  const addBtn = document.getElementById("openPlaceModalBtn");
  if (addBtn) addBtn.addEventListener("click", openPlaceModal);
}

function focusAndFollowBus(vehicleId) {
  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  state.followingVehicleId = vehicleId;
  els.followBannerText.textContent = `GPS-seuranta: Linja ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  els.followBanner.classList.remove("hidden");
  map.flyTo({
    center: [v.lon, v.lat],
    zoom: Math.max(map.getZoom(), 15),
    duration: 600,
  });
  openBusCard(vehicleId);
}

function stopFollowingBus() {
  if (!state.followingVehicleId) return;
  state.followingVehicleId = null;
  els.followBanner.classList.add("hidden");
  renderVehicles();
}

function updateLiveBadge() {
  els.liveBadge.classList.remove("connecting", "offline");
  if (!state.mqttConnected) {
    els.liveBadge.classList.add("offline");
    els.liveCount.textContent = "Yhdistää…";
  } else {
    els.liveCount.textContent = `${getVisibleRouteVehicles().length} ajossa`;
  }
}

function updateAllStopsSource() {
  if (!state.mapLoaded) return;
  const src = map.getSource("all-stops");
  if (!src) return;

  if (state.selectedRouteId || !state.showAllStops) {
    src.setData(emptyFeatureCollection());
    return;
  }

  src.setData({
    type: "FeatureCollection",
    features: state.stops.map((s) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [s.lon, s.lat] },
      properties: {
        id: s.id,
        name: s.name,
        selected: state.selectedStopId === s.id,
      },
    })),
  });
}

function getRoutePlacesKey(cityId, routeId) {
  return `${cityId}:${routeId}`;
}

function getPlacesForRoute(cityId, routeId) {
  if (!cityId || !routeId) return [];
  return state.routePlaces[getRoutePlacesKey(cityId, routeId)] || [];
}

function clearSavedPlaceMarkers() {
  while (savedPlaceMarkers.length > 0) {
    savedPlaceMarkers.pop().remove();
  }
}

function focusSavedPlace(place, animate = true) {
  if (!place) return;
  stopFollowingBus();
  state.activePlaceId = place.id;
  renderRouteChipsStrip();
  if (animate) {
    map.flyTo({ center: [place.lon, place.lat], zoom: 15.5, duration: 600 });
  } else {
    map.jumpTo({ center: [place.lon, place.lat], zoom: 15.5 });
  }
}

function fitSelectedRouteBounds() {
  const details = state.selectedRouteDetails;
  if (!details) return;
  state.activePlaceId = null;
  renderRouteChipsStrip();
  const dirs = details.directions || [];
  let activeDirs = dirs;
  if (state.selectedDirection !== "all") {
    activeDirs = dirs.filter((d) => d.directionId === state.selectedDirection);
    if (activeDirs.length === 0) activeDirs = dirs.slice(0, 1);
  }
  const pts = [];
  for (const dir of activeDirs) {
    for (const pt of dir.shape || []) pts.push([pt[1], pt[0]]);
  }
  for (const b of getVisibleRouteVehicles()) pts.push([b.lon, b.lat]);
  if (pts.length > 1) {
    const bounds = new maplibregl.LngLatBounds(pts[0], pts[0]);
    for (const p of pts) bounds.extend(p);
    map.fitBounds(bounds, { padding: 48, maxZoom: 15, duration: 550 });
  }
}

function renderSavedPlaceMarkers() {
  clearSavedPlaceMarkers();
  if (!state.selectedRouteId) return;
  const places = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);
  for (const p of places) {
    const el = document.createElement("div");
    el.className = "saved-place-marker";
    el.innerHTML = `<div class="saved-place-pill"><span>📍</span><span>${escapeHtml(p.label)}</span></div><div class="saved-place-stem"></div>`;
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      focusSavedPlace(p, true);
      showToast(`${p.label}: ${p.address}`);
    });
    const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
      .setLngLat([p.lon, p.lat])
      .addTo(map);
    savedPlaceMarkers.push(marker);
  }
}

function addPlaceToCurrentRoute({ label, address, lat, lon }) {
  if (!state.selectedRouteId) return;
  const key = getRoutePlacesKey(state.currentCity.id, state.selectedRouteId);
  const list = [...(state.routePlaces[key] || [])];
  const cleanLabel = (label || "").trim() || (address || "").split(",")[0].trim() || "Oma osoite";
  const place = {
    id: "p_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    label: cleanLabel,
    address: address || cleanLabel,
    lat: Math.round(lat * 1e6) / 1e6,
    lon: Math.round(lon * 1e6) / 1e6,
  };
  list.push(place);
  state.routePlaces[key] = list;
  persistRoutePlacesStore(state.routePlaces);
  closePlaceModal();
  renderRouteChipsStrip();
  renderSavedPlaceMarkers();
  focusSavedPlace(place, true);
  showToast(`Osoite tallennettu: ${place.label}`);
}

function deletePlaceFromCurrentRoute(placeId) {
  if (!state.selectedRouteId) return;
  const key = getRoutePlacesKey(state.currentCity.id, state.selectedRouteId);
  const next = (state.routePlaces[key] || []).filter((p) => p.id !== placeId);
  if (next.length > 0) state.routePlaces[key] = next;
  else delete state.routePlaces[key];
  persistRoutePlacesStore(state.routePlaces);
  if (state.activePlaceId === placeId) state.activePlaceId = null;
  renderRouteChipsStrip();
  renderSavedPlaceMarkers();
  renderPlaceModalContent([]);
}

function openPlaceModal() {
  if (!state.selectedRouteId || !state.selectedRouteDetails) return;
  els.placeModalTitle.textContent = `Linja ${state.selectedRouteDetails.shortName} – Osoitteet`;
  els.placeLabelInput.value = "";
  els.placeAddressInput.value = "";
  els.placeAddressInput.placeholder =
    state.currentCity.addressPlaceholder || "Kirjoita osoite...";
  renderPlaceModalContent([]);
  els.placeModal.classList.remove("hidden");
  setTimeout(() => els.placeAddressInput.focus(), 60);
}

function closePlaceModal() {
  els.placeModal.classList.add("hidden");
}

function renderPlaceModalContent(searchResults, isSearching = false) {
  const saved = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);
  let html = "";

  if (isSearching) {
    html += `<div class="dep-empty" style="padding:18px">Haetaan osoitteita…</div>`;
  } else if (searchResults && searchResults.length > 0) {
    html += `<div class="place-section-heading">Valitse osoite tallennettavaksi</div>`;
    html += searchResults
      .map(
        (item, idx) => `<button class="route-item" data-geo-idx="${idx}">
          <div class="route-item-text">
            <div class="route-item-num">📍 ${escapeHtml(item.title)}</div>
            <div class="route-item-name">${escapeHtml(item.subtitle)}</div>
          </div>
        </button>`
      )
      .join("");
  } else if (els.placeAddressInput.value.trim().length >= 3) {
    html += `<div class="dep-empty" style="padding:18px">Osoitetta ei löytynyt — kokeile tarkempaa kadunnimeä.</div>`;
  }

  if (saved.length > 0) {
    html += `<div class="place-section-heading">Tallennetut osoitteet (Linja ${escapeHtml(state.selectedRouteDetails?.shortName || "")})</div>`;
    html += saved
      .map(
        (p) => `<div class="saved-place-row">
          <button class="saved-place-main" data-jump-place="${escapeHtml(p.id)}">
            <div class="route-item-num">📍 ${escapeHtml(p.label)}</div>
            <div class="route-item-name">${escapeHtml(p.address)}</div>
          </button>
          <button class="saved-place-del" data-del-place="${escapeHtml(p.id)}" type="button">Poista</button>
        </div>`
      )
      .join("");
  } else if (!isSearching && (!searchResults || searchResults.length === 0)) {
    html += `<div class="dep-empty" style="padding:22px 16px">
      Ei vielä tallennettuja osoitteita tälle linjalle.<br/>
      Kirjoita osoite yllä olevaan kenttään tai tallenna nykyinen GPS-sijaintisi.
    </div>`;
  }

  els.placeResultsList.innerHTML = html;

  els.placeResultsList.querySelectorAll("[data-geo-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = searchResults[parseInt(btn.dataset.geoIdx, 10)];
      if (!item) return;
      addPlaceToCurrentRoute({
        label: els.placeLabelInput.value.trim() || item.title,
        address: item.fullAddress,
        lat: item.lat,
        lon: item.lon,
      });
    });
  });

  els.placeResultsList.querySelectorAll("[data-jump-place]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = saved.find((x) => x.id === btn.dataset.jumpPlace);
      if (p) {
        closePlaceModal();
        focusSavedPlace(p, true);
      }
    });
  });

  els.placeResultsList.querySelectorAll("[data-del-place]").forEach((btn) => {
    btn.addEventListener("click", () => deletePlaceFromCurrentRoute(btn.dataset.delPlace));
  });
}

async function geocodeAddressQuery(rawQuery) {
  const q = rawQuery.trim();
  if (q.length < 3) {
    renderPlaceModalContent([]);
    return;
  }
  renderPlaceModalContent([], true);

  const cityName = state.currentCity.name;
  const queryWithCity = q.toLowerCase().includes(cityName.toLowerCase()) ? q : `${q}, ${cityName}`;
  const [cityLon, cityLat] = state.currentCity.center;

  let results = [];
  try {
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(queryWithCity)}&lat=${cityLat}&lon=${cityLon}&limit=6`;
    const r = await fetch(url);
    if (r.ok) {
      const data = await r.json();
      results = (data.features || []).map((f) => {
        const p = f.properties || {};
        const streetPart = [p.street || p.name, p.housenumber].filter(Boolean).join(" ").trim();
        const title = streetPart || p.name || q;
        const area = [p.district, p.city || p.county || cityName].filter(Boolean).join(", ");
        const fullAddress = [title, p.city || cityName].filter(Boolean).join(", ");
        return {
          title,
          subtitle: area || cityName,
          fullAddress,
          lon: f.geometry.coordinates[0],
          lat: f.geometry.coordinates[1],
        };
      });
    }
  } catch {
    // Fallback below
  }

  if (results.length === 0) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=fi&limit=5&q=${encodeURIComponent(queryWithCity)}`;
      const r = await fetch(url, { headers: { Accept: "application/json" } });
      if (r.ok) {
        const arr = await r.json();
        results = (arr || []).map((it) => {
          const parts = (it.display_name || "").split(",").map((s) => s.trim());
          const title = parts.slice(0, 2).join(" ") || q;
          return {
            title,
            subtitle: parts.slice(2, 4).join(", ") || cityName,
            fullAddress: parts.slice(0, 3).join(", "),
            lat: parseFloat(it.lat),
            lon: parseFloat(it.lon),
          };
        });
      }
    } catch {
      // Ignore network errors
    }
  }

  // Only render if query hasn't changed while fetching
  if (els.placeAddressInput.value.trim() === q) {
    renderPlaceModalContent(results, false);
  }
}

function renderSelectedRouteOverlay() {
  const details = state.selectedRouteDetails;
  if (!details) {
    els.directionBar.classList.add("hidden");
    els.headerTitle.textContent = "Kaikki linjat";
    clearSavedPlaceMarkers();
    els.routeChipsStrip.innerHTML = "";
    if (state.mapLoaded) {
      map.getSource("route-lines")?.setData(emptyFeatureCollection());
      map.getSource("route-stops")?.setData(emptyFeatureCollection());
    }
    updateAllStopsSource();
    return [];
  }

  els.headerTitle.textContent = `Linja ${details.shortName}`;
  els.directionBar.classList.remove("hidden");

  const dirs = details.directions || [];
  let activeDirs = dirs;
  if (state.selectedDirection !== "all") {
    activeDirs = dirs.filter((d) => d.directionId === state.selectedDirection);
    if (activeDirs.length === 0) activeDirs = dirs.slice(0, 1);
  }

  const swapIcon = document.getElementById("directionSwapIcon");
  if (swapIcon) swapIcon.style.display = dirs.length >= 2 ? "" : "none";

  if (activeDirs[0]) {
    els.directionLabel.textContent = activeDirs[0].label || activeDirs[0].headsign;
  } else {
    els.directionLabel.textContent = details.longName || `Linja ${details.shortName}`;
  }

  const lineFeatures = [];
  const stopFeatures = [];
  const allCoordsLngLat = [];
  const addedStops = new Set();

  for (const dir of activeDirs) {
    if (dir.shape && dir.shape.length > 1) {
      const coords = dir.shape.map((pt) => [pt[1], pt[0]]);
      const isSecondary = state.selectedDirection === "all" && dir.directionId === 1;
      lineFeatures.push({
        type: "Feature",
        geometry: { type: "LineString", coordinates: coords },
        properties: { secondary: isSecondary },
      });
      for (const c of coords) allCoordsLngLat.push(c);
    }

    for (const s of dir.stops || []) {
      if (addedStops.has(s.id)) continue;
      addedStops.add(s.id);
      stopFeatures.push({
        type: "Feature",
        geometry: { type: "Point", coordinates: [s.lon, s.lat] },
        properties: {
          id: s.id,
          name: s.name,
          selected: state.selectedStopId === s.id,
        },
      });
    }
  }

  if (state.mapLoaded) {
    map.getSource("route-lines")?.setData({ type: "FeatureCollection", features: lineFeatures });
    map.getSource("route-stops")?.setData({ type: "FeatureCollection", features: stopFeatures });
    map.getSource("all-stops")?.setData(emptyFeatureCollection());
  }

  return allCoordsLngLat;
}

async function fetchRouteDetails(cityId, routeId) {
  const cacheKey = `${cityId}:${routeId}`;
  if (state.routeDetailsCache.has(cacheKey)) {
    return state.routeDetailsCache.get(cacheKey);
  }
  const routeMeta = state.routesById.get(routeId);
  const fileKey = routeMeta?.fileKey || safeRouteFileName(routeId);
  const res = await fetch(`./data/${encodeURIComponent(cityId)}/routes/${fileKey}.json`);
  if (!res.ok) throw new Error("Linjan haku epäonnistui");
  const details = await res.json();
  state.routeDetailsCache.set(cacheKey, details);
  if (details.trips && state.currentCity.id === cityId) {
    scheduleEngine.registerRouteTrips(details.trips);
  }
  return details;
}

// Select Route — shows one direction at a time, tap "Käännä ⇄" to flip!
async function selectRoute(routeId, fitBounds = true, preferredDirection = null) {
  closeRouteModal();
  closeInfoCard();
  stopFollowingBus();

  if (!routeId) {
    state.selectedRouteId = null;
    state.selectedRouteDetails = null;
    state.selectedDirection = "all";
    history.replaceState(null, "", "#");
    renderSelectedRouteOverlay();
    renderVehicles();
    return;
  }

  try {
    const cityId = state.currentCity.id;
    const details = await fetchRouteDetails(cityId, routeId);
    if (state.currentCity.id !== cityId) return;

    state.selectedRouteId = details.id;
    state.selectedRouteDetails = details;
    const dirs = details.directions || [];
    if (preferredDirection !== null && dirs.some((d) => d.directionId === preferredDirection)) {
      state.selectedDirection = preferredDirection;
    } else if (dirs.length > 0) {
      state.selectedDirection = dirs[0].directionId;
    } else {
      state.selectedDirection = "all";
    }
    history.replaceState(null, "", `#linja=${encodeURIComponent(details.id)}`);

    const coords = renderSelectedRouteOverlay();
    state.activePlaceId = null;
    renderRouteChipsStrip();
    renderSavedPlaceMarkers();
    renderVehicles();

    // If user has saved address(es) on this line, zoom straight to the first saved address!
    const savedPlaces = getPlacesForRoute(cityId, details.id);
    if (fitBounds && savedPlaces.length > 0) {
      focusSavedPlace(savedPlaces[0], true);
      return;
    }

    const liveOnRoute = getVisibleRouteVehicles();
    if (fitBounds) {
      const pts = [...coords];
      for (const b of liveOnRoute) pts.push([b.lon, b.lat]);
      if (pts.length > 1) {
        const bounds = new maplibregl.LngLatBounds(pts[0], pts[0]);
        for (const p of pts) bounds.extend(p);
        map.fitBounds(bounds, { padding: 48, maxZoom: 15, duration: 550 });
      } else if (liveOnRoute.length > 0) {
        map.flyTo({ center: [liveOnRoute[0].lon, liveOnRoute[0].lat], zoom: 14, duration: 550 });
      }
    }
  } catch {
    showToast("Linjan tietoja ei voitu ladata");
  }
}

function cycleDirection() {
  const dirs = state.selectedRouteDetails?.directions || [];
  if (dirs.length < 2) return;
  stopFollowingBus();
  closeInfoCard();
  state.selectedDirection =
    state.selectedDirection === dirs[0].directionId
      ? dirs[1].directionId
      : dirs[0].directionId;
  renderSelectedRouteOverlay();
  renderVehicles();
}

// City Switching & Menu Drawer
function openMenu() {
  renderCityList();
  els.menuOverlay.classList.remove("hidden");
}

function closeMenu() {
  els.menuOverlay.classList.add("hidden");
}

function renderCityList() {
  els.cityList.innerHTML = state.cities
    .map((city) => {
      const isActive = city.id === state.currentCity.id;
      const meta =
        city.routesCount && city.stopsCount
          ? `${city.routesCount} linjaa · ${city.stopsCount} pysäkkiä`
          : "Reaaliaikainen GPS-seuranta";
      return `<button class="city-card${isActive ? " active" : ""}" data-city-id="${escapeHtml(city.id)}">
        <div>
          <div class="city-card-name">${escapeHtml(city.name)}</div>
          <div class="city-card-sub">${escapeHtml(city.brandSubtitle)}</div>
          <div class="city-card-meta">${escapeHtml(meta)}</div>
        </div>
        ${isActive ? `<span class="city-check" aria-label="Valittu">✓</span>` : ""}
      </button>`;
    })
    .join("");

  els.cityList.querySelectorAll(".city-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.cityId;
      closeMenu();
      if (id && id !== state.currentCity.id) {
        switchCity(id, true);
      }
    });
  });
}

function subscribeCityMqtt(topic) {
  if (!mqttClient || !state.mqttConnected) return;
  if (state.subscribedTopic && state.subscribedTopic !== topic) {
    mqttClient.unsubscribe(state.subscribedTopic);
  }
  state.subscribedTopic = topic;
  mqttClient.subscribe(topic, { qos: 0 });
}

async function switchCity(cityId, animateMove = true, initialRouteHash = null) {
  const city = state.cities.find((c) => c.id === cityId) || state.cities[0];
  if (!city) return;

  const seq = ++state.cityLoadSeq;
  state.currentCity = city;
  saveCityId(city.id);

  // Update UI chrome immediately
  document.title = `Jouko – ${city.name}`;
  els.headerCity.textContent = city.name;
  els.routeSearchInput.placeholder = city.routePlaceholder || "Hae linjaa tai määränpäätä...";
  els.stopSearchInput.placeholder = city.stopPlaceholder || "Kirjoita pysäkin nimi...";

  // Clear previous city state
  stopFollowingBus();
  closeInfoCard();
  state.selectedRouteId = null;
  state.selectedRouteDetails = null;
  state.selectedDirection = "all";
  state.activePlaceId = null;
  clearSavedPlaceMarkers();
  els.routeChipsStrip.innerHTML = "";
  clearAllBusMarkers();
  scheduleEngine.setCity(city.id);

  if (state.mapLoaded) {
    map.getSource("route-lines")?.setData(emptyFeatureCollection());
    map.getSource("route-stops")?.setData(emptyFeatureCollection());
    map.getSource("all-stops")?.setData(emptyFeatureCollection());
  }
  els.directionBar.classList.add("hidden");
  els.headerTitle.textContent = "Kaikki linjat";
  updateLiveBadge();

  if (animateMove) {
    history.replaceState(null, "", "#");
    map.flyTo({ center: city.center, zoom: city.zoom, duration: 650 });
  } else {
    map.jumpTo({ center: city.center, zoom: city.zoom });
  }

  // Switch live MQTT feed immediately
  subscribeCityMqtt(city.mqttTopic);

  try {
    const [routesRes, stopsRes] = await Promise.all([
      fetch(`./data/${encodeURIComponent(city.id)}/routes.json`),
      fetch(`./data/${encodeURIComponent(city.id)}/stops.json`),
    ]);
    if (seq !== state.cityLoadSeq) return; // superseded by newer switch

    if (routesRes.ok) {
      const rData = await routesRes.json();
      state.routes = rData.routes || [];
      state.routesById = new Map(state.routes.map((r) => [r.id, r]));
      state.routesByShortName = new Map(state.routes.map((r) => [r.shortName, r]));
    }
    if (stopsRes.ok) {
      const sData = await stopsRes.json();
      state.stops = sData.stops || [];
      state.stopsById = new Map(state.stops.map((s) => [s.id, s]));
      updateAllStopsSource();
    }

    // Re-enrich any vehicles that already arrived while routes/stops were fetching
    for (const v of state.vehicles.values()) {
      const rMeta =
        state.routesById.get(v.routeId) ||
        state.routesByShortName.get(v.routeShortName) ||
        state.routesByShortName.get(v.routeId);
      if (rMeta) {
        v.routeId = rMeta.id;
        v.routeShortName = rMeta.shortName;
        v.routeLongName = rMeta.longName;
        if (rMeta.mode === "TRAM") v.mode = "TRAM";
      }
      if (v.stopId) {
        const sMeta = state.stopsById.get(v.stopId);
        if (sMeta) v.nextStopName = sMeta.name;
      }
    }
    renderVehicles();

    // Warm up small calendars dictionary in background
    scheduleEngine.ensureCalendarsLoaded(city.id);

    if (initialRouteHash && state.routesById.has(initialRouteHash)) {
      selectRoute(initialRouteHash, true);
    } else if (animateMove) {
      showToast(`Kaupunki: ${city.name}`);
    }
  } catch {
    if (seq === state.cityLoadSeq) {
      showToast(`Reittitietojen lataus epäonnistui (${city.name})`);
    }
  }
}

// Stop Departures Card
async function openStopCard(stopId) {
  stopFollowingBus();
  state.selectedVehicleId = null;
  state.selectedStopId = stopId;
  renderVehicles();
  if (state.selectedRouteId) renderSelectedRouteOverlay();
  else updateAllStopsSource();

  const stopObj = state.stopsById.get(stopId);
  els.infoCardTitle.textContent = stopObj ? stopObj.name : "Pysäkki";
  els.infoCardSubtitle.textContent = "Seuraavat arvioidut lähdöt:";
  els.infoCardBody.innerHTML = `<div class="dep-empty">Ladataan aikatauluja…</div>`;
  els.infoCard.classList.remove("hidden");

  await renderStopDepartures(stopId);

  clearInterval(stopRefreshTimer);
  stopRefreshTimer = setInterval(() => {
    if (state.selectedStopId === stopId) renderStopDepartures(stopId);
  }, 15000);
}

async function renderStopDepartures(stopId) {
  const cityId = state.currentCity.id;
  const data = await scheduleEngine.getStopDepartures(
    cityId,
    stopId,
    state.vehicles,
    state.routesById,
    state.stopsById,
    5
  );
  if (state.selectedStopId !== stopId || state.currentCity.id !== cityId) return;

  if (!data) {
    els.infoCardBody.innerHTML = `<div class="dep-empty">Aikataulujen lataus epäonnistui.</div>`;
    return;
  }

  if (!data.byRoute || data.byRoute.length === 0) {
    els.infoCardBody.innerHTML = `<div class="dep-empty">Ei tulevia lähtöjä lähitunteina tältä pysäkiltä.</div>`;
    return;
  }

  els.infoCardTitle.textContent = data.stop.name;
  els.infoCardSubtitle.textContent = "Seuraavat arvioidut lähdöt:";

  els.infoCardBody.innerHTML = data.byRoute
    .map((grp) => {
      const timesHtml = grp.departures
        .map((d) => {
          const liveClass = d.realtime ? " is-live" : "";
          const liveDot = d.realtime
            ? `<span class="dep-live-dot" title="Reaaliaikainen GPS-ennuste"></span>`
            : "";
          const delayTag =
            d.realtime && d.delayMinutes >= 2
              ? `<span class="dep-delay">+${d.delayMinutes}m</span>`
              : "";
          return `<span class="dep-time${liveClass}">${liveDot}${escapeHtml(d.estimatedTime)}${delayTag}</span>`;
        })
        .join("");

      const isTram = state.routesById.get(grp.routeId)?.mode === "TRAM";
      return `<div class="dep-row">
        <button class="route-circle-btn${isTram ? " is-tram" : ""}" data-route-id="${escapeHtml(grp.routeId)}" title="Näytä linja ${escapeHtml(grp.routeShortName)} kartalla">
          ${escapeHtml(grp.routeShortName)}
        </button>
        <div class="dep-times-col">
          <div class="dep-headsign">→ ${escapeHtml(grp.headsign)}</div>
          <div class="dep-times">${timesHtml}</div>
        </div>
      </div>`;
    })
    .join("");

  els.infoCardBody.querySelectorAll(".route-circle-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectRoute(btn.dataset.routeId, true));
  });
}

// Bus Info Card with Live GPS Follow Button
function openBusCard(vehicleId) {
  clearInterval(stopRefreshTimer);
  const hadStop = state.selectedStopId !== null;
  state.selectedStopId = null;
  state.selectedVehicleId = vehicleId;
  renderVehicles();
  if (hadStop) {
    if (state.selectedRouteId) renderSelectedRouteOverlay();
    else updateAllStopsSource();
  }

  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  // Lazily load route trips in background so live schedule delay becomes available too
  if (v.routeId && !scheduleEngine.tripTimings.has(v.tripId)) {
    fetchRouteDetails(state.currentCity.id, v.routeId)
      .then(() => {
        if (state.selectedVehicleId === vehicleId) {
          const cur = state.vehicles.get(vehicleId);
          if (cur) renderBusCardContent(cur);
        }
      })
      .catch(() => {});
  }
  renderBusCardContent(v);
  els.infoCard.classList.remove("hidden");
}

function renderBusCardContent(v) {
  const statusMap = {
    STOPPED_AT: "Pysäkillä",
    INCOMING_AT: "Saapuu pysäkille",
    IN_TRANSIT_TO: "Matkalla pysäkille",
  };
  const ageSec = Math.max(0, Math.round((Date.now() - v.receivedAt) / 1000));

  let delayMinutes = v.delayMinutes;
  const dSec = scheduleEngine.estimateTripDelaySeconds(v, state.stopsById);
  if (dSec !== null) delayMinutes = Math.round(dSec / 60);

  let scheduleText = "Reaaliaikainen";
  let scheduleClass = "ok";
  if (delayMinutes !== null && delayMinutes !== undefined) {
    if (delayMinutes <= 1 && delayMinutes >= -1) {
      scheduleText = "Ajallaan";
    } else if (delayMinutes > 1) {
      scheduleText = `${delayMinutes} min myöhässä`;
      scheduleClass = "late";
    } else {
      scheduleText = `${Math.abs(delayMinutes)} min etuajassa`;
    }
  }

  els.infoCardTitle.textContent = `Linja ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  els.infoCardSubtitle.textContent = v.routeLongName || `Ajoneuvo #${v.vehicleId}`;

  const isAlreadyRoute = state.selectedRouteId === v.routeId;
  const isFollowing = state.followingVehicleId === v.vehicleId;

  els.infoCardBody.innerHTML = `
    <div class="bus-detail-grid">
      <div class="bus-stat">
        <div class="bus-stat-label">${escapeHtml(statusMap[v.currentStatus] || "Seuraava pysäkki")}</div>
        <div class="bus-stat-val">${escapeHtml(v.nextStopName || "—")}</div>
      </div>
      <div class="bus-stat">
        <div class="bus-stat-label">Aikataulu</div>
        <div class="bus-stat-val ${scheduleClass}">${escapeHtml(scheduleText)}</div>
      </div>
      <div class="bus-stat">
        <div class="bus-stat-label">Nopeus</div>
        <div class="bus-stat-val">${v.speedKmh} km/h</div>
      </div>
      <div class="bus-stat">
        <div class="bus-stat-label">GPS päivitetty</div>
        <div class="bus-stat-val">${ageSec} s sitten</div>
      </div>
    </div>
    <div class="card-actions-row">
      <button id="toggleFollowBusBtn" class="card-action-btn secondary${isFollowing ? " active" : ""}">
        ${isFollowing ? "✓ Seurataan GPS:llä" : "Seuraa GPS:llä"}
      </button>
      ${
        !isAlreadyRoute && v.routeId
          ? `<button id="focusBusRouteBtn" class="card-action-btn">Näytä linja ${escapeHtml(v.routeShortName)}</button>`
          : ""
      }
    </div>
  `;

  const followBtn = document.getElementById("toggleFollowBusBtn");
  if (followBtn) {
    followBtn.addEventListener("click", () => {
      if (state.followingVehicleId === v.vehicleId) {
        stopFollowingBus();
        renderBusCardContent(v);
      } else {
        focusAndFollowBus(v.vehicleId);
      }
    });
  }

  const routeBtn = document.getElementById("focusBusRouteBtn");
  if (routeBtn) {
    routeBtn.addEventListener("click", () => selectRoute(v.routeId, true, v.directionId));
  }
}

function closeInfoCard() {
  clearInterval(stopRefreshTimer);
  const hadSelection = state.selectedVehicleId !== null || state.selectedStopId !== null;
  state.selectedVehicleId = null;
  state.selectedStopId = null;
  els.infoCard.classList.add("hidden");
  if (hadSelection) {
    renderVehicles();
    if (state.selectedRouteId) renderSelectedRouteOverlay();
    else updateAllStopsSource();
  }
}

// Route Picker Modal
const BUS_SVG = `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
  <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/>
</svg>`;

const TRAM_SVG = `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
  <path d="M19 16.94V8.5c0-2.79-2.61-3.4-6.01-3.49l.76-1.51H17V2H7v1.5h4.75l-.76 1.52C7.86 5.11 5 5.73 5 8.5v8.44c0 1.45 1.19 2.66 2.59 2.97L6 21.5v.5h2.23l2-2H14l2 2h2v-.5l-1.59-1.59c1.4-.31 2.59-1.52 2.59-2.97zM12 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5-4.5H7V9h10v5z"/>
</svg>`;

function openRouteModal() {
  els.routeSearchInput.value = "";
  renderRouteList("");
  els.routeModal.classList.remove("hidden");
}

function closeRouteModal() {
  els.routeModal.classList.add("hidden");
}

function renderRouteList(query) {
  const q = query.trim().toLowerCase();
  const activeCounts = new Map();
  for (const v of state.vehicles.values()) {
    activeCounts.set(v.routeId, (activeCounts.get(v.routeId) || 0) + 1);
  }

  const activeRouteCount = state.routes.filter((r) => (activeCounts.get(r.id) || 0) > 0).length;
  els.onlyActiveRoutesBtn.classList.toggle("active", state.onlyActiveRoutes);
  els.onlyActiveRoutesBtn.setAttribute("aria-pressed", String(state.onlyActiveRoutes));
  els.onlyActiveRoutesLabel.textContent = state.onlyActiveRoutes
    ? `Ajossa olevat linjat (${activeRouteCount}) ✓`
    : `Näytä kaikki ajossa olevat linjat (${activeRouteCount})`;

  const totalLive = state.vehicles.size;
  let html = "";

  if (!q) {
    html += `<button class="route-item${!state.selectedRouteId ? " active" : ""}" data-route-id="">
      <div class="route-bus-icon">${BUS_SVG}</div>
      <div class="route-item-text">
        <div class="route-item-num">Kaikki linjat</div>
        <div class="route-item-name">Näytä kaikki (${escapeHtml(state.currentCity.name)})</div>
      </div>
      <span class="route-active-pill${totalLive === 0 ? " none" : ""}">${totalLive} ajossa</span>
    </button>`;
  }

  const filtered = state.routes.filter((r) => {
    if (state.onlyActiveRoutes && (activeCounts.get(r.id) || 0) === 0) {
      return false;
    }
    if (!q) return true;
    return (
      r.shortName.toLowerCase().includes(q) ||
      (r.longName || "").toLowerCase().includes(q)
    );
  });

  for (const r of filtered) {
    const cnt = activeCounts.get(r.id) || 0;
    const isActive = state.selectedRouteId === r.id;
    const isTram = r.mode === "TRAM";
    const savedForRoute = getPlacesForRoute(state.currentCity.id, r.id);
    const savedBadge =
      savedForRoute.length > 0
        ? `<span class="route-saved-badge">📍 ${escapeHtml(savedForRoute.map((p) => p.label).join(", "))}</span>`
        : "";
    const tramTag = isTram ? `<span class="route-tram-tag">Ratikka</span>` : "";
    html += `<button class="route-item${isActive ? " active" : ""}" data-route-id="${escapeHtml(r.id)}">
      <div class="route-bus-icon${isTram ? " is-tram" : ""}">${isTram ? TRAM_SVG : BUS_SVG}</div>
      <div class="route-item-text">
        <div class="route-item-num">${escapeHtml(r.shortName)}${tramTag}</div>
        <div class="route-item-name">${escapeHtml(r.longName || state.currentCity.brandSubtitle)}</div>
        ${savedBadge}
      </div>
      <span class="route-active-pill${cnt === 0 ? " none" : ""}">${cnt > 0 ? `${cnt} ajossa` : "—"}</span>
    </button>`;
  }

  if (!filtered.length) {
    if (state.onlyActiveRoutes && !q) {
      html += `<div class="dep-empty" style="padding:28px">Ei ajossa olevia linjoja juuri nyt.</div>`;
    } else if (q) {
      html = `<div class="dep-empty" style="padding:28px">Hakusanalla "${escapeHtml(query)}" ei löytynyt linjoja.</div>`;
    }
  }

  els.routeList.innerHTML = html;
  els.routeList.querySelectorAll(".route-item").forEach((btn) => {
    btn.addEventListener("click", () => selectRoute(btn.dataset.routeId || null, true));
  });
}

// Stop Search Modal
function openStopModal() {
  els.stopSearchInput.value = "";
  renderStopList("");
  els.stopModal.classList.remove("hidden");
  setTimeout(() => els.stopSearchInput.focus(), 60);
}

function closeStopModal() {
  els.stopModal.classList.add("hidden");
}

function renderStopList(query) {
  const q = query.trim().toLowerCase();
  let matches = state.stops;
  if (q) {
    matches = state.stops
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          (s.code && s.code.toLowerCase().includes(q)) ||
          (s.routes && s.routes.some((r) => r.toLowerCase() === q))
      )
      .sort((a, b) => {
        const an = a.name.toLowerCase();
        const bn = b.name.toLowerCase();
        const aExact = an === q ? 0 : an.startsWith(q) ? 1 : 2;
        const bExact = bn === q ? 0 : bn.startsWith(q) ? 1 : 2;
        if (aExact !== bExact) return aExact - bExact;
        const routeDiff = (b.routes?.length || 0) - (a.routes?.length || 0);
        if (routeDiff !== 0) return routeDiff;
        return an.localeCompare(bn, "fi");
      });
  } else {
    const centerLon = state.currentCity.center[0];
    const centerLat = state.currentCity.center[1];
    matches = [...state.stops].sort((a, b) => {
      const da = Math.hypot(a.lat - centerLat, a.lon - centerLon);
      const db = Math.hypot(b.lat - centerLat, b.lon - centerLon);
      return da - db;
    });
  }

  const top = matches.slice(0, 40);
  if (!top.length) {
    els.stopList.innerHTML = `<div class="dep-empty" style="padding:28px">Pysäkkejä ei löytynyt.</div>`;
    return;
  }

  els.stopList.innerHTML = top
    .map((s) => {
      const chips = (s.routes || [])
        .slice(0, 8)
        .map((r) => `<span class="stop-route-chip">${escapeHtml(r)}</span>`)
        .join("");
      return `<button class="route-item" data-stop-id="${escapeHtml(s.id)}">
        <div class="route-item-text">
          <div class="route-item-num">${escapeHtml(s.name)}</div>
          <div class="stop-routes-row">${chips}</div>
        </div>
      </button>`;
    })
    .join("");

  els.stopList.querySelectorAll(".route-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stop = state.stopsById.get(btn.dataset.stopId);
      closeStopModal();
      if (stop) {
        map.flyTo({ center: [stop.lon, stop.lat], zoom: 16, duration: 550 });
        openStopCard(stop.id);
      }
    });
  });
}

// User GPS Geolocation
function locateUser() {
  if (!navigator.geolocation) {
    showToast("Selaimesi ei tue GPS-paikannusta");
    return;
  }
  stopFollowingBus();
  els.locateBtn.classList.add("active");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      state.userPos = [longitude, latitude];
      if (!userMarker) {
        const el = document.createElement("div");
        el.className = "user-loc-dot";
        userMarker = new maplibregl.Marker({ element: el, anchor: "center" })
          .setLngLat(state.userPos)
          .addTo(map);
      } else {
        userMarker.setLngLat(state.userPos);
      }
      map.flyTo({ center: state.userPos, zoom: 15, duration: 600 });
    },
    () => {
      els.locateBtn.classList.remove("active");
      showToast("Sijaintia ei saatu — salli paikannus selaimessa");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

// Direct Browser WebSocket MQTT Connection (switches topic dynamically per city!)
function connectDirectMqtt() {
  const clientId = "jouko-pwa-" + Math.random().toString(16).slice(2, 10);
  mqttClient = window.mqtt.connect(MQTT_WSS_URL, {
    clientId,
    clean: true,
    reconnectPeriod: 4000,
    connectTimeout: 15000,
  });

  mqttClient.on("connect", () => {
    state.mqttConnected = true;
    updateLiveBadge();
    subscribeCityMqtt(state.currentCity.mqttTopic);
  });

  mqttClient.on("close", () => {
    state.mqttConnected = false;
    updateLiveBadge();
  });

  mqttClient.on("offline", () => {
    state.mqttConnected = false;
    updateLiveBadge();
  });

  mqttClient.on("message", (topic, payload) => {
    // Ignore stale messages from previous city right after switching
    const expectedPrefix = state.currentCity.mqttTopic.replace(/#$/, "");
    if (!topic.startsWith(expectedPrefix)) return;

    try {
      const feed = window.GtfsRtDecoder.decodeFeedMessage(payload);
      const parts = topic.split("/");
      const topicMode = (parts[6] || "").toUpperCase();
      const topicRouteId = parts[7] || "";
      const topicDir = parts[8] !== "" && parts[8] !== undefined ? parseInt(parts[8], 10) : 0;
      const topicHeadsign = parts[9] || "";
      const topicTripId = parts[10] || "";
      const topicStopId = parts[11] || null;
      const topicVehicleId = parts[13] || "";
      const topicShortName = parts[18] || topicRouteId;
      const now = Date.now();

      let changed = false;
      for (const entity of feed.entity || []) {
        const vp = entity.vehicle;
        if (!vp || !vp.position) continue;
        const lat = vp.position.latitude;
        const lon = vp.position.longitude;
        if (typeof lat !== "number" || typeof lon !== "number" || (lat === 0 && lon === 0)) {
          continue;
        }

        const vehicleId = String(vp.vehicle?.id || entity.id || topicVehicleId || "");
        if (!vehicleId) continue;

        const rawRouteId = vp.trip?.routeId || topicRouteId || "";
        const tripId = vp.trip?.tripId || topicTripId || "";
        const routeMeta =
          state.routesById.get(rawRouteId) ||
          state.routesById.get(topicRouteId) ||
          state.routesByShortName.get(topicShortName) ||
          state.routesByShortName.get(rawRouteId);
        const routeId = routeMeta ? routeMeta.id : rawRouteId;
        const stopId = vp.stopId || topicStopId || null;
        const nextStop = stopId ? state.stopsById.get(stopId) : null;
        const speedMs = typeof vp.position.speed === "number" ? vp.position.speed : 0;

        const vehicleObj = {
          vehicleId,
          routeId,
          routeShortName: routeMeta?.shortName || topicShortName || routeId || "?",
          routeLongName: routeMeta?.longName || "",
          mode: routeMeta?.mode === "TRAM" || topicMode === "TRAM" ? "TRAM" : "BUS",
          directionId:
            vp.trip?.directionId !== undefined && vp.trip?.directionId !== null
              ? vp.trip.directionId
              : topicDir,
          headsign: vp.vehicle?.label || topicHeadsign || routeMeta?.longName || "",
          tripId,
          lat: Math.round(lat * 1e6) / 1e6,
          lon: Math.round(lon * 1e6) / 1e6,
          bearing: typeof vp.position.bearing === "number" ? Math.round(vp.position.bearing) : null,
          speedKmh: Math.max(0, Math.round(speedMs * 3.6)),
          stopId,
          nextStopName: nextStop?.name || null,
          currentStopSequence:
            vp.currentStopSequence !== undefined && vp.currentStopSequence !== null
              ? Number(vp.currentStopSequence)
              : null,
          currentStatus: vp.currentStatus || "IN_TRANSIT_TO",
          timestamp: vp.timestamp ? Number(vp.timestamp) : Math.floor(now / 1000),
          receivedAt: now,
          delayMinutes: null,
        };

        state.vehicles.set(vehicleId, vehicleObj);
        changed = true;
      }

      if (changed) scheduleVehicleRender();
    } catch {
      // Ignore malformed packet
    }
  });

  setInterval(() => {
    const now = Date.now();
    let removed = false;
    for (const [id, v] of state.vehicles.entries()) {
      if (now - v.receivedAt > STALE_VEHICLE_MS) {
        state.vehicles.delete(id);
        removed = true;
      }
    }
    if (removed) scheduleVehicleRender();
  }, 10000);
}

// Event Listeners
els.menuBtn.addEventListener("click", openMenu);
els.closeMenuBtn.addEventListener("click", closeMenu);
els.menuOverlay.addEventListener("click", (e) => {
  if (e.target === els.menuOverlay) closeMenu();
});

els.brandBtn.addEventListener("click", () => {
  stopFollowingBus();
  if (state.selectedRouteId) {
    selectRoute(null);
  } else {
    map.flyTo({ center: state.currentCity.center, zoom: state.currentCity.zoom, duration: 550 });
  }
});

els.selectRouteBtn.addEventListener("click", openRouteModal);
els.closeRouteModalBtn.addEventListener("click", closeRouteModal);
els.routeSearchInput.addEventListener("input", (e) => renderRouteList(e.target.value));
els.onlyActiveRoutesBtn.addEventListener("click", () => {
  state.onlyActiveRoutes = !state.onlyActiveRoutes;
  renderRouteList(els.routeSearchInput.value);
});
els.directionToggleBtn.addEventListener("click", cycleDirection);
els.clearRouteBtn.addEventListener("click", () => selectRoute(null));
els.stopFollowBtn.addEventListener("click", stopFollowingBus);
els.closeInfoCardBtn.addEventListener("click", closeInfoCard);
els.stopSearchBtn.addEventListener("click", openStopModal);
els.closeStopModalBtn.addEventListener("click", closeStopModal);
els.stopSearchInput.addEventListener("input", (e) => renderStopList(e.target.value));
els.closePlaceModalBtn.addEventListener("click", closePlaceModal);
els.placeAddressInput.addEventListener("input", (e) => {
  clearTimeout(placeSearchTimer);
  const val = e.target.value;
  placeSearchTimer = setTimeout(() => geocodeAddressQuery(val), 320);
});
els.placeUseGpsBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showToast("Selaimesi ei tue GPS-paikannusta");
    return;
  }
  els.placeUseGpsBtn.textContent = "Haetaan GPS-sijaintia…";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      els.placeUseGpsBtn.textContent = "📍 Tallenna nykyinen GPS-sijaintini tälle linjalle";
      addPlaceToCurrentRoute({
        label: els.placeLabelInput.value.trim() || "Oma sijainti",
        address: `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`,
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
      });
    },
    () => {
      els.placeUseGpsBtn.textContent = "📍 Tallenna nykyinen GPS-sijaintini tälle linjalle";
      showToast("GPS-sijaintia ei saatu — salli paikannus selaimessa");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});
els.locateBtn.addEventListener("click", locateUser);

els.toggleStopsBtn.classList.add("active");
els.toggleStopsBtn.addEventListener("click", () => {
  state.showAllStops = !state.showAllStops;
  els.toggleStopsBtn.classList.toggle("active", state.showAllStops);
  if (state.showAllStops && !state.selectedRouteId && map.getZoom() < 13.8) {
    showToast("Lähennä karttaa nähdäksesi pysäkit");
  }
  updateAllStopsSource();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenu();
    closeRouteModal();
    closeStopModal();
    closePlaceModal();
    closeInfoCard();
  }
});

// Bootstrap
async function init() {
  connectDirectMqtt();

  try {
    const res = await fetch("./data/cities.json");
    if (res.ok) {
      const meta = await res.json();
      if (meta.cities && meta.cities.length > 0) {
        state.cities = meta.cities;
      }
    }
  } catch {
    // Fall back to DEFAULT_CITIES
  }

  const m = /^#linja=(.+)$/.exec(window.location.hash);
  const initialRoute = m ? decodeURIComponent(m[1]) : null;
  const savedCityId = getSavedCityId();

  await switchCity(savedCityId, false, initialRoute);

  if ("serviceWorker" in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController) window.location.reload();
    });
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }
}

init();
