// ============================================================================
// Repa — Suunta A: Saaristo Frontend Application
// 10 Finnish Cities + VR Trains · Live MQTT GTFS-RT · Digitransit v2
// ============================================================================

const DEFAULT_CITIES = [
  {
    id: "lappeenranta",
    name: "Lappeenranta",
    brandSubtitle: "Lappeenrannan seudun joukkoliikenne",
    authorityName: "Lappeenranta",
    mqttTopic: "/gtfsrt/vp/Lappeenranta/#",
    digitransitFeed: "Lappeenranta",
    center: [28.1887, 61.0587],
    zoom: 12.6,
    stopPlaceholder: "Hae pysäkkiä (esim. Keskusta, Yliopisto)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 5)…",
    addressPlaceholder: "Kirjoita osoite (esim. Skinnarilankatu 34)…",
  },
  {
    id: "lahti",
    name: "Lahti",
    brandSubtitle: "Lahden seudun liikenne",
    authorityName: "LSL",
    mqttTopic: "/gtfsrt/vp/Lahti/#",
    digitransitFeed: "Lahti",
    center: [25.6612, 60.9827],
    zoom: 12.4,
    stopPlaceholder: "Hae pysäkkiä (esim. Kauppatori, Mukkula)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 4)…",
    addressPlaceholder: "Kirjoita osoite (esim. Aleksanterinkatu 10)…",
  },
  {
    id: "jyvaskyla",
    name: "Jyväskylä",
    brandSubtitle: "Jyväskylän seudun joukkoliikenne",
    authorityName: "Linkki",
    mqttTopic: "/gtfsrt/vp/LINKKI/#",
    digitransitFeed: "LINKKI",
    center: [25.7473, 62.2426],
    zoom: 12.5,
    stopPlaceholder: "Hae pysäkkiä (esim. Keskusta, Mattilanniemi)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 12)…",
    addressPlaceholder: "Kirjoita osoite (esim. Kauppakatu 20)…",
  },
  {
    id: "tampere",
    name: "Tampere",
    brandSubtitle: "Tampereen seudun joukkoliikenne",
    authorityName: "Nysse",
    mqttTopic: "/gtfsrt/vp/tampere/#",
    digitransitFeed: "tampere",
    center: [23.761, 61.4978],
    zoom: 12.4,
    stopPlaceholder: "Hae pysäkkiä (esim. Keskustori, Hervanta)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 3)…",
    addressPlaceholder: "Kirjoita osoite (esim. Hämeenkatu 10)…",
  },
  {
    id: "oulu",
    name: "Oulu",
    brandSubtitle: "Oulun joukkoliikenne",
    authorityName: "OSL",
    mqttTopic: "/gtfsrt/vp/OULU/#",
    digitransitFeed: "OULU",
    center: [25.4719, 65.0121],
    zoom: 12.3,
    stopPlaceholder: "Hae pysäkkiä (esim. Rotuaari, Tuira)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2)…",
    addressPlaceholder: "Kirjoita osoite (esim. Kirkkokatu 10)…",
  },
  {
    id: "kuopio",
    name: "Kuopio",
    brandSubtitle: "Kuopion seudun joukkoliikenne",
    authorityName: "Vilkku",
    mqttTopic: "/gtfsrt/vp/Kuopio/#",
    digitransitFeed: "Kuopio",
    center: [27.6782, 62.8924],
    zoom: 12.5,
    stopPlaceholder: "Hae pysäkkiä (esim. Keskusta, KYS, Petonen)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 4, 5)…",
    addressPlaceholder: "Kirjoita osoite (esim. Kauppakatu 20)…",
  },
  {
    id: "joensuu",
    name: "Joensuu",
    brandSubtitle: "Joensuun seudun joukkoliikenne",
    authorityName: "JOJO",
    mqttTopic: "/gtfsrt/vp/Joensuu/#",
    digitransitFeed: "Joensuu",
    center: [29.7636, 62.601],
    zoom: 12.5,
    stopPlaceholder: "Hae pysäkkiä (esim. Keskusta, Rantakylä)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2)…",
    addressPlaceholder: "Kirjoita osoite (esim. Siltakatu 10)…",
  },
  {
    id: "kouvola",
    name: "Kouvola",
    brandSubtitle: "Kouvolan joukkoliikenne",
    authorityName: "Koutsi",
    mqttTopic: "/gtfsrt/vp/Kouvola/#",
    digitransitFeed: "Kouvola",
    center: [26.7042, 60.8679],
    zoom: 12.5,
    stopPlaceholder: "Hae pysäkkiä (esim. Matkakeskus, Veturi)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2)…",
    addressPlaceholder: "Kirjoita osoite (esim. Kouvolankatu 15)…",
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
    stopPlaceholder: "Hae pysäkkiä (esim. Kotkansaari, Karhula)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 12)…",
    addressPlaceholder: "Kirjoita osoite (esim. Keskuskatu 10)…",
  },
  {
    id: "mikkeli",
    name: "Mikkeli",
    brandSubtitle: "Mikkelin joukkoliikenne",
    authorityName: "Wali",
    mqttTopic: "/gtfsrt/vp/Mikkeli/#",
    digitransitFeed: "Mikkeli",
    center: [27.2721, 61.6887],
    zoom: 12.7,
    stopPlaceholder: "Hae pysäkkiä (esim. Hallitustori, Rantakylä)…",
    routePlaceholder: "Hae linjaa tai määränpäätä (esim. 1, 2)…",
    addressPlaceholder: "Kirjoita osoite (esim. Porrassalmenkatu 20)…",
  },
];

const CITY_INESSIVE = {
  lappeenranta: "Lappeenrannassa",
  lahti: "Lahdessa",
  jyvaskyla: "Jyväskylässä",
  tampere: "Tampereella",
  oulu: "Oulussa",
  kuopio: "Kuopiossa",
  joensuu: "Joensuussa",
  kouvola: "Kouvolassa",
  kotka: "Kotkassa",
  mikkeli: "Mikkelissä",
};

const CITY_ALLATIVE = {
  lappeenranta: "Lappeenrantaan",
  lahti: "Lahteen",
  jyvaskyla: "Jyväskylään",
  tampere: "Tampereelle",
  oulu: "Ouluun",
  kuopio: "Kuopioon",
  joensuu: "Joensuuhun",
  kouvola: "Kouvolaan",
  kotka: "Kotkaan",
  mikkeli: "Mikkeliin",
};

const FAVORITES_VIEW_ID = "__favorites__";
const VR_MQTT_TOPIC = "/gtfsrt/vp/digitraffic/#";
const VR_RADIUS_METERS = 65000;

const STORAGE_KEYS = {
  city: "repa_selected_city",
  places: "repa_route_places_v1",
  favRoutes: "repa_fav_routes_v1",
  favStops: "repa_fav_stops_v1",
  theme: "repa_theme_v1",
  showTrains: "repa_show_trains_v1",
};

const LEGACY_KEYS = {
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
const DESKTOP_MQ = window.matchMedia("(min-width: 1024px)");
const REDUCED_MOTION_MQ = window.matchMedia("(prefers-reduced-motion: reduce)");

const scheduleEngine = new window.ScheduleEngine();

// ============================================================================
// Crisp Unified 18px stroke-width="1.8" Inline SVG Icons (Zero Raw Emojis!)
// ============================================================================

const SVG_ICONS = {
  starOutline: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  starFilled: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  bellFilled: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0" fill="none"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  stop: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>`,
  walk: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8"/><path d="M10.5 21l2-5.5 2.5 2v3.5"/><path d="M9 12.5l2.5-3 3 1.5 2.5 1.5"/><path d="M11.5 9.5L9.5 15l-2.5 2"/></svg>`,
  bus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16"/><path d="M8 17v3"/><path d="M16 17v3"/><circle cx="8.5" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="14" r="1" fill="currentColor" stroke="none"/></svg>`,
  tram: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="13" rx="3"/><path d="M5 11h14"/><path d="M9 2h6"/><path d="M12 2v2"/><path d="M8 21l2-4"/><path d="M16 21l-2-4"/></svg>`,
  train: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="M8 21l2-4"/><path d="M16 21l-2-4"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  wheelchair: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="4.5" r="1.5"/><path d="M10 8v5h5l2 5"/><path d="M13 18a4.5 4.5 0 1 1-6.5-4"/></svg>`,
  bike: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h4l4 8"/><path d="M10 9l2 5h4"/><path d="M14 6h3"/></svg>`,
  play: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  share: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  crosshair: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
};

// ============================================================================
// Storage Helpers (Reads new repa_* keys with seamless fallback to jouko_*)
// ============================================================================

function readJsonStorage(keyName, fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[keyName]) ?? localStorage.getItem(LEGACY_KEYS[keyName]);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(keyName, val) {
  try {
    localStorage.setItem(STORAGE_KEYS[keyName], JSON.stringify(val));
  } catch {
    // Ignore quota errors
  }
}

function getSavedString(keyName, fallback) {
  try {
    return localStorage.getItem(STORAGE_KEYS[keyName]) || localStorage.getItem(LEGACY_KEYS[keyName]) || fallback;
  } catch {
    return fallback;
  }
}

function saveString(keyName, val) {
  try {
    localStorage.setItem(STORAGE_KEYS[keyName], val);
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

function isDesktop() {
  return DESKTOP_MQ.matches;
}

function prefersReducedMotion() {
  return REDUCED_MOTION_MQ.matches;
}

const initialCityObj =
  DEFAULT_CITIES.find((c) => c.id === getSavedString("city", "lappeenranta")) ||
  DEFAULT_CITIES[0];
const initialThemeChoice = getSavedString("theme", "auto");
const initialEffectiveTheme = resolveEffectiveTheme(initialThemeChoice);
document.documentElement.dataset.theme = initialEffectiveTheme;

// ============================================================================
// Application State
// ============================================================================

const state = {
  cities: [...DEFAULT_CITIES],
  currentCity: initialCityObj,
  dataGeneratedAt: null,
  themeChoice: initialThemeChoice,
  effectiveTheme: initialEffectiveTheme,
  showTrains: getSavedString("showTrains", "0") === "1",
  activeTab: "lines", // "lines" | "trip" | "alerts"
  mobileSheetOpen: false,
  routeModeFilter: "ALL", // "ALL" | "BUS" | "TRAM"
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
  activeAlarm: null,
  wakeLock: null,
  showAllStops: true,
  onlyActiveRoutes: false,
  routePlaces: readJsonStorage("places", {}),
  favRoutes: readJsonStorage("favRoutes", {}),
  favStops: readJsonStorage("favStops", {}),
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
  alerts: {
    list: [],
    byRouteId: new Map(),
    byRouteShortName: new Map(),
    byStopId: new Map(),
    cityWide: [],
    fetchedAt: 0,
  },
  tripOrigin: null,
  tripDest: null,
  tripMode: "now",
  tripResults: [],
  activeTrip: null,
  tripCardOpen: false,
  lastTripSuggestions: [],
  expandedAlertIds: new Set(),
};

// ============================================================================
// DOM References
// ============================================================================

const els = {
  sidePanel: document.getElementById("sidePanel"),
  sidePanelHandle: document.getElementById("sidePanelHandle"),
  mobileSheetTitle: document.getElementById("mobileSheetTitle"),
  closeSidePanelBtn: document.getElementById("closeSidePanelBtn"),
  sheetBackdrop: document.getElementById("sheetBackdrop"),
  panelHeader: document.querySelector(".panel-header"),
  mapWrap: document.getElementById("mapWrap"),
  brandBtn: document.getElementById("brandBtn"),
  cityPickerBtn: document.getElementById("cityPickerBtn"),
  headerCity: document.getElementById("headerCity"),
  headerTitle: document.getElementById("headerTitle"),
  liveBadge: document.getElementById("liveBadge"),
  liveCount: document.getElementById("liveCount"),
  stopSearchBtn: document.getElementById("stopSearchBtn"),
  menuBtn: document.getElementById("menuBtn"),
  mobileCityBtn: document.getElementById("mobileCityBtn"),
  mobileCityName: document.getElementById("mobileCityName"),
  mobileLiveBadge: document.getElementById("mobileLiveBadge"),
  mobileSearchBtn: document.getElementById("mobileSearchBtn"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  tabAlertsBadge: document.getElementById("tabAlertsBadge"),
  dockAlertsBadge: document.getElementById("dockAlertsBadge"),
  tabLines: document.getElementById("tabLines"),
  tabTrip: document.getElementById("tabTrip"),
  tabAlerts: document.getElementById("tabAlerts"),
  routeSearchInput: document.getElementById("routeSearchInput"),
  onlyActiveRoutesBtn: document.getElementById("onlyActiveRoutesBtn"),
  onlyActiveRoutesLabel: document.getElementById("onlyActiveRoutesLabel"),
  modeFilterChips: document.getElementById("modeFilterChips"),
  routeList: document.getElementById("routeList"),
  directionBar: document.getElementById("directionBar"),
  directionLineBadge: document.getElementById("directionLineBadge"),
  directionToggleBtn: document.getElementById("directionToggleBtn"),
  directionLabel: document.getElementById("directionLabel"),
  directionSwapIcon: document.getElementById("directionSwapIcon"),
  directionSwapText: document.getElementById("directionSwapText"),
  clearRouteBtn: document.getElementById("clearRouteBtn"),
  routeChipsStrip: document.getElementById("routeChipsStrip"),
  routeAlertStrip: document.getElementById("routeAlertStrip"),
  offlineBanner: document.getElementById("offlineBanner"),
  alarmBanner: document.getElementById("alarmBanner"),
  alarmBannerText: document.getElementById("alarmBannerText"),
  cancelAlarmBtn: document.getElementById("cancelAlarmBtn"),
  followBanner: document.getElementById("followBanner"),
  followBannerText: document.getElementById("followBannerText"),
  stopFollowBtn: document.getElementById("stopFollowBtn"),
  tripActiveBanner: document.getElementById("tripActiveBanner"),
  tripActiveText: document.getElementById("tripActiveText"),
  reopenTripCardBtn: document.getElementById("reopenTripCardBtn"),
  clearTripBtn: document.getElementById("clearTripBtn"),
  alertsPillBtn: document.getElementById("alertsPillBtn"),
  alertsPillText: document.getElementById("alertsPillText"),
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
  menuOverlay: document.getElementById("menuOverlay"),
  closeMenuBtn: document.getElementById("closeMenuBtn"),
  toggleTrainsBtn: document.getElementById("toggleTrainsBtn"),
  toggleTrainsPill: document.getElementById("toggleTrainsPill"),
  drawerAlertsBtn: document.getElementById("drawerAlertsBtn"),
  drawerAlertsBadge: document.getElementById("drawerAlertsBadge"),
  drawerCityBtn: document.getElementById("drawerCityBtn"),
  drawerCityName: document.getElementById("drawerCityName"),
  dataUpdatedText: document.getElementById("dataUpdatedText"),
  cityModal: document.getElementById("cityModal"),
  closeCityModalBtn: document.getElementById("closeCityModalBtn"),
  cityList: document.getElementById("cityList"),
  stopModal: document.getElementById("stopModal"),
  closeStopModalBtn: document.getElementById("closeStopModalBtn"),
  stopSearchInput: document.getElementById("stopSearchInput"),
  omniClearBtn: document.getElementById("omniClearBtn"),
  stopList: document.getElementById("stopList"),
  placeModal: document.getElementById("placeModal"),
  placeModalTitle: document.getElementById("placeModalTitle"),
  closePlaceModalBtn: document.getElementById("closePlaceModalBtn"),
  placeLabelInput: document.getElementById("placeLabelInput"),
  placeAddressInput: document.getElementById("placeAddressInput"),
  placeUseGpsBtn: document.getElementById("placeUseGpsBtn"),
  placeUseGpsLabel: document.getElementById("placeUseGpsLabel"),
  placeResultsList: document.getElementById("placeResultsList"),
  alertsModalMeta: document.getElementById("alertsModalMeta"),
  alertsList: document.getElementById("alertsList"),
  tripFromInput: document.getElementById("tripFromInput"),
  tripFromGpsBtn: document.getElementById("tripFromGpsBtn"),
  tripToInput: document.getElementById("tripToInput"),
  tripSwapBtn: document.getElementById("tripSwapBtn"),
  tripQuickPlaces: document.getElementById("tripQuickPlaces"),
  tripModeSelect: document.getElementById("tripModeSelect"),
  tripDateInput: document.getElementById("tripDateInput"),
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
  goWakeLockLabel: document.getElementById("goWakeLockLabel"),
  goShareBtn: document.getElementById("goShareBtn"),
  boardOverlay: document.getElementById("boardOverlay"),
  boardStopName: document.getElementById("boardStopName"),
  boardMeta: document.getElementById("boardMeta"),
  boardClock: document.getElementById("boardClock"),
  closeBoardBtn: document.getElementById("closeBoardBtn"),
  boardRows: document.getElementById("boardRows"),
  toast: document.getElementById("toast"),
};

// ============================================================================
// MapLibre GL Vector Map
// ============================================================================

const map = new maplibregl.Map({
  container: "map",
  style: MAP_STYLES[state.effectiveTheme],
  center: state.currentCity.center,
  zoom: state.currentCity.zoom,
  minZoom: 8.5,
  maxZoom: 18.5,
  maxPitch: 75,
  pitchWithRotate: false,
  dragRotate: false,
  touchPitch: false,
  attributionControl: false,
  antialias: true,
});

map.addControl(
  new maplibregl.AttributionControl({
    compact: true,
    customAttribution: "Liikennetiedot: Digitransit & Fintraffic",
  }),
  "bottom-left"
);

if (map.touchZoomRotate && map.touchZoomRotate.disableRotation) {
  map.touchZoomRotate.disableRotation();
}

const busMarkers = new Map();
const savedPlaceMarkers = [];
let focusedStopMarker = null;
const tripMarkers = [];
let placeSearchTimer = null;
let tripSuggestTimer = null;
let tripSuggestSeq = 0;
let mqttClient = null;
let userMarker = null;
let stopRefreshTimer = null;
let boardRefreshTimer = null;
let boardClockTimer = null;
let toastTimer = null;
let renderScheduled = false;
let animFrameId = null;
let lastFocusedBeforeModal = null;
let suppressNextPopState = false;
const voxel3d = window.RepaVoxel3DController ? new window.RepaVoxel3DController(map) : null;
const voxel3dEls = {
  bar: document.getElementById("voxel3dBar"),
  badge: document.getElementById("voxel3dBadge"),
  title: document.getElementById("voxel3dTitle"),
  speed: document.getElementById("voxel3dSpeed"),
  exitBtn: document.getElementById("exit3dBtn"),
  svBtn: document.getElementById("voxel3dStreetViewBtn"),
};

function sync3dHud(v) {
  if (!voxel3d?.active || !voxel3dEls.bar) return;
  if (v) {
    const modeCls = v.mode === "TRAM" ? " is-tram" : v.mode === "RAIL" ? " is-rail" : "";
    voxel3dEls.badge.className = `line-badge${modeCls}`;
    voxel3dEls.badge.textContent = v.routeShortName || "?";
    const prefix = v.mode === "TRAM" ? "Ratikka" : v.mode === "RAIL" ? "VR-juna" : "Linja";
    voxel3dEls.title.textContent = `${prefix} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
    voxel3dEls.speed.textContent = `3D-seuranta · ${v.speedKmh} km/h${v.nextStopName ? " · " + v.nextStopName : ""}`;
  }
  document.querySelectorAll("[data-v3d-cam]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.v3dCam === voxel3d.camMode);
  });
}

async function start3DTracking(vehicleId) {
  if (!voxel3d) {
    showToast("3D-seuranta ei ole käytettävissä tässä selaimessa");
    return;
  }
  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  stopFollowingBus();
  state.tracking3dVehicleId = vehicleId;
  showToast("Käynnistetään 3D-seuranta…", 1800);
  try {
    let directions = null;
    if (v.mode !== "RAIL" && v.routeId) {
      try {
        const det = await fetchRouteDetails(state.currentCity.id, v.routeId);
        directions = det?.directions || null;
      } catch {
        directions = null;
      }
    }
    const latestV = state.vehicles.get(vehicleId) || v;
    await voxel3d.start(latestV, state.effectiveTheme === "dark", directions);
    voxel3dEls.bar?.classList.remove("hidden");
    sync3dHud(latestV);
    if (!isDesktop()) closeInfoCard();
    renderVehicles();
  } catch {
    state.tracking3dVehicleId = null;
    showToast("3D-mallin lataus epäonnistui");
  }
}

function stop3DTracking(resetCamera = true) {
  if (!voxel3d?.active && !state.tracking3dVehicleId) return;
  state.tracking3dVehicleId = null;
  voxel3d?.stop(resetCamera);
  voxel3dEls.bar?.classList.add("hidden");
  renderVehicles();
  if (state.selectedVehicleId) {
    const v = state.vehicles.get(state.selectedVehicleId);
    if (v) renderBusCardContent(v);
  }
}

// ============================================================================
// Utilities & Layout Observers (Zero Overlap on All 5 Viewports)
// ============================================================================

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

function syncDynamicLayoutMetrics() {
  if (els.panelHeader && isDesktop()) {
    const h = els.panelHeader.offsetHeight;
    if (h > 60) document.documentElement.style.setProperty("--panel-header-h", `${h}px`);
  }

  const routeBarVisible = !els.directionBar.classList.contains("hidden");
  els.mapWrap.classList.toggle("has-route-bar", routeBarVisible);
  if (routeBarVisible) {
    const rH = els.directionBar.offsetHeight;
    if (rH > 0) els.mapWrap.style.setProperty("--route-bar-h", `${rH}px`);
  }

  if (!isDesktop() && !els.infoCard.classList.contains("hidden")) {
    const cardH = els.infoCard.offsetHeight;
    els.mapWrap.style.setProperty("--sheet-lift", `${cardH}px`);
  } else {
    els.mapWrap.style.setProperty("--sheet-lift", "0px");
  }
}

if (typeof ResizeObserver !== "undefined") {
  const layoutObserver = new ResizeObserver(syncDynamicLayoutMetrics);
  if (els.panelHeader) layoutObserver.observe(els.panelHeader);
  if (els.directionBar) layoutObserver.observe(els.directionBar);
  if (els.infoCard) layoutObserver.observe(els.infoCard);
}

DESKTOP_MQ.addEventListener("change", () => {
  if (isDesktop()) {
    closeMobileSheet();
  }
  syncDynamicLayoutMetrics();
  setTimeout(() => map.resize(), 60);
});

// ============================================================================
// Single Prioritized Status Pill Manager
// Priority: Offline > Alarm > Follow > Trip > Alerts > CitySuggest
// ============================================================================

function syncStatusPills() {
  const offline = !navigator.onLine;
  const hasAlarm = Boolean(state.activeAlarm);
  const hasFollow = Boolean(state.followingVehicleId);
  const hasTrip = Boolean(state.activeTrip);
  const hasAlerts = state.alerts.list.length > 0;
  const hasCitySuggest = Boolean(state.suggestedCityId && !state.dismissedCitySuggest);

  let activeKind = null;
  if (offline) activeKind = "offline";
  else if (hasAlarm) activeKind = "alarm";
  else if (hasFollow) activeKind = "follow";
  else if (hasTrip) activeKind = "trip";
  else if (hasAlerts) activeKind = "alerts";
  else if (hasCitySuggest) activeKind = "citySuggest";

  els.offlineBanner.classList.toggle("hidden", activeKind !== "offline");
  els.alarmBanner.classList.toggle("hidden", activeKind !== "alarm");
  els.followBanner.classList.toggle("hidden", activeKind !== "follow");
  els.tripActiveBanner.classList.toggle("hidden", activeKind !== "trip");
  els.alertsPillBtn.classList.toggle("hidden", activeKind !== "alerts");
  els.citySuggestBanner.classList.toggle("hidden", activeKind !== "citySuggest");
}

// ============================================================================
// Deep Link Hash & Browser History (City-Scoped + Backwards Compatible)
// ============================================================================

function parseAppHash(rawHash) {
  const hash = (rawHash || "").replace(/^#/, "");
  if (!hash) return null;

  // Legacy formats: #taulu=<id>, #suosikit, #linja=<id>
  if (hash.startsWith("taulu=")) {
    return { boardStopId: decodeURIComponent(hash.slice(6)) };
  }
  if (hash === "suosikit") {
    return { favorites: true };
  }
  if (hash.startsWith("linja=")) {
    return { routeId: decodeURIComponent(hash.slice(6)) };
  }

  // City-scoped formats: #<city>/linja/<id>?suunta=0, #<city>/pysakki/<id>, #<city>/taulu/<id>, #<city>/suosikit
  const [pathPart, queryPart] = hash.split("?");
  const segs = pathPart.split("/").filter(Boolean);
  if (segs.length >= 2) {
    const cityId = decodeURIComponent(segs[0]).toLowerCase();
    const kind = segs[1];
    const target = segs[2] ? decodeURIComponent(segs[2]) : null;
    const params = new URLSearchParams(queryPart || "");
    const dirParam = params.get("suunta");
    const direction = dirParam !== null && dirParam !== "" ? Number(dirParam) : null;

    if (kind === "linja" && target) {
      return { cityId, routeId: target, direction: Number.isNaN(direction) ? null : direction };
    }
    if (kind === "taulu" && target) {
      return { cityId, boardStopId: target };
    }
    if (kind === "pysakki" && target) {
      return { cityId, stopId: target };
    }
    if (kind === "suosikit") {
      return { cityId, favorites: true };
    }
  }
  return null;
}

function setAppHash(newHash, push = false) {
  const normalized = newHash ? (newHash.startsWith("#") ? newHash : `#${newHash}`) : "#";
  if (window.location.hash === normalized) return;
  try {
    if (push) history.pushState({ repaHash: normalized }, "", normalized);
    else history.replaceState({ repaHash: normalized }, "", normalized);
  } catch {
    // Ignore history restrictions in sandboxed contexts
  }
}

function pushUiBackStep(tag) {
  try {
    history.pushState({ repaOverlay: tag }, "", window.location.hash || "#");
  } catch {
    // Ignore
  }
}

// ============================================================================
// Tab & Mobile Sheet Navigation
// ============================================================================

const TAB_TITLES = {
  lines: "Linjat",
  trip: "Reittihaku",
  alerts: "Tiedotteet",
};

function switchPanelTab(tabName, openSheetOnMobile = false) {
  state.activeTab = tabName;

  // On Desktop, clicking any tab while a detail card is docked closes the detail card to reveal the tab
  if (isDesktop() && !els.infoCard.classList.contains("hidden")) {
    closeInfoCard();
  }

  document.querySelectorAll("[data-panel-tab]").forEach((btn) => {
    const active = btn.dataset.panelTab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  els.tabLines.classList.toggle("hidden", tabName !== "lines");
  els.tabLines.classList.toggle("active", tabName === "lines");
  els.tabTrip.classList.toggle("hidden", tabName !== "trip");
  els.tabTrip.classList.toggle("active", tabName === "trip");
  els.tabAlerts.classList.toggle("hidden", tabName !== "alerts");
  els.tabAlerts.classList.toggle("active", tabName === "alerts");

  els.mobileSheetTitle.textContent = TAB_TITLES[tabName] || "Linjat";
  if (tabName !== "trip") dismissTripSuggestions();

  if (tabName === "lines") {
    renderRouteList(els.routeSearchInput.value);
  } else if (tabName === "trip") {
    prepareTripTab();
  } else if (tabName === "alerts") {
    renderAlertsList();
    if (Date.now() - state.alerts.fetchedAt > 60000) refreshCityAlerts();
  }

  if (!isDesktop() && openSheetOnMobile) {
    openMobileSheet(tabName);
  } else {
    syncDockButtons();
  }
}

function syncDockButtons() {
  document.querySelectorAll("[data-dock-tab]").forEach((btn) => {
    const isActive = state.mobileSheetOpen && state.activeTab === btn.dataset.dockTab;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-expanded", String(isActive));
  });
}

function openMobileSheet(tabName) {
  if (isDesktop()) {
    switchPanelTab(tabName, false);
    return;
  }
  const wasOpen = state.mobileSheetOpen;
  if (!els.infoCard.classList.contains("hidden")) {
    closeInfoCard();
  }
  state.mobileSheetOpen = true;
  els.sidePanel.classList.add("mobile-open");
  els.sheetBackdrop.classList.remove("hidden");
  syncDockButtons();
  if (!wasOpen) pushUiBackStep("mobileSheet");
}

function closeMobileSheet() {
  if (!state.mobileSheetOpen) return;
  state.mobileSheetOpen = false;
  els.sidePanel.classList.remove("mobile-open");
  els.sheetBackdrop.classList.add("hidden");
  dismissTripSuggestions();
  syncDockButtons();
}

// ============================================================================
// Screen Wake Lock & Alarms
// ============================================================================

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
  if (!els.goWakeLockBtn || !els.goWakeLockLabel) return;
  const active = Boolean(state.wakeLock);
  els.goWakeLockBtn.classList.toggle("active", active);
  els.goWakeLockLabel.textContent = active ? "Näyttö pidetään päällä" : "Pidä näyttö päällä";
}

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
    // Ignore audio restrictions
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

  showToast(`${title} — ${body}`, 6500);
}

function requestNotificationPermissionQuietly() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().catch(() => {});
  }
}

function updateAlarmBanner() {
  const a = state.activeAlarm;
  if (!a) {
    if (!state.goVehicleId && !state.boardStopId) setWakeLock(false);
    syncStatusPills();
    return;
  }
  if (a.type === "getoff") {
    els.alarmBannerText.textContent = `Jäämismuistutus: ${a.stopName}`;
  } else if (a.type === "departure") {
    els.alarmBannerText.textContent = `Muistutus: ${a.stopName} (${a.triggerMin} min)`;
  }
  syncStatusPills();
}

function cancelActiveAlarm() {
  state.activeAlarm = null;
  updateAlarmBanner();
  if (state.selectedStopId) updateStopAlarmButton(state.selectedStopId);
  if (voxel3d?.active && state.tracking3dVehicleId) {
    const v3d = state.vehicles.get(state.tracking3dVehicleId);
    if (v3d) {
      voxel3d.updateVehicle(v3d);
      sync3dHud(v3d);
    }
  }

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
  showToast(`Jäämismuistutus asetettu: ${stopItem.stopName}`);
  if (state.selectedVehicleId === vehicle.vehicleId) renderBusCardContent(vehicle);
  if (state.goVehicleId === vehicle.vehicleId) renderGoOverlay();
}

function armDepartureAlarm(stopId) {
  const stop = state.stopsById.get(stopId);
  if (!stop) return;
  if (state.activeAlarm?.type === "departure" && state.activeAlarm.stopId === stopId) {
    cancelActiveAlarm();
    showToast("Lähtömuistutus peruttu");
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
  showToast(`Muistutus asetettu: ${stop.name} (${triggerMin} min ennen lähtöä)`);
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
    triggerAlarmAlert("Valmistaudu jäämään pois", `Seuraavana ${stopName} (Linja ${v.routeShortName})`);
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
      "Aika lähteä pysäkille",
      `Linja ${next.routeShortName} lähtee pysäkiltä ${stopName} ${next.minutesUntil === 0 ? "nyt" : `${next.minutesUntil} min kuluttua`}`
    );
  }
}

setInterval(() => {
  if (state.activeAlarm?.type === "departure") evaluateDepartureAlarm();
}, 12000);

// ============================================================================
// Theme Management (Light / Dark / System)
// ============================================================================

function syncThemeButtons() {
  document.querySelectorAll(".theme-seg-btn").forEach((btn) => {
    const active = btn.dataset.themeChoice === state.themeChoice;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-checked", String(active));
  });
}

function applyTheme(choice, reloadMapStyle = true) {
  state.themeChoice = choice;
  saveString("theme", choice);
  const nextEffective = resolveEffectiveTheme(choice);
  const changed = nextEffective !== state.effectiveTheme;
  state.effectiveTheme = nextEffective;
  document.documentElement.dataset.theme = nextEffective;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = nextEffective === "dark" ? "#0B1220" : "#0F4C81";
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

// ============================================================================
// VR Trains Toggle
// ============================================================================

function syncTrainsToggleUi() {
  els.toggleTrainsBtn.classList.toggle("active", state.showTrains);
  els.toggleTrainsBtn.setAttribute("aria-pressed", String(state.showTrains));
  els.toggleTrainsPill.textContent = state.showTrains ? "Päällä" : "Pois";
}

function setShowTrains(enabled) {
  state.showTrains = enabled;
  saveString("showTrains", enabled ? "1" : "0");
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
    showToast("VR-junat näkyvissä kartalla (65 km säteellä)");
  }
  refreshCityAlerts();
}
syncTrainsToggleUi();

// ============================================================================
// Favorites Helpers
// ============================================================================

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
  writeJsonStorage("favRoutes", state.favRoutes);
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
  writeJsonStorage("favStops", state.favStops);
  return added;
}

// ============================================================================
// Dark Mode Map Street Names & Contrast Boost (Mandatory Decision #4)
// ============================================================================

function enhanceDarkMapReadability() {
  if (state.effectiveTheme !== "dark") return;
  let style;
  try {
    style = map.getStyle();
  } catch {
    return;
  }
  if (!style || !Array.isArray(style.layers)) return;

  for (const layer of style.layers) {
    const id = String(layer.id || "").toLowerCase();
    const srcLayer = String(layer["source-layer"] || "").toLowerCase();

    if (layer.type === "symbol") {
      try {
        const isPlace =
          id.includes("place") ||
          id.includes("city") ||
          id.includes("town") ||
          id.includes("village") ||
          id.includes("suburb") ||
          srcLayer.includes("place");
        const isRoadLabel =
          id.includes("road") ||
          id.includes("street") ||
          id.includes("highway") ||
          id.includes("transport") ||
          srcLayer.includes("transportation");

        const textColor = isPlace ? "#F8FAFC" : isRoadLabel ? "#E2E8F0" : "#CBD5E1";
        const haloWidth = isPlace ? 2.0 : 1.7;

        map.setPaintProperty(layer.id, "text-color", textColor);
        map.setPaintProperty(layer.id, "text-halo-color", "#0B1220");
        map.setPaintProperty(layer.id, "text-halo-width", haloWidth);
        map.setPaintProperty(layer.id, "text-opacity", 1);
      } catch {
        // Skip symbol layers without text-field
      }
    } else if (layer.type === "line") {
      const isTransport =
        srcLayer.includes("transportation") ||
        id.includes("road") ||
        id.includes("highway") ||
        id.includes("street") ||
        id.includes("motorway") ||
        id.includes("trunk") ||
        id.includes("primary") ||
        id.includes("secondary") ||
        id.includes("tertiary") ||
        id.includes("minor") ||
        id.includes("service") ||
        id.includes("bridge") ||
        id.includes("tunnel");

      if (isTransport) {
        try {
          if (id.includes("casing")) {
            map.setPaintProperty(layer.id, "line-color", "#0B1220");
          } else if (id.includes("motorway") || id.includes("trunk") || id.includes("primary")) {
            map.setPaintProperty(layer.id, "line-color", "#435A7E");
          } else if (id.includes("secondary") || id.includes("tertiary")) {
            map.setPaintProperty(layer.id, "line-color", "#334766");
          } else if (!id.includes("rail") && !id.includes("ferry") && !id.includes("aeroway")) {
            map.setPaintProperty(layer.id, "line-color", "#263650");
          }
        } catch {
          // Safely ignore expression-only layers if incompatible
        }
      }
    }
  }
}

function getActiveRouteColorHex() {
  const isDark = state.effectiveTheme === "dark";
  if (state.selectedRouteDetails?.mode === "TRAM") {
    return isDark ? "#E0484E" : "#C81E25";
  }
  return isDark ? "#5EA8E6" : "#0F4C81";
}

// ============================================================================
// WebGL Route, Walk-Line, Arrow, Stop & Stop Label Layers
// ============================================================================

function setupMapLayers() {
  state.mapLoaded = true;
  const isDark = state.effectiveTheme === "dark";

  if (isDark) {
    enhanceDarkMapReadability();
  }

  const labelColor = isDark ? "#F1F5F9" : "#0F172A";
  const labelHalo = isDark ? "rgba(11, 18, 32, 0.94)" : "rgba(255, 255, 255, 0.96)";
  const defaultRouteColor = isDark ? "#5EA8E6" : "#0F4C81";
  const walkColor = isDark ? "#60A5FA" : "#2563EB";

  for (const srcId of ["route-lines", "route-stops", "all-stops", "walk-line", "trip-walk", "trip-transit"]) {
    if (!map.getSource(srcId)) {
      map.addSource(srcId, { type: "geojson", data: emptyFeatureCollection() });
    }
  }

  if (!map.getLayer("walk-line-layer")) {
    map.addLayer({
      id: "walk-line-layer",
      type: "line",
      source: "walk-line",
      layout: { "line-cap": "round" },
      paint: {
        "line-color": walkColor,
        "line-width": 3.5,
        "line-dasharray": [2, 2],
        "line-opacity": 0.92,
      },
    });
  }

  if (!map.getLayer("trip-walk-layer")) {
    map.addLayer({
      id: "trip-walk-layer",
      type: "line",
      source: "trip-walk",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": walkColor,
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
        "line-color": ["coalesce", ["get", "color"], defaultRouteColor],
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
        "line-color": ["coalesce", ["get", "color"], defaultRouteColor],
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 3.5, 14, 5.5, 17, 7.5],
        "line-opacity": 0.92,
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
        "text-color": "#FFFFFF",
        "text-halo-color": defaultRouteColor,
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
        "circle-color": ["case", ["==", ["get", "selected"], true], "#0F172A", defaultRouteColor],
        "circle-stroke-color": "#FFFFFF",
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
        "text-size": 11.5,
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
        "circle-color": ["case", ["==", ["get", "selected"], true], "#0F172A", ["coalesce", ["get", "color"], defaultRouteColor]],
        "circle-stroke-color": "#FFFFFF",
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
  if (voxel3d?.active) {
    voxel3d.onStyleLoad(state.effectiveTheme === "dark");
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
    if (!isDesktop()) closeInfoCard();
    return;
  }
  const hits = map.queryRenderedFeatures(e.point, { layers: queryLayers });
  if (hits.length === 0 && !isDesktop()) closeInfoCard();
});

map.on("dragstart", () => {
  if (state.followingVehicleId) stopFollowingBus();
  if (voxel3d?.active && voxel3d.camMode !== "free") {
    voxel3d.setCamMode("free");
    sync3dHud();
  }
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

// ============================================================================
// Geographic Vehicle Glide Loop (Respects prefers-reduced-motion!)
// ============================================================================

function ensureGlideLoop() {
  if (prefersReducedMotion()) {
    for (const entry of busMarkers.values()) {
      if (entry.curLon !== entry.toLon || entry.curLat !== entry.toLat) {
        entry.curLon = entry.toLon;
        entry.curLat = entry.toLat;
        entry.marker.setLngLat([entry.curLon, entry.curLat]);
      }
    }
    return;
  }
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

// ============================================================================
// Overlapping Vehicle Cluster Picker
// ============================================================================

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
  closeMobileSheet();
  state.selectedStopId = null;
  state.selectedVehicleId = null;
  state.tripCardOpen = false;
  els.infoCardFavBtn.classList.add("hidden");
  els.infoCardAlarmBtn.classList.add("hidden");
  els.infoCardBoardBtn.classList.add("hidden");
  els.infoCardTitle.textContent = `${vehicles.length} ajoneuvoa tässä kohdassa`;
  els.infoCardSubtitle.textContent = "Valitse tarkasteltava linja";

  vehicles.sort((a, b) =>
    (a.routeShortName || "").localeCompare(b.routeShortName || "", "fi", { numeric: true })
  );

  els.infoCardBody.innerHTML = `<div class="cluster-list">
    ${vehicles
      .map((v) => {
        const isTram = v.mode === "TRAM";
        const isRail = v.mode === "RAIL";
        const badgeCls = isTram ? " is-tram" : isRail ? " is-rail" : "";
        const iconHtml = isTram ? SVG_ICONS.tram : isRail ? SVG_ICONS.train : "";
        const dest = v.headsign ? `→ ${escapeHtml(v.headsign)}` : v.routeLongName || `Linja ${v.routeShortName}`;
        const speed = v.speedKmh > 0 ? `${v.speedKmh} km/h` : "Pysäkillä";
        return `<button class="cluster-item" data-pick-vid="${escapeHtml(v.vehicleId)}" type="button">
          <span class="line-badge${badgeCls}">${iconHtml}${escapeHtml(v.routeShortName)}</span>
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

  showInfoCard();
}

// ============================================================================
// Vehicle Markers Rendering
// ============================================================================

function formatVehiclePillText(v) {
  return String(v.routeShortName || "?");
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
  const num = formatVehiclePillText(v);
  pill.className = `bus-pill${num.length >= 3 ? " wide" : ""}`;
  pill.textContent = v.mode === "RAIL" ? `VR ${num}` : num;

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
  const label = v.mode === "RAIL" ? `VR ${formatVehiclePillText(v)}` : formatVehiclePillText(v);
  if (entry.pill.textContent !== label) {
    entry.pill.textContent = label;
    entry.pill.className = `bus-pill${label.length >= 3 ? " wide" : ""}`;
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
    if (distDeg > 0.015 || prefersReducedMotion()) {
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
    entry.el.style.visibility =
      voxel3d?.active && state.tracking3dVehicleId === v.vehicleId ? "hidden" : "";
  }

  for (const [id, entry] of busMarkers.entries()) {
    if (!visibleIds.has(id)) {
      entry.marker.remove();
      busMarkers.delete(id);
    }
  }

  if (state.mqttConnected && navigator.onLine) {
    els.liveCount.textContent = `${visibleIds.size} ajossa`;
  }

  if (state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) {
    updateDirectionSwapHint();
    renderRouteChipsStrip(visibleList);
  }

  if (state.followingVehicleId) {
    const followed = state.vehicles.get(state.followingVehicleId);
    if (followed) {
      map.easeTo({
        center: [followed.lon, followed.lat],
        duration: prefersReducedMotion() ? 0 : 700,
      });
    }
  }

  if (voxel3d?.active && state.tracking3dVehicleId) {
    const v3d = state.vehicles.get(state.tracking3dVehicleId);
    if (v3d) {
      voxel3d.updateVehicle(v3d);
      sync3dHud(v3d);
    }
  }

  if (state.selectedVehicleId) {
    const cur = state.vehicles.get(state.selectedVehicleId);
    if (cur) renderBusCardContent(cur);
  }

  if (state.goVehicleId) {
    renderGoOverlay();
  }

  if (state.activeTab === "lines" && (isDesktop() || state.mobileSheetOpen)) {
    renderRouteList(els.routeSearchInput.value);
  }
}

const oppDirEtaCache = new Map();

function shortenHeadsignForFlip(raw) {
  let s = String(raw || "").trim();
  if (!s) return "";
  // Drop trailing bay letters ("Hervantajärvi A" -> "Hervantajärvi", "Keskustori D" -> "Keskustori")
  s = s.replace(/\s+[A-Z0-9]{1,2}$/, "");
  // Drop "LUT-" prefix for compactness ("LUT-Yliopisto" -> "Yliopisto")
  s = s.replace(/^LUT-/i, "");
  // If formatted "A → B", keep destination B
  if (s.includes("→")) s = s.split("→").pop().trim();
  else if (s.includes(" - ")) s = s.split(" - ").pop().trim();
  if (s.length > 13) s = s.slice(0, 12).trim() + "…";
  return s;
}

function getOppositeDirectionMeta() {
  if (
    !state.selectedRouteId ||
    state.selectedRouteId === FAVORITES_VIEW_ID ||
    state.selectedDirection === "all"
  ) {
    return null;
  }
  const dirs = state.selectedRouteDetails?.directions || [];
  if (dirs.length < 2) return null;
  return dirs.find((d) => d.directionId !== state.selectedDirection) || null;
}

function pickOppReferenceStop(oppDir) {
  const stops = oppDir?.stops || [];
  if (stops.length === 0) return null;
  let refLat = null;
  let refLon = null;
  if (state.activePlaceId) {
    const place = getPlacesForRoute(state.currentCity.id, state.selectedRouteId).find(
      (p) => p.id === state.activePlaceId
    );
    if (place) {
      refLat = place.lat;
      refLon = place.lon;
    }
  } else if (state.userPos) {
    refLon = state.userPos[0];
    refLat = state.userPos[1];
  }
  if (refLat !== null && refLon !== null) {
    let best = stops[0];
    let bestD = Infinity;
    for (const s of stops) {
      const d = window.haversineMeters(refLat, refLon, s.lat, s.lon);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    if (bestD < 15000) return best;
  }
  return stops[0];
}

function applyDirectionSwapLabel(oppDir, oppCount, etaInfo) {
  if (!els.directionSwapText) return;
  const swapWrap = document.getElementById("directionSwapIcon");
  const shortDest = oppDir ? shortenHeadsignForFlip(oppDir.headsign || oppDir.label) : "";

  if (etaInfo && etaInfo.minutesUntil !== null && etaInfo.minutesUntil <= 60) {
    const minStr = etaInfo.minutesUntil === 0 ? "Nyt" : `${etaInfo.minutesUntil}m`;
    els.directionSwapText.textContent = shortDest ? `${shortDest} ${minStr}` : `Käännä · ${minStr}`;
    swapWrap?.classList.toggle("has-live", Boolean(etaInfo.realtime));
    return;
  }

  swapWrap?.classList.remove("has-live");
  if (shortDest && oppCount > 0) {
    els.directionSwapText.textContent = `${shortDest} (${oppCount})`;
  } else if (shortDest) {
    els.directionSwapText.textContent = shortDest;
  } else {
    els.directionSwapText.textContent = oppCount > 0 ? `Käännä (${oppCount})` : "Käännä";
  }
}

function updateDirectionSwapHint() {
  if (!els.directionSwapText) return;
  const oppDir = getOppositeDirectionMeta();
  const oppCount = getOppositeDirectionBusCount();
  if (!oppDir) {
    applyDirectionSwapLabel(null, oppCount, null);
    return;
  }

  const cityId = state.currentCity.id;
  const routeId = state.selectedRouteId;
  const refStop = pickOppReferenceStop(oppDir);
  if (!refStop) {
    applyDirectionSwapLabel(oppDir, oppCount, null);
    return;
  }

  const cacheKey = `${cityId}:${routeId}:${oppDir.directionId}:${refStop.id}`;
  const cached = oppDirEtaCache.get(cacheKey);
  const now = Date.now();
  if (cached && now - cached.ts < 20000) {
    applyDirectionSwapLabel(oppDir, oppCount, cached.eta);
    return;
  }

  // Show immediate label while fetching stop bucket once
  applyDirectionSwapLabel(oppDir, oppCount, cached?.eta || null);
  oppDirEtaCache.set(cacheKey, { ts: now, eta: cached?.eta || null });

  scheduleEngine
    .getStopDepartures(cityId, refStop.id, state.vehicles, state.routesById, state.stopsById, 1, routeId)
    .then((depData) => {
      const next = depData?.next || null;
      const eta = next
        ? { minutesUntil: next.minutesUntil, realtime: Boolean(next.realtime) }
        : null;
      oppDirEtaCache.set(cacheKey, { ts: Date.now(), eta });
      if (state.currentCity.id === cityId && state.selectedRouteId === routeId) {
        applyDirectionSwapLabel(getOppositeDirectionMeta(), getOppositeDirectionBusCount(), eta);
      }
    })
    .catch(() => {});
}

function renderRouteChipsStrip(vehiclesOnRoute = getVisibleRouteVehicles()) {
  if (!state.selectedRouteId || state.selectedRouteId === FAVORITES_VIEW_ID) {
    els.routeChipsStrip.innerHTML = "";
    syncDynamicLayoutMetrics();
    return;
  }

  const prevScrollLeft = els.routeChipsStrip.scrollLeft;
  const places = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);

  let html = "";

  for (const p of places) {
    const activeClass = state.activePlaceId === p.id ? " is-active" : "";
    const eta = state.placeNearestEta.get(p.id);
    let etaHtml = "";
    if (eta && eta.mins !== null && eta.mins !== undefined) {
      const minLabel = eta.mins === 0 ? "Nyt" : `${eta.mins} min`;
      etaHtml = ` <span class="place-chip-eta">· ${minLabel}</span>`;
    }
    const titleAttr = eta
      ? `${p.address} — lähin pysäkki: ${eta.stopName} (${formatDistance(eta.distM)})`
      : p.address;
    html += `<button class="chip${activeClass}" data-place-id="${escapeHtml(p.id)}" type="button" title="${escapeHtml(titleAttr)}">
      ${SVG_ICONS.pin}<span>${escapeHtml(p.label)}</span>${etaHtml}
    </button>`;
  }

  if (!state.mqttConnected && vehiclesOnRoute.length === 0) {
    html += `<span class="live-bus-empty">Yhdistetään reaaliaikatietoihin…</span>`;
  } else if (vehiclesOnRoute.length > 0) {
    const sorted = [...vehiclesOnRoute].sort((a, b) =>
      (a.headsign || "").localeCompare(b.headsign || "", "fi")
    );
    html += sorted
      .map((v) => {
        const isFollowing = state.followingVehicleId === v.vehicleId;
        const dest = v.headsign ? `→ ${escapeHtml(v.headsign)}` : `Vuoro #${escapeHtml(v.vehicleId)}`;
        const speed = v.speedKmh > 0 ? ` · ${v.speedKmh} km/h` : " · Pysäkillä";
        return `<button class="chip${isFollowing ? " is-active" : ""}" data-vid="${escapeHtml(v.vehicleId)}" type="button" title="Keskitä ja seuraa vuoroa">
          <span class="chip-live-dot" aria-hidden="true"></span>
          <span>${dest}${speed}</span>
        </button>`;
      })
      .join("");
  } else if (places.length === 0) {
    html += `<span class="live-bus-empty">Ei vuoroja tähän suuntaan</span>`;
  }

  if (places.length > 0) {
    html += `<button class="chip" id="fitWholeRouteBtn" type="button" title="Näytä koko reitti kartalla">Koko reitti</button>`;
  }
  html += `<button class="chip is-dashed" id="openPlaceModalBtn" type="button" title="Lisää tai muokkaa linjan osoitteita">${SVG_ICONS.plus}<span>Osoite</span></button>`;

  els.routeChipsStrip.innerHTML = html;
  els.routeChipsStrip.scrollLeft = prevScrollLeft;

  els.routeChipsStrip.querySelectorAll("[data-place-id]").forEach((btn) => {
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

  els.routeChipsStrip.querySelectorAll("[data-vid]").forEach((btn) => {
    btn.addEventListener("click", () => focusAndFollowBus(btn.dataset.vid));
  });

  document.getElementById("fitWholeRouteBtn")?.addEventListener("click", fitSelectedRouteBounds);
  document.getElementById("openPlaceModalBtn")?.addEventListener("click", openPlaceModal);
  syncDynamicLayoutMetrics();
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
  const prefix = v.mode === "RAIL" ? "junaa" : v.mode === "TRAM" ? "ratikkaa" : "linjaa";
  els.followBannerText.textContent = `Seurataan ${prefix} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  syncStatusPills();
  map.flyTo({ center: [v.lon, v.lat], zoom: Math.max(map.getZoom(), 15), duration: prefersReducedMotion() ? 0 : 600 });
  openBusCard(vehicleId);
}

function stopFollowingBus() {
  if (!state.followingVehicleId) return;
  state.followingVehicleId = null;
  syncStatusPills();
  renderVehicles();
}

function updateLiveBadge() {
  const badges = [els.liveBadge, els.mobileLiveBadge].filter(Boolean);
  for (const b of badges) b.classList.remove("connecting", "live", "offline");

  if (!navigator.onLine) {
    for (const b of badges) b.classList.add("offline");
    els.liveCount.textContent = "Ei yhteyttä";
    syncStatusPills();
    return;
  }

  if (!state.mqttConnected) {
    for (const b of badges) b.classList.add("connecting");
    els.liveCount.textContent = "Yhdistetään…";
  } else {
    for (const b of badges) b.classList.add("live");
    els.liveCount.textContent = `${getVisibleRouteVehicles().length} ajossa`;
  }
  syncStatusPills();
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

// ============================================================================
// Saved Route Addresses
// ============================================================================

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

function clearFocusedStopMarker() {
  if (focusedStopMarker) {
    focusedStopMarker.remove();
    focusedStopMarker = null;
  }
}

function setFocusedStopMarker(lon, lat, label, variant = "default") {
  clearFocusedStopMarker();
  if (!state.mapLoaded || typeof lon !== "number" || typeof lat !== "number") return;
  const el = document.createElement("div");
  el.className = `focus-stop-pin${variant === "alert" ? " is-alert" : variant === "warn" ? " is-warn" : ""}`;
  el.innerHTML = `<div class="focus-stop-pill">${SVG_ICONS.pin}<span>${escapeHtml(label || "Pysäkki")}</span></div><div class="focus-stop-dot"></div>`;
  focusedStopMarker = new maplibregl.Marker({ element: el, anchor: "bottom" })
    .setLngLat([lon, lat])
    .addTo(map);
}

function focusSavedPlace(place, animate = true) {
  if (!place) return;
  stopFollowingBus();
  state.activePlaceId = place.id;
  renderRouteChipsStrip();
  if (animate && !prefersReducedMotion()) {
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
    map.fitBounds(bounds, { padding: 56, maxZoom: 15, duration: prefersReducedMotion() ? 0 : 550 });
  }
}

function renderSavedPlaceMarkers() {
  clearSavedPlaceMarkers();
  if (!state.selectedRouteId || state.selectedRouteId === FAVORITES_VIEW_ID) return;
  const places = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);
  for (const p of places) {
    const el = document.createElement("div");
    el.className = "saved-place-marker";
    el.innerHTML = `<div class="saved-place-pill">${SVG_ICONS.pin}<span>${escapeHtml(p.label)}</span></div><div class="saved-place-stem"></div>`;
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
  writeJsonStorage("places", state.routePlaces);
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
  writeJsonStorage("places", state.routePlaces);
  state.placeNearestEta.delete(placeId);
  if (state.activePlaceId === placeId) state.activePlaceId = null;
  renderRouteChipsStrip();
  renderSavedPlaceMarkers();
  renderPlaceModalContent([]);
}

function openPlaceModal() {
  if (!state.selectedRouteId || !state.selectedRouteDetails) return;
  lastFocusedBeforeModal = document.activeElement;
  els.placeModalTitle.textContent = `Linja ${state.selectedRouteDetails.shortName} – Osoitteet`;
  els.placeLabelInput.value = "";
  els.placeAddressInput.value = "";
  els.placeAddressInput.placeholder = state.currentCity.addressPlaceholder || "Kirjoita osoite…";
  renderPlaceModalContent([]);
  els.placeModal.classList.remove("hidden");
  pushUiBackStep("placeModal");
  setTimeout(() => els.placeAddressInput.focus(), 50);
}

function closePlaceModal() {
  if (els.placeModal.classList.contains("hidden")) return;
  els.placeModal.classList.add("hidden");
  restoreModalFocus();
}

function renderPlaceModalContent(searchResults, isSearching = false) {
  const saved = getPlacesForRoute(state.currentCity.id, state.selectedRouteId);
  let html = "";

  if (isSearching) {
    html += `<div class="empty-state">Haetaan osoitteita…</div>`;
  } else if (searchResults && searchResults.length > 0) {
    html += `<div class="list-section-label">Valitse osoite tallennettavaksi</div>`;
    html += searchResults
      .map(
        (item, idx) => `<button class="list-row standalone" data-geo-idx="${idx}" type="button">
          ${SVG_ICONS.pin}
          <div class="list-row-main">
            <div class="list-row-title">${escapeHtml(item.title)}</div>
            <div class="list-row-sub">${escapeHtml(item.subtitle)}</div>
          </div>
        </button>`
      )
      .join("");
  } else if (els.placeAddressInput.value.trim().length >= 3) {
    html += `<div class="empty-state">Osoitetta ei löytynyt — kokeile tarkempaa kadunnimeä.</div>`;
  }

  if (saved.length > 0) {
    html += `<div class="list-section-label">Tallennetut osoitteet (Linja ${escapeHtml(state.selectedRouteDetails?.shortName || "")})</div>`;
    html += saved
      .map(
        (p) => `<div class="saved-place-row">
          <button class="saved-place-main" data-jump-place="${escapeHtml(p.id)}" type="button">
            <div class="list-row-title">${escapeHtml(p.label)}</div>
            <div class="list-row-sub">${escapeHtml(p.address)}</div>
          </button>
          <button class="saved-place-del" data-del-place="${escapeHtml(p.id)}" type="button">Poista</button>
        </div>`
      )
      .join("");
  } else if (!isSearching && (!searchResults || searchResults.length === 0)) {
    html += `<div class="empty-state">
      Ei vielä tallennettuja osoitteita tälle linjalle.<br/>
      Kirjoita osoite tai käytä nykyistä sijaintiasi.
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

// ============================================================================
// Route Selection & Favorites Overlay
// ============================================================================

async function renderFavoriteRoutesOverlay(fitBounds = false) {
  const cityId = state.currentCity.id;
  const favIds = getFavoriteRouteIds(cityId).filter((id) => state.routesById.has(id));
  if (favIds.length === 0) {
    selectRoute(null);
    return;
  }

  els.headerTitle.textContent = "Omat suosikkilinjat";
  els.directionBar.classList.remove("hidden");
  els.directionLineBadge.className = "line-badge is-fav";
  els.directionLineBadge.innerHTML = SVG_ICONS.starFilled;
  els.directionLabel.textContent = `Suosikit: ${favIds
    .map((id) => state.routesById.get(id)?.shortName || id)
    .join(", ")}`;
  if (els.directionSwapIcon) els.directionSwapIcon.classList.add("hidden");
  els.routeChipsStrip.innerHTML = "";
  els.routeAlertStrip.classList.add("hidden");
  clearSavedPlaceMarkers();
  clearFocusedStopMarker();
  syncDynamicLayoutMetrics();

  const detailsList = await Promise.all(
    favIds.map((id) => fetchRouteDetails(cityId, id).catch(() => null))
  );
  if (state.selectedRouteId !== FAVORITES_VIEW_ID || state.currentCity.id !== cityId) return;

  const isDark = state.effectiveTheme === "dark";
  const lineFeatures = [];
  const allCoords = [];
  for (const det of detailsList) {
    if (!det || !det.directions?.[0]?.shape) continue;
    const coords = det.directions[0].shape.map((pt) => [pt[1], pt[0]]);
    const color =
      det.mode === "TRAM"
        ? isDark ? "#E0484E" : "#C81E25"
        : isDark ? "#5EA8E6" : "#0F4C81";
    lineFeatures.push({
      type: "Feature",
      geometry: { type: "LineString", coordinates: coords },
      properties: { color },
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
    map.fitBounds(bounds, { padding: 56, maxZoom: 14.5, duration: prefersReducedMotion() ? 0 : 550 });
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
  clearFocusedStopMarker();
    els.routeChipsStrip.innerHTML = "";
    els.routeAlertStrip.classList.add("hidden");
    if (state.mapLoaded) {
      map.getSource("route-lines")?.setData(emptyFeatureCollection());
      map.getSource("route-stops")?.setData(emptyFeatureCollection());
    }
    updateAllStopsSource();
    syncDynamicLayoutMetrics();
    return [];
  }

  const isTram = details.mode === "TRAM";
  const routeHex = getActiveRouteColorHex();
  els.headerTitle.textContent = `${isTram ? "Ratikka" : "Linja"} ${details.shortName}`;
  els.directionBar.classList.remove("hidden");
  els.directionLineBadge.className = `line-badge${isTram ? " is-tram" : ""}`;
  els.directionLineBadge.textContent = details.shortName;

  const dirs = details.directions || [];
  let activeDirs = dirs;
  if (state.selectedDirection !== "all") {
    activeDirs = dirs.filter((d) => d.directionId === state.selectedDirection);
    if (activeDirs.length === 0) activeDirs = dirs.slice(0, 1);
  }

  if (els.directionSwapIcon) {
    els.directionSwapIcon.classList.toggle("hidden", dirs.length < 2);
  }
  updateDirectionSwapHint();

  if (activeDirs[0]) {
    els.directionLabel.textContent = activeDirs[0].label || activeDirs[0].headsign;
  } else {
    els.directionLabel.textContent = details.longName || `Linja ${details.shortName}`;
  }
  updateRouteAlertStrip();
  syncDynamicLayoutMetrics();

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
        properties: { color: routeHex },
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
          color: routeHex,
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

async function selectRoute(routeId, fitBounds = true, preferredDirection = null, pushHistory = true) {
  closeMobileSheet();
  closeInfoCard();
  stopFollowingBus();

  if (!routeId) {
    state.selectedRouteId = null;
    state.selectedRouteDetails = null;
    state.selectedDirection = "all";
    state.placeNearestEta.clear();
    setAppHash("#", false);
    renderSelectedRouteOverlay();
    renderVehicles();
    if (state.activeTab === "lines") renderRouteList(els.routeSearchInput.value);
    return;
  }

  if (routeId === FAVORITES_VIEW_ID) {
    state.selectedRouteId = FAVORITES_VIEW_ID;
    state.selectedRouteDetails = null;
    state.selectedDirection = "all";
    state.placeNearestEta.clear();
    setAppHash(`#${encodeURIComponent(state.currentCity.id)}/suosikit`, pushHistory);
    renderVehicles();
    await renderFavoriteRoutesOverlay(fitBounds);
    if (state.activeTab === "lines") renderRouteList(els.routeSearchInput.value);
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

    const dirQuery = state.selectedDirection !== "all" ? `?suunta=${state.selectedDirection}` : "";
    setAppHash(`#${encodeURIComponent(cityId)}/linja/${encodeURIComponent(details.id)}${dirQuery}`, pushHistory);

    const coords = renderSelectedRouteOverlay();
    state.activePlaceId = null;
    renderRouteChipsStrip();
    renderSavedPlaceMarkers();
    renderVehicles();
    refreshSavedPlacesNearestEta();
    if (state.activeTab === "lines") renderRouteList(els.routeSearchInput.value);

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
        map.fitBounds(bounds, { padding: 56, maxZoom: 15, duration: prefersReducedMotion() ? 0 : 550 });
      } else if (liveOnRoute.length > 0) {
        map.flyTo({ center: [liveOnRoute[0].lon, liveOnRoute[0].lat], zoom: 14, duration: prefersReducedMotion() ? 0 : 550 });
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
  stop3DTracking(false);
  closeInfoCard();
  state.selectedDirection =
    state.selectedDirection === dirs[0].directionId
      ? dirs[1].directionId
      : dirs[0].directionId;
  setAppHash(
    `#${encodeURIComponent(state.currentCity.id)}/linja/${encodeURIComponent(state.selectedRouteDetails.id)}?suunta=${state.selectedDirection}`,
    false
  );
  renderSelectedRouteOverlay();
  renderVehicles();
  refreshSavedPlacesNearestEta();
}

// ============================================================================
// Settings Drawer & Compact 2-Column City Picker Modal
// ============================================================================

function restoreModalFocus() {
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    try {
      lastFocusedBeforeModal.focus();
    } catch {
      // Ignore
    }
  }
  lastFocusedBeforeModal = null;
}

function openMenu() {
  lastFocusedBeforeModal = document.activeElement;
  syncThemeButtons();
  syncTrainsToggleUi();
  if (els.drawerCityName) els.drawerCityName.textContent = state.currentCity.name;
  els.menuOverlay.classList.remove("hidden");
  els.menuBtn?.setAttribute("aria-expanded", "true");
  els.mobileMenuBtn?.setAttribute("aria-expanded", "true");
  pushUiBackStep("menu");
  setTimeout(() => els.closeMenuBtn?.focus(), 40);
}

function closeMenu() {
  if (els.menuOverlay.classList.contains("hidden")) return;
  els.menuOverlay.classList.add("hidden");
  els.menuBtn?.setAttribute("aria-expanded", "false");
  els.mobileMenuBtn?.setAttribute("aria-expanded", "false");
  restoreModalFocus();
}

function openCityModal() {
  lastFocusedBeforeModal = document.activeElement;
  renderCityList();
  els.cityModal.classList.remove("hidden");
  els.cityPickerBtn?.setAttribute("aria-expanded", "true");
  els.mobileCityBtn?.setAttribute("aria-expanded", "true");
  pushUiBackStep("cityModal");
  setTimeout(() => els.closeCityModalBtn?.focus(), 40);
}

function closeCityModal() {
  if (els.cityModal.classList.contains("hidden")) return;
  els.cityModal.classList.add("hidden");
  els.cityPickerBtn?.setAttribute("aria-expanded", "false");
  els.mobileCityBtn?.setAttribute("aria-expanded", "false");
  restoreModalFocus();
}

function renderCityList() {
  els.cityList.innerHTML = state.cities
    .map((city) => {
      const isActive = city.id === state.currentCity.id;
      const fallbackMeta = DEFAULT_CITIES.find((c) => c.id === city.id);
      const sub = city.authorityName || fallbackMeta?.authorityName || "";
      return `<button class="city-card${isActive ? " active" : ""}" data-city-id="${escapeHtml(city.id)}" type="button">
        <div>
          <div class="city-card-name">${escapeHtml(city.name)}</div>
          ${sub && sub !== city.name ? `<div class="city-card-sub">${escapeHtml(sub)}</div>` : ""}
        </div>
        ${isActive ? `<span class="city-check" aria-label="Valittu">${SVG_ICONS.check}</span>` : ""}
      </button>`;
    })
    .join("");

  els.cityList.querySelectorAll(".city-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.cityId;
      closeCityModal();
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
  state.routeModeFilter = "ALL";
  saveString("city", city.id);

  document.title = `Repa – ${city.name}`;
  els.headerCity.textContent = city.name;
  if (els.mobileCityName) els.mobileCityName.textContent = city.name;
  if (els.drawerCityName) els.drawerCityName.textContent = city.name;

  const defaults = DEFAULT_CITIES.find((c) => c.id === city.id);
  els.routeSearchInput.placeholder = defaults?.routePlaceholder || city.routePlaceholder || "Hae linjaa tai määränpäätä…";
  els.stopSearchInput.placeholder = "Hae linja, pysäkki tai osoite…";

  stopFollowingBus();
  stop3DTracking(false);
  closeInfoCard();
  clearPlannedTrip();
  state.selectedRouteId = null;
  state.selectedRouteDetails = null;
  state.selectedDirection = "all";
  state.activePlaceId = null;
  state.placeNearestEta.clear();
  state.tripOrigin = null;
  state.tripDest = null;
  state.tripResults = [];
  resetTripPagination();
  els.tripFromInput.value = "";
  els.tripToInput.value = "";
  clearSavedPlaceMarkers();
  clearFocusedStopMarker();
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
  syncDynamicLayoutMetrics();
  updateLiveBadge();

  if (animateMove) {
    setAppHash("#", false);
    if (prefersReducedMotion()) map.jumpTo({ center: city.center, zoom: city.zoom });
    else map.flyTo({ center: city.center, zoom: city.zoom, duration: 650 });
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

    renderModeFilterChips();
    renderRouteList(els.routeSearchInput.value);
    renderTripQuickPlaces();
    renderVehicles();

    scheduleEngine.ensureCalendarsLoaded(city.id);

    if (initialHashState?.boardStopId && state.stopsById.has(initialHashState.boardStopId)) {
      openBoardMode(initialHashState.boardStopId);
    } else if (initialHashState?.stopId && state.stopsById.has(initialHashState.stopId)) {
      const st = state.stopsById.get(initialHashState.stopId);
      map.jumpTo({ center: [st.lon, st.lat], zoom: 16 });
      openStopCard(st.id);
    } else if (initialHashState?.favorites && getFavoriteRouteIds(city.id).length > 0) {
      selectRoute(FAVORITES_VIEW_ID, true, null, false);
    } else if (initialHashState?.routeId && state.routesById.has(initialHashState.routeId)) {
      selectRoute(initialHashState.routeId, true, initialHashState.direction ?? null, false);
    } else if (animateMove) {
      showToast(`Kaupunki: ${city.name}`);
    }
  } catch {
    if (seq === state.cityLoadSeq) {
      showToast(`Reittitietojen lataus epäonnistui (${city.name})`);
    }
  }
}

// ============================================================================
// Info Card Visibility & Skeletons
// ============================================================================

function showInfoCard() {
  els.infoCard.classList.remove("hidden");
  syncDynamicLayoutMetrics();
}

function closeInfoCard() {
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);
  clearFocusedStopMarker();
  const hadSelection = state.selectedVehicleId !== null || state.selectedStopId !== null;
  state.selectedVehicleId = null;
  state.selectedStopId = null;
  state.tripCardOpen = false;
  els.infoCard.classList.add("hidden");
  syncDynamicLayoutMetrics();
  if (hadSelection) {
    renderVehicles();
    if (state.selectedRouteId && state.selectedRouteId !== FAVORITES_VIEW_ID) {
      renderSelectedRouteOverlay();
    } else {
      updateAllStopsSource();
    }
  }
}

function buildStopSkeletonHtml() {
  return `<div class="skeleton-wrap" aria-label="Ladataan aikatauluja">
    ${[1, 2, 3, 4]
      .map(
        () => `<div class="skeleton-row">
        <div class="skeleton-box"></div>
        <div class="skeleton-lines">
          <div class="skeleton-line"></div>
          <div class="skeleton-line short"></div>
        </div>
      </div>`
      )
      .join("")}
  </div>`;
}

function buildTripSkeletonHtml() {
  return `<div class="skeleton-wrap" aria-label="Haetaan reittejä">
    ${[1, 2, 3]
      .map(
        () => `<div class="skeleton-card">
        <div class="skeleton-line"></div>
        <div class="skeleton-line short"></div>
      </div>`
      )
      .join("")}
  </div>`;
}

// ============================================================================
// Stop Departures Card (No redundant subtitle, SVG actions, shimmer skeleton)
// ============================================================================

function buildStopSubtitle(stop, customSubtitle = null) {
  if (customSubtitle) return customSubtitle;
  if (!stop) return "";
  const parts = [];
  if (stop.code) parts.push(`Pysäkki ${stop.code}`);
  if (state.userPos) {
    const distM = window.haversineMeters(state.userPos[1], state.userPos[0], stop.lat, stop.lon);
    if (distM <= 5000) {
      const walkMin = Math.max(1, Math.round(distM / 75));
      parts.push(`${walkMin} min kävely (${formatDistance(distM)})`);
    }
  }
  return parts.join(" · ") || state.currentCity.name;
}

async function openStopCard(stopId, customSubtitle = null) {
  stopFollowingBus();
  closeMobileSheet();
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
  els.infoCardSubtitle.textContent = buildStopSubtitle(stopObj, customSubtitle);
  updateStopFavButton(stopId);
  updateStopAlarmButton(stopId);
  els.infoCardBoardBtn.classList.remove("hidden");
  els.infoCardBody.innerHTML = buildStopSkeletonHtml();
  showInfoCard();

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
  els.infoCardFavBtn.innerHTML = fav ? SVG_ICONS.starFilled : SVG_ICONS.starOutline;
  els.infoCardFavBtn.setAttribute("aria-label", fav ? "Poista suosikkipysäkeistä" : "Lisää suosikkipysäkiksi");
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
  els.infoCardAlarmBtn.innerHTML = armed ? SVG_ICONS.bellFilled : SVG_ICONS.bell;
  els.infoCardAlarmBtn.setAttribute("aria-label", armed ? "Peru lähtömuistutus" : "Aseta lähtömuistutus");
  els.infoCardAlarmBtn.title = armed ? "Peru lähtömuistutus" : "Muistuta ennen lähtöä";
}

function formatDepartureChipHtml(d) {
  const isLate = d.realtime && d.delayMinutes >= 2;
  const cls = isLate ? " is-late" : d.realtime ? " is-live" : "";
  const titleStr = isLate
    ? `Myöhässä ${d.delayMinutes} min`
    : d.realtime
    ? "Reaaliaikainen arvio"
    : "Aikataulun mukainen";

  if (d.minutesUntil <= 15) {
    const minStr = d.minutesUntil === 0 ? "Nyt" : `${d.minutesUntil} min`;
    const clockPart = isLate
      ? `<span class="dep-clock-sub">${escapeHtml(d.estimatedTime)}</span><span class="dep-sched-strike">${escapeHtml(d.scheduledTime)}</span>`
      : `<span class="dep-clock-sub">${escapeHtml(d.estimatedTime)}</span>`;
    return `<span class="dep-time${cls}" title="${titleStr}"><span class="dep-min">${minStr}</span>${clockPart}</span>`;
  }

  const strike = isLate
    ? `<span class="dep-sched-strike">${escapeHtml(d.scheduledTime)}</span>`
    : "";
  return `<span class="dep-time${cls}" title="${titleStr}">${escapeHtml(d.estimatedTime)}${strike}</span>`;
}

function buildWalkFeasibilityHtml(stop, nextDep) {
  if (!state.userPos || !stop) return "";
  const distM = window.haversineMeters(state.userPos[1], state.userPos[0], stop.lat, stop.lon);
  if (distM > 5000) return "";
  const walkMin = Math.max(1, Math.round(distM / 75));

  if (!nextDep) {
    return `<div class="walk-bar"><span class="walk-bar-dist">${SVG_ICONS.walk} ${walkMin} min kävely (${formatDistance(distM)})</span></div>`;
  }
  const diff = nextDep.minutesUntil - walkMin;
  let cls = "ok";
  let verdict = "Ehdit hyvin";
  if (diff < 0) {
    cls = "miss";
    verdict = "Et ehdi seuraavaan";
  } else if (diff <= 1) {
    cls = "tight";
    verdict = "Reipasta vauhtia";
  }
  return `<div class="walk-bar ${cls}">
    <span>${verdict}</span>
    <span class="walk-bar-dist">${SVG_ICONS.walk} ${walkMin} min (${formatDistance(distM)})</span>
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
    els.infoCardBody.innerHTML = `<div class="empty-state">Aikataulujen lataus epäonnistui.</div>`;
    return;
  }

  const walkHtml = buildWalkFeasibilityHtml(data.stop, data.next);
  const stopAlertsHtml = buildInlineAlertsHtml(getAlertsForStop(stopId, data.byRoute));

  els.infoCardTitle.textContent = data.stop.name;
  els.infoCardSubtitle.textContent = buildStopSubtitle(data.stop, customSubtitle);

  if (!data.byRoute || data.byRoute.length === 0) {
    els.infoCardBody.innerHTML = `${stopAlertsHtml}${walkHtml}<div class="empty-state">Ei tulevia lähtöjä lähitunteina tältä pysäkiltä.</div>`;
    syncDynamicLayoutMetrics();
    return;
  }

  const tableHead = `<div class="stop-table-head" aria-hidden="true">
    <span>LINJA</span>
    <span>SUUNTA</span>
    <span class="stop-th-right">LÄHTÖ</span>
    <span class="stop-th-right">KLO</span>
  </div>`;

  const tableRows = data.byRoute
    .map((grp) => {
      const first = grp.departures[0];
      if (!first) return "";
      const isTram = state.routesById.get(grp.routeId)?.mode === "TRAM";
      const isLate = first.realtime && first.delayMinutes >= 2;
      const etaCls = isLate ? " is-late" : first.realtime ? " is-live" : "";
      const etaText =
        first.minutesUntil === 0
          ? "Nyt"
          : first.minutesUntil <= 59
          ? `${first.minutesUntil} min`
          : first.estimatedTime;
      const moreTimes = grp.departures
        .slice(1, 4)
        .map((d) => d.estimatedTime)
        .join(" · ");
      const strikeHtml = isLate
        ? `<span class="stop-row-strike">${escapeHtml(first.scheduledTime)}</span>`
        : "";

      return `<div class="stop-table-row">
        <button class="line-badge${isTram ? " is-tram" : ""}" data-route-id="${escapeHtml(grp.routeId)}" type="button" title="Näytä linja ${escapeHtml(grp.routeShortName)} kartalla">
          ${escapeHtml(grp.routeShortName)}
        </button>
        <div class="stop-row-dest">
          <div class="stop-row-headsign">${escapeHtml(grp.headsign)}</div>
          ${moreTimes ? `<div class="stop-row-more">${escapeHtml(moreTimes)}</div>` : ""}
        </div>
        <div class="stop-row-eta${etaCls}">${escapeHtml(etaText)}</div>
        <div class="stop-row-clock">
          <span>${escapeHtml(first.estimatedTime)}</span>
          ${strikeHtml}
        </div>
      </div>`;
    })
    .join("");

  els.infoCardBody.innerHTML = stopAlertsHtml + walkHtml + tableHead + tableRows;

  els.infoCardBody.querySelectorAll("[data-route-id]").forEach((btn) => {
    btn.addEventListener("click", () => selectRoute(btn.dataset.routeId, true));
  });
  syncDynamicLayoutMetrics();
}

// ============================================================================
// Share Live Ride (Repa Brand + City-Scoped Deep Link)
// ============================================================================

async function shareVehicleLive(v) {
  if (!v) return;
  const upcoming = scheduleEngine.getVehicleUpcomingStops(v, state.stopsById, 3);
  const nextStr = upcoming[0]
    ? ` Seuraava pysäkki: ${upcoming[0].stopName} (${upcoming[0].minutesUntil === 0 ? "nyt" : upcoming[0].minutesUntil + " min"}, klo ${upcoming[0].estimatedTime}).`
    : "";
  const baseUrl = window.location.origin + window.location.pathname;
  const shareUrl =
    v.mode !== "RAIL" && v.routeId
      ? `${baseUrl}#${encodeURIComponent(state.currentCity.id)}/linja/${encodeURIComponent(v.routeId)}`
      : baseUrl;
  const label = v.mode === "TRAM" ? "ratikassa" : v.mode === "RAIL" ? "junassa" : "bussissa";
  const text = `Olen ${label} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""} (${state.currentCity.name}).${nextStr}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: `Repa – Linja ${v.routeShortName}`, text, url: shareUrl });
      return;
    } catch {
      // User cancelled or unsupported
    }
  }
  try {
    await navigator.clipboard.writeText(`${text} ${shareUrl}`);
    showToast("Matkalinkki kopioitu");
  } catch {
    showToast("Jakaminen ei ole tuettu tässä selaimessa");
  }
}

// ============================================================================
// Vehicle Detail Card (Bus / Tram / VR Train — "Aloita matka" Primary CTA)
// ============================================================================

function openBusCard(vehicleId) {
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);
  closeMobileSheet();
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
  showInfoCard();
}

function renderBusCardContent(v) {
  let delayMinutes = v.delayMinutes;
  if (v.mode !== "RAIL") {
    const dSec = scheduleEngine.estimateTripDelaySeconds(v, state.stopsById);
    if (dSec !== null) delayMinutes = Math.round(dSec / 60);
  }

  let scheduleText = "Reaaliaikainen";
  let scheduleCls = "is-live";
  if (delayMinutes !== null && delayMinutes !== undefined) {
    if (delayMinutes <= 1 && delayMinutes >= -1) {
      scheduleText = "Ajallaan";
      scheduleCls = "is-live";
    } else if (delayMinutes > 1) {
      scheduleText = `${delayMinutes} min myöhässä`;
      scheduleCls = "is-warn";
    } else {
      scheduleText = `${Math.abs(delayMinutes)} min etuajassa`;
      scheduleCls = "is-live";
    }
  }

  const modeLabel = v.mode === "TRAM" ? "Ratikka" : v.mode === "RAIL" ? "VR-juna" : "Linja";
  els.infoCardTitle.textContent = `${modeLabel} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  els.infoCardSubtitle.textContent =
    v.mode === "RAIL"
      ? `VR-juna ${v.routeShortName}`
      : v.routeLongName || state.currentCity.name;

  const routeMeta = v.mode !== "RAIL" ? state.routesById.get(v.routeId) : null;
  const occBadge = formatOccupancyBadgeHtml(v.occupancyStatus);
  const accessBadges = [
    routeMeta?.wheelchairAccessible
      ? `<span class="status-badge is-neutral">${SVG_ICONS.wheelchair} Esteetön</span>`
      : "",
    routeMeta?.bikesAllowed
      ? `<span class="status-badge is-neutral">${SVG_ICONS.bike} Pyörä</span>`
      : "",
    occBadge,
  ].join("");
  const busAlertsHtml =
    v.mode !== "RAIL" ? buildInlineAlertsHtml(getAlertsForRoute(v.routeId, v.routeShortName)) : "";

  const upcomingStops =
    v.mode !== "RAIL" ? scheduleEngine.getVehicleUpcomingStops(v, state.stopsById, 5) : [];
  let timelineHtml = "";
  if (upcomingStops.length > 0) {
    timelineHtml = `
      <div class="bus-timeline-title">Seuraavat pysäkit</div>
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
              <button class="bus-tl-row${cls}" data-tl-stop="${escapeHtml(st.stopId)}" type="button">
                <span class="bus-tl-dot" aria-hidden="true"></span>
                <span class="bus-tl-name">${escapeHtml(st.stopName)}${st.isTerminus ? " (päätepysäkki)" : ""}</span>
                <span class="bus-tl-eta">${etaLabel} · ${escapeHtml(st.estimatedTime)}</span>
              </button>
              <button class="btn-icon bus-tl-bell${isArmed ? " armed" : ""}" data-alarm-idx="${idx}" type="button" aria-label="${isArmed ? "Peru" : "Aseta"} jäämismuistutus pysäkille ${escapeHtml(st.stopName)}" title="Jäämismuistutus: ${escapeHtml(st.stopName)}">${isArmed ? SVG_ICONS.bellFilled : SVG_ICONS.bell}</button>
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
      <span class="status-badge ${scheduleCls}">${escapeHtml(scheduleText)}</span>
      <span class="status-badge is-neutral">${v.speedKmh > 0 ? `${v.speedKmh} km/h` : "Pysäkillä"}</span>
      ${accessBadges}
    </div>
    ${timelineHtml}
    <div class="card-actions-row">
      ${
        v.mode !== "RAIL"
          ? `<button id="openGoModeBtn" class="btn-primary" type="button">${SVG_ICONS.play}<span>Aloita matka</span></button>`
          : ""
      }
      <button id="toggle3dBusBtn" class="btn-secondary${state.tracking3dVehicleId === v.vehicleId ? " active" : ""}" type="button">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/></svg>
        <span>${state.tracking3dVehicleId === v.vehicleId ? "Poistu 3D" : "3D-seuranta"}</span>
      </button>
      <button id="toggleFollowBusBtn" class="btn-secondary${isFollowing ? " active" : ""}" type="button">
        ${isFollowing ? SVG_ICONS.check : SVG_ICONS.crosshair}<span>${isFollowing ? "Seurannassa" : "Seuraa"}</span>
      </button>
      <button id="shareBusBtn" class="btn-secondary" type="button">${SVG_ICONS.share}<span>Jaa</span></button>
      ${
        v.mode !== "RAIL" && !isAlreadyRoute && v.routeId
          ? `<button id="focusBusRouteBtn" class="btn-secondary" type="button">Näytä linja ${escapeHtml(v.routeShortName)}</button>`
          : ""
      }
    </div>
  `;

  els.infoCardBody.querySelectorAll("[data-tl-stop]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stop = state.stopsById.get(btn.dataset.tlStop);
      if (stop) {
        map.flyTo({ center: [stop.lon, stop.lat], zoom: Math.max(map.getZoom(), 15.2), duration: prefersReducedMotion() ? 0 : 450 });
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
        showToast("Jäämismuistutus peruttu");
      } else {
        armGetOffAlarm(v, st);
      }
    });
  });

  document.getElementById("openGoModeBtn")?.addEventListener("click", () => openGoMode(v.vehicleId));

  document.getElementById("toggle3dBusBtn")?.addEventListener("click", () => {
    if (state.tracking3dVehicleId === v.vehicleId) {
      stop3DTracking(true);
    } else {
      start3DTracking(v.vehicleId);
    }
  });

  document.getElementById("toggleFollowBusBtn")?.addEventListener("click", () => {
    if (state.followingVehicleId === v.vehicleId) {
      stopFollowingBus();
      renderBusCardContent(v);
    } else {
      focusAndFollowBus(v.vehicleId);
    }
  });

  document.getElementById("shareBusBtn")?.addEventListener("click", () => shareVehicleLive(v));
  document.getElementById("focusBusRouteBtn")?.addEventListener("click", () => selectRoute(v.routeId, true, v.directionId));
  syncDynamicLayoutMetrics();
}

// ============================================================================
// Matkatila (formerly GO Mode)
// ============================================================================

function openGoMode(vehicleId) {
  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  lastFocusedBeforeModal = document.activeElement;
  state.goVehicleId = vehicleId;
  els.goOverlay.classList.remove("hidden");
  pushUiBackStep("matkatila");
  setWakeLock(true);
  if (v.routeId && !scheduleEngine.tripTimings.has(v.tripId)) {
    fetchRouteDetails(state.currentCity.id, v.routeId).then(() => renderGoOverlay()).catch(() => {});
  }
  renderGoOverlay();
  setTimeout(() => els.closeGoBtn?.focus(), 40);
}

function closeGoMode() {
  if (!state.goVehicleId && els.goOverlay.classList.contains("hidden")) return;
  state.goVehicleId = null;
  els.goOverlay.classList.add("hidden");
  if (!state.activeAlarm && !state.boardStopId) setWakeLock(false);
  restoreModalFocus();
}

function renderGoOverlay() {
  if (!state.goVehicleId) return;
  const v = state.vehicles.get(state.goVehicleId);
  if (!v) {
    els.goHero.innerHTML = `<div class="go-hero-kicker">Yhteys vuoroon katkesi</div><div class="go-hero-sub">Vuoro on saattanut päättyä.</div>`;
    return;
  }

  els.goLineBadge.textContent = v.routeShortName;
  els.goLineBadge.className = `line-badge is-lg${v.mode === "TRAM" ? " is-tram" : ""}`;
  els.goTitle.textContent = `${v.mode === "TRAM" ? "Ratikka" : "Linja"} ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  const dSec = scheduleEngine.estimateTripDelaySeconds(v, state.stopsById);
  const dMin = dSec !== null ? Math.round(dSec / 60) : null;
  const schedStr =
    dMin === null
      ? "Reaaliaikainen"
      : dMin > 1
      ? `${dMin} min myöhässä`
      : dMin < -1
      ? `${Math.abs(dMin)} min etuajassa`
      : "Ajallaan";
  els.goStatus.textContent = `${schedStr} · ${v.speedKmh > 0 ? `${v.speedKmh} km/h` : "Pysäkillä"}`;

  const upcoming = scheduleEngine.getVehicleUpcomingStops(v, state.stopsById, 12);
  const alarmStopIdx =
    state.activeAlarm?.type === "getoff" && state.activeAlarm.vehicleId === v.vehicleId
      ? upcoming.findIndex((s) => s.stopId === state.activeAlarm.stopId)
      : -1;

  if (alarmStopIdx !== -1) {
    const target = upcoming[alarmStopIdx];
    const stopsLeft = alarmStopIdx + 1;
    els.goHero.innerHTML = `
      <div class="go-hero-kicker is-alarm">${SVG_ICONS.bellFilled}<span>Jäämismuistutus päällä</span></div>
      <div class="go-hero-big">${target.minutesUntil === 0 ? "Nyt" : `${target.minutesUntil} min`}</div>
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
      <div class="go-hero-kicker">Matkatila</div>
      <div class="go-hero-big">${v.speedKmh > 0 ? `${v.speedKmh} km/h` : "Pysäkillä"}</div>
      <div class="go-hero-sub">${escapeHtml(v.nextStopName || v.headsign || "Matkalla")}</div>
    `;
  }

  els.goStopsList.innerHTML = upcoming
    .map((st, idx) => {
      const armed = alarmStopIdx === idx;
      const eta = st.minutesUntil === 0 ? "Nyt" : `${st.minutesUntil} min`;
      return `<button class="go-stop-btn${armed ? " armed" : ""}" data-go-idx="${idx}" type="button">
        <span class="go-stop-name">${armed ? SVG_ICONS.bellFilled : SVG_ICONS.bell}<span>${escapeHtml(st.stopName)}${st.isTerminus ? " (päätepysäkki)" : ""}</span></span>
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

// ============================================================================
// Pysäkkinäyttö / Wallboard Mode (City-Scoped Hash + High-Contrast Opaste Table)
// ============================================================================

function openBoardMode(stopId) {
  const stop = state.stopsById.get(stopId);
  if (!stop) return;
  lastFocusedBeforeModal = document.activeElement;
  closeInfoCard();
  state.boardStopId = stopId;
  setAppHash(`#${encodeURIComponent(state.currentCity.id)}/taulu/${encodeURIComponent(stopId)}`, true);
  els.boardStopName.textContent = stop.name;
  els.boardMeta.textContent = `${state.currentCity.name} · Reaaliaikainen`;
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
  setTimeout(() => els.closeBoardBtn?.focus(), 40);
}

function closeBoardMode() {
  if (!state.boardStopId && els.boardOverlay.classList.contains("hidden")) return;
  state.boardStopId = null;
  clearInterval(boardRefreshTimer);
  clearInterval(boardClockTimer);
  els.boardOverlay.classList.add("hidden");
  if (window.location.hash.includes("taulu")) {
    setAppHash("#", false);
  }
  if (!state.activeAlarm && !state.goVehicleId) setWakeLock(false);
  restoreModalFocus();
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
    els.boardRows.innerHTML = `<div class="empty-state">Ei tulevia lähtöjä lähitunteina tältä pysäkiltä.</div>`;
    return;
  }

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
      return `<div class="board-row">
        <div class="line-badge is-lg${isTram ? " is-tram" : ""}">${escapeHtml(d.routeShortName)}</div>
        <div class="board-dest">${escapeHtml(d.headsign)}</div>
        <div class="board-eta">
          <div class="board-eta-min${etaCls}">${escapeHtml(mainEta)}</div>
          <div class="board-eta-clock">${escapeHtml(d.estimatedTime)}${isLate ? ` (aik. ${escapeHtml(d.scheduledTime)})` : ""}</div>
        </div>
      </div>`;
    })
    .join("");
}

// ============================================================================
// Mobile Swipe-Down Gestures for Bottom Sheets
// ============================================================================

function attachSwipeDownToClose(handleEl, onClose) {
  if (!handleEl) return;
  let startY = null;
  handleEl.addEventListener("touchstart", (e) => {
    startY = e.touches[0].clientY;
  }, { passive: true });
  handleEl.addEventListener("touchmove", (e) => {
    if (startY === null) return;
    if (e.touches[0].clientY - startY > 52) {
      startY = null;
      onClose();
    }
  }, { passive: true });
  handleEl.addEventListener("touchend", () => { startY = null; });
}

attachSwipeDownToClose(els.infoCardHandle, closeInfoCard);
attachSwipeDownToClose(els.sidePanelHandle, closeMobileSheet);

// ============================================================================
// Route List Tab (Clean 4-Element Rows, Mode Filter Chips, Omat suosikkilinjat)
// ============================================================================

function renderModeFilterChips() {
  const hasTrams = state.routes.some((r) => r.mode === "TRAM");
  if (!hasTrams) {
    els.modeFilterChips.classList.add("hidden");
    els.modeFilterChips.innerHTML = "";
    state.routeModeFilter = "ALL";
    return;
  }

  els.modeFilterChips.classList.remove("hidden");
  const modes = [
    { id: "ALL", label: "Kaikki" },
    { id: "BUS", label: "Bussit" },
    { id: "TRAM", label: "Ratikka" },
  ];
  els.modeFilterChips.innerHTML = modes
    .map(
      (m) =>
        `<button class="chip${state.routeModeFilter === m.id ? " is-active" : ""}" data-mode-filter="${m.id}" type="button" aria-pressed="${state.routeModeFilter === m.id}">${m.label}</button>`
    )
    .join("");

  els.modeFilterChips.querySelectorAll("[data-mode-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.routeModeFilter = btn.dataset.modeFilter;
      renderModeFilterChips();
      renderRouteList(els.routeSearchInput.value);
    });
  });
}

function renderRouteRowHtml(r, activeCounts) {
  const cnt = activeCounts.get(r.id) || 0;
  const isActive = state.selectedRouteId === r.id;
  const isTram = r.mode === "TRAM";
  const isFav = isFavoriteRoute(state.currentCity.id, r.id);
  const routeAlerts = getAlertsForRoute(r.id, r.shortName);
  const alertDot =
    routeAlerts.length > 0
      ? `<span class="route-alert-dot" title="${escapeHtml(routeAlerts[0].header)}" aria-label="Linjalla tiedote"></span>`
      : "";
  const savedForRoute = getPlacesForRoute(state.currentCity.id, r.id);
  const subText =
    savedForRoute.length > 0
      ? `${savedForRoute.map((p) => p.label).join(", ")}`
      : "";

  return `<div class="list-row-wrap${isActive ? " active" : ""}">
    <button class="list-row" data-route-id="${escapeHtml(r.id)}" type="button">
      <span class="line-badge${isTram ? " is-tram" : ""}">${escapeHtml(r.shortName)}</span>
      <div class="list-row-main">
        <div class="list-row-title">${escapeHtml(r.longName || state.currentCity.brandSubtitle)}</div>
        ${subText ? `<div class="list-row-sub">${escapeHtml(subText)}</div>` : ""}
      </div>
      <div class="list-row-meta">
        ${alertDot}
        <span class="route-live-count${cnt === 0 ? " none" : ""}">${cnt > 0 ? cnt : "—"}</span>
      </div>
    </button>
    <button class="row-star-btn${isFav ? " is-fav" : ""}" data-fav-route="${escapeHtml(r.id)}" type="button" aria-label="${isFav ? "Poista linja suosikeista" : "Lisää linja suosikiksi"}">${isFav ? SVG_ICONS.starFilled : SVG_ICONS.starOutline}</button>
  </div>`;
}

function renderRouteList(query) {
  const q = (query || "").trim().toLowerCase();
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
  els.onlyActiveRoutesLabel.textContent = `Vain ajossa (${activeRouteCount})`;

  let html = "";
  const cityFavIds = getFavoriteRouteIds(state.currentCity.id).filter((id) => state.routesById.has(id));

  if (!q && state.routeModeFilter === "ALL") {
    html += `<button class="list-row standalone${!state.selectedRouteId ? " active" : ""}" data-route-id="" type="button">
      <span class="line-badge">${SVG_ICONS.bus}</span>
      <div class="list-row-main">
        <div class="list-row-title">Kaikki linjat</div>
        <div class="list-row-sub">${escapeHtml(state.currentCity.name)}</div>
      </div>
      <span class="route-live-count${totalCityBuses === 0 ? " none" : ""}">${totalCityBuses}</span>
    </button>`;

    if (cityFavIds.length > 0) {
      let favBusTotal = 0;
      for (const id of cityFavIds) favBusTotal += activeCounts.get(id) || 0;
      const favNames = cityFavIds.map((id) => state.routesById.get(id)?.shortName || id).join(", ");
      html += `<button class="list-row standalone${state.selectedRouteId === FAVORITES_VIEW_ID ? " active" : ""}" data-route-id="${FAVORITES_VIEW_ID}" type="button">
        <span class="line-badge is-fav">${SVG_ICONS.starFilled}</span>
        <div class="list-row-main">
          <div class="list-row-title">Omat suosikkilinjat</div>
          <div class="list-row-sub">Linjat: ${escapeHtml(favNames)}</div>
        </div>
        <span class="route-live-count${favBusTotal === 0 ? " none" : ""}">${favBusTotal}</span>
      </button>`;
    }
  }

  const filtered = state.routes.filter((r) => {
    if (state.onlyActiveRoutes && (activeCounts.get(r.id) || 0) === 0) return false;
    if (state.routeModeFilter === "TRAM" && r.mode !== "TRAM") return false;
    if (state.routeModeFilter === "BUS" && r.mode === "TRAM") return false;
    if (!q) return true;
    return (
      r.shortName.toLowerCase().includes(q) ||
      (r.longName || "").toLowerCase().includes(q)
    );
  });

  const favList = filtered.filter((r) => isFavoriteRoute(state.currentCity.id, r.id));
  const otherList = filtered.filter((r) => !isFavoriteRoute(state.currentCity.id, r.id));

  if (favList.length > 0) {
    html += `<div class="list-section-label">Suosikkilinjat</div>`;
    html += favList.map((r) => renderRouteRowHtml(r, activeCounts)).join("");
    if (otherList.length > 0) html += `<div class="list-section-label">Kaikki linjat</div>`;
  }

  html += otherList.map((r) => renderRouteRowHtml(r, activeCounts)).join("");

  if (!filtered.length) {
    if (state.onlyActiveRoutes && !q) {
      html += `<div class="empty-state">Ei ajossa olevia linjoja juuri nyt.</div>`;
    } else if (q) {
      html = `<div class="empty-state">Hakusanalla "${escapeHtml(query)}" ei löytynyt linjoja.</div>`;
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

// ============================================================================
// Universal Omni-Bar (Routes + Stops + Addresses in one command bar)
// ============================================================================

const omniState = {
  geoResults: [],
  geoQuery: "",
  geoLoading: false,
  geoSeq: 0,
  geoTimer: null,
  activeIndex: -1,
};

function getOmniRecentsKey(cityId) {
  return `repa_omni_recent_${cityId || state.currentCity?.id || "default"}`;
}

function getOmniRecents(cityId) {
  try {
    const raw = localStorage.getItem(getOmniRecentsKey(cityId));
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.slice(0, 4) : [];
  } catch {
    return [];
  }
}

function addOmniRecent(entry) {
  if (!entry || !entry.kind || !entry.key) return;
  const cityId = state.currentCity.id;
  const list = getOmniRecents(cityId).filter((x) => !(x.kind === entry.kind && x.key === entry.key));
  list.unshift({ ...entry, ts: Date.now() });
  try {
    localStorage.setItem(getOmniRecentsKey(cityId), JSON.stringify(list.slice(0, 4)));
  } catch {
    // Ignore storage quota errors
  }
}

function clearOmniRecents() {
  try {
    localStorage.removeItem(getOmniRecentsKey(state.currentCity.id));
  } catch {
    // Ignore storage errors
  }
}

function getActiveVehicleCountsMap() {
  const counts = new Map();
  for (const v of state.vehicles.values()) {
    if (v.mode === "RAIL") continue;
    counts.set(v.routeId, (counts.get(v.routeId) || 0) + 1);
  }
  return counts;
}

function openTripToLocation(loc) {
  if (!loc || typeof loc.lat !== "number" || typeof loc.lon !== "number") return;
  closeStopModal();
  state.tripDest = { label: loc.label, lat: loc.lat, lon: loc.lon };
  els.tripToInput.value = loc.label;
  switchPanelTab("trip", true);

  if (state.userPos) {
    state.tripOrigin = {
      label: "Nykyinen sijainti",
      lat: state.userPos[1],
      lon: state.userPos[0],
    };
    els.tripFromInput.value = state.tripOrigin.label;
    runTripSearch();
  } else if (state.tripOrigin) {
    runTripSearch();
  } else {
    els.tripResultsList.innerHTML = `<div class="empty-state">Paikannetaan lähtöpaikkaa…</div>`;
    locateUser(false, (ok) => {
      if (ok && state.userPos) {
        state.tripOrigin = {
          label: "Nykyinen sijainti",
          lat: state.userPos[1],
          lon: state.userPos[0],
        };
        els.tripFromInput.value = state.tripOrigin.label;
        runTripSearch();
      } else {
        els.tripResultsList.innerHTML = `<div class="empty-state">Kirjoita lähtöpaikka ylle reitin hakemiseksi.</div>`;
        els.tripFromInput.focus();
      }
    });
  }
}

function focusAddressOnMap(addr) {
  if (!addr || typeof addr.lat !== "number" || typeof addr.lon !== "number") return;
  closeStopModal();
  closeMobileSheet();
  stopFollowingBus();
  state.selectedVehicleId = null;
  state.selectedStopId = null;
  state.tripCardOpen = false;
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);

  map.flyTo({ center: [addr.lon, addr.lat], zoom: 16, duration: prefersReducedMotion() ? 0 : 550 });
  setFocusedStopMarker(addr.lon, addr.lat, addr.title, "default");

  els.infoCardTitle.textContent = addr.title;
  els.infoCardSubtitle.textContent = addr.subtitle || state.currentCity.name;
  els.infoCardFavBtn.classList.add("hidden");
  els.infoCardAlarmBtn.classList.add("hidden");
  els.infoCardBoardBtn.classList.add("hidden");
  els.infoCardBody.innerHTML = `<div class="omni-addr-card-actions">
    <button id="omniAddrRouteBtn" class="btn-primary" type="button">Hae reitti tänne →</button>
  </div>`;
  showInfoCard();
  document.getElementById("omniAddrRouteBtn")?.addEventListener("click", () => {
    openTripToLocation({ label: addr.title, lat: addr.lat, lon: addr.lon });
  });
}

function openStopModal() {
  lastFocusedBeforeModal = document.activeElement;
  els.stopSearchInput.value = "";
  els.omniClearBtn?.classList.add("hidden");
  omniState.geoResults = [];
  omniState.geoQuery = "";
  omniState.geoLoading = false;
  omniState.activeIndex = -1;
  clearTimeout(omniState.geoTimer);
  renderStopList("");
  els.stopModal.classList.remove("hidden");
  pushUiBackStep("stopModal");
  setTimeout(() => els.stopSearchInput.focus(), 40);
}

function closeStopModal() {
  if (els.stopModal.classList.contains("hidden")) return;
  clearTimeout(omniState.geoTimer);
  els.stopModal.classList.add("hidden");
  restoreModalFocus();
}

function syncOmniActiveHighlight() {
  const items = els.stopList.querySelectorAll("[data-omni-primary]");
  items.forEach((el, idx) => {
    const active = idx === omniState.activeIndex;
    el.classList.toggle("is-kbd-active", active);
    if (active) el.scrollIntoView({ block: "nearest" });
  });
}

function handleOmniInput(rawValue) {
  const q = (rawValue || "").trim();
  els.omniClearBtn?.classList.toggle("hidden", q.length === 0);
  omniState.activeIndex = -1;
  clearTimeout(omniState.geoTimer);

  if (q.length < 2) {
    omniState.geoResults = [];
    omniState.geoQuery = "";
    omniState.geoLoading = false;
    renderStopList(q);
    return;
  }

  omniState.geoLoading = true;
  renderStopList(q);

  const reqSeq = ++omniState.geoSeq;
  omniState.geoTimer = setTimeout(async () => {
    const [cityLon, cityLat] = state.currentCity.center;
    let res = [];
    if (window.DigitransitApi) {
      try {
        res = await window.DigitransitApi.geocodeAutocomplete(q, cityLat, cityLon, 4);
      } catch {
        res = [];
      }
    }
    if (reqSeq !== omniState.geoSeq) return;
    if (els.stopSearchInput.value.trim() !== q) return;
    omniState.geoQuery = q;
    omniState.geoResults = res;
    omniState.geoLoading = false;
    renderStopList(q);
  }, 240);
}

function renderOmniRouteRowHtml(r, activeCounts) {
  const cnt = activeCounts.get(r.id) || 0;
  const isTram = r.mode === "TRAM";
  const liveTag =
    cnt > 0
      ? `<span class="omni-live-pill is-live"><span class="live-dot" aria-hidden="true"></span>${cnt} ajossa</span>`
      : `<span class="omni-live-pill">Ei ajossa</span>`;
  return `<div class="omni-row-wrap">
    <button class="omni-row" data-omni-primary="1" data-omni-route="${escapeHtml(r.id)}" role="option" type="button">
      <span class="line-badge is-sm${isTram ? " is-tram" : ""}">${escapeHtml(r.shortName)}</span>
      <div class="list-row-main">
        <div class="list-row-title">${escapeHtml(r.longName || `Linja ${r.shortName}`)}</div>
      </div>
      ${liveTag}
    </button>
  </div>`;
}

function renderOmniStopRowHtml(s, distM = null) {
  const chips = (s.routes || [])
    .slice(0, 5)
    .map((r) => {
      const rObj = state.routesByShortName.get(r);
      const isTram = rObj?.mode === "TRAM";
      return `<span class="line-badge is-sm${isTram ? " is-tram" : ""}">${escapeHtml(r)}</span>`;
    })
    .join("");
  const metaParts = [];
  if (s.code) metaParts.push(s.code);
  if (distM !== null) metaParts.push(formatDistance(distM));

  return `<div class="omni-row-wrap">
    <button class="omni-row" data-omni-primary="1" data-omni-stop="${escapeHtml(s.id)}" role="option" type="button">
      <span class="omni-icon-box" aria-hidden="true">${SVG_ICONS.stop}</span>
      <div class="list-row-main">
        <div class="list-row-title">${escapeHtml(s.name)}${metaParts.length ? ` <span class="omni-inline-meta">· ${escapeHtml(metaParts.join(" · "))}</span>` : ""}</div>
        ${chips ? `<div class="stop-routes-row">${chips}</div>` : ""}
      </div>
    </button>
    <button class="omni-quick-route-btn" data-omni-route-to-stop="${escapeHtml(s.id)}" type="button" title="Hae reitti pysäkille">Reitti →</button>
  </div>`;
}

function renderOmniAddressRowHtml(addr, idx, source = "geo") {
  return `<div class="omni-row-wrap">
    <button class="omni-row" data-omni-primary="1" data-omni-addr-src="${source}" data-omni-addr-idx="${idx}" role="option" type="button">
      <span class="omni-icon-box is-pin" aria-hidden="true">${SVG_ICONS.pin}</span>
      <div class="list-row-main">
        <div class="list-row-title">${escapeHtml(addr.title)}</div>
        ${addr.subtitle ? `<div class="list-row-sub">${escapeHtml(addr.subtitle)}</div>` : ""}
      </div>
      <span class="omni-action-tag">Reitti →</span>
    </button>
    <button class="omni-pin-only-btn" data-omni-pin-src="${source}" data-omni-pin-idx="${idx}" type="button" aria-label="Näytä osoite kartalla" title="Näytä kartalla">${SVG_ICONS.pin}</button>
  </div>`;
}

function renderStopList(query) {
  const qRaw = (query || "").trim();
  const q = qRaw.toLowerCase();
  const activeCounts = getActiveVehicleCountsMap();
  const savedPlacesAll = getAllSavedCityPlaces().map((p) => ({
    title: p.label,
    subtitle: p.address && p.address !== p.label ? p.address : `${state.currentCity.name} · tallennettu`,
    lat: p.lat,
    lon: p.lon,
  }));
  let html = "";
  let geoMatches = [];
  let savedPlaceMatches = [];

  if (!q) {
    // 0-CHARACTER ZERO-TYPING STATE
    const favRouteIds = getFavoriteRouteIds(state.currentCity.id).filter((id) => state.routesById.has(id));
    if (favRouteIds.length > 0) {
      html += `<div class="omni-sec-head"><span>Omat linjat</span></div>`;
      html += favRouteIds
        .slice(0, 4)
        .map((id) => renderOmniRouteRowHtml(state.routesById.get(id), activeCounts))
        .join("");
    }

    // Nearest stop (or 1-tap GPS prompt)
    html += `<div class="omni-sec-head"><span>Lähin pysäkki</span></div>`;
    if (state.userPos && state.stops.length > 0) {
      const [uLon, uLat] = state.userPos;
      let nearest = null;
      let bestD = Infinity;
      for (const s of state.stops) {
        const d = window.haversineMeters(uLat, uLon, s.lat, s.lon);
        if (d < bestD) {
          bestD = d;
          nearest = s;
        }
      }
      if (nearest) html += renderOmniStopRowHtml(nearest, bestD);
    } else {
      html += `<div class="omni-row-wrap">
        <button class="omni-row" id="omniLocateNearBtn" type="button">
          <span class="omni-icon-box is-pin" aria-hidden="true">${SVG_ICONS.pin}</span>
          <div class="list-row-main">
            <div class="list-row-title">Paikanna lähin pysäkki</div>
            <div class="list-row-sub">Käytä GPS-sijaintia etäisyyden ja pysäkin näyttämiseen</div>
          </div>
          <span class="omni-action-tag">Paikanna</span>
        </button>
      </div>`;
    }

    // Saved addresses (Koti, Yliopisto, etc.)
    if (savedPlacesAll.length > 0) {
      savedPlaceMatches = savedPlacesAll.slice(0, 4);
      html += `<div class="omni-sec-head"><span>Tallennetut osoitteet</span></div>`;
      html += savedPlaceMatches.map((p, idx) => renderOmniAddressRowHtml(p, idx, "saved")).join("");
    }

    // Favorite stops
    const favStopIds = (state.favStops[state.currentCity.id] || []).filter((id) => state.stopsById.has(id));
    if (favStopIds.length > 0) {
      html += `<div class="omni-sec-head"><span>Suosikkipysäkit</span></div>`;
      html += favStopIds
        .slice(0, 4)
        .map((id) => {
          const s = state.stopsById.get(id);
          const d = state.userPos ? window.haversineMeters(state.userPos[1], state.userPos[0], s.lat, s.lon) : null;
          return renderOmniStopRowHtml(s, d);
        })
        .join("");
    }

    // Recent Omni-Bar items
    const recents = getOmniRecents(state.currentCity.id);
    if (recents.length > 0) {
      html += `<div class="omni-sec-head"><span>Viimeisimmät haut</span><button class="omni-sec-action" id="omniClearRecentsBtn" type="button">Tyhjennä</button></div>`;
      html += recents
        .map((rec, idx) => {
          if (rec.kind === "route") {
            const r = state.routesById.get(rec.key);
            if (!r) return "";
            return renderOmniRouteRowHtml(r, activeCounts);
          }
          if (rec.kind === "stop") {
            const s = state.stopsById.get(rec.key);
            if (!s) return "";
            const d = state.userPos ? window.haversineMeters(state.userPos[1], state.userPos[0], s.lat, s.lon) : null;
            return renderOmniStopRowHtml(s, d);
          }
          return `<div class="omni-row-wrap">
            <button class="omni-row" data-omni-primary="1" data-omni-recent-addr="${idx}" role="option" type="button">
              <span class="omni-icon-box is-pin" aria-hidden="true">${SVG_ICONS.pin}</span>
              <div class="list-row-main">
                <div class="list-row-title">${escapeHtml(rec.title)}</div>
                ${rec.subtitle ? `<div class="list-row-sub">${escapeHtml(rec.subtitle)}</div>` : ""}
              </div>
              <span class="omni-action-tag">Reitti →</span>
            </button>
          </div>`;
        })
        .join("");
    }

    // Helpful default for fresh users: Active lines + Central stops
    if (favRouteIds.length === 0 && savedPlacesAll.length === 0 && recents.length === 0) {
      const topActiveRoutes = state.routes
        .filter((r) => (activeCounts.get(r.id) || 0) > 0)
        .sort((a, b) => (activeCounts.get(b.id) || 0) - (activeCounts.get(a.id) || 0))
        .slice(0, 4);
      if (topActiveRoutes.length > 0) {
        html += `<div class="omni-sec-head"><span>Ajossa nyt (${escapeHtml(state.currentCity.name)})</span></div>`;
        html += topActiveRoutes.map((r) => renderOmniRouteRowHtml(r, activeCounts)).join("");
      }

      const [centerLon, centerLat] = state.currentCity.center;
      const central = [...state.stops]
        .sort(
          (a, b) =>
            Math.hypot(a.lat - centerLat, a.lon - centerLon) -
            Math.hypot(b.lat - centerLat, b.lon - centerLon)
        )
        .slice(0, 5);
      if (central.length > 0) {
        html += `<div class="omni-sec-head"><span>Keskustan pysäkit</span></div>`;
        html += central.map((s) => renderOmniStopRowHtml(s, null)).join("");
      }
    }
  } else {
    // TYPING STATE: UNIFIED ROUTES + STOPS + ADDRESSES
    const isRouteLike = /^\d+[a-zäö]?$/i.test(q);
    const routeMatches = state.routes
      .filter((r) => {
        const sn = (r.shortName || "").toLowerCase();
        const ln = (r.longName || "").toLowerCase();
        return sn.includes(q) || ln.includes(q);
      })
      .sort((a, b) => {
        const asn = (a.shortName || "").toLowerCase();
        const bsn = (b.shortName || "").toLowerCase();
        const aRank = asn === q ? 0 : asn.startsWith(q) ? 1 : (a.longName || "").toLowerCase().startsWith(q) ? 2 : 3;
        const bRank = bsn === q ? 0 : bsn.startsWith(q) ? 1 : (b.longName || "").toLowerCase().startsWith(q) ? 2 : 3;
        if (aRank !== bRank) return aRank - bRank;
        const cntDiff = (activeCounts.get(b.id) || 0) - (activeCounts.get(a.id) || 0);
        if (cntDiff !== 0) return cntDiff;
        return asn.localeCompare(bsn, "fi", { numeric: true });
      })
      .slice(0, isRouteLike ? 5 : 4);

    const stopMatches = state.stops
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          (s.code && s.code.toLowerCase().includes(q)) ||
          (s.routes && s.routes.some((r) => r.toLowerCase() === q))
      )
      .sort((a, b) => {
        const an = a.name.toLowerCase();
        const bn = b.name.toLowerCase();
        const aExact = an === q ? 0 : an.startsWith(q) ? 1 : (a.code && a.code.toLowerCase() === q) ? 1 : 2;
        const bExact = bn === q ? 0 : bn.startsWith(q) ? 1 : (b.code && b.code.toLowerCase() === q) ? 1 : 2;
        if (aExact !== bExact) return aExact - bExact;
        const routeDiff = (b.routes?.length || 0) - (a.routes?.length || 0);
        if (routeDiff !== 0) return routeDiff;
        return an.localeCompare(bn, "fi");
      })
      .slice(0, 5);

    savedPlaceMatches = savedPlacesAll
      .filter((p) => p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q))
      .slice(0, 3);

    geoMatches = omniState.geoQuery === qRaw ? omniState.geoResults : [];
    const seenAddrTitles = new Set(savedPlaceMatches.map((p) => p.title.toLowerCase()));
    geoMatches = geoMatches.filter((g) => !seenAddrTitles.has((g.title || "").toLowerCase()));

    const routesBlock =
      routeMatches.length > 0
        ? `<div class="omni-sec-head"><span>Linjat</span><span class="omni-sec-count">${routeMatches.length}</span></div>` +
          routeMatches.map((r) => renderOmniRouteRowHtml(r, activeCounts)).join("")
        : "";

    const stopsBlock =
      stopMatches.length > 0
        ? `<div class="omni-sec-head"><span>Pysäkit</span><span class="omni-sec-count">${stopMatches.length}</span></div>` +
          stopMatches
            .map((s) => {
              const d = state.userPos ? window.haversineMeters(state.userPos[1], state.userPos[0], s.lat, s.lon) : null;
              return renderOmniStopRowHtml(s, d);
            })
            .join("")
        : "";

    let addressesBlock = "";
    const totalAddrCount = savedPlaceMatches.length + geoMatches.length;
    if (totalAddrCount > 0 || (qRaw.length >= 2 && omniState.geoLoading)) {
      addressesBlock += `<div class="omni-sec-head"><span>Osoitteet ja paikat</span>${
        omniState.geoLoading && totalAddrCount === 0 ? `<span class="omni-sec-count">Haetaan…</span>` : ""
      }</div>`;
      addressesBlock += savedPlaceMatches.map((p, idx) => renderOmniAddressRowHtml(p, idx, "saved")).join("");
      addressesBlock += geoMatches.map((g, idx) => renderOmniAddressRowHtml(g, idx, "geo")).join("");
    }

    const looksLikeStreetAddress = /\s+\d+/.test(qRaw) && routeMatches.length === 0;
    const stopStrongHit = !isRouteLike && stopMatches.length > 0 && stopMatches[0].name.toLowerCase().startsWith(q);

    if (looksLikeStreetAddress) {
      html = addressesBlock + stopsBlock + routesBlock;
    } else if (stopStrongHit && !routeMatches.some((r) => (r.shortName || "").toLowerCase() === q)) {
      html = stopsBlock + routesBlock + addressesBlock;
    } else {
      html = routesBlock + stopsBlock + addressesBlock;
    }

    if (!html) {
      html = `<div class="empty-state">Ei tuloksia haulle ”${escapeHtml(qRaw)}”. Kokeile linjanumeroa, pysäkkiä tai katuosoitetta.</div>`;
    }
  }

  els.stopList.innerHTML = html;

  // Bind route rows
  els.stopList.querySelectorAll("[data-omni-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const routeId = btn.dataset.omniRoute;
      const r = state.routesById.get(routeId);
      if (r) addOmniRecent({ kind: "route", key: r.id, title: `Linja ${r.shortName}` });
      closeStopModal();
      closeMobileSheet();
      selectRoute(routeId, true);
    });
  });

  // Bind stop rows
  els.stopList.querySelectorAll("[data-omni-stop]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stop = state.stopsById.get(btn.dataset.omniStop);
      if (!stop) return;
      addOmniRecent({ kind: "stop", key: stop.id, title: stop.name });
      closeStopModal();
      map.flyTo({ center: [stop.lon, stop.lat], zoom: 16.5, duration: prefersReducedMotion() ? 0 : 550 });
      openStopCard(stop.id);
      setFocusedStopMarker(stop.lon, stop.lat, stop.name, "default");
    });
  });

  // Bind quick "Reitti ->" on stops
  els.stopList.querySelectorAll("[data-omni-route-to-stop]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const stop = state.stopsById.get(btn.dataset.omniRouteToStop);
      if (!stop) return;
      addOmniRecent({ kind: "stop", key: stop.id, title: stop.name });
      openTripToLocation({ label: stop.name, lat: stop.lat, lon: stop.lon });
    });
  });

  // Bind address rows (primary = route to address)
  const getAddrItem = (src, idx) => (src === "saved" ? savedPlaceMatches[idx] : geoMatches[idx]);
  els.stopList.querySelectorAll("[data-omni-addr-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const addr = getAddrItem(btn.dataset.omniAddrSrc, parseInt(btn.dataset.omniAddrIdx, 10));
      if (!addr) return;
      addOmniRecent({
        kind: "addr",
        key: `${addr.title}|${addr.lat.toFixed(4)}|${addr.lon.toFixed(4)}`,
        title: addr.title,
        subtitle: addr.subtitle || "",
        lat: addr.lat,
        lon: addr.lon,
      });
      openTripToLocation({ label: addr.title, lat: addr.lat, lon: addr.lon });
    });
  });

  // Bind secondary "Näytä kartalla" pin button on address rows
  els.stopList.querySelectorAll("[data-omni-pin-src]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const addr = getAddrItem(btn.dataset.omniPinSrc, parseInt(btn.dataset.omniPinIdx, 10));
      if (!addr) return;
      addOmniRecent({
        kind: "addr",
        key: `${addr.title}|${addr.lat.toFixed(4)}|${addr.lon.toFixed(4)}`,
        title: addr.title,
        subtitle: addr.subtitle || "",
        lat: addr.lat,
        lon: addr.lon,
      });
      focusAddressOnMap(addr);
    });
  });

  // Bind recent address rows
  const recents = getOmniRecents(state.currentCity.id);
  els.stopList.querySelectorAll("[data-omni-recent-addr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rec = recents[parseInt(btn.dataset.omniRecentAddr, 10)];
      if (!rec || typeof rec.lat !== "number") return;
      openTripToLocation({ label: rec.title, lat: rec.lat, lon: rec.lon });
    });
  });

  // Bind GPS locate button in empty state
  document.getElementById("omniLocateNearBtn")?.addEventListener("click", (e) => {
    const sub = e.currentTarget.querySelector(".list-row-sub");
    if (sub) sub.textContent = "Paikannetaan…";
    locateUser(false, () => renderStopList(els.stopSearchInput.value));
  });

  // Bind clear recents button
  document.getElementById("omniClearRecentsBtn")?.addEventListener("click", () => {
    clearOmniRecents();
    renderStopList(els.stopSearchInput.value);
  });
}

// ============================================================================
// Geolocation + City Auto-Suggestion
// ============================================================================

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
    const inessive = CITY_INESSIVE[closestCity.id] || closestCity.name;
    const allative = CITY_ALLATIVE[closestCity.id] || closestCity.name;
    els.citySuggestText.textContent = `Olet ${inessive}`;
    els.citySuggestAcceptBtn.textContent = `Siirry ${allative}`;
    syncStatusPills();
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
    showToast("Selaimesi ei tue paikannusta");
    return;
  }
  if (flyToPos) stopFollowingBus();
  els.locateBtn.classList.add("active");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      updateUserLocationMarker(latitude, longitude);
      if (flyToPos) {
        map.flyTo({ center: [longitude, latitude], zoom: 15, duration: prefersReducedMotion() ? 0 : 600 });
      }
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

// ============================================================================
// Direct Browser WebSocket MQTT (City Buses/Trams + Optional VR Trains)
// ============================================================================

function connectDirectMqtt() {
  if (mqttClient) {
    try { mqttClient.end(true); } catch { /* ignore */ }
  }
  state.trainsSubscribed = false;
  const clientId = "repa-pwa-" + Math.random().toString(16).slice(2, 10);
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

// ============================================================================
// Occupancy, Digitransit v2 Service Alerts, and Door-to-Door Trip Planner
// ============================================================================

function formatOccupancyBadgeHtml(occ) {
  if (!occ) return "";
  if (occ === "EMPTY" || occ === "MANY_SEATS_AVAILABLE") {
    return `<span class="status-badge is-live">Tilaa</span>`;
  }
  if (occ === "FEW_SEATS_AVAILABLE") {
    return `<span class="status-badge is-warn">Vähän istumapaikkoja</span>`;
  }
  if (occ === "STANDING_ROOM_ONLY") {
    return `<span class="status-badge is-warn">Seisomapaikkoja</span>`;
  }
  if (occ === "CRUSHED_STANDING_ROOM_ONLY" || occ === "FULL" || occ === "NOT_ACCEPTING_PASSENGERS") {
    return `<span class="status-badge is-alert">Täynnä</span>`;
  }
  return "";
}

function formatAlertEffectFi(effect) {
  const effectMap = {
    NO_SERVICE: "Ei liikennettä",
    REDUCED_SERVICE: "Supistettu liikenne",
    SIGNIFICANT_DELAYS: "Myöhästymisiä",
    DETOUR: "Poikkeusreitti",
    ADDITIONAL_SERVICE: "Lisäliikenne",
    MODIFIED_SERVICE: "Poikkeusaikataulu",
    STOP_MOVED: "Pysäkkimuutos",
    NO_EFFECT: "Tiedote",
  };
  return effectMap[effect] || "Liikennetiedote";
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
  return alerts
    .slice(0, 2)
    .map((a) => {
      const desc = a.description
        ? `<div class="card-alert-desc">${escapeHtml(a.description)}</div>`
        : "";
      return `<details class="card-alert-box">
        <summary class="card-alert-title">${SVG_ICONS.alert}<span>${escapeHtml(a.header)}</span></summary>
        ${desc}
      </details>`;
    })
    .join("");
}

function updateAlertsIndicators() {
  const count = state.alerts.list.length;
  const countStr = count > 99 ? "99+" : String(count);

  els.alertsPillText.textContent = count === 1 ? "1 tiedote" : `${count} tiedotetta`;
  els.drawerAlertsBadge.textContent = String(count);
  els.drawerAlertsBadge.classList.toggle("has-alert", count > 0);

  if (els.tabAlertsBadge) {
    els.tabAlertsBadge.textContent = countStr;
    els.tabAlertsBadge.classList.toggle("hidden", count === 0);
  }
  if (els.dockAlertsBadge) {
    els.dockAlertsBadge.textContent = countStr;
    els.dockAlertsBadge.classList.toggle("hidden", count === 0);
  }

  updateRouteAlertStrip();
  syncStatusPills();
}

function updateRouteAlertStrip() {
  if (!state.selectedRouteDetails || state.selectedRouteId === FAVORITES_VIEW_ID) {
    els.routeAlertStrip.classList.add("hidden");
    syncDynamicLayoutMetrics();
    return;
  }
  const alerts = getAlertsForRoute(state.selectedRouteDetails.id, state.selectedRouteDetails.shortName);
  if (alerts.length === 0) {
    els.routeAlertStrip.classList.add("hidden");
    syncDynamicLayoutMetrics();
    return;
  }
  const extra = alerts.length > 1 ? ` (+${alerts.length - 1})` : "";
  els.routeAlertStrip.innerHTML = `${SVG_ICONS.alert}<span>${escapeHtml(alerts[0].header)}${extra}</span>`;
  els.routeAlertStrip.classList.remove("hidden");
  syncDynamicLayoutMetrics();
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
    if (state.activeTab === "alerts") renderAlertsList();
    if (state.activeTab === "lines") renderRouteList(els.routeSearchInput.value);
  } catch {
    // Keep existing alerts quietly if offline/rate-limited
  }
}

setInterval(() => {
  if (document.visibilityState === "visible") refreshCityAlerts();
}, 180000);

function openAlertsView(prioritizeRouteShortName = null) {
  switchPanelTab("alerts", true);
  renderAlertsList(prioritizeRouteShortName);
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
  if (startSec && endSec) return `Voimassa ${fmt(startSec)} – ${fmt(endSec)}`;
  if (startSec) return `Alkaen ${fmt(startSec)}`;
  return `Päättyy ${fmt(endSec)}`;
}

function findLocalStopForAlert(alertStop) {
  if (!alertStop) return null;
  if (alertStop.id && state.stopsById.has(alertStop.id)) {
    return state.stopsById.get(alertStop.id);
  }
  if (alertStop.code) {
    const byCode = state.stops.find((s) => s.code && s.code === alertStop.code);
    if (byCode) return byCode;
  }
  const targetName = (alertStop.name || "").trim().toLowerCase();
  if (targetName) {
    const exact = state.stops.find((s) => s.name.trim().toLowerCase() === targetName);
    if (exact) return exact;
  }
  if (typeof alertStop.lat === "number" && typeof alertStop.lon === "number") {
    let best = null;
    let bestD = 75;
    for (const s of state.stops) {
      const d = window.haversineMeters(alertStop.lat, alertStop.lon, s.lat, s.lon);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    if (best) return best;
  }
  return null;
}

async function focusAlertStop(alertStop, alertObj) {
  if (!alertStop) return;
  const localStop = findLocalStopForAlert(alertStop);
  let lat = localStop ? localStop.lat : alertStop.lat;
  let lon = localStop ? localStop.lon : alertStop.lon;

  if ((typeof lat !== "number" || typeof lon !== "number") && window.DigitransitApi && alertStop.name) {
    try {
      const [cityLon, cityLat] = state.currentCity.center;
      const geo = await window.DigitransitApi.geocodeAutocomplete(alertStop.name, cityLat, cityLon, 1);
      if (geo.length > 0) {
        lat = geo[0].lat;
        lon = geo[0].lon;
      }
    } catch {
      // Fall through to toast
    }
  }

  if (typeof lat !== "number" || typeof lon !== "number") {
    showToast("Pysäkin sijaintia ei löytynyt kartalta");
    return;
  }

  const severe = alertObj && (alertObj.effect === "NO_SERVICE" || alertObj.severity === "SEVERE");
  const stopLabel = localStop?.name || alertStop.name || "Pysäkki";

  closeMobileSheet();
  stopFollowingBus();
  map.flyTo({ center: [lon, lat], zoom: 16.5, duration: prefersReducedMotion() ? 0 : 550 });

  if (localStop) {
    await openStopCard(localStop.id, alertObj?.header || null);
    setFocusedStopMarker(lon, lat, stopLabel, severe ? "alert" : "warn");
    return;
  }

  // Stop is not in static GTFS (e.g. removed while closed) — show pin + alert card directly
  clearInterval(stopRefreshTimer);
  updateWalkLineToStop(null);
  state.tripCardOpen = false;
  state.selectedVehicleId = null;
  state.selectedStopId = null;
  setFocusedStopMarker(lon, lat, stopLabel, severe ? "alert" : "warn");

  els.infoCardTitle.textContent = stopLabel;
  els.infoCardSubtitle.textContent = [
    alertStop.code ? `Pysäkki ${alertStop.code}` : null,
    alertObj ? formatAlertEffectFi(alertObj.effect) : "Liikennetiedote",
  ]
    .filter(Boolean)
    .join(" · ");
  els.infoCardFavBtn.classList.add("hidden");
  els.infoCardAlarmBtn.classList.add("hidden");
  els.infoCardBoardBtn.classList.add("hidden");

  const range = alertObj ? formatAlertDateRange(alertObj.startSec, alertObj.endSec) : "";
  els.infoCardBody.innerHTML = `<div class="inline-alert-box${severe ? " is-severe" : ""}">
    <div class="inline-alert-head">${escapeHtml(alertObj?.header || "Pysäkkitiedote")}</div>
    ${alertObj?.description ? `<div class="inline-alert-desc">${escapeHtml(alertObj.description)}</div>` : ""}
    ${range ? `<div class="alert-card-time">${escapeHtml(range)}</div>` : ""}
  </div>`;
  showInfoCard();
}

function renderAlertsList(prioritizeRouteShortName = null) {
  const list = [...state.alerts.list];
  if (prioritizeRouteShortName) {
    const target = String(prioritizeRouteShortName).toUpperCase();
    list.sort((a, b) => {
      const aMatch = a.routes.some((r) => String(r.shortName).toUpperCase() === target) ? 0 : 1;
      const bMatch = b.routes.some((r) => String(r.shortName).toUpperCase() === target) ? 0 : 1;
      return aMatch - bMatch;
    });
  }

  const cityWideCount = state.alerts.cityWide?.length || 0;
  const cityWideNote = cityWideCount > 0 ? ` · ${cityWideCount} koko kaupunkia koskeva` : "";
  els.alertsModalMeta.textContent = `${state.currentCity.name}${state.showTrains ? " + VR" : ""} · ${
    list.length === 0
      ? "Ei aktiivisia tiedotteita"
      : list.length === 1
      ? "1 aktiivinen tiedote"
      : `${list.length} aktiivista tiedotetta`
  }${cityWideNote}`;

  if (list.length === 0) {
    els.alertsList.innerHTML = `<div class="empty-state">
      Ei aktiivisia liikennetiedotteita alueella ${escapeHtml(state.currentCity.name)}.
    </div>`;
    return;
  }

  const alertsById = new Map(list.map((item) => [item.id, item]));

  els.alertsList.innerHTML = list
    .map((a) => {
      const severe = a.effect === "NO_SERVICE" || a.severity === "SEVERE";
      const effectCls = severe ? "is-alert" : "is-warn";
      const isCityWide = a.isCityWide || a.routes.length >= 12;
      const expanded = state.expandedAlertIds.has(a.id);
      const hasStopTarget = a.stops.length > 0;

      let entitiesHtml = "";
      if (isCityWide && !expanded) {
        entitiesHtml = `<span class="status-badge is-neutral">Koko kaupunki</span>`;
        if (a.routes.length > 0) {
          entitiesHtml += `<button class="alert-expand-btn" data-expand-alert="${escapeHtml(a.id)}" type="button">Koskee ${a.routes.length} linjaa · Näytä</button>`;
        }
      } else {
        const visibleRoutes = expanded ? a.routes : a.routes.slice(0, 4);
        entitiesHtml += visibleRoutes
          .map((r) => {
            const rMeta = state.routesByShortName.get(r.shortName);
            const isTram = rMeta?.mode === "TRAM";
            if (rMeta) {
              return `<button class="line-badge is-sm alert-route-btn${isTram ? " is-tram" : ""}" data-alert-route-id="${escapeHtml(rMeta.id)}" type="button" title="Näytä linja ${escapeHtml(r.shortName)} kartalla">${escapeHtml(r.shortName)}</button>`;
            }
            return `<span class="line-badge is-sm${isTram ? " is-tram" : ""}">${escapeHtml(r.shortName)}</span>`;
          })
          .join("");
        if (!expanded && a.routes.length > 4) {
          entitiesHtml += `<button class="alert-expand-btn" data-expand-alert="${escapeHtml(a.id)}" type="button">Koskee ${a.routes.length} linjaa · Näytä</button>`;
        }
      }

      if (hasStopTarget) {
        const visibleStops = expanded ? a.stops.slice(0, 12) : a.stops.slice(0, 3);
        entitiesHtml += visibleStops
          .map(
            (s, sIdx) =>
              `<button class="alert-stop-btn" data-alert-id="${escapeHtml(a.id)}" data-alert-stop-idx="${sIdx}" type="button" title="Näytä pysäkki kartalla">${SVG_ICONS.pin}<span>${escapeHtml(s.name)}</span></button>`
          )
          .join("");
        if (!expanded && a.stops.length > 3) {
          entitiesHtml += `<button class="alert-expand-btn" data-expand-alert="${escapeHtml(a.id)}" type="button">+${a.stops.length - 3} pysäkkiä</button>`;
        }
      }

      const range = formatAlertDateRange(a.startSec, a.endSec);
      const upcomingTag = a.isUpcoming ? `<span class="status-badge is-neutral">Tulossa</span>` : "";
      const cardTargetAttrs = hasStopTarget
        ? ` data-alert-primary-stop="${escapeHtml(a.id)}" role="button" tabindex="0" aria-label="Näytä pysäkki ${escapeHtml(a.stops[0].name)} kartalla"`
        : "";
      const footerHtml =
        range || hasStopTarget
          ? `<div class="alert-card-footer-row">
              <span class="alert-card-time">${escapeHtml(range)}</span>
              ${hasStopTarget ? `<span class="alert-map-hint">Näytä kartalla ↗</span>` : ""}
            </div>`
          : "";

      // Headline & effect FIRST, route/stop chips compactly BELOW
      return `<article class="alert-card${severe ? " is-severe" : ""}${hasStopTarget ? " has-stop-target" : ""}"${cardTargetAttrs}>
        <div class="alert-card-meta-row">
          <span class="status-badge ${effectCls}">${escapeHtml(formatAlertEffectFi(a.effect))}</span>
          ${upcomingTag}
        </div>
        <div class="alert-card-title">${escapeHtml(a.header)}</div>
        ${a.description ? `<div class="alert-card-desc">${escapeHtml(a.description)}</div>` : ""}
        ${entitiesHtml ? `<div class="alert-entities-wrap">${entitiesHtml}</div>` : ""}
        ${footerHtml}
      </article>`;
    })
    .join("");

  els.alertsList.querySelectorAll("[data-expand-alert]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.expandedAlertIds.add(btn.dataset.expandAlert);
      renderAlertsList(prioritizeRouteShortName);
    });
  });

  els.alertsList.querySelectorAll("[data-alert-stop-idx]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const alertObj = alertsById.get(btn.dataset.alertId);
      const stop = alertObj?.stops?.[parseInt(btn.dataset.alertStopIdx, 10)];
      if (stop) focusAlertStop(stop, alertObj);
    });
  });

  els.alertsList.querySelectorAll("[data-alert-route-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMobileSheet();
      selectRoute(btn.dataset.alertRouteId, true);
    });
  });

  els.alertsList.querySelectorAll("[data-alert-primary-stop]").forEach((card) => {
    const trigger = () => {
      const alertObj = alertsById.get(card.dataset.alertPrimaryStop);
      const stop = alertObj?.stops?.[0];
      if (stop) focusAlertStop(stop, alertObj);
    };
    card.addEventListener("click", trigger);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });
}

// ============================================================================
// Door-to-Door Trip Planner & Live Transfer Synchronization
// ============================================================================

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
    html += `<button class="chip" data-q-lat="${p.lat}" data-q-lon="${p.lon}" data-q-label="${escapeHtml(p.label)}" type="button">${SVG_ICONS.pin}<span>${escapeHtml(p.label)}</span></button>`;
  }
  for (const s of favStops) {
    html += `<button class="chip" data-q-lat="${s.lat}" data-q-lon="${s.lon}" data-q-label="${escapeHtml(s.name)}" type="button">${SVG_ICONS.starFilled}<span>${escapeHtml(s.name)}</span></button>`;
  }
  els.tripQuickPlaces.innerHTML = html;
  els.tripQuickPlaces.classList.remove("hidden");

  els.tripQuickPlaces.querySelectorAll("[data-q-lat]").forEach((btn) => {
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

function dismissTripSuggestions() {
  clearTimeout(tripSuggestTimer);
  tripSuggestTimer = null;
  tripSuggestSeq++;
  state.lastTripSuggestions = [];
  els.tripSuggestList.classList.add("hidden");
}

function prepareTripTab() {
  dismissTripSuggestions();
  renderTripQuickPlaces();
  if (!state.tripOrigin && state.userPos) {
    state.tripOrigin = {
      label: "Nykyinen sijainti",
      lat: state.userPos[1],
      lon: state.userPos[0],
    };
    els.tripFromInput.value = state.tripOrigin.label;
  }
  const now = new Date();
  if (!els.tripDateInput.value) {
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    els.tripDateInput.value = `${yyyy}-${mm}-${dd}`;
  }
  if (!els.tripTimeInput.value) {
    els.tripTimeInput.value = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  }
  if (state.tripResults.length === 0) {
    els.tripResultsList.innerHTML = `<div class="empty-state">Hae reitti osoitteesta tai pysäkiltä.</div>`;
  }
}

function buildTripIsoTime() {
  if (state.tripMode === "now" || !els.tripTimeInput.value) return new Date().toISOString();
  const [hh, mm] = els.tripTimeInput.value.split(":").map((n) => parseInt(n, 10));
  if (Number.isNaN(hh) || Number.isNaN(mm)) return new Date().toISOString();
  const d = new Date();
  if (els.tripDateInput.value) {
    const [y, m, day] = els.tripDateInput.value.split("-").map((n) => parseInt(n, 10));
    if (!Number.isNaN(y) && !Number.isNaN(m) && !Number.isNaN(day)) {
      d.setFullYear(y, m - 1, day);
    }
  }
  d.setHours(hh, mm, 0, 0);
  if (!els.tripDateInput.value && d.getTime() < Date.now() - 3600000) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString();
}

async function searchTripSuggestions(field, rawQuery) {
  const seq = ++tripSuggestSeq;
  const q = rawQuery.trim();
  if (q.length < 2) {
    state.lastTripSuggestions = [];
    els.tripSuggestList.classList.add("hidden");
    return;
  }

  const [cityLon, cityLat] = state.currentCity.center;
  const ql = q.toLowerCase();

  // Instant local stop matches (keep existing suggestions until async resolves — zero blank flash!)
  const localStops = state.stops
    .filter((s) => s.name.toLowerCase().includes(ql) || (s.code && s.code.toLowerCase() === ql))
    .slice(0, 3)
    .map((s) => ({
      kind: "stop",
      title: s.name,
      subtitle: `${state.currentCity.name} · pysäkki`,
      cleanLabel: s.name,
      lat: s.lat,
      lon: s.lon,
    }));

  if (localStops.length > 0 && state.lastTripSuggestions.length === 0) {
    renderTripSuggestionsList(field, localStops);
  }

  let geoMatches = [];
  if (window.DigitransitApi) {
    try {
      const res = await window.DigitransitApi.geocodeAutocomplete(q, cityLat, cityLon, 5);
      geoMatches = res.map((g) => ({
        kind: "place",
        title: g.title,
        subtitle: g.subtitle,
        cleanLabel: g.title,
        lat: g.lat,
        lon: g.lon,
      }));
    } catch {
      geoMatches = [];
    }
  }

  if (seq !== tripSuggestSeq) return;
  const activeInput = field === "from" ? els.tripFromInput : els.tripToInput;
  if (activeInput.value.trim() !== q) return;

  const combined = [...geoMatches, ...localStops].slice(0, 7);
  state.lastTripSuggestions = combined;
  if (combined.length === 0) {
    els.tripSuggestList.classList.add("hidden");
    return;
  }
  renderTripSuggestionsList(field, combined);
}

function renderTripSuggestionsList(field, items) {
  els.tripSuggestList.innerHTML = items
    .map(
      (item, idx) => `<button class="list-row standalone" data-sug-idx="${idx}" role="option" type="button">
        ${item.kind === "stop" ? SVG_ICONS.stop : SVG_ICONS.pin}
        <div class="list-row-main">
          <div class="list-row-title">${escapeHtml(item.title)}</div>
          <div class="list-row-sub">${escapeHtml(item.subtitle)}</div>
        </div>
      </button>`
    )
    .join("");
  els.tripSuggestList.classList.remove("hidden");

  els.tripSuggestList.querySelectorAll("[data-sug-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = items[parseInt(btn.dataset.sugIdx, 10)];
      if (!picked) return;
      const loc = { label: picked.cleanLabel, lat: picked.lat, lon: picked.lon };
      if (field === "from") {
        state.tripOrigin = loc;
        els.tripFromInput.value = loc.label;
      } else {
        state.tripDest = loc;
        els.tripToInput.value = loc.label;
      }
      dismissTripSuggestions();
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

const tripPagination = {
  reqSeq: 0,
  query: null,
  startCursor: null,
  endCursor: null,
  hasNextPage: false,
  hasPreviousPage: false,
  loadingNext: false,
  loadingPrev: false,
  exhaustedNext: false,
  exhaustedPrev: false,
};

function resetTripPagination() {
  tripPagination.reqSeq++;
  tripPagination.query = null;
  tripPagination.startCursor = null;
  tripPagination.endCursor = null;
  tripPagination.hasNextPage = false;
  tripPagination.hasPreviousPage = false;
  tripPagination.loadingNext = false;
  tripPagination.loadingPrev = false;
  tripPagination.exhaustedNext = false;
  tripPagination.exhaustedPrev = false;
}

function tripItinerarySig(it) {
  const transit = (it.legs || [])
    .filter((l) => l.mode !== "WALK")
    .map((l) => `${l.routeShortName || l.mode}@${Math.round((l.startMs || 0) / 60000)}`)
    .join(",");
  return `${Math.round((it.startMs || 0) / 60000)}|${Math.round((it.endMs || 0) / 60000)}|${transit}`;
}

function mergeTripItineraries(existing, incoming, prepend = false) {
  const seen = new Set(existing.map(tripItinerarySig));
  const fresh = [];
  for (const it of incoming || []) {
    const sig = tripItinerarySig(it);
    if (!seen.has(sig)) {
      seen.add(sig);
      fresh.push(it);
    }
  }
  const merged = prepend ? [...fresh, ...existing] : [...existing, ...fresh];
  return { merged, addedCount: fresh.length };
}

async function runTripSearch() {
  dismissTripSuggestions();
  resetTripPagination();
  const seq = tripPagination.reqSeq;
  els.tripResultsList.innerHTML = buildTripSkeletonHtml();

  const from = await resolveTripEndpointIfNeeded("from");
  const to = await resolveTripEndpointIfNeeded("to");
  if (seq !== tripPagination.reqSeq) return;

  if (!from || !to) {
    els.tripResultsList.innerHTML = `<div class="empty-state">
      ${!from ? "Valitse lähtöpaikka tai käytä nykyistä sijaintia." : "Valitse määränpää."}
    </div>`;
    return;
  }

  const baseQuery = {
    fromLat: from.lat,
    fromLon: from.lon,
    toLat: to.lat,
    toLon: to.lon,
    mode: state.tripMode,
    isoTime: buildTripIsoTime(),
  };

  try {
    const res = await window.DigitransitApi.planDoorToDoor({ ...baseQuery, first: 6 });
    if (seq !== tripPagination.reqSeq) return;

    let items = res.itineraries || [];
    let pageInfo = res.pageInfo || {};

    tripPagination.query = baseQuery;
    tripPagination.startCursor = pageInfo.startCursor || null;
    tripPagination.endCursor = pageInfo.endCursor || null;
    tripPagination.hasPreviousPage = Boolean(pageInfo.hasPreviousPage && pageInfo.startCursor);
    tripPagination.hasNextPage = Boolean(pageInfo.hasNextPage && pageInfo.endCursor);

    // If the first OTP window only returned <5 itineraries (e.g. early morning), auto-fetch 1 more batch so scrolling works right away
    if (items.length > 0 && items.length < 5 && tripPagination.hasNextPage && tripPagination.endCursor) {
      try {
        const res2 = await window.DigitransitApi.planDoorToDoor({
          ...baseQuery,
          after: tripPagination.endCursor,
          first: 6,
        });
        if (seq !== tripPagination.reqSeq) return;
        const { merged } = mergeTripItineraries(items, res2.itineraries, false);
        items = merged;
        if (res2.pageInfo) {
          tripPagination.endCursor = res2.pageInfo.endCursor || tripPagination.endCursor;
          tripPagination.hasNextPage = Boolean(res2.pageInfo.hasNextPage && res2.pageInfo.endCursor);
        }
      } catch {
        // Keep first page silently
      }
    }

    state.tripResults = items;
    renderTripResults(items);
    els.tripResultsList.scrollTop = 0;
  } catch {
    if (seq !== tripPagination.reqSeq) return;
    els.tripResultsList.innerHTML = `<div class="empty-state">
      Reittihaku ei onnistunut juuri nyt. Yritä hetken kuluttua uudelleen.
    </div>`;
  }
}

async function loadMoreTripResults(direction = "next") {
  if (!tripPagination.query) return;
  const seq = tripPagination.reqSeq;

  if (direction === "next") {
    if (tripPagination.loadingNext || !tripPagination.hasNextPage || !tripPagination.endCursor) return;
    tripPagination.loadingNext = true;
    renderTripResults(state.tripResults);

    try {
      let cursor = tripPagination.endCursor;
      let totalAdded = 0;
      let hasNext = tripPagination.hasNextPage;

      // Try up to 2 hops in case a quiet night/morning window returns 0 new routes
      for (let hop = 0; hop < 2 && cursor && totalAdded === 0; hop++) {
        const res = await window.DigitransitApi.planDoorToDoor({
          ...tripPagination.query,
          after: cursor,
          first: 6,
        });
        if (seq !== tripPagination.reqSeq) return;
        const { merged, addedCount } = mergeTripItineraries(state.tripResults, res.itineraries, false);
        state.tripResults = merged;
        totalAdded += addedCount;
        const nextCur = res.pageInfo?.endCursor || null;
        hasNext = Boolean(res.pageInfo?.hasNextPage && nextCur && nextCur !== cursor);
        cursor = nextCur;
      }

      tripPagination.endCursor = cursor;
      tripPagination.hasNextPage = hasNext;
      if (totalAdded === 0 && !hasNext) tripPagination.exhaustedNext = true;
    } catch {
      showToast("Lisäyhteyksien haku epäonnistui");
    } finally {
      if (seq === tripPagination.reqSeq) {
        tripPagination.loadingNext = false;
        const prevTop = els.tripResultsList.scrollTop;
        renderTripResults(state.tripResults);
        els.tripResultsList.scrollTop = prevTop;
      }
    }
    return;
  }

  // direction === "prev" (earlier departures)
  if (tripPagination.loadingPrev || !tripPagination.hasPreviousPage || !tripPagination.startCursor) return;
  tripPagination.loadingPrev = true;
  renderTripResults(state.tripResults);

  const oldHeight = els.tripResultsList.scrollHeight;
  const oldTop = els.tripResultsList.scrollTop;

  try {
    const res = await window.DigitransitApi.planDoorToDoor({
      ...tripPagination.query,
      before: tripPagination.startCursor,
      last: 5,
    });
    if (seq !== tripPagination.reqSeq) return;
    const { merged, addedCount } = mergeTripItineraries(state.tripResults, res.itineraries, true);
    state.tripResults = merged;
    const prevCur = res.pageInfo?.startCursor || null;
    tripPagination.hasPreviousPage = Boolean(res.pageInfo?.hasPreviousPage && prevCur && prevCur !== tripPagination.startCursor);
    tripPagination.startCursor = prevCur;
    if (addedCount === 0) tripPagination.exhaustedPrev = true;
  } catch {
    showToast("Aiempien yhteyksien haku epäonnistui");
  } finally {
    if (seq === tripPagination.reqSeq) {
      tripPagination.loadingPrev = false;
      renderTripResults(state.tripResults);
      const newHeight = els.tripResultsList.scrollHeight;
      els.tripResultsList.scrollTop = oldTop + Math.max(0, newHeight - oldHeight);
    }
  }
}

function legBadgeClass(mode) {
  if (mode === "WALK") return " is-walk";
  if (mode === "TRAM") return " is-tram";
  if (mode === "RAIL") return " is-rail";
  return "";
}

function legColorHex(mode) {
  const isDark = state.effectiveTheme === "dark";
  if (mode === "TRAM") return isDark ? "#E0484E" : "#C81E25";
  if (mode === "RAIL") return isDark ? "#22C55E" : "#008A3E";
  return isDark ? "#5EA8E6" : "#0F4C81";
}

function formatTransferBadgeHtml(it) {
  if (!it.transfers || it.transfers.length === 0) return "";
  const worst =
    it.transfers.find((t) => t.status === "risk") ||
    it.transfers.find((t) => t.status === "tight") ||
    it.transfers[0];
  const cls = worst.status === "risk" ? "is-alert" : worst.status === "tight" ? "is-warn" : "is-live";
  const label =
    worst.status === "risk"
      ? `Vaihto vaarassa (${worst.gapMin} min)`
      : worst.status === "tight"
      ? `Tiukka vaihto ${worst.gapMin} min`
      : `Turvallinen vaihto ${worst.gapMin} min`;
  const delayHint = worst.delayedImpact ? " · viive vaikuttaa" : "";
  const countStr = it.transfers.length > 1 ? ` · ${it.transfers.length} vaihtoa` : "";
  return `<span class="status-badge ${cls}">${escapeHtml(label)}${delayHint}${countStr}</span>`;
}

function renderTripResults(itineraries) {
  if (!itineraries || itineraries.length === 0) {
    els.tripResultsList.innerHTML = `<div class="empty-state">
      Reittejä ei löytynyt tälle välille valittuna aikana.
    </div>`;
    return;
  }

  const headHtml = `<div class="trip-matrix-head" aria-hidden="true">
    <span>LÄHTÖ — PERILLÄ</span>
    <span class="trip-mh-transfer">VAIHTO</span>
    <span class="trip-mh-dur">KESTO</span>
  </div>`;

  const rowsHtml = itineraries
    .map((it, idx) => {
      const transfers = it.transfers || [];
      const worstTr =
        transfers.find((t) => t.status === "risk") ||
        transfers.find((t) => t.status === "tight") ||
        transfers[0] ||
        null;

      const anyDelay = it.legs.some((l) => l.startDelayMin >= 2 || l.endDelayMin >= 2);
      const maxDelay = Math.max(0, ...it.legs.map((l) => Math.max(l.startDelayMin || 0, l.endDelayMin || 0)));

      // Transfer column cell
      let trCellHtml = `<span class="trip-tr-cell is-direct">Suora</span>`;
      let rowToneCls = "";
      if (worstTr) {
        const extra = transfers.length > 1 ? ` ·${transfers.length}` : "";
        if (worstTr.status === "risk") {
          trCellHtml = `<span class="trip-tr-cell is-risk">MYÖH.</span>`;
          rowToneCls = " is-risk";
        } else if (worstTr.status === "tight") {
          trCellHtml = `<span class="trip-tr-cell is-tight">! ${worstTr.gapMin}m</span>`;
          rowToneCls = " is-tight";
        } else {
          trCellHtml = `<span class="trip-tr-cell is-ok">⇄ ${worstTr.gapMin}m${extra}</span>`;
        }
      }

      // Live / Delay status dot
      const rtDotCls =
        worstTr?.status === "risk"
          ? "is-alert"
          : anyDelay || worstTr?.status === "tight"
          ? "is-warn"
          : it.hasRealtime
          ? "is-live"
          : "";

      // Map transfer status by leg index so proportional bar shows dashed transfer connectors
      const trAfterLeg = new Map();
      for (const t of transfers) trAfterLeg.set(t.afterLegIndex, t);

      const timelineHtml = it.legs
        .map((l, legIdx) => {
          const weight = Math.max(2, l.durationMin || 1);
          let legHtml = "";
          if (l.mode === "WALK") {
            const walkTxt = l.durationMin >= 8 ? `Kävely ${l.durationMin}m` : `${l.durationMin}m`;
            legHtml = `<span class="trip-tleg is-walk" style="flex:${weight} 1 0%" title="Kävely ${l.durationMin} min (${formatDistance(l.distanceM)})">
              <span class="trip-tleg-label">${walkTxt}</span>
            </span>`;
          } else {
            const modeCls = l.mode === "TRAM" ? "is-tram" : l.mode === "RAIL" ? "is-rail" : "is-bus";
            const modePrefix = l.mode === "TRAM" ? "Ratikka " : l.mode === "RAIL" ? "" : "";
            const delaySuffix = l.startDelayMin >= 2 ? ` +${l.startDelayMin}m` : "";
            const text =
              weight >= 10
                ? `${modePrefix}${escapeHtml(l.routeShortName || l.mode)} · ${l.durationMin}m${delaySuffix}`
                : `${escapeHtml(l.routeShortName || l.mode)}${delaySuffix}`;
            legHtml = `<span class="trip-tleg ${modeCls}" style="flex:${weight} 1 0%" title="${escapeHtml(l.routeShortName || l.mode)} · ${l.durationMin} min">
              <span class="trip-tleg-label">${text}</span>
            </span>`;
          }

          // Add crisp dashed connector when directly followed by a transfer
          const tr = trAfterLeg.get(legIdx);
          if (tr && tr.beforeLegIndex === legIdx + 1) {
            const cCls = tr.status === "risk" ? "is-risk" : tr.status === "tight" ? "is-tight" : "is-ok";
            return `${legHtml}<span class="trip-tconn ${cCls}" aria-hidden="true"></span>`;
          }
          return legHtml;
        })
        .join("");

      // Bottom stop summary line
      const transitLegs = it.legs.filter((l) => l.mode !== "WALK");
      let footText = "Kävelyreitti";
      let footCls = "";
      if (worstTr && worstTr.status === "risk") {
        footText = `Vaihto vaarassa (${worstTr.gapMin} min) pysäkillä ${worstTr.stopName}`;
        footCls = " is-alert";
      } else if (worstTr && worstTr.status === "tight") {
        footText = `Tiukka vaihto (${worstTr.gapMin} min) pysäkillä ${worstTr.stopName}`;
        footCls = " is-warn";
      } else if (transitLegs.length > 0) {
        const stopNames = [transitLegs[0].from.name];
        for (const tl of transitLegs) {
          if (tl.to.name && stopNames[stopNames.length - 1] !== tl.to.name) {
            stopNames.push(tl.to.name);
          }
        }
        footText = stopNames.join(" → ") + (maxDelay >= 2 ? ` · +${maxDelay}m myöh.` : "");
      }

      const alertHtml =
        it.alertsCount > 0
          ? `<span class="trip-foot-alert" title="${it.alertsCount} liikennetiedotetta">${SVG_ICONS.alert}${it.alertsCount}</span>`
          : "";

      return `<button class="trip-matrix-row${rowToneCls}" data-it-idx="${idx}" type="button">
        <div class="trip-matrix-top">
          <div class="trip-matrix-times">
            <span class="trip-rt-dot ${rtDotCls}" aria-hidden="true"></span>
            <span>${formatClockMs(it.startMs)} — ${formatClockMs(it.endMs)}</span>
          </div>
          ${trCellHtml}
          <div class="trip-matrix-dur">${it.durationMin} min</div>
        </div>
        <div class="trip-timeline-bar">${timelineHtml}</div>
        <div class="trip-matrix-foot">
          <span class="trip-foot-stops${footCls}">${escapeHtml(footText)}</span>
          <span class="trip-foot-right">${alertHtml}<span>${formatDistance(it.walkMeters)}</span></span>
        </div>
      </button>`;
    })
    .join("");

  const prevBarHtml =
    tripPagination.loadingPrev
      ? `<div class="trip-pager-status">Haetaan aiempia yhteyksiä…</div>`
      : tripPagination.hasPreviousPage && !tripPagination.exhaustedPrev
      ? `<button id="tripLoadPrevBtn" class="trip-pager-btn is-prev" type="button">↑ Aiemmat yhteydet</button>`
      : "";

  const nextBarHtml =
    tripPagination.loadingNext
      ? `<div class="trip-pager-status">Haetaan myöhempiä yhteyksiä…</div>`
      : tripPagination.hasNextPage && !tripPagination.exhaustedNext
      ? `<button id="tripLoadNextBtn" class="trip-pager-btn is-next" type="button">Näytä myöhemmät yhteydet ↓</button>`
      : `<div class="trip-pager-status is-done">Kaikki saatavilla olevat yhteydet näytetty (${itineraries.length})</div>`;

  els.tripResultsList.innerHTML = headHtml + prevBarHtml + rowsHtml + nextBarHtml;

  els.tripResultsList.querySelectorAll("[data-it-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const it = itineraries[parseInt(btn.dataset.itIdx, 10)];
      if (it) selectPlannedItinerary(it);
    });
  });

  document.getElementById("tripLoadPrevBtn")?.addEventListener("click", () => loadMoreTripResults("prev"));
  document.getElementById("tripLoadNextBtn")?.addEventListener("click", () => loadMoreTripResults("next"));
}

function clearTripMarkers() {
  while (tripMarkers.length > 0) tripMarkers.pop().remove();
}

function clearPlannedTrip() {
  state.activeTrip = null;
  state.tripCardOpen = false;
  clearTripMarkers();
  syncStatusPills();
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
    map.fitBounds(bounds, { padding: 56, maxZoom: 15.5, duration: prefersReducedMotion() ? 0 : 600 });
  }
}

function selectPlannedItinerary(itinerary) {
  closeMobileSheet();
  if (state.selectedRouteId) selectRoute(null, false);
  state.activeTrip = itinerary;
  drawActiveTripOnMap(itinerary, true);
  els.tripActiveText.textContent = `${formatClockMs(itinerary.startMs)} → ${formatClockMs(itinerary.endMs)} (${itinerary.durationMin} min)`;
  syncStatusPills();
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
  els.infoCardSubtitle.textContent = `${state.tripOrigin?.label || "Lähtö"} → ${state.tripDest?.label || "Määränpää"} · Kävely ${formatDistance(itinerary.walkMeters)}`;

  const transferByAfterIdx = new Map();
  for (const tr of itinerary.transfers || []) transferByAfterIdx.set(tr.afterLegIndex, tr);

  let stepsHtml = `<div class="trip-step-list">`;
  itinerary.legs.forEach((leg, i) => {
    const delayBadge =
      leg.startDelayMin >= 2
        ? ` <span class="status-badge is-warn">+${leg.startDelayMin} min</span>`
        : leg.realTime
        ? ` <span class="status-badge is-live">Ajallaan</span>`
        : "";

    if (leg.mode === "WALK") {
      stepsHtml += `<div class="trip-step-row">
        <span class="line-badge is-walk">${SVG_ICONS.walk}</span>
        <div class="trip-step-main">
          <div class="trip-step-title">Kävele ${formatDistance(leg.distanceM)} (${leg.durationMin} min)</div>
          <div class="trip-step-sub">→ ${escapeHtml(leg.to.name || "Määränpää")}</div>
        </div>
        <div class="trip-step-time">${formatClockMs(leg.startMs)}</div>
      </div>`;
    } else {
      const icon = leg.mode === "TRAM" ? SVG_ICONS.tram : leg.mode === "RAIL" ? SVG_ICONS.train : "";
      const canFocusRoute =
        leg.mode !== "RAIL" &&
        (state.routesById.has(leg.routeId) || state.routesByShortName.has(leg.routeShortName));
      const matchedRouteId =
        state.routesById.get(leg.routeId)?.id || state.routesByShortName.get(leg.routeShortName)?.id || "";
      const alertLine = leg.alerts.length
        ? `<div class="trip-step-alert">${SVG_ICONS.alert} ${escapeHtml(leg.alerts[0])}</div>`
        : "";

      stepsHtml += `<div class="trip-step-row">
        <span class="line-badge${legBadgeClass(leg.mode)}">${icon}${escapeHtml(leg.routeShortName || leg.mode)}</span>
        <div class="trip-step-main">
          <div class="trip-step-title">${escapeHtml(leg.from.name)} → ${escapeHtml(leg.to.name)}</div>
          <div class="trip-step-sub">${leg.headsign ? `Suunta: ${escapeHtml(leg.headsign)} · ` : ""}${leg.durationMin} min${delayBadge}</div>
          ${alertLine}
          ${
            canFocusRoute
              ? `<button class="chip is-accent trip-step-live-btn" data-jump-route="${escapeHtml(matchedRouteId)}" type="button">Näytä linja ${escapeHtml(leg.routeShortName)} kartalla</button>`
              : ""
          }
        </div>
        <div class="trip-step-time">${formatClockMs(leg.startMs)}<span class="trip-step-time-end">${formatClockMs(leg.endMs)}</span></div>
      </div>`;
    }

    const tr = transferByAfterIdx.get(i);
    if (tr) {
      const delaySuffix = tr.delayedImpact ? " · myöhästyminen vaikuttaa" : "";
      const msg =
        tr.status === "risk"
          ? `Vaihto vaarassa pysäkillä ${tr.stopName} (${tr.gapMin} min)${delaySuffix}`
          : tr.status === "tight"
          ? `Tiukka vaihto ${tr.gapMin} min → Linja ${tr.nextRoute}${delaySuffix}`
          : `Turvallinen vaihto ${tr.gapMin} min pysäkillä ${tr.stopName} → Linja ${tr.nextRoute}`;
      stepsHtml += `<div class="trip-transfer-row ${tr.status}">
        <span>${escapeHtml(msg)}</span>
        <span>${tr.realtime ? "Reaaliaikainen" : "Aikataulu"}</span>
      </div>`;
    }
  });
  stepsHtml += `</div>`;

  els.infoCardBody.innerHTML = `
    ${stepsHtml}
    <div class="card-actions-row">
      <button id="refreshTripLiveBtn" class="btn-primary" type="button" title="Päivitä reaaliaikaiset vaihdot">${SVG_ICONS.refresh}<span>Päivitä ajat</span></button>
      <button id="openTripAgainBtn" class="btn-secondary" type="button">Vaihda reittiä</button>
      <button id="clearTripCardBtn" class="btn-secondary" type="button">Sulje</button>
    </div>
  `;

  els.infoCardBody.querySelectorAll("[data-jump-route]").forEach((btn) => {
    btn.addEventListener("click", () => selectRoute(btn.dataset.jumpRoute, true));
  });
  document.getElementById("refreshTripLiveBtn")?.addEventListener("click", refreshActiveTripLive);
  document.getElementById("openTripAgainBtn")?.addEventListener("click", () => switchPanelTab("trip", true));
  document.getElementById("clearTripCardBtn")?.addEventListener("click", () => {
    clearPlannedTrip();
    closeInfoCard();
  });

  showInfoCard();
}

async function refreshActiveTripLive() {
  if (!state.tripOrigin || !state.tripDest) return;
  showToast("Päivitetään vaihtoaikoja…");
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
      els.tripActiveText.textContent = `${formatClockMs(best.startMs)} → ${formatClockMs(best.endMs)} (${best.durationMin} min)`;
      openTripCard(best);
      if (best.worstTransferStatus === "risk") {
        showToast("Vaihto on tiukka myöhästymisen vuoksi — tarkista ehdotettu yhteys", 4500);
      } else {
        showToast("Ajat ja vaihdot päivitetty");
      }
    }
  } catch {
    showToast("Päivitys ei onnistunut juuri nyt");
  }
}

// ============================================================================
// Layered Escape Stack & Browser Back Handler (Closes ONLY Topmost Layer!)
// ============================================================================

function closeTopmostLayer() {
  if (!els.boardOverlay.classList.contains("hidden")) {
    closeBoardMode();
    return true;
  }
  if (!els.goOverlay.classList.contains("hidden")) {
    closeGoMode();
    return true;
  }
  if (!els.placeModal.classList.contains("hidden")) {
    closePlaceModal();
    return true;
  }
  if (!els.stopModal.classList.contains("hidden")) {
    closeStopModal();
    return true;
  }
  if (!els.cityModal.classList.contains("hidden")) {
    closeCityModal();
    return true;
  }
  if (!els.menuOverlay.classList.contains("hidden")) {
    closeMenu();
    return true;
  }
  if (!els.infoCard.classList.contains("hidden")) {
    closeInfoCard();
    return true;
  }
  if (state.mobileSheetOpen) {
    closeMobileSheet();
    return true;
  }
  if (voxel3d?.active) {
    stop3DTracking(true);
    return true;
  }
  return false;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeTopmostLayer();
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (els.stopModal.classList.contains("hidden")) openStopModal();
    else closeStopModal();
    return;
  }
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    els.stopModal.classList.contains("hidden") &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
  ) {
    e.preventDefault();
    openStopModal();
  }
});

window.addEventListener("popstate", () => {
  if (suppressNextPopState) {
    suppressNextPopState = false;
    return;
  }
  if (closeTopmostLayer()) return;

  const parsed = parseAppHash(window.location.hash);
  if (!parsed && state.selectedRouteId) {
    selectRoute(null, false, null, false);
  }
});

// ============================================================================
// Event Listeners Wiring
// ============================================================================

// Desktop Tabs
document.querySelectorAll("[data-panel-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchPanelTab(btn.dataset.panelTab, false));
});

// Mobile 3-Tab Bottom Dock
document.querySelectorAll("[data-dock-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.dockTab;
    if (state.mobileSheetOpen && state.activeTab === tab) {
      closeMobileSheet();
    } else {
      switchPanelTab(tab, true);
    }
  });
});

els.closeSidePanelBtn.addEventListener("click", closeMobileSheet);
els.sheetBackdrop.addEventListener("click", closeMobileSheet);

// Header / Chrome Actions
els.brandBtn.addEventListener("click", () => {
  stopFollowingBus();
  if (state.selectedRouteId) selectRoute(null);
  else map.flyTo({ center: state.currentCity.center, zoom: state.currentCity.zoom, duration: prefersReducedMotion() ? 0 : 550 });
});

els.cityPickerBtn.addEventListener("click", openCityModal);
els.mobileCityBtn.addEventListener("click", openCityModal);
els.closeCityModalBtn.addEventListener("click", closeCityModal);
els.cityModal.addEventListener("click", (e) => {
  if (e.target === els.cityModal) closeCityModal();
});

els.menuBtn.addEventListener("click", openMenu);
els.mobileMenuBtn.addEventListener("click", openMenu);
els.closeMenuBtn.addEventListener("click", closeMenu);
els.menuOverlay.addEventListener("click", (e) => {
  if (e.target === els.menuOverlay) closeMenu();
});
els.toggleTrainsBtn.addEventListener("click", () => setShowTrains(!state.showTrains));
els.drawerAlertsBtn.addEventListener("click", () => {
  closeMenu();
  openAlertsView();
});
els.drawerCityBtn.addEventListener("click", () => {
  closeMenu();
  openCityModal();
});

document.querySelectorAll(".theme-seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice, true));
});

// Universal Omni-Bar Search Overlay
els.stopSearchBtn.addEventListener("click", openStopModal);
els.mobileSearchBtn.addEventListener("click", openStopModal);
els.closeStopModalBtn.addEventListener("click", closeStopModal);
els.stopModal.addEventListener("click", (e) => {
  if (e.target === els.stopModal) closeStopModal();
});
els.stopSearchInput.addEventListener("input", (e) => handleOmniInput(e.target.value));
els.omniClearBtn?.addEventListener("click", () => {
  els.stopSearchInput.value = "";
  handleOmniInput("");
  els.stopSearchInput.focus();
});
els.stopSearchInput.addEventListener("keydown", (e) => {
  const items = els.stopList.querySelectorAll("[data-omni-primary]");
  if (!items.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    omniState.activeIndex = (omniState.activeIndex + 1) % items.length;
    syncOmniActiveHighlight();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    omniState.activeIndex = omniState.activeIndex <= 0 ? items.length - 1 : omniState.activeIndex - 1;
    syncOmniActiveHighlight();
  } else if (e.key === "Enter") {
    e.preventDefault();
    const target = items[omniState.activeIndex >= 0 ? omniState.activeIndex : 0];
    if (target) target.click();
  }
});

// Route List Tab
els.routeSearchInput.addEventListener("input", (e) => renderRouteList(e.target.value));
els.onlyActiveRoutesBtn.addEventListener("click", () => {
  state.onlyActiveRoutes = !state.onlyActiveRoutes;
  renderRouteList(els.routeSearchInput.value);
});

// Route Direction Bar
els.directionToggleBtn.addEventListener("click", cycleDirection);
els.clearRouteBtn.addEventListener("click", () => selectRoute(null));
els.routeAlertStrip.addEventListener("click", () =>
  openAlertsView(state.selectedRouteDetails?.shortName || null)
);

// Status Pills
els.alertsPillBtn.addEventListener("click", () => openAlertsView());
els.stopFollowBtn.addEventListener("click", stopFollowingBus);

// 3D Voxel Tracking Controls
voxel3dEls.exitBtn?.addEventListener("click", () => stop3DTracking(true));
voxel3dEls.svBtn?.addEventListener("click", () => {
  if (voxel3d?.active) window.open(voxel3d.getStreetViewUrl(), "_blank", "noopener");
});
document.querySelectorAll("[data-v3d-cam]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!voxel3d?.active) return;
    voxel3d.setCamMode(btn.dataset.v3dCam);
    sync3dHud();
  });
});
els.cancelAlarmBtn.addEventListener("click", () => {
  cancelActiveAlarm();
  showToast("Muistutus peruttu");
});
els.citySuggestAcceptBtn.addEventListener("click", () => {
  if (state.suggestedCityId) switchCity(state.suggestedCityId, true);
});
els.citySuggestDismissBtn.addEventListener("click", () => {
  state.dismissedCitySuggest = true;
  syncStatusPills();
});
els.reopenTripCardBtn.addEventListener("click", () => {
  if (state.activeTrip) openTripCard(state.activeTrip);
});
els.clearTripBtn.addEventListener("click", () => {
  clearPlannedTrip();
  if (state.tripCardOpen) closeInfoCard();
  showToast("Reitti suljettu");
});

// Info Card Header Actions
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
  showToast(added ? "Pysäkki lisätty suosikkeihin" : "Pysäkki poistettu suosikeista");
});

// Saved Route Places Modal
els.closePlaceModalBtn.addEventListener("click", closePlaceModal);
els.placeModal.addEventListener("click", (e) => {
  if (e.target === els.placeModal) closePlaceModal();
});
els.placeAddressInput.addEventListener("input", (e) => {
  clearTimeout(placeSearchTimer);
  const val = e.target.value;
  placeSearchTimer = setTimeout(() => geocodeAddressQuery(val), 300);
});
els.placeUseGpsBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showToast("Selaimesi ei tue paikannusta");
    return;
  }
  els.placeUseGpsLabel.textContent = "Paikannetaan…";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      els.placeUseGpsLabel.textContent = "Käytä nykyistä sijaintia";
      addPlaceToCurrentRoute({
        label: els.placeLabelInput.value.trim() || "Oma sijainti",
        address: `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`,
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
      });
    },
    () => {
      els.placeUseGpsLabel.textContent = "Käytä nykyistä sijaintia";
      showToast("Sijaintia ei saatu — salli paikannus selaimessa");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

// Matkatila & Wallboard
els.closeGoBtn.addEventListener("click", closeGoMode);
els.goWakeLockBtn.addEventListener("click", () => setWakeLock(!state.wakeLock));
els.goShareBtn.addEventListener("click", () => {
  const v = state.goVehicleId ? state.vehicles.get(state.goVehicleId) : null;
  if (v) shareVehicleLive(v);
});
els.closeBoardBtn.addEventListener("click", closeBoardMode);

// Map FABs
els.locateBtn.addEventListener("click", () => locateUser(true));
els.toggleStopsBtn.addEventListener("click", () => {
  state.showAllStops = !state.showAllStops;
  els.toggleStopsBtn.classList.toggle("active", state.showAllStops);
  els.toggleStopsBtn.setAttribute("aria-pressed", String(state.showAllStops));
  if (state.showAllStops && !state.selectedRouteId && map.getZoom() < 13.8) {
    showToast("Lähennä karttaa nähdäksesi pysäkit");
  }
  updateAllStopsSource();
});

// Trip Planner Controls
els.tripSearchBtn.addEventListener("click", runTripSearch);
els.tripResultsList.addEventListener(
  "scroll",
  () => {
    if (!tripPagination.hasNextPage || tripPagination.loadingNext || tripPagination.exhaustedNext) return;
    const el = els.tripResultsList;
    if (el.scrollHeight > el.clientHeight + 20 && el.scrollTop + el.clientHeight >= el.scrollHeight - 160) {
      loadMoreTripResults("next");
    }
  },
  { passive: true }
);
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
        label: "Nykyinen sijainti",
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

function syncTripDateTimeToNow() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  els.tripDateInput.value = `${yyyy}-${mm}-${dd}`;
  els.tripTimeInput.value = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function setTripMode(mode) {
  state.tripMode = mode || "now";
  if (els.tripModeSelect && els.tripModeSelect.value !== state.tripMode) {
    els.tripModeSelect.value = state.tripMode;
  }
  if (state.tripMode === "now") {
    syncTripDateTimeToNow();
  }
}

els.tripModeSelect?.addEventListener("change", () => {
  setTripMode(els.tripModeSelect.value || "now");
});

[els.tripDateInput, els.tripTimeInput].forEach((inputEl) => {
  if (!inputEl) return;
  inputEl.addEventListener("change", () => {
    if (state.tripMode === "now") setTripMode("depart");
  });
});

// Prevent accidental iOS Safari pinch-zoom on white UI chrome (allow zooming ONLY inside #map!)
document.addEventListener(
  "gesturestart",
  (e) => {
    if (!e.target?.closest?.("#map")) e.preventDefault();
  },
  { passive: false }
);
document.addEventListener(
  "touchmove",
  (e) => {
    if (e.touches && e.touches.length > 1 && !e.target?.closest?.("#map")) {
      e.preventDefault();
    }
  },
  { passive: false }
);

// ============================================================================
// Bootstrap
// ============================================================================

async function init() {
  applyTheme(state.themeChoice, false);
  updateLiveBadge();
  syncDynamicLayoutMetrics();
  connectDirectMqtt();

  try {
    const res = await fetch("./data/cities.json");
    if (res.ok) {
      const meta = await res.json();
      if (meta.cities && meta.cities.length > 0) {
        // Merge metadata cleanly while preserving clean authorityName & placeholders
        state.cities = meta.cities.map((mc) => {
          const def = DEFAULT_CITIES.find((d) => d.id === mc.id);
          return def ? { ...def, ...mc, authorityName: def.authorityName } : mc;
        });
      }
      if (meta.generatedAt) {
        state.dataGeneratedAt = meta.generatedAt;
        const dt = new Date(meta.generatedAt);
        els.dataUpdatedText.textContent = `Aikataulut päivitetty ${dt.toLocaleDateString("fi-FI")}`;
      }
    }
  } catch {
    els.dataUpdatedText.textContent = "Aikataulut paikallisesta välimuistista";
  }

  const initialHashState = parseAppHash(window.location.hash);
  const targetCityId =
    (initialHashState?.cityId && state.cities.some((c) => c.id === initialHashState.cityId)
      ? initialHashState.cityId
      : null) || getSavedString("city", "lappeenranta");

  await switchCity(targetCityId, false, initialHashState);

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
