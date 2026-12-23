const LAPPEENRANTA_CENTER = [61.0587, 28.1887];
const DEFAULT_ZOOM = 13;
const MQTT_WSS_URL = "wss://mqtt.digitransit.fi:443/";
const MQTT_TOPIC = "/gtfsrt/vp/Lappeenranta/#";
const STALE_VEHICLE_MS = 90 * 1000;

const scheduleEngine = new window.ScheduleEngine();

const state = {
  routes: [],
  routesById: new Map(),
  routeDetailsCache: new Map(),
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
  userPos: null,
  mqttConnected: false,
};

const els = {
  brandBtn: document.getElementById("brandBtn"),
  headerTitle: document.getElementById("headerTitle"),
  liveBadge: document.getElementById("liveBadge"),
  liveCount: document.getElementById("liveCount"),
  stopSearchBtn: document.getElementById("stopSearchBtn"),
  directionBar: document.getElementById("directionBar"),
  directionToggleBtn: document.getElementById("directionToggleBtn"),
  directionLabel: document.getElementById("directionLabel"),
  clearRouteBtn: document.getElementById("clearRouteBtn"),
  routeLiveStrip: document.getElementById("routeLiveStrip"),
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
  routeList: document.getElementById("routeList"),
  stopModal: document.getElementById("stopModal"),
  closeStopModalBtn: document.getElementById("closeStopModalBtn"),
  stopSearchInput: document.getElementById("stopSearchInput"),
  stopList: document.getElementById("stopList"),
  toast: document.getElementById("toast"),
};

// Leaflet Map Setup (OpenStreetMap — free, crisp, no API key)
const map = L.map("map", {
  center: LAPPEENRANTA_CENTER,
  zoom: DEFAULT_ZOOM,
  zoomControl: false,
  attributionControl: true,
});

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap | Live GPS: Digitransit / Waltti",
  maxZoom: 19,
}).addTo(map);

const routeShapesLayer = L.layerGroup().addTo(map);
const routeStopsLayer = L.layerGroup().addTo(map);
const allStopsLayer = L.layerGroup().addTo(map);
const busLayer = L.layerGroup().addTo(map);

const busMarkers = new Map();
let userMarker = null;
let stopRefreshTimer = null;
let toastTimer = null;
let renderScheduled = false;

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

function createBusIcon(v, isSelected, showHalo) {
  const num = escapeHtml(v.routeShortName || "?");
  const isWide = num.length >= 3;
  const bearingHtml =
    v.bearing !== null && v.bearing !== undefined
      ? `<div class="bus-heading-ring" style="transform: rotate(${v.bearing}deg)"><div class="bus-heading-arrow"></div></div>`
      : "";
  const haloHtml = showHalo ? `<div class="bus-gps-halo"></div>` : "";

  return L.divIcon({
    className: "bus-marker-icon",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    html: `<div class="bus-badge-wrap${isSelected ? " selected" : ""}">
      ${haloHtml}
      ${bearingHtml}
      <div class="bus-pill${isWide ? " wide" : ""}">${num}</div>
    </div>`,
  });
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

    let marker = busMarkers.get(v.vehicleId);
    if (!marker) {
      marker = L.marker([v.lat, v.lon], {
        icon: createBusIcon(v, isSelected, showHalo),
        zIndexOffset: isSelected ? 1000 : 500,
      });
      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        openBusCard(v.vehicleId);
      });
      marker.addTo(busLayer);
      busMarkers.set(v.vehicleId, marker);
    } else {
      marker.setLatLng([v.lat, v.lon]);
      marker.setIcon(createBusIcon(v, isSelected, showHalo));
      marker.setZIndexOffset(isSelected ? 1000 : 500);
    }
  }

  for (const [id, marker] of busMarkers.entries()) {
    if (!visibleIds.has(id)) {
      busLayer.removeLayer(marker);
      busMarkers.delete(id);
    }
  }

  // Update header live count
  if (state.mqttConnected) {
    els.liveCount.textContent = `${visibleIds.size} ajossa`;
  }

  // Update route live strip if a route is selected
  if (state.selectedRouteId) {
    renderRouteLiveStrip(visibleList);
  }

  // Keep map centered on followed bus in live GPS follow mode
  if (state.followingVehicleId) {
    const followed = state.vehicles.get(state.followingVehicleId);
    if (followed) {
      map.panTo([followed.lat, followed.lon], { animate: true, duration: 0.7 });
    }
  }

  // Refresh open bus card live info
  if (state.selectedVehicleId) {
    const cur = state.vehicles.get(state.selectedVehicleId);
    if (cur) renderBusCardContent(cur);
  }

  // If route modal is open, keep live bus counts fresh
  if (!els.routeModal.classList.contains("hidden")) {
    renderRouteList(els.routeSearchInput.value);
  }
}

function renderRouteLiveStrip(vehiclesOnRoute) {
  if (!state.selectedRouteId) {
    els.routeLiveStrip.innerHTML = "";
    return;
  }

  if (!state.mqttConnected && vehiclesOnRoute.length === 0) {
    els.routeLiveStrip.innerHTML = `<span class="live-bus-empty">Yhdistetään reaaliaikaiseen GPS-seurantaan…</span>`;
    return;
  }

  if (vehiclesOnRoute.length === 0) {
    els.routeLiveStrip.innerHTML = `<span class="live-bus-empty">Ei busseja juuri nyt ajossa — näet reitin ja pysäkit kartalla</span>`;
    return;
  }

  vehiclesOnRoute.sort((a, b) => (a.headsign || "").localeCompare(b.headsign || "", "fi"));
  els.routeLiveStrip.innerHTML = vehiclesOnRoute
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

  els.routeLiveStrip.querySelectorAll(".live-bus-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const vid = btn.dataset.vid;
      focusAndFollowBus(vid);
    });
  });
}

function focusAndFollowBus(vehicleId) {
  const v = state.vehicles.get(vehicleId);
  if (!v) return;
  state.followingVehicleId = vehicleId;
  els.followBannerText.textContent = `GPS-seuranta: Linja ${v.routeShortName}${v.headsign ? " → " + v.headsign : ""}`;
  els.followBanner.classList.remove("hidden");
  map.setView([v.lat, v.lon], Math.max(map.getZoom(), 15), { animate: true });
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

// Render selected route polylines and pink stop dots
function renderSelectedRouteOverlay() {
  routeShapesLayer.clearLayers();
  routeStopsLayer.clearLayers();

  const details = state.selectedRouteDetails;
  if (!details) {
    els.directionBar.classList.add("hidden");
    els.headerTitle.textContent = "Kaikki linjat";
    renderAllStopsIfZoomed();
    return [];
  }

  els.headerTitle.textContent = `Linja ${details.shortName}`;
  els.directionBar.classList.remove("hidden");

  const dirs = details.directions || [];
  let activeDirs = dirs;
  if (state.selectedDirection !== "all") {
    activeDirs = dirs.filter((d) => d.directionId === state.selectedDirection);
    if (activeDirs.length === 0) activeDirs = dirs;
  }

  if (state.selectedDirection === "all") {
    els.directionLabel.textContent = `${details.longName || `Linja ${details.shortName}`} (molemmat suunnat)`;
  } else if (activeDirs[0]) {
    els.directionLabel.textContent = activeDirs[0].label || activeDirs[0].headsign;
  }

  const allCoords = [];
  const addedStops = new Set();

  for (const dir of activeDirs) {
    if (dir.shape && dir.shape.length > 1) {
      const isSecondary = state.selectedDirection === "all" && dir.directionId === 1;
      L.polyline(dir.shape, {
        color: isSecondary ? "#9d174d" : "#E6007E",
        weight: isSecondary ? 4 : 5,
        opacity: isSecondary ? 0.6 : 0.88,
        lineJoin: "round",
      }).addTo(routeShapesLayer);
      for (const pt of dir.shape) allCoords.push(pt);
    }

    for (const s of dir.stops || []) {
      if (addedStops.has(s.id)) continue;
      addedStops.add(s.id);
      const circle = L.circleMarker([s.lat, s.lon], {
        radius: 6.5,
        fillColor: "#E6007E",
        color: "#ffffff",
        weight: 2,
        fillOpacity: 0.95,
      });
      circle.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        openStopCard(s.id);
      });
      circle.bindTooltip(s.name, { direction: "top", offset: [0, -6] });
      circle.addTo(routeStopsLayer);
    }
  }

  allStopsLayer.clearLayers();
  return allCoords;
}

function renderAllStopsIfZoomed() {
  allStopsLayer.clearLayers();
  if (state.selectedRouteId || !state.showAllStops) return;
  if (map.getZoom() < 14) return;

  const bounds = map.getBounds().pad(0.15);
  let rendered = 0;
  for (const s of state.stops) {
    if (!bounds.contains([s.lat, s.lon])) continue;
    const isSelected = state.selectedStopId === s.id;
    const marker = L.circleMarker([s.lat, s.lon], {
      radius: isSelected ? 7.5 : 5,
      fillColor: isSelected ? "#111318" : "#E6007E",
      color: "#ffffff",
      weight: 1.8,
      fillOpacity: 0.9,
    });
    marker.on("click", (e) => {
      L.DomEvent.stopPropagation(e);
      openStopCard(s.id);
    });
    marker.bindTooltip(s.name, { direction: "top", offset: [0, -5] });
    marker.addTo(allStopsLayer);
    if (++rendered > 220) break;
  }
}

map.on("moveend zoomend", renderAllStopsIfZoomed);
map.on("dragstart", () => {
  if (state.followingVehicleId) stopFollowingBus();
});
map.on("click", () => closeInfoCard());

// Select Route — immediately shows ALL live GPS buses on that line (both directions!)
async function selectRoute(routeId, fitBounds = true) {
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
    let details = state.routeDetailsCache.get(routeId);
    if (!details) {
      const routeMeta = state.routesById.get(routeId);
      const fileKey = routeMeta?.fileKey || safeRouteFileName(routeId);
      const res = await fetch(`./data/routes/${fileKey}.json`);
      if (!res.ok) throw new Error("Linjan haku epäonnistui");
      details = await res.json();
      state.routeDetailsCache.set(routeId, details);
    }

    state.selectedRouteId = details.id;
    state.selectedRouteDetails = details;
    // Default to "all" so ALL live GPS buses on this line appear immediately!
    state.selectedDirection = "all";
    history.replaceState(null, "", `#linja=${encodeURIComponent(details.id)}`);

    const coords = renderSelectedRouteOverlay();
    renderVehicles();

    // Include live buses on this line in map bounds so they're always clearly visible
    const liveOnRoute = getVisibleRouteVehicles();
    if (fitBounds) {
      const pts = [...coords];
      for (const b of liveOnRoute) pts.push([b.lat, b.lon]);
      if (liveOnRoute.length === 1 && pts.length > 1) {
        // Frame route nicely while keeping live bus clearly visible
        map.fitBounds(L.latLngBounds(pts), { padding: [48, 48], maxZoom: 15 });
      } else if (pts.length > 1) {
        map.fitBounds(L.latLngBounds(pts), { padding: [48, 48], maxZoom: 15 });
      } else if (liveOnRoute.length > 0) {
        map.setView([liveOnRoute[0].lat, liveOnRoute[0].lon], 14, { animate: true });
      }
    }
  } catch (err) {
    showToast("Linjan tietoja ei voitu ladata");
  }
}

function cycleDirection() {
  const dirs = state.selectedRouteDetails?.directions || [];
  if (dirs.length < 2) return;
  if (state.selectedDirection === "all") {
    state.selectedDirection = dirs[0].directionId;
  } else if (state.selectedDirection === dirs[0].directionId) {
    state.selectedDirection = dirs[1].directionId;
  } else {
    state.selectedDirection = "all";
  }
  renderSelectedRouteOverlay();
  renderVehicles();
}

// Stop Departures Card (100% client-side via ScheduleEngine + live GPS delay!)
async function openStopCard(stopId) {
  stopFollowingBus();
  state.selectedVehicleId = null;
  state.selectedStopId = stopId;
  renderVehicles();
  renderAllStopsIfZoomed();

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
  const ok = await scheduleEngine.ensureLoaded("./data/schedules.json");
  if (state.selectedStopId !== stopId) return;

  if (!ok) {
    els.infoCardBody.innerHTML = `<div class="dep-empty">Aikataulujen lataus epäonnistui.</div>`;
    return;
  }

  const data = scheduleEngine.getStopDepartures(
    stopId,
    state.vehicles,
    state.routesById,
    state.stopsById,
    5
  );

  if (!data || !data.byRoute || data.byRoute.length === 0) {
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

      return `<div class="dep-row">
        <button class="route-circle-btn" data-route-id="${escapeHtml(grp.routeId)}" title="Näytä linja ${escapeHtml(grp.routeShortName)} kartalla">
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
  state.selectedStopId = null;
  state.selectedVehicleId = vehicleId;
  renderVehicles();

  const v = state.vehicles.get(vehicleId);
  if (!v) return;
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

  // Compute live schedule delay if schedule engine is loaded
  let delayMinutes = v.delayMinutes;
  if (scheduleEngine.loaded) {
    const dSec = scheduleEngine.estimateTripDelaySeconds(v, state.stopsById);
    delayMinutes = dSec !== null ? Math.round(dSec / 60) : null;
  }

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
    routeBtn.addEventListener("click", () => selectRoute(v.routeId, true));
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
    renderAllStopsIfZoomed();
  }
}

// Route Picker Modal (matches Jouko screenshot #3)
const BUS_SVG = `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
  <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/>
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

  const totalLive = state.vehicles.size;
  let html = "";

  if (!q) {
    html += `<button class="route-item${!state.selectedRouteId ? " active" : ""}" data-route-id="">
      <div class="route-bus-icon">${BUS_SVG}</div>
      <div class="route-item-text">
        <div class="route-item-num">Kaikki linjat</div>
        <div class="route-item-name">Näytä kaikki Lappeenrannan seudun bussit</div>
      </div>
      <span class="route-active-pill${totalLive === 0 ? " none" : ""}">${totalLive} ajossa</span>
    </button>`;
  }

  const filtered = state.routes.filter((r) => {
    if (!q) return true;
    return (
      r.shortName.toLowerCase().includes(q) ||
      (r.longName || "").toLowerCase().includes(q)
    );
  });

  for (const r of filtered) {
    const cnt = activeCounts.get(r.id) || 0;
    const isActive = state.selectedRouteId === r.id;
    html += `<button class="route-item${isActive ? " active" : ""}" data-route-id="${escapeHtml(r.id)}">
      <div class="route-bus-icon">${BUS_SVG}</div>
      <div class="route-item-text">
        <div class="route-item-num">${escapeHtml(r.shortName)}</div>
        <div class="route-item-name">${escapeHtml(r.longName || "Lappeenrannan joukkoliikenne")}</div>
      </div>
      <span class="route-active-pill${cnt === 0 ? " none" : ""}">${cnt > 0 ? `${cnt} ajossa` : "—"}</span>
    </button>`;
  }

  if (!filtered.length && q) {
    html = `<div class="dep-empty" style="padding:28px">Hakusanalla "${escapeHtml(query)}" ei löytynyt linjoja.</div>`;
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
    const centerLat = LAPPEENRANTA_CENTER[0];
    const centerLon = LAPPEENRANTA_CENTER[1];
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
        map.setView([stop.lat, stop.lon], 16, { animate: true });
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
      state.userPos = [latitude, longitude];
      if (!userMarker) {
        userMarker = L.marker(state.userPos, {
          icon: L.divIcon({
            className: "user-loc-wrap",
            iconSize: [16, 16],
            iconAnchor: [8, 8],
            html: `<div class="user-loc-dot"></div>`,
          }),
          interactive: false,
          zIndexOffset: 900,
        }).addTo(map);
      } else {
        userMarker.setLatLng(state.userPos);
      }
      map.setView(state.userPos, 15, { animate: true });
    },
    () => {
      els.locateBtn.classList.remove("active");
      showToast("Sijaintia ei saatu — salli paikannus selaimessa");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

// Direct Browser WebSocket MQTT Connection to Digitransit (100% Static — Zero Backend!)
function connectDirectMqtt() {
  const clientId = "jouko-pwa-" + Math.random().toString(16).slice(2, 10);
  const client = window.mqtt.connect(MQTT_WSS_URL, {
    clientId,
    clean: true,
    reconnectPeriod: 4000,
    connectTimeout: 15000,
  });

  client.on("connect", () => {
    state.mqttConnected = true;
    updateLiveBadge();
    client.subscribe(MQTT_TOPIC, { qos: 0 });
  });

  client.on("close", () => {
    state.mqttConnected = false;
    updateLiveBadge();
  });

  client.on("offline", () => {
    state.mqttConnected = false;
    updateLiveBadge();
  });

  client.on("message", (topic, payload) => {
    try {
      const feed = window.GtfsRtDecoder.decodeFeedMessage(payload);
      const parts = topic.split("/");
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

        const routeId = vp.trip?.routeId || topicRouteId || "";
        const tripId = vp.trip?.tripId || topicTripId || "";
        const routeMeta = state.routesById.get(routeId);
        const stopId = vp.stopId || topicStopId || null;
        const nextStop = stopId ? state.stopsById.get(stopId) : null;
        const speedMs = typeof vp.position.speed === "number" ? vp.position.speed : 0;

        const vehicleObj = {
          vehicleId,
          routeId,
          routeShortName: routeMeta?.shortName || topicShortName || routeId || "?",
          routeLongName: routeMeta?.longName || "",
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

  // Expire stale buses automatically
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
els.brandBtn.addEventListener("click", () => {
  stopFollowingBus();
  if (state.selectedRouteId) {
    selectRoute(null);
  } else {
    map.setView(LAPPEENRANTA_CENTER, DEFAULT_ZOOM, { animate: true });
  }
});
els.selectRouteBtn.addEventListener("click", openRouteModal);
els.closeRouteModalBtn.addEventListener("click", closeRouteModal);
els.routeSearchInput.addEventListener("input", (e) => renderRouteList(e.target.value));
els.directionToggleBtn.addEventListener("click", cycleDirection);
els.clearRouteBtn.addEventListener("click", () => selectRoute(null));
els.stopFollowBtn.addEventListener("click", stopFollowingBus);
els.closeInfoCardBtn.addEventListener("click", closeInfoCard);
els.stopSearchBtn.addEventListener("click", openStopModal);
els.closeStopModalBtn.addEventListener("click", closeStopModal);
els.stopSearchInput.addEventListener("input", (e) => renderStopList(e.target.value));
els.locateBtn.addEventListener("click", locateUser);

els.toggleStopsBtn.classList.add("active");
els.toggleStopsBtn.addEventListener("click", () => {
  state.showAllStops = !state.showAllStops;
  els.toggleStopsBtn.classList.toggle("active", state.showAllStops);
  if (state.showAllStops && !state.selectedRouteId && map.getZoom() < 14) {
    showToast("Lähennä karttaa nähdäksesi pysäkit");
  }
  renderAllStopsIfZoomed();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeRouteModal();
    closeStopModal();
    closeInfoCard();
  }
});

// Bootstrap
async function init() {
  // Start live GPS stream immediately!
  connectDirectMqtt();

  try {
    const [routesRes, stopsRes] = await Promise.all([
      fetch("./data/routes.json"),
      fetch("./data/stops.json"),
    ]);
    if (routesRes.ok) {
      const rData = await routesRes.json();
      state.routes = rData.routes || [];
      state.routesById = new Map(state.routes.map((r) => [r.id, r]));
    }
    if (stopsRes.ok) {
      const sData = await stopsRes.json();
      state.stops = sData.stops || [];
      state.stopsById = new Map(state.stops.map((s) => [s.id, s]));
      renderAllStopsIfZoomed();
    }

    // Load full schedules quietly in background for instant stop cards & delay estimates
    scheduleEngine.ensureLoaded("./data/schedules.json");

    // Restore route from URL hash if present (e.g. #linja=1)
    const m = /^#linja=(.+)$/.exec(window.location.hash);
    if (m) {
      selectRoute(decodeURIComponent(m[1]), true);
    }
  } catch {
    showToast("Reittitietojen lataus epäonnistui");
  }

  // Register PWA Service Worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

init();
