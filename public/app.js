const DEFAULT_CITIES = [
  {
    id: "lappeenranta",
    name: "Lappeenranta",
    brandSubtitle: "Lappeenrannan seudun joukkoliikenne",
    authorityName: "Jouko",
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
    brandSubtitle: "Kotkan seudun liikenne",
    authorityName: "Kotka",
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
    mqttTopic: "/gtfsrt/vp/Mikkeli/#",
    digitransitFeed: "Mikkeli",
    center: [27.2721, 61.6887],
    zoom: 12.7,
    stopPlaceholder: "Kirjoita pysäkin nimi (esim. Hallitustori, Matkakeskus, Rantakylä)...",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2, Rantakylä)...",
    addressPlaceholder: "Kirjoita osoite (esim. Porrassalmenkatu 20)...",
  },
];

const FAVORITES_VIEW_ID = "__favorites__";
const VR_MQTT_TOPIC = "/gtfsrt/vp/digitraffic/#";
const VR_RADIUS_METERS = 65000;

const STORAGE_KEYS = {
  city: "jouko_selected_city",
  places: "jouko_route_places_v1",
  favRoutes: "jouko_fav_routes_v1",
  favStops: "jouko_fav_stops_v1",
  theme: "jouko_theme_v1",
  showTrains: "jouko_show_trains_v1",
};

const MAP_STYLES = {
  light: "https://tiles.openfreemap.org/styles/bright",
  dark: "https://tiles.openfreemap.org/styles/dark",
};

const MQTT_WSS_URL = "wss://mqtt.digitransit.fi:443/";
const STALE_VEHICLE_MS = 90 * 1000;
const GLIDE_DURATION_MS = 850;
const CLUSTER_RADIUS_PX = 28;

const scheduleEngine = new window.ScheduleEngine();

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore
  }
}

function getSavedString(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function saveString(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch {
    // Ignore
  }
}

function resolveEffectiveTheme(choice) {
  if (choice === "dark" || choice === "light") return choice;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

const initialCityObj =
  DEFAULT_CITIES.find((c) => c.id === getSavedString(STORAGE_KEYS.city, "lappeenranta")) ||
  DEFAULT_CITIES[0];
const initialThemeChoice = getSavedString(STORAGE_KEYS.theme, "auto");
const initialEffectiveTheme = resolveEffectiveTheme(initialThemeChoice);
document.documentElement.dataset.theme = initialEffectiveTheme;

const state = {
  cities: [...DEFAULT_CITIES],
  currentCity: initialCityObj,
  dataGeneratedAt: null,
  themeChoice: initialThemeChoice,
  effectiveTheme: initialEffectiveTheme,
  showTrains: getSavedString(STORAGE_KEYS.showTrains, "0") === "1",
  routes: [],
  routesById: new Map(),
  routesByShortName: new Map(),
  routeDetailsCache: new Map(),
  stops: [],
  stopsById: new Map(),
  vehicles: new Map(),
  selectedRouteId: null, // null | FAVORITES_VIEW_ID | routeId
  selectedRouteDetails: null,
  selectedDirection: "all",
  selectedVehicleId: null,
  followingVehicleId: null,
  selectedStopId: null,
  goVehicleId: null,
  boardStopId: null,
  activeAlarm: null, // { type: 'getoff', vehicleId, tripId, stopId, stopName, seq, lat, lon } | { type: 'departure', cityId, stopId, stopName, triggerMin }
  wakeLock: null,
  showAllStops: true,
  onlyActiveRoutes: false,
  routePlaces: readJsonStorage(STORAGE_KEYS.places, {}),
  favRoutes: readJsonStorage(STORAGE_KEYS.favRoutes, {}),
  favStops: readJsonStorage(STORAGE_KEYS.favStops, {}),
  placeNearestEta: new Map(),
  activePlaceId: null,
  userPos: null,
  suggestedCityId: null,
  dismissedCitySuggest: false,
  mqttConnected: false,
  subscribedTopic: null,
  trainsSubscribed: false,
  mapLoaded: false,
  cityLoadSeq: 0,
  // Section B (#9 Service Alerts & #10 Door-to-Door Trip Planner)
  alerts: {
    list: [],
    byRouteId: new Map(),
    byRouteShortName: new Map(),
    byStopId: new Map(),
    cityWide: [],
    fetchedAt: 0,
  },
  tripOrigin: null, // { label, lat, lon }
  tripDest: null,   // { label, lat, lon }
  tripMode: "now",  // "now" | "depart" | "arrive"
  tripResults: [],
  activeTrip: null, // selected itinerary drawn on map
  tripCardOpen: false,
  tripSuggestField: null, // "from" | "to"
};

const els = {
  menuBtn: document.getElementById("menuBtn"),
  menuOverlay: document.getElementById("menuOverlay"),
  closeMenuBtn: document.getElementById("closeMenuBtn"),
  cityList: document.getElementById("cityList"),
  toggleTrainsBtn: document.getElementById("toggleTrainsBtn"),
  toggleTrainsPill: document.getElementById("toggleTrainsPill"),
  drawerAlertsBtn: document.getElementById("drawerAlertsBtn"),
  drawerAlertsBadge: document.getElementById("drawerAlertsBadge"),
  apiKeyInput: document.getElementById("apiKeyInput"),
  saveApiKeyBtn: document.getElementById("saveApiKeyBtn"),
  dataUpdatedText: document.getElementById("dataUpdatedText"),
  offlineBanner: document.getElementById("offlineBanner"),
  brandBtn: document.getElementById("brandBtn"),
  headerTitle: document.getElementById("headerTitle"),
  headerCity: document.getElementById("headerCity"),
  liveBadge: document.getElementById("liveBadge"),
  liveCount: document.getElementById("liveCount"),
  stopSearchBtn: document.getElementById("stopSearchBtn"),
  directionBar: document.getElementById("directionBar"),
  directionToggleBtn: document.getElementById("directionToggleBtn"),
  directionLabel: document.getElementById("directionLabel"),
  directionSwapText: document.getElementById("directionSwapText"),
  clearRouteBtn: document.getElementById("clearRouteBtn"),
  routeChipsStrip: document.getElementById("routeChipsStrip"),
  routeAlertStrip: document.getElementById("routeAlertStrip"),
  alertsPillBtn: document.getElementById("alertsPillBtn"),
  alertsPillText: document.getElementById("alertsPillText"),
  tripActiveBanner: document.getElementById("tripActiveBanner"),
  tripActiveText: document.getElementById("tripActiveText"),
  reopenTripCardBtn: document.getElementById("reopenTripCardBtn"),
  clearTripBtn: document.getElementById("clearTripBtn"),
  alarmBanner: document.getElementById("alarmBanner"),
  alarmBannerText: document.getElementById("alarmBannerText"),
  cancelAlarmBtn: document.getElementById("cancelAlarmBtn"),
  followBanner: document.getElementById("followBanner"),
  followBannerText: document.getElementById("followBannerText"),
  stopFollowBtn: document.getElementById("stopFollowBtn"),
  citySuggestBanner: document.getElementById("citySuggestBanner"),
  citySuggestText: document.getElementById("citySuggestText"),
  citySuggestAcceptBtn: document.getElementById("citySuggestAcceptBtn"),
  citySuggestDismissBtn: document.getElementById("citySuggestDismissBtn"),
  infoCard: document.getElementById("infoCard"),
  infoCardHandle: document.getElementById("infoCardHandle"),
  infoCardTitle: document.getElementById("infoCardTitle"),
  infoCardSubtitle: document.getElementById("infoCardSubtitle"),
  infoCardAlarmBtn: document.getElementById("infoCardAlarmBtn"),
  infoCardBoardBtn: document.getElementById("infoCardBoardBtn"),
  infoCardFavBtn: document.getElementById("infoCardFavBtn"),
  infoCardBody: document.getElementById("infoCardBody"),
  closeInfoCardBtn: document.getElementById("closeInfoCardBtn"),
  toggleStopsBtn: document.getElementById("toggleStopsBtn"),
  locateBtn: document.getElementById("locateBtn"),
  selectRouteBtn: document.getElementById("selectRouteBtn"),
  openTripPlannerBtn: document.getElementById("openTripPlannerBtn"),
  routeModal: document.getElementById("routeModal"),
  closeRouteModalBtn: document.getElementById("closeRouteModalBtn"),
  routeSearchInput: document.getElementById("routeSearchInput"),
  onlyActiveRoutesBtn: document.getElementById("onlyActiveRoutesBtn"),
  onlyActiveRoutesLabel: document.getElementById("onlyActiveRoutesLabel"),
  routeList: document.getElementById("routeList"),
  stopModal: document.getElementById("stopModal"),
  closeStopModalBtn: document.getElementById("closeStopModalBtn"),
  stopSearchInput: document.getElementById("stopSearchInput"),
  nearStopsGpsBtn: document.getElementById("nearStopsGpsBtn"),
  nearStopsGpsLabel: document.getElementById("nearStopsGpsLabel"),
  stopList: document.getElementById("stopList"),
  placeModal: document.getElementById("placeModal"),
  placeModalTitle: document.getElementById("placeModalTitle"),
  closePlaceModalBtn: document.getElementById("closePlaceModalBtn"),
  placeLabelInput: document.getElementById("placeLabelInput"),
  placeAddressInput: document.getElementById("placeAddressInput"),
  placeUseGpsBtn: document.getElementById("placeUseGpsBtn"),
  placeResultsList: document.getElementById("placeResultsList"),
  alertsModal: document.getElementById("alertsModal"),
  closeAlertsModalBtn: document.getElementById("closeAlertsModalBtn"),
  alertsModalMeta: document.getElementById("alertsModalMeta"),
  alertsList: document.getElementById("alertsList"),
  tripModal: document.getElementById("tripModal"),
  closeTripModalBtn: document.getElementById("closeTripModalBtn"),
  tripFromInput: document.getElementById("tripFromInput"),
  tripFromGpsBtn: document.getElementById("tripFromGpsBtn"),
  tripToInput: document.getElementById("tripToInput"),
  tripSwapBtn: document.getElementById("tripSwapBtn"),
  tripQuickPlaces: document.getElementById("tripQuickPlaces"),
  tripTimeInput: document.getElementById("tripTimeInput"),
  tripSearchBtn: document.getElementById("tripSearchBtn"),
  tripSuggestList: document.getElementById("tripSuggestList"),
  tripResultsList: document.getElementById("tripResultsList"),
  goOverlay: document.getElementById("goOverlay"),
  goLineBadge: document.getElementById("goLineBadge"),
  goTitle: document.getElementById("goTitle"),
  goStatus: document.getElementById("goStatus"),
  closeGoBtn: document.getElementById("closeGoBtn"),
  goHero: document.getElementById("goHero"),
  goStopsList: document.getElementById("goStopsList"),
  goWakeLockBtn: document.getElementById("goWakeLockBtn"),
  goShareBtn: document.getElementById("goShareBtn"),
  boardOverlay: document.getElementById("boardOverlay"),
  boardStopName: document.getElementById("boardStopName"),
  boardMeta: document.getElementById("boardMeta"),
  boardClock: document.getElementById("boardClock"),
  closeBoardBtn: document.getElementById("closeBoardBtn"),
  boardRows: document.getElementById("boardRows"),
  toast: document.getElementById("toast"),
};

// MapLibre GL Vector Map
const map = new maplibregl.Map({
  container: "map",
  style: MAP_STYLES[state.effectiveTheme],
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
    customAttribution: "Live GPS: Digitransit / Waltti / Digitraffic",
  }),
  "bottom-left"
);

if (map.touchZoomRotate && map.touchZoomRotate.disableRotation) {
  map.touchZoomRotate.disableRotation();
}

const busMarkers = new Map();
const savedPlaceMarkers = [];
const tripMarkers = [];
let placeSearchTimer = null;
let tripSuggestTimer = null;
let mqttClient = null;
let userMarker = null;
let stopRefreshTimer = null;
let boardRefreshTimer = null;
let boardClockTimer = null;
let toastTimer = null;
let renderScheduled = false;
let animFrameId = null;

function showToast(msg, duration = 2800) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), duration);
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

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters / 10) * 10} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

// Screen Wake Lock API (for GO Mode, Alarms, and Wallboard Mode)
async function setWakeLock(enable) {
  if (!("wakeLock" in navigator)) return false;
  try {
    if (enable && !state.wakeLock) {
      state.wakeLock = await navigator.wakeLock.request("screen");
      state.wakeLock.addEventListener("release", () => {
        state.wakeLock = null;
        syncWakeLockButton();
      });
    } else if (!enable && state.wakeLock) {
      await state.wakeLock.release();
      state.wakeLock = null;
    }
  } catch {
    state.wakeLock = null;
  }
  syncWakeLockButton();
  return Boolean(state.wakeLock);
}

function syncWakeLockButton() {
  if (!els.goWakeLockBtn) return;
  const active = Boolean(state.wakeLock);
  els.goWakeLockBtn.classList.toggle("active", active);
  els.goWakeLockBtn.textContent = active ? "☀ Näyttö pidetään päällä ✓" : "☀ Pidä näyttö päällä";
}

// Crisp 3-Tone Web Audio Chime + Vibration + Optional Notification (#3)
function triggerAlarmAlert(title, body) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      const notes = [659.25, 880, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + idx * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.28);
      });
    }
  } catch {
    // Ignore audio restriction errors
  }

  if (navigator.vibrate) {
    navigator.vibrate([260, 120, 260, 120, 420]);
  }

  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(title, { body, icon: "./icons/icon-192.png" });
    } catch {
      // Ignore
    }
  }

  showToast(`🔔 ${title} — ${body}`, 6500);
}

function requestNotificationPermissionQuietly() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().catch(() => {});
  }
}

function updateAlarmBanner() {
  const a = state.activeAlarm;
  if (!a) {
    els.alarmBanner.classList.add("hidden");
    if (!state.goVehicleId && !state.boardStopId) setWakeLock(false);
    return;
  }
  els.alarmBanner.classList.remove("hidden");
  if (a.type === "getoff") {
    els.alarmBannerText.textContent = `🔔 Jää pois: ${a.stopName}`;
  } else if (a.type === "departure") {
    els.alarmBannerText.textContent = `🔔 Lähtömuistutus: ${a.stopName} (${a.triggerMin} min)`;
  }
}

function cancelActiveAlarm() {
  state.activeAlarm = null;
  updateAlarmBanner();
  if (state.selectedStopId) updateStopAlarmButton(state.selectedStopId);
  if (state.selectedVehicleId) {
    const v = state.vehicles.get(state.selectedVehicleId);
    if (v) renderBusCardContent(v);
  }
  if (state.goVehicleId) renderGoOverlay();
}

function armGetOffAlarm(vehicle, stopItem) {
  requestNotificationPermissionQuietly();
  const stopObj = state.stopsById.get(stopItem.stopId);
  state.activeAlarm = {
    type: "getoff",
    vehicleId: vehicle.vehicleId,
    tripId: vehicle.tripId,
    stopId: stopItem.stopId,
    stopName: stopItem.stopName,
    seq: stopItem.seq,
    lat: stopObj?.lat || null,
    lon: stopObj?.lon || null,
  };
  setWakeLock(true);
  updateAlarmBanner();
  showToast(`🔔 Jää pois -hälytys asetettu: ${stopItem.stopName}`);
  if (state.selectedVehicleId === vehicle.vehicleId) renderBusCardContent(vehicle);
  if (state.goVehicleId === vehicle.vehicleId) renderGoOverlay();
}

function armDepartureAlarm(stopId) {
  const stop = state.stopsById.get(stopId);
  if (!stop) return;
  if (state.activeAlarm?.type === "departure" && state.activeAlarm.stopId === stopId) {
    cancelActiveAlarm();
    showToast("Lähtömuistutus poistettu");
    return;
  }
  requestNotificationPermissionQuietly();
  let triggerMin = 3;
  if (state.userPos) {
    const distM = window.haversineMeters(state.userPos[1], state.userPos[0], stop.lat, stop.lon);
    const walkMin = Math.max(1, Math.round(distM / 75));
    if (walkMin <= 15) triggerMin = walkMin + 1;
  }
  state.activeAlarm = {
    type: "departure",
    cityId: state.currentCity.id,
    stopId: stop.id,
    stopName: stop.name,
    triggerMin,
  };
  setWakeLock(true);
  updateAlarmBanner();
  updateStopAlarmButton(stop.id);
  showToast(`🔔 Muistutus asetettu: ${stop.name} (${triggerMin} min ennen lähtöä)`);
}

function evaluateGetOffAlarm(v) {
  const a = state.activeAlarm;
  if (!a || a.type !== "getoff" || a.vehicleId !== v.vehicleId) return;

  let triggered = false;
  if (v.currentStopSequence != null && a.seq != null && v.currentStopSequence >= a.seq - 1) {
    triggered = true;
  }
  if (!triggered && a.lat && a.lon) {
    const distM = window.haversineMeters(v.lat, v.lon, a.lat, a.lon);
    if (distM <= 350) triggered = true;
  }
  if (triggered) {
    const stopName = a.stopName;
    state.activeAlarm = null;
    updateAlarmBanner();
    triggerAlarmAlert("Valmistaudu jäämään pois!", `Seuraavana ${stopName} (Linja ${v.routeShortName})`);
    if (state.goVehicleId) renderGoOverlay();
  }
}

async function evaluateDepartureAlarm() {
  const a = state.activeAlarm;
  if (!a || a.type !== "departure") return;
  const data = await scheduleEngine.getStopDepartures(
    a.cityId,
    a.stopId,
    state.vehicles,
    state.routesById,
    state.stopsById,
    1
  );
  const next = data?.next;
  if (next && next.minutesUntil <= a.triggerMin) {
    const stopName = a.stopName;
    state.activeAlarm = null;
    updateAlarmBanner();
    if (state.selectedStopId === a.stopId) updateStopAlarmButton(a.stopId);
    triggerAlarmAlert(
      "Aika lähteä pysäkille!",
      `Linja ${next.routeShortName} lähtee pysäkiltä ${stopName} ${next.minutesUntil === 0 ? "nyt" : `${next.minutesUntil} min kuluttua`}`
    );
  }
}

setInterval(() => {
  if (state.activeAlarm?.type === "departure") evaluateDepartureAlarm();
}, 12000);

// Theme Management
function syncThemeButtons() {
  document.querySelectorAll(".theme-seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === state.themeChoice);
  });
}

function applyTheme(choice, reloadMapStyle = true) {
  state.themeChoice = choice;
  saveString(STORAGE_KEYS.theme, choice);
  const nextEffective = resolveEffectiveTheme(choice);
  const changed = nextEffective !== state.effectiveTheme;
  state.effectiveTheme = nextEffective;
  document.documentElement.dataset.theme = nextEffective;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = nextEffective === "dark" ? "#cc0070" : "#E6007E";
  syncThemeButtons();

  if (reloadMapStyle && changed && state.mapLoaded) {
    state.mapLoaded = false;
    map.setStyle(MAP_STYLES[nextEffective], { diff: false });
  }
}

if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (state.themeChoice === "auto") applyTheme("auto", true);
  });
}
syncThemeButtons();

// VR Trains Toggle (#8)
function syncTrainsToggleUi() {
  els.toggleTrainsBtn.classList.toggle("active", state.showTrains);
  els.toggleTrainsBtn.setAttribute("aria-pressed", String(state.showTrains));
  els.toggleTrainsPill.textContent = state.showTrains ? "Päällä" : "Pois";
}

function setShowTrains(enabled) {
  state.showTrains = enabled;
  saveString(STORAGE_KEYS.showTrains, enabled ? "1" : "0");
  syncTrainsToggleUi();

  if (!enabled) {
    if (mqttClient && state.trainsSubscribed) {
      mqttClient.unsubscribe(VR_MQTT_TOPIC);
      state.trainsSubscribed = false;
    }
    for (const [id, v] of state.vehicles.entries()) {
      if (v.mode === "RAIL") state.vehicles.delete(id);
    }
    renderVehicles();
  } else {
    if (mqttClient && state.mqttConnected && !state.trainsSubscribed) {
      mqttClient.subscribe(VR_MQTT_TOPIC, { qos: 0 });
      state.trainsSubscribed = true;
    }
    showToast("🚆 VR-junat näkyvissä kartalla (65 km säteellä)");
  }
  refreshCityAlerts();
}
syncTrainsToggleUi();

// Favorites Helpers
function getFavoriteRouteIds(cityId) {
  return state.favRoutes[cityId] || [];
}

function isFavoriteRoute(cityId, routeId) {
  return getFavoriteRouteIds(cityId).includes(routeId);
}

function toggleFavoriteRoute(cityId, routeId) {
  const list = new Set(getFavoriteRouteIds(cityId));
  if (list.has(routeId)) list.delete(routeId);
  else list.add(routeId);
  state.favRoutes[cityId] = [...list];
  writeJsonStorage(STORAGE_KEYS.favRoutes, state.favRoutes);
}

function isFavoriteStop(cityId, stopId) {
  return (state.favStops[cityId] || []).includes(stopId);
}

function toggleFavoriteStop(cityId, stopId) {
  const list = new Set(state.favStops[cityId] || []);
  const added = !list.has(stopId);
  if (added) list.add(stopId);
  else list.delete(stopId);
  state.favStops[cityId] = [...list];
  writeJsonStorage(STORAGE_KEYS.favStops, state.favStops);
  return added;
}

// Setup WebGL Route, Walk-Line, Arrow, Stop, and Stop Label Layers
function setupMapLayers() {
  state.mapLoaded = true;
  const isDark = state.effectiveTheme === "dark";
  const labelColor = isDark ? "#f1f5f9" : "#1e293b";
  const labelHalo = isDark ? "rgba(15, 23, 42, 0.92)" : "rgba(255, 255, 255, 0.95)";
  const routeColor = isDark ? "#f43f8e" : "#E6007E";

  for (const srcId of ["route-lines", "route-stops", "all-stops", "walk-line", "trip-walk", "trip-transit"]) {
    if (!map.getSource(srcId)) {
      map.addSource(srcId, { type: "geojson", data: emptyFeatureCollection() });
    }
  }

  // Walking dashed line from user GPS to selected stop (#2)
  if (!map.getLayer("walk-line-layer")) {
    map.addLayer({
      id: "walk-line-layer",
      type: "line",
      source: "walk-line",
      layout: { "line-cap": "round" },
      paint: {
        "line-color": "#2563eb",
        "line-width": 3.5,
        "line-dasharray": [2, 2],
        "line-opacity": 0.9,
      },
    });
  }

  // Door-to-door planned itinerary layers (#10)
  if (!map.getLayer("trip-walk-layer")) {
    map.addLayer({
      id: "trip-walk-layer",
      type: "line",
      source: "trip-walk",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": "#2563eb",
        "line-width": 4,
        "line-dasharray": [1.8, 1.8],
        "line-opacity": 0.92,
      },
    });
  }

  if (!map.getLayer("trip-transit-layer")) {
    map.addLayer({
      id: "trip-transit-layer",
      type: "line",
      source: "trip-transit",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": ["coalesce", ["get", "color"], routeColor],
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 4.5, 14, 6.5, 17, 8.5],
        "line-opacity": 0.95,
      },
    });
  }

  if (!map.getLayer("route-lines-primary")) {
    map.addLayer({
      id: "route-lines-primary",
      type: "line",
      source: "route-lines",
      layout: { "line-join": "round", "line-cap": "round" },
      paint: {
        "line-color": routeColor,
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 3.5, 14, 5.5, 17, 7.5],
        "line-opacity": 0.9,
      },
    });
  }

  if (!map.getLayer("route-direction-arrows")) {
    map.addLayer({
      id: "route-direction-arrows",
      type: "symbol",
      source: "route-lines",
      minzoom: 11.5,
      layout: {
        "symbol-placement": "line",
        "symbol-spacing": 90,
        "text-field": "▸",
        "text-font": ["Noto Sans Regular"],
        "text-size": ["interpolate", ["linear"], ["zoom"], 11.5, 13, 15, 16],
        "text-keep-upright": false,
        "text-rotation-alignment": "map",
        "text-allow-overlap": true,
        "text-ignore-placement": true,
      },
      paint: {
        "text-color": "#ffffff",
        "text-halo-color": routeColor,
        "text-halo-width": 1.2,
      },
    });
  }

  if (!map.getLayer("all-stops-layer")) {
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
        "circle-color": ["case", ["==", ["get", "selected"], true], "#111318", routeColor],
        "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 2,
        "circle-opacity": 0.95,
      },
    });
  }

  if (!map.getLayer("all-stop-labels")) {
    map.addLayer({
      id: "all-stop-labels",
      type: "symbol",
      source: "all-stops",
      minzoom: 15.3,
      layout: {
        "text-field": ["get", "name"],
        "text-font": ["Noto Sans Regular"],
        "text-size": 11,
        "text-offset": [0, 1.15],
        "text-anchor": "top",
        "text-max-width": 10,
      },
      paint: {
        "text-color": labelColor,
        "text-halo-color": labelHalo,
        "text-halo-width": 1.8,
      },
    });
  }

  if (!map.getLayer("route-stops-layer")) {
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
        "circle-color": ["case", ["==", ["get", "selected"], true], "#111318", routeColor],
        "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 2.2,
        "circle-opacity": 0.96,
      },
    });
  }

  if (!map.getLayer("route-stop-labels")) {
    map.addLayer({
      id: "route-stop-labels",
      type: "symbol",
      source: "route-stops",
      minzoom: 14.8,
      layout: {
        "text-field": ["get", "name"],
        "text-font": ["Noto Sans Regular"],
        "text-size": 11.5,
        "text-offset": [0, 1.2],
        "text-anchor": "top",
        "text-max-width": 11,
      },
      paint: {
        "text-color": labelColor,
        "text-halo-color": labelHalo,
        "text-halo-width": 2,
      },
    });
  }

  updateAllStopsSource();
  if (state.selectedRouteId === FAVORITES_VIEW_ID) {
    renderFavoriteRoutesOverlay();
  } else if (state.selectedRouteDetails) {
    renderSelectedRouteOverlay();
  }
  if (state.activeTrip) {
    drawActiveTripOnMap(state.activeTrip, false);
  }
}

map.on("style.load", setupMapLayers);

const handleStopLayerClick = (e) => {
  const feat = e.features && e.features[0];
  if (!feat || !feat.properties?.id) return;
  e.originalEvent.stopPropagation();
  openStopCard(feat.properties.id);
};

map.on("click", "route-stops-layer", handleStopLayerClick);
map.on("click", "all-stops-layer", handleStopLayerClick);

for (const layerId of ["route-stops-layer", "all-stops-layer"]) {
  map.on("mouseenter", layerId, () => {
    map.getCanvas().style.cursor = "pointer";
  });
  map.on("mouseleave", layerId, () => {
    map.getCanvas().style.cursor = "";
  });
}

map.on("click", (e) => {
  const queryLayers = ["route-stops-layer", "all-stops-layer"].filter((id) => map.getLayer(id));
  if (queryLayers.length === 0) {
    closeInfoCard();
    return;
  }
  const hits = map.queryRenderedFeatures(e.point, { layers: queryLayers });
  if (hits.length === 0) closeInfoCard();
});

map.on("dragstart", () => {
  if (state.followingVehicleId) stopFollowingBus();
});

function updateWalkLineToStop(stop) {
  if (!state.mapLoaded) return;
  const src = map.getSource("walk-line");
  if (!src) return;
  if (!stop || !state.userPos) {
    src.setData(emptyFeatureCollection());
    return;
  }
  src.setData({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: [state.userPos, [stop.lon, stop.lat]],
        },
        properties: {},
      },
    ],
  });
}

// Geographic interpolation loop (zero zoom drift!)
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
    if (anyActive) animFrameId = requestAnimationFrame(tick);
    else animFrameId = null;
  };
  animFrameId = requestAnimationFrame(tick);
}

// Overlapping Vehicle Cluster Picker
function handleBusMarkerClick(vehicleId) {
  const clickedEntry = busMarkers.get(vehicleId);
  if (!clickedEntry) {
    openBusCard(vehicleId);
    return;
  }
  const clickedPt = map.project([clickedEntry.curLon, clickedEntry.curLat]);
  const overlapping = [];
  for (const [id, entry] of busMarkers.entries()) {
    const pt = map.project([entry.curLon, entry.curLat]);
    if (Math.hypot(pt.x - clickedPt.x, pt.y - clickedPt.y) <= CLUSTER_RADIUS_PX) {
      const v = state.vehicles.get(id);
      if (v) overlapping.push(v);
    }
  }
  if (overlapping.length > 1) openClusterPickerCard(overlapping);
  else openBusCard(vehicleId);
}

function openClusterPickerCard(vehicles) {
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);
  state.selectedStopId = null;
  state.selectedVehicleId = null;
  els.infoCardFavBtn.classList.add("hidden");
  els.infoCardAlarmBtn.classList.add("hidden");
  els.infoCardBoardBtn.classList.add("hidden");
  els.infoCardTitle.textContent = `${vehicles.length} ajoneuvoa tässä kohdassa`;
  els.infoCardSubtitle.textContent = "Valitse tarkasteltava linja:";

  vehicles.sort((a, b) =>
    (a.routeShortName || "").localeCompare(b.routeShortName || "", "fi", { numeric: true })
  );

  els.infoCardBody.innerHTML = `<div class="cluster-list">
    ${vehicles
      .map((v) => {
        const isTram = v.mode === "TRAM";
        const isRail = v.mode === "RAIL";
        const badgeCls = isTram ? " is-tram" : isRail ? " is-rail" : "";
        const iconPrefix = isTram ? "🚋 " : isRail ? "🚆 " : "";
        const dest = v.headsign ? `→ ${escapeHtml(v.headsign)}` : v.routeLongName || "Linja " + v.routeShortName;
        const speed = v.speedKmh > 0 ? `${v.speedKmh} km/h` : "Pysäkillä";
        return `<button class="cluster-item" data-pick-vid="${escapeHtml(v.vehicleId)}">
          <span class="cluster-badge${badgeCls}"${isRail ? ' style="background:#00a14b"' : ""}>${iconPrefix}${escapeHtml(v.routeShortName)}</span>
          <div class="cluster-info">
            <div class="cluster-dest">${dest}</div>
            <div class="cluster-meta">${escapeHtml(v.nextStopName || "")}${v.nextStopName ? " · " : ""}${speed}</div>
          </div>
        </button>`;
      })
      .join("")}
  </div>`;

  els.infoCardBody.querySelectorAll("[data-pick-vid]").forEach((btn) => {
    btn.addEventListener("click", () => openBusCard(btn.dataset.pickVid));
  });

  els.infoCard.classList.remove("hidden");
}

function createBusMarkerEntry(v, isSelected, showHalo) {
  const el = document.createElement("div");
  el.className = "bus-marker-el";

  const modeClass = v.mode === "TRAM" ? " is-tram" : v.mode === "RAIL" ? " is-rail" : "";
  const wrap = document.createElement("div");
  wrap.className = `bus-badge-wrap${isSelected ? " selected" : ""}${modeClass}`;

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
  const num = v.mode === "RAIL" ? `🚆 ${v.routeShortName}` : String(v.routeShortName || "?");
  pill.className = `bus-pill${num.length >= 3 ? " wide" : ""}`;
  pill.textContent = num;

  wrap.appendChild(halo);
  wrap.appendChild(headingRing);
  wrap.appendChild(pill);
  el.appendChild(wrap);

  el.addEventListener("click", (e) => {
    e.stopPropagation();
    handleBusMarkerClick(v.vehicleId);
  });

  const marker = new maplibregl.Marker({ element: el, anchor: "center" })
    .setLngLat([v.lon, v.lat])
    .addTo(map);

  el.style.zIndex = isSelected ? "20" : v.mode === "RAIL" ? "12" : "10";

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
  const num = v.mode === "RAIL" ? `🚆 ${v.routeShortName}` : String(v.routeShortName || "?");
  if (entry.pill.textContent !== num) {
    entry.pill.textContent = num;
    entry.pill.className = `bus-pill${num.length >= 3 ? " wide" : ""}`;
  }
  const modeClass = v.mode === "TRAM" ? " is-tram" : v.mode === "RAIL" ? " is-rail" : "";
  entry.wrap.className = `bus-badge-wrap${isSelected ? " selected" : ""}${modeClass}`;
  entry.halo.style.display = showHalo ? "" : "none";
  entry.el.style.zIndex = isSelected ? "20" : v.mode === "RAIL" ? "12" : "10";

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
  for (const entry of busMarkers.values()) entry.marker.remove();
  busMarkers.clear();
  state.vehicles.clear();
}

function shouldShowVehicle(v) {
  if (v.mode === "RAIL") {
    return state.showTrains && !state.selectedRouteId;
  }
  if (!state.selectedRouteId) return true;
  if (state.selectedRouteId === FAVORITES_VIEW_ID) {
    return isFavoriteRoute(state.currentCity.id, v.routeId);
  }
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

function getOppositeDirectionBusCount() {
  if (
    !state.selectedRouteId ||
    state.selectedRouteId === FAVORITES_VIEW_ID ||
    state.selectedDirection === "all"
  ) {
    return 0;
  }
  const dirs = state.selectedRouteDetails?.directions || [];
  if (dirs.length < 2) return 0;
  let cnt = 0;
  for (const v of state.vehicles.values()) {
    if (
      v.mode !== "RAIL" &&
      (v.routeId === state.selectedRouteId || v.routeShortName === state.selectedRouteId) &&
      v.directionId !== state.selectedDirection
    ) {
      cnt++;
    }
  }
  return cnt;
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
    evaluateGetOffAlarm(v);
    if (!shouldShowVehicle(v)) continue;
    visibleIds.add(v.vehicleId);
    visibleList.push(v);

    const isSelected =
      state.selectedVehicleId === v.vehicleId || state.followingVehicleId === v.vehicleId;
    const showHalo =
      (Boolean(state.selectedRouteId) && v.mode !== "RAIL") || isSelected;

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

  if (state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) {
    updateDirectionSwapHint();
    renderRouteChipsStrip(visibleList);
  }

  if (state.followingVehicleId) {
    const followed = state.vehicles.get(state.followingVehicleId);
    if (followed) map.easeTo({ center: [followed.lon, followed.lat], duration: 700 });
  }

  if (state.selectedVehicleId) {
    const cur = state.vehicles.get(state.selectedVehicleId);
    if (cur) renderBusCardContent(cur);
  }

  if (state.goVehicleId) {
    renderGoOverlay();
  }

  if (!els.routeModal.classList.contains("hidden")) {
    renderRouteList(els.routeSearchInput.value);
  }
}

function updateDirectionSwapHint() {
  if (!els.directionSwapText) return;
  const opp = getOppositeDirectionBusCount();
  els.directionSwapText.textContent = opp > 0 ? `Käännä (${opp})` : "Käännä";
}

function renderRouteChipsStrip(vehiclesOnRoute = getVisibleRouteVehicles()) {
  if (!state.selectedRouteId || state.selectedRouteId === FAVORITES_VIEW_ID) {
    els.routeChipsStrip.innerHTML = "";
    return;
  }

  const prevScrollLeft = els.routeChipsStrip.scrollLeft;
  const places = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);

  let html = "";

  for (const p of places) {
    const activeClass = state.activePlaceId === p.id ? " active" : "";
    const eta = state.placeNearestEta.get(p.id);
    let etaHtml = "";
    if (eta && eta.mins !== null && eta.mins !== undefined) {
      const minLabel = eta.mins === 0 ? "Nyt" : `${eta.mins} min`;
      etaHtml = ` <span class="place-chip-eta">· ${eta.realtime ? "● " : ""}${minLabel}</span>`;
    }
    const titleAttr = eta
      ? `${p.address} — lähin pysäkki: ${eta.stopName} (${formatDistance(eta.distM)})`
      : p.address;
    html += `<button class="place-chip${activeClass}" data-place-id="${escapeHtml(p.id)}" title="${escapeHtml(titleAttr)}">
      <span>📍 ${escapeHtml(p.label)}</span>${etaHtml}
    </button>`;
  }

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
        return `<button class="live-bus-chip${isFollowing ? " following" : ""}" data-vid="${escapeHtml(v.vehicleId)}" title="Keskitä ja seuraa GPS:llä">
          <span class="chip-dot"></span>
          <span>${dest}${speed}</span>
        </button>`;
      })
      .join("");
  } else if (places.length === 0) {
    html += `<span class="live-bus-empty">Ei busseja tähän suuntaan</span>`;
  }

  if (places.length > 0) {
    html += `<button class="place-chip fit-chip" id="fitWholeRouteBtn" title="Näytä koko reitti kartalla">Koko reitti</button>`;
  }
  html += `<button class="place-chip add-chip" id="openPlaceModalBtn" title="Lisää tai muokkaa linjan osoitteita">+ Osoite</button>`;

  els.routeChipsStrip.innerHTML = html;
  els.routeChipsStrip.scrollLeft = prevScrollLeft;

  els.routeChipsStrip.querySelectorAll(".place-chip[data-place-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const place = places.find((x) => x.id === btn.dataset.placeId);
      if (place) {
        focusSavedPlace(place, true);
        const eta = state.placeNearestEta.get(place.id);
        if (eta && eta.stopId) {
          openStopCard(eta.stopId, `Lähin pysäkki kohteelle ${place.label} (${formatDistance(eta.distM)})`);
        }
      }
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

async function refreshSavedPlacesNearestEta() {
  state.placeNearestEta.clear();
  if (!state.selectedRouteId || !state.selectedRouteDetails) return;

  const cityId = state.currentCity.id;
  const routeId = state.selectedRouteId;
  const places = getPlacesForRoute(cityId, routeId);
  if (places.length === 0) return;

  const dirs = state.selectedRouteDetails.directions || [];
  const activeDir = dirs.find((d) => d.directionId === state.selectedDirection) || dirs[0];
  const dirStops = activeDir?.stops || [];
  if (dirStops.length === 0) return;

  await Promise.all(
    places.map(async (p) => {
      let bestStop = null;
      let bestDist = Infinity;
      for (const s of dirStops) {
        const d = window.haversineMeters(p.lat, p.lon, s.lat, s.lon);
        if (d < bestDist) {
          bestDist = d;
          bestStop = s;
        }
      }
      if (!bestStop) return;
      const depData = await scheduleEngine.getStopDepartures(
        cityId,
        bestStop.id,
        state.vehicles,
        state.routesById,
        state.stopsById,
        1,
        routeId
      );
      if (state.selectedRouteId !== routeId || state.currentCity.id !== cityId) return;
      const next = depData?.next || null;
      state.placeNearestEta.set(p.id, {
        stopId: bestStop.id,
        stopName: bestStop.name,
        distM: bestDist,
        mins: next ? next.minutesUntil : null,
        realtime: next ? next.realtime : false,
      });
    })
  );

  renderRouteChipsStrip();
}

function focusAndFollowBus(vehicleId) {
  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  state.followingVehicleId = vehicleId;
  els.followBannerText.textContent = `GPS-seuranta: ${v.mode === "RAIL" ? "Juna" : "Linja"} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  els.followBanner.classList.remove("hidden");
  map.flyTo({ center: [v.lon, v.lat], zoom: Math.max(map.getZoom(), 15), duration: 600 });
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
  if (!navigator.onLine) {
    els.liveBadge.classList.add("offline");
    els.liveCount.textContent = "Offline";
    els.offlineBanner.classList.remove("hidden");
    return;
  }
  els.offlineBanner.classList.add("hidden");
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

  if ((state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) || !state.showAllStops) {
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

// Saved Route Addresses
function getRoutePlacesKey(cityId, routeId) {
  return `${cityId}:${routeId}`;
}

function getPlacesForRoute(cityId, routeId) {
  if (!cityId || !routeId || routeId === FAVORITES_VIEW_ID) return [];
  return state.routePlaces[getRoutePlacesKey(cityId, routeId)] || [];
}

function clearSavedPlaceMarkers() {
  while (savedPlaceMarkers.length > 0) savedPlaceMarkers.pop().remove();
}

function focusSavedPlace(place, animate = true) {
  if (!place) return;
  stopFollowingBus();
  state.activePlaceId = place.id;
  renderRouteChipsStrip();
  if (animate) map.flyTo({ center: [place.lon, place.lat], zoom: 15.5, duration: 600 });
  else map.jumpTo({ center: [place.lon, place.lat], zoom: 15.5 });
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
  if (!state.selectedRouteId || state.selectedRouteId === FAVORITES_VIEW_ID) return;
  const places = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);
  for (const p of places) {
    const el = document.createElement("div");
    el.className = "saved-place-marker";
    el.innerHTML = `<div class="saved-place-pill"><span>📍</span><span>${escapeHtml(p.label)}</span></div><div class="saved-place-stem"></div>`;
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      focusSavedPlace(p, true);
      const eta = state.placeNearestEta.get(p.id);
      if (eta && eta.stopId) {
        openStopCard(eta.stopId, `Lähin pysäkki kohteelle ${p.label} (${formatDistance(eta.distM)})`);
      } else {
        showToast(`${p.label}: ${p.address}`);
      }
    });
    const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
      .setLngLat([p.lon, p.lat])
      .addTo(map);
    savedPlaceMarkers.push(marker);
  }
}

function addPlaceToCurrentRoute({ label, address, lat, lon }) {
  if (!state.selectedRouteId || state.selectedRouteId === FAVORITES_VIEW_ID) return;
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
  writeJsonStorage(STORAGE_KEYS.places, state.routePlaces);
  closePlaceModal();
  renderRouteChipsStrip();
  renderSavedPlaceMarkers();
  focusSavedPlace(place, true);
  refreshSavedPlacesNearestEta();
  showToast(`Osoite tallennettu: ${place.label}`);
}

function deletePlaceFromCurrentRoute(placeId) {
  if (!state.selectedRouteId) return;
  const key = getRoutePlacesKey(state.currentCity.id, state.selectedRouteId);
  const next = (state.routePlaces[key] || []).filter((p) => p.id !== placeId);
  if (next.length > 0) state.routePlaces[key] = next;
  else delete state.routePlaces[key];
  writeJsonStorage(STORAGE_KEYS.places, state.routePlaces);
  state.placeNearestEta.delete(placeId);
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
  els.placeAddressInput.placeholder = state.currentCity.addressPlaceholder || "Kirjoita osoite...";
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
        (item, idx) => `<button class="route-item standalone" data-geo-idx="${idx}">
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
  if (window.DigitransitApi) {
    try {
      results = await window.DigitransitApi.geocodeAutocomplete(q, cityLat, cityLon, 6);
    } catch {
      results = [];
    }
  }
  if (results.length === 0) {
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
      // Ignore
    }
  }

  if (els.placeAddressInput.value.trim() === q) {
    renderPlaceModalContent(results, false);
  }
}

// #1 "Omat linjat" Combined Favorites Overlay
async function renderFavoriteRoutesOverlay(fitBounds = false) {
  const cityId = state.currentCity.id;
  const favIds = getFavoriteRouteIds(cityId).filter((id) => state.routesById.has(id));
  if (favIds.length === 0) {
    selectRoute(null);
    return;
  }

  els.headerTitle.textContent = "★ Omat linjat";
  els.directionBar.classList.remove("hidden");
  els.directionLabel.textContent = `Suosikkilinjat: ${favIds
    .map((id) => state.routesById.get(id)?.shortName || id)
    .join(", ")}`;
  const swapIcon = document.getElementById("directionSwapIcon");
  if (swapIcon) swapIcon.style.display = "none";
  els.routeChipsStrip.innerHTML = "";
  els.routeAlertStrip.classList.add("hidden");
  clearSavedPlaceMarkers();

  const detailsList = await Promise.all(
    favIds.map((id) => fetchRouteDetails(cityId, id).catch(() => null))
  );
  if (state.selectedRouteId !== FAVORITES_VIEW_ID || state.currentCity.id !== cityId) return;

  const lineFeatures = [];
  const allCoords = [];
  for (const det of detailsList) {
    if (!det || !det.directions?.[0]?.shape) continue;
    const coords = det.directions[0].shape.map((pt) => [pt[1], pt[0]]);
    lineFeatures.push({
      type: "Feature",
      geometry: { type: "LineString", coordinates: coords },
      properties: {},
    });
    for (const c of coords) allCoords.push(c);
  }

  if (state.mapLoaded) {
    map.getSource("route-lines")?.setData({ type: "FeatureCollection", features: lineFeatures });
    map.getSource("route-stops")?.setData(emptyFeatureCollection());
    updateAllStopsSource();
  }

  if (fitBounds && allCoords.length > 1) {
    const bounds = new maplibregl.LngLatBounds(allCoords[0], allCoords[0]);
    for (const c of allCoords) bounds.extend(c);
    map.fitBounds(bounds, { padding: 48, maxZoom: 14.5, duration: 550 });
  }
}

function renderSelectedRouteOverlay() {
  if (state.selectedRouteId === FAVORITES_VIEW_ID) {
    renderFavoriteRoutesOverlay(false);
    return [];
  }

  const details = state.selectedRouteDetails;
  if (!details) {
    els.directionBar.classList.add("hidden");
    els.headerTitle.textContent = "Kaikki linjat";
    clearSavedPlaceMarkers();
    els.routeChipsStrip.innerHTML = "";
    els.routeAlertStrip.classList.add("hidden");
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
  updateDirectionSwapHint();

  if (activeDirs[0]) {
    els.directionLabel.textContent = activeDirs[0].label || activeDirs[0].headsign;
  } else {
    els.directionLabel.textContent = details.longName || `Linja ${details.shortName}`;
  }
  updateRouteAlertStrip();

  const lineFeatures = [];
  const stopFeatures = [];
  const allCoordsLngLat = [];
  const addedStops = new Set();

  for (const dir of activeDirs) {
    if (dir.shape && dir.shape.length > 1) {
      const coords = dir.shape.map((pt) => [pt[1], pt[0]]);
      lineFeatures.push({
        type: "Feature",
        geometry: { type: "LineString", coordinates: coords },
        properties: {},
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
    const cached = state.routeDetailsCache.get(cacheKey);
    if (cached.trips && state.currentCity.id === cityId) {
      scheduleEngine.registerRouteTrips(cached.trips);
    }
    return cached;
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

async function selectRoute(routeId, fitBounds = true, preferredDirection = null) {
  closeRouteModal();
  closeInfoCard();
  stopFollowingBus();

  if (!routeId) {
    state.selectedRouteId = null;
    state.selectedRouteDetails = null;
    state.selectedDirection = "all";
    state.placeNearestEta.clear();
    history.replaceState(null, "", "#");
    renderSelectedRouteOverlay();
    renderVehicles();
    return;
  }

  if (routeId === FAVORITES_VIEW_ID) {
    state.selectedRouteId = FAVORITES_VIEW_ID;
    state.selectedRouteDetails = null;
    state.selectedDirection = "all";
    state.placeNearestEta.clear();
    history.replaceState(null, "", "#suosikit");
    renderVehicles();
    await renderFavoriteRoutesOverlay(fitBounds);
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
    refreshSavedPlacesNearestEta();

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
  if (state.selectedRouteId === FAVORITES_VIEW_ID) return;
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
  refreshSavedPlacesNearestEta();
}

// Menu Drawer & Cities
function openMenu() {
  renderCityList();
  syncThemeButtons();
  syncTrainsToggleUi();
  if (els.apiKeyInput && window.DigitransitApi) {
    els.apiKeyInput.value = window.DigitransitApi.getApiKey();
  }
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
      if (id && id !== state.currentCity.id) switchCity(id, true);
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
  if (state.showTrains && !state.trainsSubscribed) {
    mqttClient.subscribe(VR_MQTT_TOPIC, { qos: 0 });
    state.trainsSubscribed = true;
  }
}

async function switchCity(cityId, animateMove = true, initialHashState = null) {
  const city = state.cities.find((c) => c.id === cityId) || state.cities[0];
  if (!city) return;

  const seq = ++state.cityLoadSeq;
  state.currentCity = city;
  state.suggestedCityId = null;
  els.citySuggestBanner.classList.add("hidden");
  saveString(STORAGE_KEYS.city, city.id);

  document.title = `Jouko – ${city.name}`;
  els.headerCity.textContent = city.name;
  els.routeSearchInput.placeholder = city.routePlaceholder || "Hae linjaa tai määränpäätä...";
  els.stopSearchInput.placeholder = city.stopPlaceholder || "Kirjoita pysäkin nimi...";

  stopFollowingBus();
  closeInfoCard();
  clearPlannedTrip();
  state.selectedRouteId = null;
  state.selectedRouteDetails = null;
  state.selectedDirection = "all";
  state.activePlaceId = null;
  state.placeNearestEta.clear();
  clearSavedPlaceMarkers();
  els.routeChipsStrip.innerHTML = "";
  clearAllBusMarkers();
  scheduleEngine.setCity(city.id);

  if (state.mapLoaded) {
    map.getSource("route-lines")?.setData(emptyFeatureCollection());
    map.getSource("route-stops")?.setData(emptyFeatureCollection());
    map.getSource("all-stops")?.setData(emptyFeatureCollection());
    map.getSource("walk-line")?.setData(emptyFeatureCollection());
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

  subscribeCityMqtt(city.mqttTopic);
  refreshCityAlerts();

  try {
    const [routesRes, stopsRes] = await Promise.all([
      fetch(`./data/${encodeURIComponent(city.id)}/routes.json`),
      fetch(`./data/${encodeURIComponent(city.id)}/stops.json`),
    ]);
    if (seq !== state.cityLoadSeq) return;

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

    for (const v of state.vehicles.values()) {
      if (v.mode === "RAIL") continue;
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

    scheduleEngine.ensureCalendarsLoaded(city.id);

    if (initialHashState?.boardStopId && state.stopsById.has(initialHashState.boardStopId)) {
      openBoardMode(initialHashState.boardStopId);
    } else if (initialHashState?.favorites && getFavoriteRouteIds(city.id).length > 0) {
      selectRoute(FAVORITES_VIEW_ID, true);
    } else if (initialHashState?.routeId && state.routesById.has(initialHashState.routeId)) {
      selectRoute(initialHashState.routeId, true);
    } else if (animateMove) {
      showToast(`Kaupunki: ${city.name}`);
    }
  } catch {
    if (seq === state.cityLoadSeq) {
      showToast(`Reittitietojen lataus epäonnistui (${city.name})`);
    }
  }
}

// Stop Departures Card (#2 Walk ETA + Dashed Line, #3 Departure Alarm, #6 Wallboard Button)
async function openStopCard(stopId, customSubtitle = null) {
  stopFollowingBus();
  state.tripCardOpen = false;
  state.selectedVehicleId = null;
  state.selectedStopId = stopId;
  renderVehicles();
  if (state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) {
    renderSelectedRouteOverlay();
  } else {
    updateAllStopsSource();
  }

  const stopObj = state.stopsById.get(stopId);
  updateWalkLineToStop(stopObj);
  els.infoCardTitle.textContent = stopObj ? stopObj.name : "Pysäkki";
  els.infoCardSubtitle.textContent = customSubtitle || "Seuraavat arvioidut lähdöt:";
  updateStopFavButton(stopId);
  updateStopAlarmButton(stopId);
  els.infoCardBoardBtn.classList.remove("hidden");
  els.infoCardBody.innerHTML = `<div class="dep-empty">Ladataan aikatauluja…</div>`;
  els.infoCard.classList.remove("hidden");

  await renderStopDepartures(stopId, customSubtitle);

  clearInterval(stopRefreshTimer);
  stopRefreshTimer = setInterval(() => {
    if (state.selectedStopId === stopId) renderStopDepartures(stopId, customSubtitle);
  }, 15000);
}

function updateStopFavButton(stopId) {
  if (!stopId) {
    els.infoCardFavBtn.classList.add("hidden");
    return;
  }
  const fav = isFavoriteStop(state.currentCity.id, stopId);
  els.infoCardFavBtn.classList.remove("hidden");
  els.infoCardFavBtn.classList.toggle("is-fav", fav);
  els.infoCardFavBtn.textContent = fav ? "★" : "☆";
  els.infoCardFavBtn.title = fav ? "Poista suosikkipysäkeistä" : "Lisää suosikkipysäkiksi";
}

function updateStopAlarmButton(stopId) {
  if (!stopId) {
    els.infoCardAlarmBtn.classList.add("hidden");
    return;
  }
  const armed = state.activeAlarm?.type === "departure" && state.activeAlarm.stopId === stopId;
  els.infoCardAlarmBtn.classList.remove("hidden");
  els.infoCardAlarmBtn.classList.toggle("active", armed);
  els.infoCardAlarmBtn.title = armed ? "Poista lähtömuistutus" : "Muistuta ennen lähtöä";
}

function formatDepartureChipHtml(d) {
  const isLate = d.realtime && d.delayMinutes >= 2;
  const cls = isLate ? " is-late" : d.realtime ? " is-live" : "";
  const dot = d.realtime ? `<span class="dep-live-dot" title="Reaaliaikainen GPS"></span>` : "";

  if (d.minutesUntil <= 15) {
    const minStr = d.minutesUntil === 0 ? "Nyt" : `${d.minutesUntil} min`;
    const clockPart = isLate
      ? `<span class="dep-clock-sub">${escapeHtml(d.estimatedTime)}</span><span class="dep-sched-strike">${escapeHtml(d.scheduledTime)}</span>`
      : `<span class="dep-clock-sub">(${escapeHtml(d.estimatedTime)})</span>`;
    return `<span class="dep-time${cls}">${dot}<span class="dep-min">${minStr}</span>${clockPart}</span>`;
  }

  const strike = isLate
    ? `<span class="dep-sched-strike">${escapeHtml(d.scheduledTime)}</span>`
    : "";
  return `<span class="dep-time${cls}">${dot}${escapeHtml(d.estimatedTime)}${strike}</span>`;
}

function buildWalkFeasibilityHtml(stop, nextDep) {
  if (!state.userPos || !stop) return "";
  const distM = window.haversineMeters(state.userPos[1], state.userPos[0], stop.lat, stop.lon);
  if (distM > 5000) return ""; // User is far away (e.g. another city)
  const walkMin = Math.max(1, Math.round(distM / 75));

  if (!nextDep) {
    return `<div class="walk-badge"><span>🚶 ${walkMin} min kävely (${formatDistance(distM)})</span></div>`;
  }
  const diff = nextDep.minutesUntil - walkMin;
  let cls = "ok";
  let verdict = "🟢 Ehdit hyvin";
  if (diff < 0) {
    cls = "miss";
    verdict = "🔴 Et ehdi seuraavaan";
  } else if (diff <= 1) {
    cls = "tight";
    verdict = "🟡 Reipasta vauhtia!";
  }
  return `<div class="walk-badge ${cls}">
    <span>${verdict}</span>
    <span>🚶 ${walkMin} min (${formatDistance(distM)})</span>
  </div>`;
}

async function renderStopDepartures(stopId, customSubtitle = null) {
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

  const walkHtml = buildWalkFeasibilityHtml(data.stop, data.next);
  const stopAlertsHtml = buildInlineAlertsHtml(getAlertsForStop(stopId, data.byRoute));

  if (!data.byRoute || data.byRoute.length === 0) {
    els.infoCardBody.innerHTML = `${stopAlertsHtml}${walkHtml}<div class="dep-empty">Ei tulevia lähtöjä lähitunteina tältä pysäkiltä.</div>`;
    return;
  }

  els.infoCardTitle.textContent = data.stop.name;
  els.infoCardSubtitle.textContent = customSubtitle || "Seuraavat arvioidut lähdöt:";

  els.infoCardBody.innerHTML =
    stopAlertsHtml +
    walkHtml +
    data.byRoute
      .map((grp) => {
        const timesHtml = grp.departures.map(formatDepartureChipHtml).join("");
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

// #5 Share Live Vehicle / ETA (Web Share API + Clipboard Fallback)
async function shareVehicleLive(v) {
  if (!v) return;
  const upcoming = scheduleEngine.getVehicleUpcomingStops(v, state.stopsById, 3);
  const nextStr = upcoming[0]
    ? ` Seuraava pysäkki: ${upcoming[0].stopName} (${upcoming[0].minutesUntil === 0 ? "nyt" : upcoming[0].minutesUntil + " min"}, klo ${upcoming[0].estimatedTime}).`
    : "";
  const baseUrl = window.location.origin + window.location.pathname;
  const shareUrl = v.mode !== "RAIL" && v.routeId ? `${baseUrl}#linja=${encodeURIComponent(v.routeId)}` : baseUrl;
  const label = v.mode === "TRAM" ? "ratikassa" : v.mode === "RAIL" ? "junassa" : "bussissa";
  const text = `Olen ${label} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""} (${state.currentCity.name}).${nextStr}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: `Jouko – Linja ${v.routeShortName}`, text, url: shareUrl });
      return;
    } catch {
      // User cancelled or unsupported
    }
  }
  try {
    await navigator.clipboard.writeText(`${text} ${shareUrl}`);
    showToast("Live-seurantaviesti kopioitu leikepöydälle!");
  } catch {
    showToast("Jakaminen ei ole tuettu tässä selaimessa");
  }
}

// Bus / Tram / VR Train Info Card (#3 Alarm bells, #4 GO button, #5 Share button, #7 Accessibility)
function openBusCard(vehicleId) {
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);
  state.tripCardOpen = false;
  const hadStop = state.selectedStopId !== null;
  state.selectedStopId = null;
  state.selectedVehicleId = vehicleId;
  els.infoCardFavBtn.classList.add("hidden");
  els.infoCardAlarmBtn.classList.add("hidden");
  els.infoCardBoardBtn.classList.add("hidden");
  renderVehicles();
  if (hadStop) {
    if (state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) {
      renderSelectedRouteOverlay();
    } else {
      updateAllStopsSource();
    }
  }

  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  if (v.mode !== "RAIL" && v.routeId && !scheduleEngine.tripTimings.has(v.tripId)) {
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
  const ageSec = Math.max(0, Math.round((Date.now() - v.receivedAt) / 1000));
  let delayMinutes = v.delayMinutes;
  if (v.mode !== "RAIL") {
    const dSec = scheduleEngine.estimateTripDelaySeconds(v, state.stopsById);
    if (dSec !== null) delayMinutes = Math.round(dSec / 60);
  }

  let scheduleText = "Live GPS";
  let scheduleClass = "ok";
  if (delayMinutes !== null && delayMinutes !== undefined) {
    if (delayMinutes <= 1 && delayMinutes >= -1) scheduleText = "Ajallaan";
    else if (delayMinutes > 1) {
      scheduleText = `${delayMinutes} min myöhässä`;
      scheduleClass = "late";
    } else {
      scheduleText = `${Math.abs(delayMinutes)} min etuajassa`;
    }
  }

  const modeLabel = v.mode === "TRAM" ? "Ratikka" : v.mode === "RAIL" ? "VR-juna" : "Linja";
  els.infoCardTitle.textContent = `${modeLabel} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  els.infoCardSubtitle.textContent =
    v.mode === "RAIL"
      ? `Digitraffic Live · juna #${v.vehicleId}`
      : v.routeLongName || `Ajoneuvo #${v.vehicleId}`;

  // #7 Accessibility / bike pills from GTFS + #11 GTFS-RT occupancy_status pill
  const routeMeta = v.mode !== "RAIL" ? state.routesById.get(v.routeId) : null;
  const occPill = formatOccupancyPillHtml(v.occupancyStatus);
  const accessPills = [
    routeMeta?.wheelchairAccessible ? `<span class="bus-meta-pill">♿ Esteetön</span>` : "",
    routeMeta?.bikesAllowed ? `<span class="bus-meta-pill">🚲 Pyörä OK</span>` : "",
    occPill,
  ].join("");
  const busAlertsHtml =
    v.mode !== "RAIL" ? buildInlineAlertsHtml(getAlertsForRoute(v.routeId, v.routeShortName)) : "";

  const upcomingStops =
    v.mode !== "RAIL" ? scheduleEngine.getVehicleUpcomingStops(v, state.stopsById, 4) : [];
  let timelineHtml = "";
  if (upcomingStops.length > 0) {
    timelineHtml = `
      <div class="bus-timeline-title">Seuraavat pysäkit (🔔 = jää pois -hälytys)</div>
      <div class="bus-timeline">
        ${upcomingStops
          .map((st, idx) => {
            const cls = st.isNext ? " is-next" : st.isTerminus ? " is-terminus" : "";
            const etaLabel = st.minutesUntil === 0 ? "Nyt" : `${st.minutesUntil} min`;
            const isArmed =
              state.activeAlarm?.type === "getoff" &&
              state.activeAlarm.vehicleId === v.vehicleId &&
              state.activeAlarm.stopId === st.stopId;
            return `<div class="bus-tl-wrap">
              <button class="bus-tl-row${cls}" data-tl-stop="${escapeHtml(st.stopId)}">
                <span class="bus-tl-dot"></span>
                <span class="bus-tl-name">${escapeHtml(st.stopName)}${st.isTerminus ? " (päätepysäkki)" : ""}</span>
                <span class="bus-tl-eta">${etaLabel} (${escapeHtml(st.estimatedTime)})</span>
              </button>
              <button class="bus-tl-bell${isArmed ? " armed" : ""}" data-alarm-idx="${idx}" type="button" title="Hälytä ennen pysäkkiä ${escapeHtml(st.stopName)}">🔔</button>
            </div>`;
          })
          .join("")}
      </div>
    `;
  } else if (v.nextStopName) {
    timelineHtml = `<div class="bus-timeline-title">Seuraava pysäkki: ${escapeHtml(v.nextStopName)}</div>`;
  }

  const isAlreadyRoute = state.selectedRouteId === v.routeId;
  const isFollowing = state.followingVehicleId === v.vehicleId;

  els.infoCardBody.innerHTML = `
    ${busAlertsHtml}
    <div class="bus-detail-strip">
      <span class="bus-meta-pill ${scheduleClass}">● ${escapeHtml(scheduleText)}</span>
      <span class="bus-meta-pill">${v.speedKmh} km/h</span>
      <span class="bus-meta-pill">${ageSec} s sitten</span>
      ${accessPills}
    </div>
    ${timelineHtml}
    <div class="card-actions-row">
      ${
        v.mode !== "RAIL"
          ? `<button id="openGoModeBtn" class="card-action-btn" style="flex:0.85">▶ GO</button>`
          : ""
      }
      <button id="toggleFollowBusBtn" class="card-action-btn secondary${isFollowing ? " active" : ""}">
        ${isFollowing ? "✓ Seuranta" : "Seuraa"}
      </button>
      <button id="shareBusBtn" class="card-action-btn secondary" style="flex:0.65">Jaa</button>
      ${
        v.mode !== "RAIL" && !isAlreadyRoute && v.routeId
          ? `<button id="focusBusRouteBtn" class="card-action-btn">Linja ${escapeHtml(v.routeShortName)}</button>`
          : ""
      }
    </div>
  `;

  els.infoCardBody.querySelectorAll("[data-tl-stop]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stop = state.stopsById.get(btn.dataset.tlStop);
      if (stop) {
        map.flyTo({ center: [stop.lon, stop.lat], zoom: Math.max(map.getZoom(), 15.2), duration: 450 });
        openStopCard(stop.id);
      }
    });
  });

  els.infoCardBody.querySelectorAll("[data-alarm-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const st = upcomingStops[parseInt(btn.dataset.alarmIdx, 10)];
      if (!st) return;
      if (
        state.activeAlarm?.type === "getoff" &&
        state.activeAlarm.vehicleId === v.vehicleId &&
        state.activeAlarm.stopId === st.stopId
      ) {
        cancelActiveAlarm();
        showToast("Jää pois -hälytys poistettu");
      } else {
        armGetOffAlarm(v, st);
      }
    });
  });

  const goBtn = document.getElementById("openGoModeBtn");
  if (goBtn) goBtn.addEventListener("click", () => openGoMode(v.vehicleId));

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

  const shareBtn = document.getElementById("shareBusBtn");
  if (shareBtn) shareBtn.addEventListener("click", () => shareVehicleLive(v));

  const routeBtn = document.getElementById("focusBusRouteBtn");
  if (routeBtn) {
    routeBtn.addEventListener("click", () => selectRoute(v.routeId, true, v.directionId));
  }
}

function closeInfoCard() {
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);
  const hadSelection = state.selectedVehicleId !== null || state.selectedStopId !== null;
  state.selectedVehicleId = null;
  state.selectedStopId = null;
  state.tripCardOpen = false;
  els.infoCard.classList.add("hidden");
  if (hadSelection) {
    renderVehicles();
    if (state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) {
      renderSelectedRouteOverlay();
    } else {
      updateAllStopsSource();
    }
  }
}

// #4 GO Mode (Distraction-Free Active Ride View)
function openGoMode(vehicleId) {
  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  state.goVehicleId = vehicleId;
  els.goOverlay.classList.remove("hidden");
  setWakeLock(true);
  if (v.routeId && !scheduleEngine.tripTimings.has(v.tripId)) {
    fetchRouteDetails(state.currentCity.id, v.routeId).then(() => renderGoOverlay()).catch(() => {});
  }
  renderGoOverlay();
}

function closeGoMode() {
  if (!state.goVehicleId && els.goOverlay.classList.contains("hidden")) return;
  state.goVehicleId = null;
  els.goOverlay.classList.add("hidden");
  if (!state.activeAlarm && !state.boardStopId) setWakeLock(false);
}

function renderGoOverlay() {
  if (!state.goVehicleId) return;
  const v = state.vehicles.get(state.goVehicleId);
  if (!v) {
    els.goHero.innerHTML = `<div class="go-hero-kicker">Yhteys vuoroon katkesi</div><div class="go-hero-sub">Vuoro on saattanut päättyä.</div>`;
    return;
  }

  els.goLineBadge.textContent = v.routeShortName;
  els.goLineBadge.className = `go-line-badge${v.mode === "TRAM" ? " is-tram" : ""}`;
  els.goTitle.textContent = `${v.mode === "TRAM" ? "Ratikka" : "Linja"} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  const dSec = scheduleEngine.estimateTripDelaySeconds(v, state.stopsById);
  const dMin = dSec !== null ? Math.round(dSec / 60) : null;
  const schedStr =
    dMin === null ? "Live GPS" : dMin > 1 ? `${dMin} min myöhässä` : dMin < -1 ? `${Math.abs(dMin)} min etuajassa` : "Ajallaan";
  els.goStatus.textContent = `● ${schedStr} · ${v.speedKmh} km/h`;

  const upcoming = scheduleEngine.getVehicleUpcomingStops(v, state.stopsById, 12);
  const alarmStopIdx =
    state.activeAlarm?.type === "getoff" && state.activeAlarm.vehicleId === v.vehicleId
      ? upcoming.findIndex((s) => s.stopId === state.activeAlarm.stopId)
      : -1;

  if (alarmStopIdx !== -1) {
    const target = upcoming[alarmStopIdx];
    const stopsLeft = alarmStopIdx + 1;
    els.goHero.innerHTML = `
      <div class="go-hero-kicker">🔔 Jää pois -hälytys päällä</div>
      <div class="go-hero-big">${target.minutesUntil === 0 ? "Nyt!" : `${target.minutesUntil} min`}</div>
      <div class="go-hero-sub">${escapeHtml(target.stopName)} · ${stopsLeft} ${stopsLeft === 1 ? "pysäkki" : "pysäkkiä"} (klo ${escapeHtml(target.estimatedTime)})</div>
    `;
  } else if (upcoming[0]) {
    els.goHero.innerHTML = `
      <div class="go-hero-kicker">Seuraava pysäkki</div>
      <div class="go-hero-big">${escapeHtml(upcoming[0].stopName)}</div>
      <div class="go-hero-sub">${upcoming[0].minutesUntil === 0 ? "Saapuu nyt" : `${upcoming[0].minutesUntil} min`} · klo ${escapeHtml(upcoming[0].estimatedTime)}</div>
    `;
  } else {
    els.goHero.innerHTML = `
      <div class="go-hero-kicker">Reaaliaikainen seuranta</div>
      <div class="go-hero-big">${v.speedKmh} km/h</div>
      <div class="go-hero-sub">${escapeHtml(v.nextStopName || v.headsign || "Matkalla")}</div>
    `;
  }

  els.goStopsList.innerHTML = upcoming
    .map((st, idx) => {
      const armed = alarmStopIdx === idx;
      const eta = st.minutesUntil === 0 ? "Nyt" : `${st.minutesUntil} min`;
      return `<button class="go-stop-btn${armed ? " armed" : ""}" data-go-idx="${idx}">
        <span class="go-stop-name">${armed ? "🔔 " : ""}${escapeHtml(st.stopName)}${st.isTerminus ? " (päätepysäkki)" : ""}</span>
        <span class="go-stop-eta">${eta} · ${escapeHtml(st.estimatedTime)}</span>
      </button>`;
    })
    .join("");

  els.goStopsList.querySelectorAll("[data-go-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const st = upcoming[parseInt(btn.dataset.goIdx, 10)];
      if (!st) return;
      if (
        state.activeAlarm?.type === "getoff" &&
        state.activeAlarm.vehicleId === v.vehicleId &&
        state.activeAlarm.stopId === st.stopId
      ) {
        cancelActiveAlarm();
      } else {
        armGetOffAlarm(v, st);
      }
    });
  });

  syncWakeLockButton();
}

// #6 Kiosk / Wallboard Stop Display Mode (#taulu=<stopId>)
function openBoardMode(stopId) {
  const stop = state.stopsById.get(stopId);
  if (!stop) return;
  closeInfoCard();
  state.boardStopId = stopId;
  history.replaceState(null, "", `#taulu=${encodeURIComponent(stopId)}`);
  els.boardStopName.textContent = stop.name;
  els.boardMeta.textContent = `${state.currentCity.name} · Pysäkkinäyttö (päivittyy automaattisesti)`;
  els.boardOverlay.classList.remove("hidden");
  setWakeLock(true);

  const updateClock = () => {
    els.boardClock.textContent = new Date().toLocaleTimeString("fi-FI", {
      timeZone: "Europe/Helsinki",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };
  updateClock();
  clearInterval(boardClockTimer);
  boardClockTimer = setInterval(updateClock, 1000);

  renderBoardDepartures(stopId);
  clearInterval(boardRefreshTimer);
  boardRefreshTimer = setInterval(() => {
    if (state.boardStopId === stopId) renderBoardDepartures(stopId);
  }, 10000);
}

function closeBoardMode() {
  if (!state.boardStopId && els.boardOverlay.classList.contains("hidden")) return;
  state.boardStopId = null;
  clearInterval(boardRefreshTimer);
  clearInterval(boardClockTimer);
  els.boardOverlay.classList.add("hidden");
  if (window.location.hash.startsWith("#taulu=")) {
    history.replaceState(null, "", "#");
  }
  if (!state.activeAlarm && !state.goVehicleId) setWakeLock(false);
}

async function renderBoardDepartures(stopId) {
  const data = await scheduleEngine.getStopDepartures(
    state.currentCity.id,
    stopId,
    state.vehicles,
    state.routesById,
    state.stopsById,
    6
  );
  if (state.boardStopId !== stopId) return;

  if (!data || !data.byRoute || data.byRoute.length === 0) {
    els.boardRows.innerHTML = `<div class="dep-empty" style="font-size:18px;padding:40px">Ei tulevia lähtöjä lähitunteina tältä pysäkiltä.</div>`;
    return;
  }

  // Flatten and sort chronologically for a real bus-stop departure display!
  const all = [];
  for (const grp of data.byRoute) {
    for (const d of grp.departures) all.push(d);
  }
  all.sort((a, b) => a.sortSec - b.sortSec);
  const top = all.slice(0, 8);

  els.boardRows.innerHTML = top
    .map((d) => {
      const isTram = state.routesById.get(d.routeId)?.mode === "TRAM";
      const isLate = d.realtime && d.delayMinutes >= 2;
      const etaCls = isLate ? " is-late" : d.realtime ? " is-live" : "";
      const mainEta =
        d.minutesUntil <= 20
          ? d.minutesUntil === 0
            ? "Nyt"
            : `${d.minutesUntil} min`
          : d.estimatedTime;
      const liveDot = d.realtime ? "● " : "";
      return `<div class="board-row">
        <div class="board-line-pill${isTram ? " is-tram" : ""}">${escapeHtml(d.routeShortName)}</div>
        <div class="board-dest">${escapeHtml(d.headsign)}</div>
        <div class="board-eta">
          <div class="board-eta-min${etaCls}">${liveDot}${escapeHtml(mainEta)}</div>
          <div class="board-eta-clock">${escapeHtml(d.estimatedTime)}${isLate ? ` (aik. ${escapeHtml(d.scheduledTime)})` : ""}</div>
        </div>
      </div>`;
    })
    .join("");
}

// Bottom Sheet Swipe-Down Gesture
let sheetTouchStartY = null;
els.infoCardHandle.addEventListener("touchstart", (e) => {
  sheetTouchStartY = e.touches[0].clientY;
}, { passive: true });
els.infoCardHandle.addEventListener("touchmove", (e) => {
  if (sheetTouchStartY === null) return;
  if (e.touches[0].clientY - sheetTouchStartY > 55) {
    sheetTouchStartY = null;
    closeInfoCard();
  }
}, { passive: true });
els.infoCardHandle.addEventListener("touchend", () => { sheetTouchStartY = null; });

// Route Picker Modal (#1 Omat linjat + Favorites + #7 Accessibility Icons)
const BUS_SVG = `<svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor">
  <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/>
</svg>`;

const TRAM_SVG = `<svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor">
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

function renderRouteRowHtml(r, activeCounts) {
  const cnt = activeCounts.get(r.id) || 0;
  const isActive = state.selectedRouteId === r.id;
  const isTram = r.mode === "TRAM";
  const isFav = isFavoriteRoute(state.currentCity.id, r.id);
  const savedForRoute = getPlacesForRoute(state.currentCity.id, r.id);
  const savedBadge =
    savedForRoute.length > 0
      ? `<span class="route-saved-badge">📍 ${escapeHtml(savedForRoute.map((p) => p.label).join(", "))}</span>`
      : "";
  const tramTag = isTram ? `<span class="route-tram-tag">Ratikka</span>` : "";
  const routeAlerts = getAlertsForRoute(r.id, r.shortName);
  const alertTag =
    routeAlerts.length > 0
      ? `<span class="route-alert-tag" title="${escapeHtml(routeAlerts[0].header)}">⚠ ${routeAlerts.length}</span>`
      : "";
  const accessIcons =
    r.wheelchairAccessible || r.bikesAllowed
      ? `<span class="route-access-tags">${r.wheelchairAccessible ? "♿" : ""}${r.bikesAllowed ? "🚲" : ""}</span>`
      : "";

  return `<div class="route-row-wrap${isActive ? " active" : ""}">
    <button class="route-item" data-route-id="${escapeHtml(r.id)}">
      <div class="route-bus-icon${isTram ? " is-tram" : ""}">${isTram ? TRAM_SVG : BUS_SVG}</div>
      <div class="route-item-text">
        <div class="route-item-num">${escapeHtml(r.shortName)}${tramTag}${alertTag}${accessIcons}</div>
        <div class="route-item-name">${escapeHtml(r.longName || state.currentCity.brandSubtitle)}</div>
        ${savedBadge}
      </div>
      <span class="route-active-pill${cnt === 0 ? " none" : ""}">${cnt > 0 ? `${cnt} ajossa` : "—"}</span>
    </button>
    <button class="row-star-btn${isFav ? " is-fav" : ""}" data-fav-route="${escapeHtml(r.id)}" type="button" aria-label="${isFav ? "Poista suosikeista" : "Lisää suosikiksi"}">${isFav ? "★" : "☆"}</button>
  </div>`;
}

function renderRouteList(query) {
  const q = query.trim().toLowerCase();
  const activeCounts = new Map();
  let totalCityBuses = 0;
  for (const v of state.vehicles.values()) {
    if (v.mode === "RAIL") continue;
    totalCityBuses++;
    activeCounts.set(v.routeId, (activeCounts.get(v.routeId) || 0) + 1);
  }

  const activeRouteCount = state.routes.filter((r) => (activeCounts.get(r.id) || 0) > 0).length;
  els.onlyActiveRoutesBtn.classList.toggle("active", state.onlyActiveRoutes);
  els.onlyActiveRoutesBtn.setAttribute("aria-pressed", String(state.onlyActiveRoutes));
  els.onlyActiveRoutesLabel.textContent = state.onlyActiveRoutes
    ? `Ajossa olevat linjat (${activeRouteCount}) ✓`
    : `Näytä kaikki ajossa olevat linjat (${activeRouteCount})`;

  let html = "";
  const cityFavIds = getFavoriteRouteIds(state.currentCity.id).filter((id) => state.routesById.has(id));

  if (!q) {
    html += `<button class="route-item standalone${!state.selectedRouteId ? " active" : ""}" data-route-id="">
      <div class="route-bus-icon">${BUS_SVG}</div>
      <div class="route-item-text">
        <div class="route-item-num">Kaikki linjat</div>
        <div class="route-item-name">Näytä kaikki (${escapeHtml(state.currentCity.name)})</div>
      </div>
      <span class="route-active-pill${totalCityBuses === 0 ? " none" : ""}">${totalCityBuses} ajossa</span>
    </button>`;

    // #1 Combined "Omat suosikkilinjat" view on map!
    if (cityFavIds.length > 0) {
      let favBusTotal = 0;
      for (const id of cityFavIds) favBusTotal += activeCounts.get(id) || 0;
      const favNames = cityFavIds.map((id) => state.routesById.get(id)?.shortName || id).join(", ");
      html += `<button class="route-item standalone${state.selectedRouteId === FAVORITES_VIEW_ID ? " active" : ""}" data-route-id="${FAVORITES_VIEW_ID}">
        <div class="route-bus-icon" style="color:var(--star-gold);font-size:22px">★</div>
        <div class="route-item-text">
          <div class="route-item-num">Omat suosikkilinjat</div>
          <div class="route-item-name">Näytä kartalla vain: ${escapeHtml(favNames)}</div>
        </div>
        <span class="route-active-pill${favBusTotal === 0 ? " none" : ""}">${favBusTotal} ajossa</span>
      </button>`;
    }
  }

  const filtered = state.routes.filter((r) => {
    if (state.onlyActiveRoutes && (activeCounts.get(r.id) || 0) === 0) return false;
    if (!q) return true;
    return (
      r.shortName.toLowerCase().includes(q) ||
      (r.longName || "").toLowerCase().includes(q)
    );
  });

  const favList = filtered.filter((r) => isFavoriteRoute(state.currentCity.id, r.id));
  const otherList = filtered.filter((r) => !isFavoriteRoute(state.currentCity.id, r.id));

  if (favList.length > 0) {
    html += `<div class="list-section-heading">★ Suosikkilinjat</div>`;
    html += favList.map((r) => renderRouteRowHtml(r, activeCounts)).join("");
    if (otherList.length > 0) html += `<div class="list-section-heading">Kaikki linjat</div>`;
  }

  html += otherList.map((r) => renderRouteRowHtml(r, activeCounts)).join("");

  if (!filtered.length) {
    if (state.onlyActiveRoutes && !q) {
      html += `<div class="dep-empty" style="padding:28px">Ei ajossa olevia linjoja juuri nyt.</div>`;
    } else if (q) {
      html = `<div class="dep-empty" style="padding:28px">Hakusanalla "${escapeHtml(query)}" ei löytynyt linjoja.</div>`;
    }
  }

  els.routeList.innerHTML = html;
  els.routeList.querySelectorAll("[data-route-id]").forEach((btn) => {
    btn.addEventListener("click", () => selectRoute(btn.dataset.routeId || null, true));
  });
  els.routeList.querySelectorAll("[data-fav-route]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavoriteRoute(state.currentCity.id, btn.dataset.favRoute);
      renderRouteList(els.routeSearchInput.value);
    });
  });
}

// Stop Search Modal
function openStopModal() {
  els.stopSearchInput.value = "";
  updateNearStopsButtonLabel();
  renderStopList("");
  els.stopModal.classList.remove("hidden");
  setTimeout(() => els.stopSearchInput.focus(), 60);
}

function closeStopModal() {
  els.stopModal.classList.add("hidden");
}

function updateNearStopsButtonLabel() {
  if (state.userPos) {
    els.nearStopsGpsBtn.classList.add("active");
    els.nearStopsGpsLabel.textContent = "Lähimmät pysäkit GPS:llä aktiivinen ✓";
  } else {
    els.nearStopsGpsBtn.classList.remove("active");
    els.nearStopsGpsLabel.textContent = "Hae lähimmät pysäkit GPS:llä";
  }
}

function renderStopRowHtml(s, distM = null) {
  const isFav = isFavoriteStop(state.currentCity.id, s.id);
  const chips = (s.routes || [])
    .slice(0, 7)
    .map((r) => `<span class="stop-route-chip">${escapeHtml(r)}</span>`)
    .join("");
  const distBadge = distM !== null ? `<span class="dist-pill">${formatDistance(distM)}</span>` : "";

  return `<div class="route-row-wrap">
    <button class="route-item" data-stop-id="${escapeHtml(s.id)}">
      <div class="route-item-text">
        <div class="route-item-num">${escapeHtml(s.name)}</div>
        <div class="stop-routes-row">${chips}</div>
      </div>
      ${distBadge}
    </button>
    <button class="row-star-btn${isFav ? " is-fav" : ""}" data-fav-stop="${escapeHtml(s.id)}" type="button" aria-label="${isFav ? "Poista suosikeista" : "Lisää suosikiksi"}">${isFav ? "★" : "☆"}</button>
  </div>`;
}

function renderStopList(query) {
  const q = query.trim().toLowerCase();
  let html = "";

  if (!q) {
    const favStopIds = state.favStops[state.currentCity.id] || [];
    const favStopObjs = favStopIds.map((id) => state.stopsById.get(id)).filter(Boolean);
    if (favStopObjs.length > 0) {
      html += `<div class="list-section-heading">★ Suosikkipysäkit</div>`;
      html += favStopObjs
        .map((s) => {
          const d = state.userPos
            ? window.haversineMeters(state.userPos[1], state.userPos[0], s.lat, s.lon)
            : null;
          return renderStopRowHtml(s, d);
        })
        .join("");
    }

    if (state.userPos) {
      const [uLon, uLat] = state.userPos;
      const near = state.stops
        .map((s) => ({ s, d: window.haversineMeters(uLat, uLon, s.lat, s.lon) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 25);
      html += `<div class="list-section-heading">📍 Lähimmät pysäkit nyt</div>`;
      html += near.map(({ s, d }) => renderStopRowHtml(s, d)).join("");
    } else {
      const [centerLon, centerLat] = state.currentCity.center;
      const central = [...state.stops]
        .sort(
          (a, b) =>
            Math.hypot(a.lat - centerLat, a.lon - centerLon) -
            Math.hypot(b.lat - centerLat, b.lon - centerLon)
        )
        .slice(0, 35);
      html += `<div class="list-section-heading">Keskustan pysäkit (${escapeHtml(state.currentCity.name)})</div>`;
      html += central.map((s) => renderStopRowHtml(s, null)).join("");
    }
  } else {
    const matches = state.stops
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
      })
      .slice(0, 40);

    if (!matches.length) {
      html = `<div class="dep-empty" style="padding:28px">Pysäkkejä ei löytynyt.</div>`;
    } else {
      html = matches
        .map((s) => {
          const d = state.userPos
            ? window.haversineMeters(state.userPos[1], state.userPos[0], s.lat, s.lon)
            : null;
          return renderStopRowHtml(s, d);
        })
        .join("");
    }
  }

  els.stopList.innerHTML = html;

  els.stopList.querySelectorAll("[data-stop-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stop = state.stopsById.get(btn.dataset.stopId);
      closeStopModal();
      if (stop) {
        map.flyTo({ center: [stop.lon, stop.lat], zoom: 16, duration: 550 });
        openStopCard(stop.id);
      }
    });
  });

  els.stopList.querySelectorAll("[data-fav-stop]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavoriteStop(state.currentCity.id, btn.dataset.favStop);
      renderStopList(els.stopSearchInput.value);
    });
  });
}

// GPS Geolocation + City Suggestion
function checkGpsCitySuggestion(lat, lon) {
  if (state.dismissedCitySuggest) return;
  let closestCity = null;
  let closestDist = Infinity;
  for (const c of state.cities) {
    const d = window.haversineMeters(lat, lon, c.center[1], c.center[0]);
    if (d < closestDist) {
      closestDist = d;
      closestCity = c;
    }
  }
  const curDist = window.haversineMeters(lat, lon, state.currentCity.center[1], state.currentCity.center[0]);
  if (closestCity && closestCity.id !== state.currentCity.id && closestDist < 30000 && curDist > 30000) {
    state.suggestedCityId = closestCity.id;
    els.citySuggestText.textContent = `📍 Olet alueella ${closestCity.name} — vaihdetaanko?`;
    els.citySuggestBanner.classList.remove("hidden");
  }
}

function updateUserLocationMarker(lat, lon) {
  state.userPos = [lon, lat];
  if (!userMarker) {
    const el = document.createElement("div");
    el.className = "user-loc-dot";
    userMarker = new maplibregl.Marker({ element: el, anchor: "center" })
      .setLngLat(state.userPos)
      .addTo(map);
  } else {
    userMarker.setLngLat(state.userPos);
  }
  checkGpsCitySuggestion(lat, lon);
  if (state.selectedStopId) {
    const st = state.stopsById.get(state.selectedStopId);
    updateWalkLineToStop(st);
    renderStopDepartures(state.selectedStopId);
  }
}

function locateUser(flyToPos = true, onDone = null) {
  if (!navigator.geolocation) {
    showToast("Selaimesi ei tue GPS-paikannusta");
    return;
  }
  if (flyToPos) stopFollowingBus();
  els.locateBtn.classList.add("active");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      updateUserLocationMarker(latitude, longitude);
      if (flyToPos) map.flyTo({ center: [longitude, latitude], zoom: 15, duration: 600 });
      if (onDone) onDone(true);
    },
    () => {
      els.locateBtn.classList.remove("active");
      showToast("Sijaintia ei saatu — salli paikannus selaimessa");
      if (onDone) onDone(false);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

// Direct Browser WebSocket MQTT Connection (City Buses/Trams + Optional VR Trains!)
function connectDirectMqtt() {
  if (mqttClient) {
    try { mqttClient.end(true); } catch { /* ignore */ }
  }
  state.trainsSubscribed = false;
  const clientId = "jouko-pwa-" + Math.random().toString(16).slice(2, 10);
  mqttClient = window.mqtt.connect(MQTT_WSS_URL, {
    clientId,
    clean: true,
    reconnectPeriod: 3500,
    connectTimeout: 15000,
  });

  mqttClient.on("connect", () => {
    state.mqttConnected = true;
    updateLiveBadge();
    subscribeCityMqtt(state.currentCity.mqttTopic);
  });

  mqttClient.on("close", () => {
    state.mqttConnected = false;
    state.trainsSubscribed = false;
    updateLiveBadge();
  });

  mqttClient.on("offline", () => {
    state.mqttConnected = false;
    state.trainsSubscribed = false;
    updateLiveBadge();
  });

  mqttClient.on("message", (topic, payload) => {
    const isVrTrain = topic.startsWith("/gtfsrt/vp/digitraffic/");
    const expectedPrefix = state.currentCity.mqttTopic.replace(/#$/, "");
    if (!isVrTrain && !topic.startsWith(expectedPrefix)) return;
    if (isVrTrain && !state.showTrains) return;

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

        // Filter VR trains to within 65 km of active city center
        if (isVrTrain) {
          const distM = window.haversineMeters(
            lat,
            lon,
            state.currentCity.center[1],
            state.currentCity.center[0]
          );
          if (distM > VR_RADIUS_METERS) continue;

          const trainNum = String(vp.vehicle?.id || topicVehicleId || entity.id || "");
          if (!trainNum) continue;
          const shortName = topicShortName || trainNum;
          const speedMs = typeof vp.position.speed === "number" ? vp.position.speed : 0;
          state.vehicles.set(`vr_${trainNum}`, {
            vehicleId: `vr_${trainNum}`,
            routeId: `vr_${shortName}`,
            routeShortName: shortName,
            routeLongName: "VR Lähijuna / Kaukoliikenne",
            mode: "RAIL",
            directionId: topicDir,
            headsign: topicHeadsign || (topicRouteId ? topicRouteId.replace(/_/g, " ") : ""),
            tripId: vp.trip?.tripId || topicTripId || "",
            lat: Math.round(lat * 1e6) / 1e6,
            lon: Math.round(lon * 1e6) / 1e6,
            bearing: typeof vp.position.bearing === "number" ? Math.round(vp.position.bearing) : null,
            speedKmh: Math.max(0, Math.round(speedMs * 3.6)),
            stopId: null,
            nextStopName: null,
            currentStopSequence: null,
            currentStatus: "IN_TRANSIT_TO",
            timestamp: vp.timestamp ? Number(vp.timestamp) : Math.floor(now / 1000),
            receivedAt: now,
            delayMinutes: null,
          });
          changed = true;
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

        state.vehicles.set(vehicleId, {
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
          occupancyStatus: vp.occupancyStatus || null,
          timestamp: vp.timestamp ? Number(vp.timestamp) : Math.floor(now / 1000),
          receivedAt: now,
          delayMinutes: null,
        });
        changed = true;
      }

      if (changed) scheduleVehicleRender();
    } catch {
      // Ignore malformed packet
    }
  });
}

function wakeRealtimeConnection() {
  updateLiveBadge();
  if (!navigator.onLine) return;
  if (!mqttClient || !state.mqttConnected) {
    connectDirectMqtt();
  } else if (state.subscribedTopic) {
    mqttClient.subscribe(state.subscribedTopic, { qos: 0 });
    if (state.showTrains) mqttClient.subscribe(VR_MQTT_TOPIC, { qos: 0 });
  }
  if (state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) {
    refreshSavedPlacesNearestEta();
  }
  if (state.goVehicleId || state.boardStopId || state.activeAlarm) {
    setWakeLock(true);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") wakeRealtimeConnection();
});
window.addEventListener("pageshow", () => wakeRealtimeConnection());
window.addEventListener("online", () => {
  showToast("Verkkoyhteys palautui");
  wakeRealtimeConnection();
});
window.addEventListener("offline", () => {
  state.mqttConnected = false;
  updateLiveBadge();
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

// Event Listeners
els.menuBtn.addEventListener("click", openMenu);
els.closeMenuBtn.addEventListener("click", closeMenu);
els.menuOverlay.addEventListener("click", (e) => {
  if (e.target === els.menuOverlay) closeMenu();
});
els.toggleTrainsBtn.addEventListener("click", () => setShowTrains(!state.showTrains));

document.querySelectorAll(".theme-seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice, true));
});

els.brandBtn.addEventListener("click", () => {
  stopFollowingBus();
  if (state.selectedRouteId) selectRoute(null);
  else map.flyTo({ center: state.currentCity.center, zoom: state.currentCity.zoom, duration: 550 });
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
els.cancelAlarmBtn.addEventListener("click", () => {
  cancelActiveAlarm();
  showToast("Hälytys poistettu");
});

els.citySuggestAcceptBtn.addEventListener("click", () => {
  if (state.suggestedCityId) switchCity(state.suggestedCityId, true);
});
els.citySuggestDismissBtn.addEventListener("click", () => {
  state.dismissedCitySuggest = true;
  els.citySuggestBanner.classList.add("hidden");
});

els.closeInfoCardBtn.addEventListener("click", closeInfoCard);
els.infoCardAlarmBtn.addEventListener("click", () => {
  if (state.selectedStopId) armDepartureAlarm(state.selectedStopId);
});
els.infoCardBoardBtn.addEventListener("click", () => {
  if (state.selectedStopId) openBoardMode(state.selectedStopId);
});
els.infoCardFavBtn.addEventListener("click", () => {
  if (!state.selectedStopId) return;
  const added = toggleFavoriteStop(state.currentCity.id, state.selectedStopId);
  updateStopFavButton(state.selectedStopId);
  showToast(added ? "Pysäkki lisätty suosikkeihin ★" : "Poistettu suosikkipysäkeistä");
});

els.stopSearchBtn.addEventListener("click", openStopModal);
els.closeStopModalBtn.addEventListener("click", closeStopModal);
els.stopSearchInput.addEventListener("input", (e) => renderStopList(e.target.value));
els.nearStopsGpsBtn.addEventListener("click", () => {
  els.nearStopsGpsLabel.textContent = "Haetaan GPS-sijaintia…";
  locateUser(false, () => {
    updateNearStopsButtonLabel();
    renderStopList(els.stopSearchInput.value);
  });
});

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

els.closeGoBtn.addEventListener("click", closeGoMode);
els.goWakeLockBtn.addEventListener("click", () => setWakeLock(!state.wakeLock));
els.goShareBtn.addEventListener("click", () => {
  const v = state.goVehicleId ? state.vehicles.get(state.goVehicleId) : null;
  if (v) shareVehicleLive(v);
});

els.closeBoardBtn.addEventListener("click", closeBoardMode);
els.locateBtn.addEventListener("click", () => locateUser(true));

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
    closeBoardMode();
    closeGoMode();
    closeAlertsModal();
    closeTripModal();
    closeMenu();
    closeRouteModal();
    closeStopModal();
    closePlaceModal();
    closeInfoCard();
  }
});

// ============================================================================
// SECTION B FEATURES: #11 Occupancy, #9 Service Alerts, #10 Door-to-Door Trips
// ============================================================================

function formatOccupancyPillHtml(occ) {
  if (!occ) return "";
  if (occ === "EMPTY" || occ === "MANY_SEATS_AVAILABLE") {
    return `<span class="occ-pill low">🟢 Tilaa</span>`;
  }
  if (occ === "FEW_SEATS_AVAILABLE") {
    return `<span class="occ-pill med">🟡 Vähän istumapaikkoja</span>`;
  }
  if (occ === "STANDING_ROOM_ONLY") {
    return `<span class="occ-pill med">🟠 Seisomapaikkoja</span>`;
  }
  if (occ === "CRUSHED_STANDING_ROOM_ONLY" || occ === "FULL" || occ === "NOT_ACCEPTING_PASSENGERS") {
    return `<span class="occ-pill high">🔴 Täynnä</span>`;
  }
  return "";
}

function formatAlertEffectFi(effect) {
  const map = {
    NO_SERVICE: "Ei liikennettä",
    REDUCED_SERVICE: "Supistettu liikenne",
    SIGNIFICANT_DELAYS: "Myöhästymisiä",
    DETOUR: "Poikkeusreitti",
    ADDITIONAL_SERVICE: "Lisäliikenne",
    MODIFIED_SERVICE: "Poikkeusaikataulu",
    STOP_MOVED: "Pysäkkimuutos",
    NO_EFFECT: "Tiedote",
  };
  return map[effect] || "Liikennetiedote";
}

function getAlertsForRoute(routeId, shortName) {
  const hits = new Map();
  if (routeId && state.alerts.byRouteId.has(routeId)) {
    for (const a of state.alerts.byRouteId.get(routeId)) hits.set(a.id, a);
  }
  if (shortName) {
    const key = String(shortName).toUpperCase();
    if (state.alerts.byRouteShortName.has(key)) {
      for (const a of state.alerts.byRouteShortName.get(key)) hits.set(a.id, a);
    }
  }
  return [...hits.values()];
}

function getAlertsForStop(stopId, byRoute = []) {
  const hits = new Map();
  if (stopId && state.alerts.byStopId.has(stopId)) {
    for (const a of state.alerts.byStopId.get(stopId)) hits.set(a.id, a);
  }
  for (const grp of byRoute || []) {
    for (const a of getAlertsForRoute(grp.routeId, grp.routeShortName)) {
      hits.set(a.id, a);
    }
  }
  return [...hits.values()];
}

function buildInlineAlertsHtml(alerts) {
  if (!alerts || alerts.length === 0) return "";
  const top = alerts.slice(0, 2);
  return top
    .map((a) => {
      const desc = a.description
        ? `<div class="card-alert-desc">${escapeHtml(a.description)}</div>`
        : "";
      return `<details class="card-alert-box">
        <summary class="card-alert-title"><span>⚠ ${escapeHtml(a.header)}</span></summary>
        ${desc}
      </details>`;
    })
    .join("");
}

function updateAlertsIndicators() {
  const count = state.alerts.list.length;
  if (count > 0) {
    els.alertsPillText.textContent = count === 1 ? "1 häiriö" : `${count} häiriötä`;
    els.alertsPillBtn.classList.remove("hidden");
    els.drawerAlertsBadge.textContent = String(count);
    els.drawerAlertsBadge.classList.add("has-alert");
  } else {
    els.alertsPillBtn.classList.add("hidden");
    els.drawerAlertsBadge.textContent = "0";
    els.drawerAlertsBadge.classList.remove("has-alert");
  }
  updateRouteAlertStrip();
}

function updateRouteAlertStrip() {
  if (!state.selectedRouteDetails || state.selectedRouteId === FAVORITES_VIEW_ID) {
    els.routeAlertStrip.classList.add("hidden");
    return;
  }
  const alerts = getAlertsForRoute(state.selectedRouteDetails.id, state.selectedRouteDetails.shortName);
  if (alerts.length === 0) {
    els.routeAlertStrip.classList.add("hidden");
    return;
  }
  const extra = alerts.length > 1 ? ` (+${alerts.length - 1})` : "";
  els.routeAlertStrip.textContent = `⚠ ${alerts[0].header}${extra}`;
  els.routeAlertStrip.classList.remove("hidden");
}

let alertsReqSeq = 0;
async function refreshCityAlerts() {
  if (!window.DigitransitApi || !navigator.onLine) return;
  const feed = state.currentCity.digitransitFeed;
  if (!feed) return;
  const reqId = ++alertsReqSeq;
  const feeds = [feed];
  if (state.showTrains) feeds.push("digitraffic");

  try {
    const res = await window.DigitransitApi.fetchCityAlerts(feeds);
    if (reqId !== alertsReqSeq) return;
    state.alerts = { ...res, fetchedAt: Date.now() };
    updateAlertsIndicators();
    if (!els.alertsModal.classList.contains("hidden")) renderAlertsModal();
    if (!els.routeModal.classList.contains("hidden")) renderRouteList(els.routeSearchInput.value);
  } catch {
    // Keep existing alerts quietly if offline/rate-limited
  }
}

setInterval(() => {
  if (document.visibilityState === "visible") refreshCityAlerts();
}, 180000);

function openAlertsModal(prioritizeRouteShortName = null) {
  els.alertsModal.classList.remove("hidden");
  renderAlertsModal(prioritizeRouteShortName);
  if (Date.now() - state.alerts.fetchedAt > 60000) {
    refreshCityAlerts();
  }
}

function closeAlertsModal() {
  els.alertsModal.classList.add("hidden");
}

function formatAlertDateRange(startSec, endSec) {
  if (!startSec && !endSec) return "";
  const fmt = (sec) =>
    new Date(sec * 1000).toLocaleString("fi-FI", {
      day: "numeric",
      month: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  if (startSec && endSec) return `Voimassa: ${fmt(startSec)} – ${fmt(endSec)}`;
  if (startSec) return `Alkaen: ${fmt(startSec)}`;
  return `Päättyy: ${fmt(endSec)}`;
}

function renderAlertsModal(prioritizeRouteShortName = null) {
  const list = [...state.alerts.list];
  if (prioritizeRouteShortName) {
    const target = String(prioritizeRouteShortName).toUpperCase();
    list.sort((a, b) => {
      const aMatch = a.routes.some((r) => String(r.shortName).toUpperCase() === target) ? 0 : 1;
      const bMatch = b.routes.some((r) => String(r.shortName).toUpperCase() === target) ? 0 : 1;
      return aMatch - bMatch;
    });
  }

  els.alertsModalMeta.textContent = `${state.currentCity.name}${state.showTrains ? " + VR" : ""} · ${
    list.length === 0
      ? "Ei aktiivisia häiriötiedotteita"
      : list.length === 1
      ? "1 aktiivinen tiedote"
      : `${list.length} aktiivista tiedotetta`
  }`;

  if (list.length === 0) {
    els.alertsList.innerHTML = `<div class="dep-empty" style="padding:36px 20px">
      🟢 Ei aktiivisia poikkeus- tai häiriötiedotteita alueella ${escapeHtml(state.currentCity.name)}.
    </div>`;
    return;
  }

  els.alertsList.innerHTML = list
    .map((a) => {
      const severe = a.effect === "NO_SERVICE" || a.severity === "SEVERE";
      const routePills = a.routes
        .slice(0, 8)
        .map((r) => `<span class="alert-entity-pill">Linja ${escapeHtml(r.shortName)}</span>`)
        .join("");
      const stopPills = a.stops
        .slice(0, 4)
        .map((s) => `<span class="alert-entity-pill is-stop">📍 ${escapeHtml(s.name)}</span>`)
        .join("");
      const range = formatAlertDateRange(a.startSec, a.endSec);
      const upcomingTag = a.isUpcoming ? `<span class="alert-entity-pill is-stop">Tulossa</span>` : "";

      return `<article class="alert-card${severe ? " is-severe" : ""}">
        <div class="alert-card-top">
          <span class="alert-effect-pill">${escapeHtml(formatAlertEffectFi(a.effect))}</span>
          ${upcomingTag}
          ${routePills}
          ${stopPills}
        </div>
        <div class="alert-card-title">${escapeHtml(a.header)}</div>
        ${a.description ? `<div class="alert-card-desc">${escapeHtml(a.description)}</div>` : ""}
        ${range ? `<div class="alert-card-time">${escapeHtml(range)}</div>` : ""}
      </article>`;
    })
    .join("");
}

// #10 Door-to-Door Trip Planner & Live Transfer Synchronization
function formatClockMs(ms) {
  if (!ms) return "--:--";
  return new Date(ms).toLocaleTimeString("fi-FI", {
    timeZone: "Europe/Helsinki",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getAllSavedCityPlaces() {
  const prefix = `${state.currentCity.id}:`;
  const seen = new Set();
  const list = [];
  for (const [k, arr] of Object.entries(state.routePlaces || {})) {
    if (!k.startsWith(prefix) || !Array.isArray(arr)) continue;
    for (const p of arr) {
      const sig = `${p.label}|${p.lat}|${p.lon}`;
      if (seen.has(sig)) continue;
      seen.add(sig);
      list.push(p);
    }
  }
  return list;
}

function renderTripQuickPlaces() {
  const saved = getAllSavedCityPlaces();
  const favStopIds = (state.favStops[state.currentCity.id] || []).slice(0, 4);
  const favStops = favStopIds.map((id) => state.stopsById.get(id)).filter(Boolean);

  if (saved.length === 0 && favStops.length === 0) {
    els.tripQuickPlaces.classList.add("hidden");
    return;
  }

  let html = "";
  for (const p of saved.slice(0, 5)) {
    html += `<button class="trip-quick-chip" data-q-lat="${p.lat}" data-q-lon="${p.lon}" data-q-label="${escapeHtml(p.label)}" type="button">📍 ${escapeHtml(p.label)}</button>`;
  }
  for (const s of favStops) {
    html += `<button class="trip-quick-chip" data-q-lat="${s.lat}" data-q-lon="${s.lon}" data-q-label="${escapeHtml(s.name)}" type="button">★ ${escapeHtml(s.name)}</button>`;
  }
  els.tripQuickPlaces.innerHTML = html;
  els.tripQuickPlaces.classList.remove("hidden");

  els.tripQuickPlaces.querySelectorAll(".trip-quick-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const loc = {
        label: btn.dataset.qLabel,
        lat: parseFloat(btn.dataset.qLat),
        lon: parseFloat(btn.dataset.qLon),
      };
      if (!state.tripOrigin) {
        state.tripOrigin = loc;
        els.tripFromInput.value = loc.label;
        els.tripToInput.focus();
      } else {
        state.tripDest = loc;
        els.tripToInput.value = loc.label;
        runTripSearch();
      }
    });
  });
}

function openTripModal() {
  els.tripSuggestList.classList.add("hidden");
  renderTripQuickPlaces();
  if (!state.tripOrigin && state.userPos) {
    state.tripOrigin = {
      label: "Oma GPS-sijainti",
      lat: state.userPos[1],
      lon: state.userPos[0],
    };
    els.tripFromInput.value = state.tripOrigin.label;
  }
  if (!els.tripTimeInput.value) {
    const now = new Date();
    els.tripTimeInput.value = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  }
  if (state.tripResults.length === 0) {
    els.tripResultsList.innerHTML = `<div class="dep-empty" style="padding:26px 18px">
      Syötä lähtöpaikka ja määränpää (esim. kotiosoite, pysäkki tai oppilaitos) saadaksesi ovelta ovelle -reitit ja reaaliaikaiset vaihtoajat.
    </div>`;
  }
  els.tripModal.classList.remove("hidden");
  setTimeout(() => {
    if (!els.tripFromInput.value.trim()) els.tripFromInput.focus();
    else els.tripToInput.focus();
  }, 60);
}

function closeTripModal() {
  els.tripModal.classList.add("hidden");
  els.tripSuggestList.classList.add("hidden");
}

function buildTripIsoTime() {
  if (state.tripMode === "now" || !els.tripTimeInput.value) return new Date().toISOString();
  const [hh, mm] = els.tripTimeInput.value.split(":").map((n) => parseInt(n, 10));
  if (Number.isNaN(hh) || Number.isNaN(mm)) return new Date().toISOString();
  const d = new Date();
  d.setHours(hh, mm, 0, 0);
  if (d.getTime() < Date.now() - 3600000) d.setDate(d.getDate() + 1);
  return d.toISOString();
}

async function searchTripSuggestions(field, rawQuery) {
  const q = rawQuery.trim();
  state.tripSuggestField = field;
  if (q.length < 2) {
    els.tripSuggestList.classList.add("hidden");
    return;
  }

  const [cityLon, cityLat] = state.currentCity.center;
  const ql = q.toLowerCase();

  // Instant local stop matches
  const localStops = state.stops
    .filter((s) => s.name.toLowerCase().includes(ql) || (s.code && s.code.toLowerCase() === ql))
    .slice(0, 3)
    .map((s) => ({
      title: `🚏 ${s.name}`,
      subtitle: `${state.currentCity.name} · pysäkki`,
      cleanLabel: s.name,
      lat: s.lat,
      lon: s.lon,
    }));

  let geoMatches = [];
  if (window.DigitransitApi) {
    try {
      const res = await window.DigitransitApi.geocodeAutocomplete(q, cityLat, cityLon, 5);
      geoMatches = res.map((g) => ({
        title: `📍 ${g.title}`,
        subtitle: g.subtitle,
        cleanLabel: g.title,
        lat: g.lat,
        lon: g.lon,
      }));
    } catch {
      geoMatches = [];
    }
  }

  const activeInput = field === "from" ? els.tripFromInput : els.tripToInput;
  if (activeInput.value.trim() !== q) return;

  const combined = [...geoMatches, ...localStops].slice(0, 7);
  if (combined.length === 0) {
    els.tripSuggestList.classList.add("hidden");
    return;
  }

  els.tripSuggestList.innerHTML = combined
    .map(
      (item, idx) => `<button class="route-item standalone" data-sug-idx="${idx}" type="button">
        <div class="route-item-text">
          <div class="route-item-num">${escapeHtml(item.title)}</div>
          <div class="route-item-name">${escapeHtml(item.subtitle)}</div>
        </div>
      </button>`
    )
    .join("");
  els.tripSuggestList.classList.remove("hidden");

  els.tripSuggestList.querySelectorAll("[data-sug-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = combined[parseInt(btn.dataset.sugIdx, 10)];
      if (!picked) return;
      const loc = { label: picked.cleanLabel, lat: picked.lat, lon: picked.lon };
      if (field === "from") {
        state.tripOrigin = loc;
        els.tripFromInput.value = loc.label;
      } else {
        state.tripDest = loc;
        els.tripToInput.value = loc.label;
      }
      els.tripSuggestList.classList.add("hidden");
      if (state.tripOrigin && state.tripDest) runTripSearch();
    });
  });
}

async function resolveTripEndpointIfNeeded(field) {
  const existing = field === "from" ? state.tripOrigin : state.tripDest;
  const inputEl = field === "from" ? els.tripFromInput : els.tripToInput;
  const raw = inputEl.value.trim();
  if (existing && existing.label === raw) return existing;
  if (!raw) return null;

  const [cityLon, cityLat] = state.currentCity.center;
  const ql = raw.toLowerCase();
  const stopHit = state.stops.find((s) => s.name.toLowerCase() === ql || s.name.toLowerCase().startsWith(ql));

  if (window.DigitransitApi) {
    try {
      const geo = await window.DigitransitApi.geocodeAutocomplete(raw, cityLat, cityLon, 1);
      if (geo.length > 0) {
        const loc = { label: geo[0].title, lat: geo[0].lat, lon: geo[0].lon };
        if (field === "from") state.tripOrigin = loc;
        else state.tripDest = loc;
        inputEl.value = loc.label;
        return loc;
      }
    } catch { /* fallback to stopHit */ }
  }
  if (stopHit) {
    const loc = { label: stopHit.name, lat: stopHit.lat, lon: stopHit.lon };
    if (field === "from") state.tripOrigin = loc;
    else state.tripDest = loc;
    inputEl.value = loc.label;
    return loc;
  }
  return null;
}

async function runTripSearch() {
  els.tripSuggestList.classList.add("hidden");
  els.tripResultsList.innerHTML = `<div class="dep-empty" style="padding:28px">Haetaan parhaita reittejä ja live-vaihtoja…</div>`;

  const from = await resolveTripEndpointIfNeeded("from");
  const to = await resolveTripEndpointIfNeeded("to");

  if (!from || !to) {
    els.tripResultsList.innerHTML = `<div class="dep-empty" style="padding:24px">
      ${!from ? "Valitse lähtöpaikka (tai paina 📍 GPS)." : "Valitse määränpää."}
    </div>`;
    return;
  }

  try {
    const itineraries = await window.DigitransitApi.planDoorToDoor({
      fromLat: from.lat,
      fromLon: from.lon,
      toLat: to.lat,
      toLon: to.lon,
      mode: state.tripMode,
      isoTime: buildTripIsoTime(),
      first: 5,
    });
    state.tripResults = itineraries;
    renderTripResults(itineraries);
  } catch (err) {
    els.tripResultsList.innerHTML = `<div class="dep-empty" style="padding:24px">
      Reittihaku epäonnistui (${escapeHtml(err.message || "verkkovirhe")}). Tarkista verkkoyhteys tai Digitransit API-avain.
    </div>`;
  }
}

function legPillClass(mode) {
  if (mode === "WALK") return " is-walk";
  if (mode === "TRAM") return " is-tram";
  if (mode === "RAIL") return " is-rail";
  return "";
}

function legColorHex(mode) {
  if (mode === "TRAM") return "#DA2128";
  if (mode === "RAIL") return "#00A14B";
  return state.effectiveTheme === "dark" ? "#f43f8e" : "#E6007E";
}

function formatTransferBadgeHtml(it) {
  if (!it.transfers || it.transfers.length === 0) return "";
  const worst =
    it.transfers.find((t) => t.status === "risk") ||
    it.transfers.find((t) => t.status === "tight") ||
    it.transfers[0];
  const icon = worst.status === "ok" ? "🟢" : worst.status === "tight" ? "🟡" : "🔴";
  const label =
    worst.status === "risk"
      ? `Vaihto vaarassa (${worst.gapMin} min)`
      : worst.status === "tight"
      ? `Tiukka vaihto ${worst.gapMin} min`
      : `Vaihto ${worst.gapMin} min`;
  const countStr = it.transfers.length > 1 ? ` · ${it.transfers.length} vaihtoa` : "";
  return `<span class="trip-transfer-pill ${worst.status}">${icon} ${escapeHtml(label)}${countStr}</span>`;
}

function renderTripResults(itineraries) {
  if (!itineraries || itineraries.length === 0) {
    els.tripResultsList.innerHTML = `<div class="dep-empty" style="padding:28px">
      Reittejä ei löytynyt tälle välille valittuna aikana.
    </div>`;
    return;
  }

  els.tripResultsList.innerHTML = itineraries
    .map((it, idx) => {
      const chain = it.legs
        .map((l) => {
          if (l.mode === "WALK") {
            return `<span class="trip-leg-pill is-walk">🚶 ${l.durationMin}m</span>`;
          }
          const emoji = l.mode === "TRAM" ? "🚊 " : l.mode === "RAIL" ? "🚆 " : "";
          return `<span class="trip-leg-pill${legPillClass(l.mode)}">${emoji}${escapeHtml(l.routeShortName || l.mode)}</span>`;
        })
        .join(`<span class="trip-leg-arrow">›</span>`);

      const firstTransit = it.legs.find((l) => l.mode !== "WALK");
      const firstStopNote = firstTransit
        ? `Pysäkiltä ${escapeHtml(firstTransit.from.name)} klo ${formatClockMs(firstTransit.startMs)}`
        : "Pelkkä kävelyreitti";
      const rtDot = it.hasRealtime ? `<span style="color:var(--live-green)">● </span>` : "";
      const alertTag = it.alertsCount > 0 ? `<span class="route-alert-tag">⚠ ${it.alertsCount}</span>` : "";

      return `<button class="trip-itinerary-card" data-it-idx="${idx}" type="button">
        <div class="trip-it-top">
          <div class="trip-it-times">${rtDot}${formatClockMs(it.startMs)} → ${formatClockMs(it.endMs)}${alertTag}</div>
          <div class="trip-it-dur">${it.durationMin} min</div>
        </div>
        <div class="trip-leg-chain">${chain}</div>
        <div class="trip-it-meta">
          <span>🚶 ${formatDistance(it.walkMeters)}</span>
          <span>${firstStopNote}</span>
          ${formatTransferBadgeHtml(it)}
        </div>
      </button>`;
    })
    .join("");

  els.tripResultsList.querySelectorAll("[data-it-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const it = itineraries[parseInt(btn.dataset.itIdx, 10)];
      if (it) selectPlannedItinerary(it);
    });
  });
}

function clearTripMarkers() {
  while (tripMarkers.length > 0) tripMarkers.pop().remove();
}

function clearPlannedTrip() {
  state.activeTrip = null;
  state.tripCardOpen = false;
  clearTripMarkers();
  els.tripActiveBanner.classList.add("hidden");
  if (state.mapLoaded) {
    map.getSource("trip-walk")?.setData(emptyFeatureCollection());
    map.getSource("trip-transit")?.setData(emptyFeatureCollection());
  }
}

function drawActiveTripOnMap(itinerary, fitBounds = true) {
  clearTripMarkers();
  if (!itinerary) return;

  const walkFeatures = [];
  const transitFeatures = [];
  const allPts = [];

  for (const leg of itinerary.legs) {
    const coords =
      leg.coords && leg.coords.length > 1
        ? leg.coords
        : leg.from.lon && leg.to.lon
        ? [
            [leg.from.lon, leg.from.lat],
            [leg.to.lon, leg.to.lat],
          ]
        : [];
    if (coords.length < 2) continue;
    for (const c of coords) allPts.push(c);

    if (leg.mode === "WALK") {
      walkFeatures.push({
        type: "Feature",
        geometry: { type: "LineString", coordinates: coords },
        properties: {},
      });
    } else {
      transitFeatures.push({
        type: "Feature",
        geometry: { type: "LineString", coordinates: coords },
        properties: { color: legColorHex(leg.mode) },
      });
    }
  }

  if (state.mapLoaded) {
    map.getSource("trip-walk")?.setData({ type: "FeatureCollection", features: walkFeatures });
    map.getSource("trip-transit")?.setData({ type: "FeatureCollection", features: transitFeatures });
  }

  const addPin = (lon, lat, cls, label) => {
    if (typeof lon !== "number" || typeof lat !== "number") return;
    const el = document.createElement("div");
    el.className = `trip-pin-marker ${cls}`;
    el.textContent = label;
    const m = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([lon, lat]).addTo(map);
    tripMarkers.push(m);
  };

  const firstLeg = itinerary.legs[0];
  const lastLeg = itinerary.legs[itinerary.legs.length - 1];
  if (firstLeg) addPin(firstLeg.from.lon, firstLeg.from.lat, "from", "A");
  if (lastLeg) addPin(lastLeg.to.lon, lastLeg.to.lat, "to", "B");
  for (const tr of itinerary.transfers || []) {
    const l = itinerary.legs[tr.afterLegIndex];
    if (l) addPin(l.to.lon, l.to.lat, "transfer", "⇄");
  }

  if (fitBounds && allPts.length > 1) {
    const bounds = new maplibregl.LngLatBounds(allPts[0], allPts[0]);
    for (const p of allPts) bounds.extend(p);
    map.fitBounds(bounds, { padding: 52, maxZoom: 15.5, duration: 600 });
  }
}

function selectPlannedItinerary(itinerary) {
  closeTripModal();
  if (state.selectedRouteId) selectRoute(null, false);
  state.activeTrip = itinerary;
  drawActiveTripOnMap(itinerary, true);
  els.tripActiveText.textContent = `🧭 ${formatClockMs(itinerary.startMs)} → ${formatClockMs(itinerary.endMs)} (${itinerary.durationMin} min)`;
  els.tripActiveBanner.classList.remove("hidden");
  openTripCard(itinerary);
}

function openTripCard(itinerary) {
  if (!itinerary) return;
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);
  state.selectedVehicleId = null;
  state.selectedStopId = null;
  state.tripCardOpen = true;
  els.infoCardFavBtn.classList.add("hidden");
  els.infoCardAlarmBtn.classList.add("hidden");
  els.infoCardBoardBtn.classList.add("hidden");

  els.infoCardTitle.textContent = `${formatClockMs(itinerary.startMs)} → ${formatClockMs(itinerary.endMs)} (${itinerary.durationMin} min)`;
  els.infoCardSubtitle.textContent = `${state.tripOrigin?.label || "Lähtö"} → ${state.tripDest?.label || "Määränpää"} · 🚶 ${formatDistance(itinerary.walkMeters)}`;

  const transferByAfterIdx = new Map();
  for (const tr of itinerary.transfers || []) transferByAfterIdx.set(tr.afterLegIndex, tr);

  let stepsHtml = `<div class="trip-step-list">`;
  itinerary.legs.forEach((leg, i) => {
    const delayStr =
      leg.startDelayMin >= 2
        ? ` <span style="color:#d97706">(+${leg.startDelayMin}m)</span>`
        : leg.realTime
        ? ` <span style="color:var(--live-green)">●</span>`
        : "";

    if (leg.mode === "WALK") {
      stepsHtml += `<div class="trip-step-row">
        <span class="trip-leg-pill is-walk">🚶</span>
        <div class="trip-step-main">
          <div class="trip-step-title">Kävele ${formatDistance(leg.distanceM)} (${leg.durationMin} min)</div>
          <div class="trip-step-sub">→ ${escapeHtml(leg.to.name || "Määränpää")}</div>
        </div>
        <div class="trip-step-time">${formatClockMs(leg.startMs)}</div>
      </div>`;
    } else {
      const emoji = leg.mode === "TRAM" ? "🚊 " : leg.mode === "RAIL" ? "🚆 " : "";
      const canFocusRoute =
        leg.mode !== "RAIL" &&
        (state.routesById.has(leg.routeId) || state.routesByShortName.has(leg.routeShortName));
      const matchedRouteId =
        state.routesById.get(leg.routeId)?.id || state.routesByShortName.get(leg.routeShortName)?.id || "";
      const alertLine = leg.alerts.length
        ? `<div class="trip-step-sub" style="color:#d97706">⚠ ${escapeHtml(leg.alerts[0])}</div>`
        : "";

      stepsHtml += `<div class="trip-step-row">
        <span class="trip-leg-pill${legPillClass(leg.mode)}">${emoji}${escapeHtml(leg.routeShortName || leg.mode)}</span>
        <div class="trip-step-main">
          <div class="trip-step-title">${escapeHtml(leg.from.name)} → ${escapeHtml(leg.to.name)}</div>
          <div class="trip-step-sub">${leg.headsign ? `Suunta: ${escapeHtml(leg.headsign)} · ` : ""}${leg.durationMin} min${delayStr}</div>
          ${alertLine}
          ${
            canFocusRoute
              ? `<button class="trip-step-live-btn" data-jump-route="${escapeHtml(matchedRouteId)}" type="button">Seuraa linjaa ${escapeHtml(leg.routeShortName)} livenä</button>`
              : ""
          }
        </div>
        <div class="trip-step-time">${formatClockMs(leg.startMs)}<br/><span style="font-size:11px;color:var(--ink-muted)">${formatClockMs(leg.endMs)}</span></div>
      </div>`;
    }

    const tr = transferByAfterIdx.get(i);
    if (tr) {
      const icon = tr.status === "ok" ? "🟢" : tr.status === "tight" ? "🟡" : "🔴";
      const msg =
        tr.status === "risk"
          ? `Vaihto vaarassa pysäkillä ${tr.stopName}! (${tr.gapMin} min)`
          : tr.status === "tight"
          ? `Tiukka vaihto (${tr.gapMin} min) → Linja ${tr.nextRoute}`
          : `Vaihto ${tr.gapMin} min pysäkillä ${tr.stopName} → Linja ${tr.nextRoute}`;
      stepsHtml += `<div class="trip-transfer-row ${tr.status}">
        <span>${icon} ${escapeHtml(msg)}</span>
        <span>${tr.realtime ? "Live" : "Aikataulu"}</span>
      </div>`;
    }
  });
  stepsHtml += `</div>`;

  els.infoCardBody.innerHTML = `
    ${stepsHtml}
    <div class="card-actions-row">
      <button id="refreshTripLiveBtn" class="card-action-btn" type="button">↻ Päivitä live-vaihdot</button>
      <button id="openTripAgainBtn" class="card-action-btn secondary" type="button">Muut reitit</button>
      <button id="clearTripCardBtn" class="card-action-btn secondary" style="flex:0.65" type="button">Poista</button>
    </div>
  `;

  els.infoCardBody.querySelectorAll("[data-jump-route]").forEach((btn) => {
    btn.addEventListener("click", () => selectRoute(btn.dataset.jumpRoute, true));
  });
  document.getElementById("refreshTripLiveBtn")?.addEventListener("click", refreshActiveTripLive);
  document.getElementById("openTripAgainBtn")?.addEventListener("click", openTripModal);
  document.getElementById("clearTripCardBtn")?.addEventListener("click", () => {
    clearPlannedTrip();
    closeInfoCard();
  });

  els.infoCard.classList.remove("hidden");
}

async function refreshActiveTripLive() {
  if (!state.tripOrigin || !state.tripDest) return;
  showToast("Päivitetään live-vaihtoja…");
  try {
    const fresh = await window.DigitransitApi.planDoorToDoor({
      fromLat: state.tripOrigin.lat,
      fromLon: state.tripOrigin.lon,
      toLat: state.tripDest.lat,
      toLon: state.tripDest.lon,
      mode: "now",
      isoTime: new Date().toISOString(),
      first: 4,
    });
    if (fresh.length > 0) {
      state.tripResults = fresh;
      const best = fresh[0];
      state.activeTrip = best;
      drawActiveTripOnMap(best, false);
      els.tripActiveText.textContent = `🧭 ${formatClockMs(best.startMs)} → ${formatClockMs(best.endMs)} (${best.durationMin} min)`;
      openTripCard(best);
      if (best.worstTransferStatus === "risk") {
        showToast("⚠ Vaihto tiukka myöhästymisen vuoksi — tarkista ehdotettu uusi yhteys!", 4500);
      } else {
        showToast("Live-ajat ja vaihdot päivitetty ✓");
      }
    }
  } catch {
    showToast("Live-päivitys epäonnistui");
  }
}

// Section B Event Listeners
els.alertsPillBtn.addEventListener("click", () => openAlertsModal());
els.routeAlertStrip.addEventListener("click", () =>
  openAlertsModal(state.selectedRouteDetails?.shortName || null)
);
els.drawerAlertsBtn.addEventListener("click", () => {
  closeMenu();
  openAlertsModal();
});
els.closeAlertsModalBtn.addEventListener("click", closeAlertsModal);

els.saveApiKeyBtn.addEventListener("click", () => {
  if (!window.DigitransitApi) return;
  window.DigitransitApi.setApiKey(els.apiKeyInput.value);
  showToast("Digitransit API-avain tallennettu ✓");
  refreshCityAlerts();
});

els.openTripPlannerBtn.addEventListener("click", openTripModal);
els.closeTripModalBtn.addEventListener("click", closeTripModal);
els.tripSearchBtn.addEventListener("click", runTripSearch);

els.tripFromInput.addEventListener("input", (e) => {
  clearTimeout(tripSuggestTimer);
  const val = e.target.value;
  tripSuggestTimer = setTimeout(() => searchTripSuggestions("from", val), 240);
});
els.tripToInput.addEventListener("input", (e) => {
  clearTimeout(tripSuggestTimer);
  const val = e.target.value;
  tripSuggestTimer = setTimeout(() => searchTripSuggestions("to", val), 240);
});
els.tripToInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    runTripSearch();
  }
});

els.tripFromGpsBtn.addEventListener("click", () => {
  locateUser(false, (ok) => {
    if (ok && state.userPos) {
      state.tripOrigin = {
        label: "Oma GPS-sijainti",
        lat: state.userPos[1],
        lon: state.userPos[0],
      };
      els.tripFromInput.value = state.tripOrigin.label;
      if (state.tripDest) runTripSearch();
    }
  });
});

els.tripSwapBtn.addEventListener("click", () => {
  const tmpLoc = state.tripOrigin;
  state.tripOrigin = state.tripDest;
  state.tripDest = tmpLoc;
  const tmpVal = els.tripFromInput.value;
  els.tripFromInput.value = els.tripToInput.value;
  els.tripToInput.value = tmpVal;
  if (state.tripOrigin && state.tripDest) runTripSearch();
});

document.querySelectorAll(".trip-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.tripMode = btn.dataset.tripMode || "now";
    document.querySelectorAll(".trip-mode-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.tripMode === state.tripMode)
    );
    els.tripTimeInput.classList.toggle("hidden", state.tripMode === "now");
  });
});

els.reopenTripCardBtn.addEventListener("click", () => {
  if (state.activeTrip) openTripCard(state.activeTrip);
});
els.clearTripBtn.addEventListener("click", () => {
  clearPlannedTrip();
  if (state.tripCardOpen) closeInfoCard();
  showToast("Suunniteltu reitti poistettu kartalta");
});

// Bootstrap
async function init() {
  updateLiveBadge();
  connectDirectMqtt();

  try {
    const res = await fetch("./data/cities.json");
    if (res.ok) {
      const meta = await res.json();
      if (meta.cities && meta.cities.length > 0) state.cities = meta.cities;
      if (meta.generatedAt) {
        state.dataGeneratedAt = meta.generatedAt;
        const dt = new Date(meta.generatedAt);
        els.dataUpdatedText.textContent = `Aikataulut päivitetty: ${dt.toLocaleDateString("fi-FI")}`;
      }
    }
  } catch {
    els.dataUpdatedText.textContent = "Aikataulut: paikallinen välimuisti";
  }

  const hash = window.location.hash || "";
  let initialHashState = null;
  if (/^#taulu=(.+)$/.test(hash)) {
    initialHashState = { boardStopId: decodeURIComponent(hash.slice(7)) };
  } else if (hash === "#suosikit") {
    initialHashState = { favorites: true };
  } else if (/^#linja=(.+)$/.test(hash)) {
    initialHashState = { routeId: decodeURIComponent(hash.slice(7)) };
  }

  const savedCityId = getSavedString(STORAGE_KEYS.city, "lappeenranta");
  await switchCity(savedCityId, false, initialHashState);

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
