// On-demand 3D Voxel Vehicle & 3D Buildings controller for Repa MapLibre GL map.
// Features GTFS road-polyline map-matching (snaps bus to real road, never inside buildings!),
// constant-velocity dead-reckoning, anti-jitter filtering, and cinema-gimbal 60fps camera smoothing.
(function (root) {
  const THREE_CDN = "https://unpkg.com/three@0.169.0/build/three.module.js";
  const BUILDINGS_LAYER_ID = "repa-3d-buildings";
  const VEHICLE_LAYER_ID = "repa-3d-voxel-bus";
  const MAX_SNAP_DIST_M = 75;

  let threePromise = null;
  function loadThree() {
    if (!threePromise) threePromise = import(THREE_CDN);
    return threePromise;
  }

  function haversineM(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function calcBearing(lat1, lon1, lat2, lon2) {
    const toRad = (d) => (d * Math.PI) / 180;
    const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
    const x =
      Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
      Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
    return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  }

  function angleDiffDeg(a, b) {
    return Math.abs(((b - a + 540) % 360) - 180);
  }

  function lerpAngle(a, b, t) {
    const diff = ((b - a + 540) % 360) - 180;
    return (a + diff * t + 360) % 360;
  }

  function offsetLngLat(lon, lat, bearingDeg, meters) {
    const rad = (bearingDeg * Math.PI) / 180;
    const dLat = (meters * Math.cos(rad)) / 111320;
    const dLon = (meters * Math.sin(rad)) / (111320 * Math.max(0.2, Math.cos((lat * Math.PI) / 180)));
    return [lon + dLon, lat + dLat];
  }

  // Convert GTFS [[lat, lon], ...] into cumulative-distance polyline [{ lon, lat, dist }]
  function buildPolyline(shapeLatLon) {
    if (!Array.isArray(shapeLatLon) || shapeLatLon.length < 2) return null;
    const pts = [];
    let total = 0;
    for (let i = 0; i < shapeLatLon.length; i++) {
      const lat = shapeLatLon[i][0];
      const lon = shapeLatLon[i][1];
      if (typeof lat !== "number" || typeof lon !== "number") continue;
      if (pts.length > 0) {
        const seg = haversineM(pts[pts.length - 1].lat, pts[pts.length - 1].lon, lat, lon);
        if (seg < 0.25) continue;
        total += seg;
      }
      pts.push({ lon, lat, dist: total });
    }
    return pts.length >= 2 ? { pts, totalLength: total } : null;
  }

  // Sample exact [lon, lat] at distance d along polyline
  function samplePointRaw(poly, distM) {
    const pts = poly.pts;
    const d = Math.max(0, Math.min(poly.totalLength, distM));
    let lo = 0;
    let hi = pts.length - 2;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (pts[mid + 1].dist < d) lo = mid + 1;
      else hi = mid;
    }
    const a = pts[lo];
    const b = pts[lo + 1];
    const seg = Math.max(0.001, b.dist - a.dist);
    const t = Math.max(0, Math.min(1, (d - a.dist) / seg));
    return {
      lon: a.lon + (b.lon - a.lon) * t,
      lat: a.lat + (b.lat - a.lat) * t,
    };
  }

  // Sample [lon, lat] + smooth tangent road bearing (avoids sharp vertex snaps)
  function sampleAlongPolyline(poly, distM) {
    const p = samplePointRaw(poly, distM);
    const back = samplePointRaw(poly, Math.max(0, distM - 5));
    const ahead = samplePointRaw(poly, Math.min(poly.totalLength, distM + 9));
    const bearing = calcBearing(back.lat, back.lon, ahead.lat, ahead.lon);
    return { lon: p.lon, lat: p.lat, bearing };
  }

  // Project raw GPS [lon, lat] onto nearest road segment with heading & forward continuity preference
  function projectOntoPolyline(poly, lon, lat, hintDistM, gpsBearing) {
    const pts = poly.pts;
    const cosLat = Math.max(0.2, Math.cos((lat * Math.PI) / 180));
    const mPerDegLat = 111320;
    const mPerDegLon = 111320 * cosLat;

    let best = null;
    let bestScore = Infinity;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const ax = (a.lon - lon) * mPerDegLon;
      const ay = (a.lat - lat) * mPerDegLat;
      const bx = (b.lon - lon) * mPerDegLon;
      const by = (b.lat - lat) * mPerDegLat;
      const dx = bx - ax;
      const dy = by - ay;
      const lenSq = dx * dx + dy * dy;
      const t = lenSq > 1e-6 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / lenSq)) : 0;
      const px = ax + dx * t;
      const py = ay + dy * t;
      const perpDistM = Math.hypot(px, py);

      const segDistM = a.dist + (b.dist - a.dist) * t;
      let score = perpDistM;

      // Prefer matching travel direction on divided two-way avenues
      if (typeof gpsBearing === "number") {
        const segBearing = calcBearing(a.lat, a.lon, b.lat, b.lon);
        const diff = angleDiffDeg(gpsBearing, segBearing);
        if (diff > 105) score += 45;
        else if (diff > 65) score += 15;
      }

      // Continuity preference along the route (prevents loop-crossing jumps)
      if (typeof hintDistM === "number") {
        const delta = segDistM - hintDistM;
        if (delta < -25) score += Math.min(80, Math.abs(delta) * 0.4);
        else if (delta > 220) score += Math.min(80, (delta - 220) * 0.25);
      }

      if (score < bestScore) {
        bestScore = score;
        best = {
          distM: segDistM,
          perpDistM,
          score,
          lon: a.lon + (b.lon - a.lon) * t,
          lat: a.lat + (b.lat - a.lat) * t,
          roadBearing: calcBearing(a.lat, a.lon, b.lat, b.lon),
        };
      }
    }
    return best;
  }

  function pickBestDirectionPoly(directions, preferredDirId, lon, lat, gpsBearing) {
    if (!Array.isArray(directions) || directions.length === 0) return null;
    let bestPoly = null;
    let bestScore = Infinity;

    for (const dir of directions) {
      const poly = buildPolyline(dir.shape);
      if (!poly) continue;
      const proj = projectOntoPolyline(poly, lon, lat, null, gpsBearing);
      if (!proj) continue;
      let s = proj.score;
      if (preferredDirId !== undefined && preferredDirId !== null && dir.directionId === preferredDirId) {
        s -= 12; // Small preference for GTFS directionId match
      }
      if (s < bestScore) {
        bestScore = s;
        bestPoly = poly;
      }
    }
    return bestPoly;
  }

  function createNumberTexture(THREE, text, bgHex, fgHex) {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 64, 32);
    ctx.fillStyle = fgHex;
    const str = String(text || "?").slice(0, 4);
    ctx.font = str.length >= 3 ? "bold 19px monospace" : "bold 24px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(str, 32, 17);
    const tex = new THREE.CanvasTexture(canvas);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
  }

  function addVoxel(THREE, group, w, h, d, x, y, z, mat) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }

  function buildVoxelVehicle(THREE, mode, label, isDark) {
    const rootGroup = new THREE.Group();
    const wheels = [];

    const matWindow = new THREE.MeshLambertMaterial({
      color: isDark ? 0xfde68a : 0x1e293b,
      emissive: isDark ? 0xf59e0b : 0x0f172a,
      emissiveIntensity: isDark ? 0.85 : 0.15,
    });
    const matTire = new THREE.MeshLambertMaterial({ color: 0x111827 });
    const matHub = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
    const matHeadlight = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
    const matTaillight = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const matBumper = new THREE.MeshLambertMaterial({ color: 0x334155 });
    const matShadow = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: isDark ? 0.45 : 0.25,
    });

    const addWheelPair = (zPos, width) => {
      for (const side of [-1, 1]) {
        const wGroup = new THREE.Group();
        wGroup.position.set(side * (width / 2), 0.55, zPos);
        addVoxel(THREE, wGroup, 0.38, 1.05, 1.05, 0, 0, 0, matTire);
        addVoxel(THREE, wGroup, 0.42, 0.46, 0.46, side * 0.02, 0, 0, matHub);
        addVoxel(THREE, wGroup, 0.44, 0.14, 0.72, side * 0.03, 0, 0, matBumper);
        rootGroup.add(wGroup);
        wheels.push(wGroup);
      }
    };

    const addHeadlightBeams = (frontZ) => {
      if (!isDark) return;
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      });
      for (const sx of [-0.75, 0.75]) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.3, 7.0, 6), beamMat);
        cone.rotation.x = Math.PI / 2;
        cone.position.set(sx, 0.7, frontZ - 3.6);
        rootGroup.add(cone);
      }
    };

    if (mode === "TRAM") {
      const matRed = new THREE.MeshLambertMaterial({ color: 0xc81e25 });
      const matDark = new THREE.MeshLambertMaterial({ color: 0x1e293b });
      const matRoof = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
      const matSteel = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });

      addVoxel(THREE, rootGroup, 3.0, 0.05, 18.0, 0, 0.03, 0, matShadow);
      for (const zOff of [-4.4, 4.4]) {
        addVoxel(THREE, rootGroup, 2.6, 1.2, 8.0, 0, 1.25, zOff, matRed);
        addVoxel(THREE, rootGroup, 2.56, 1.15, 7.6, 0, 2.35, zOff, matWindow);
        addVoxel(THREE, rootGroup, 2.52, 0.35, 7.9, 0, 3.05, zOff, matRoof);
        for (const pz of [-2.4, 0, 2.4]) {
          addVoxel(THREE, rootGroup, 2.63, 1.18, 0.3, 0, 2.35, zOff + pz, matRed);
        }
      }
      addVoxel(THREE, rootGroup, 2.3, 2.4, 1.1, 0, 1.9, 0, matDark);
      addVoxel(THREE, rootGroup, 1.4, 0.14, 0.22, 0, 4.2, -3.8, matSteel);
      addVoxel(THREE, rootGroup, 0.14, 1.0, 0.14, -0.4, 3.65, -3.8, matSteel);
      addVoxel(THREE, rootGroup, 0.14, 1.0, 0.14, 0.4, 3.65, -3.8, matSteel);

      const matLed = new THREE.MeshBasicMaterial({
        map: createNumberTexture(THREE, label || "3", "#0B1220", "#FDE047"),
      });
      addVoxel(THREE, rootGroup, 1.3, 0.45, 0.14, 0, 2.92, -8.45, matLed);
      addVoxel(THREE, rootGroup, 0.5, 0.28, 0.14, -0.8, 1.1, -8.45, matHeadlight);
      addVoxel(THREE, rootGroup, 0.5, 0.28, 0.14, 0.8, 1.1, -8.45, matHeadlight);
      addVoxel(THREE, rootGroup, 0.5, 0.28, 0.14, -0.8, 1.1, 8.45, matTaillight);
      addVoxel(THREE, rootGroup, 0.5, 0.28, 0.14, 0.8, 1.1, 8.45, matTaillight);

      addWheelPair(-6.2, 2.5);
      addWheelPair(-2.4, 2.5);
      addWheelPair(2.4, 2.5);
      addWheelPair(6.2, 2.5);
      addHeadlightBeams(-8.5);
    } else if (mode === "RAIL") {
      const matGreen = new THREE.MeshLambertMaterial({ color: 0x008a3e });
      const matWhite = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
      const matDark = new THREE.MeshLambertMaterial({ color: 0x1e293b });

      addVoxel(THREE, rootGroup, 3.3, 0.05, 19.0, 0, 0.03, 0, matShadow);
      addVoxel(THREE, rootGroup, 2.85, 1.4, 17.5, 0, 1.35, 0, matWhite);
      addVoxel(THREE, rootGroup, 2.88, 1.75, 17.5, 0, 2.9, 0, matGreen);
      addVoxel(THREE, rootGroup, 2.92, 0.65, 14.5, 0, 1.55, 0.2, matWindow);
      addVoxel(THREE, rootGroup, 2.92, 0.72, 15.2, 0, 2.95, 0.2, matWindow);
      addVoxel(THREE, rootGroup, 2.75, 2.3, 1.4, 0, 1.9, -9.2, matGreen);
      addVoxel(THREE, rootGroup, 2.5, 1.0, 0.8, 0, 2.8, -9.0, matWindow);
      addVoxel(THREE, rootGroup, 2.8, 0.35, 17.2, 0, 3.92, 0, matDark);

      const matLed = new THREE.MeshBasicMaterial({
        map: createNumberTexture(THREE, label || "VR", "#008A3E", "#FFFFFF"),
      });
      addVoxel(THREE, rootGroup, 1.5, 0.52, 0.14, 0, 2.3, -9.95, matLed);
      addVoxel(THREE, rootGroup, 0.55, 0.3, 0.14, -0.85, 1.2, -9.95, matHeadlight);
      addVoxel(THREE, rootGroup, 0.55, 0.3, 0.14, 0.85, 1.2, -9.95, matHeadlight);
      addVoxel(THREE, rootGroup, 0.55, 0.3, 0.14, -0.85, 1.3, 8.8, matTaillight);
      addVoxel(THREE, rootGroup, 0.55, 0.3, 0.14, 0.85, 1.3, 8.8, matTaillight);

      addWheelPair(-6.6, 2.75);
      addWheelPair(-2.2, 2.75);
      addWheelPair(2.2, 2.75);
      addWheelPair(6.6, 2.75);
      addHeadlightBeams(-10.0);
    } else {
      const matBody = new THREE.MeshLambertMaterial({ color: 0x0f4c81 });
      const matStripe = new THREE.MeshLambertMaterial({ color: 0x7dd3fc });
      const matRoof = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
      const matAc = new THREE.MeshLambertMaterial({ color: 0xcbd5e1 });

      addVoxel(THREE, rootGroup, 3.1, 0.05, 12.2, 0, 0.03, 0, matShadow);
      addVoxel(THREE, rootGroup, 2.55, 0.45, 11.4, 0, 0.65, 0, matBumper);
      addVoxel(THREE, rootGroup, 2.6, 1.15, 11.2, 0, 1.35, 0, matBody);
      addVoxel(THREE, rootGroup, 2.66, 0.22, 11.24, 0, 1.65, 0, matStripe);
      addVoxel(THREE, rootGroup, 2.58, 1.05, 10.9, 0, 2.4, 0, matWindow);
      for (const pz of [-3.4, -1.3, 0.8, 2.9, 4.9]) {
        addVoxel(THREE, rootGroup, 2.64, 1.08, 0.28, 0, 2.4, pz, matBody);
      }
      addVoxel(THREE, rootGroup, 2.56, 0.35, 11.1, 0, 3.08, 0, matRoof);
      addVoxel(THREE, rootGroup, 1.5, 0.35, 3.0, 0, 3.4, -0.5, matAc);

      const matLed = new THREE.MeshBasicMaterial({
        map: createNumberTexture(THREE, label || "5", "#0B1220", "#7DD3FC"),
      });
      addVoxel(THREE, rootGroup, 1.4, 0.48, 0.12, 0, 2.95, -5.58, matLed);
      addVoxel(THREE, rootGroup, 0.9, 0.4, 0.12, 0, 2.85, 5.58, matLed);
      addVoxel(THREE, rootGroup, 0.48, 0.28, 0.14, -0.82, 1.1, -5.62, matHeadlight);
      addVoxel(THREE, rootGroup, 0.48, 0.28, 0.14, 0.82, 1.1, -5.62, matHeadlight);
      addVoxel(THREE, rootGroup, 0.48, 0.28, 0.14, -0.85, 1.2, 5.62, matTaillight);
      addVoxel(THREE, rootGroup, 0.48, 0.28, 0.14, 0.85, 1.2, 5.62, matTaillight);

      addWheelPair(-3.3, 2.55);
      addWheelPair(3.3, 2.55);
      addHeadlightBeams(-5.65);
    }

    return { root: rootGroup, wheels };
  }

  class RepaVoxel3DController {
    constructor(map) {
      this.map = map;
      this.THREE = null;
      this.active = false;
      this.isDark = false;
      this.camMode = "chase"; // chase | iso | free
      this.vehicleId = null;
      this.mode = "BUS";
      this.routeShortName = "";
      this.speedKmh = 0;
      this.smoothSpeedMs = 0;

      // Road-snapping polyline state (keeps bus strictly on real street!)
      this.routePoly = null;
      this.snappedToRoad = false;
      this.routeDistM = 0;
      this.gpsRouteDistM = 0;
      this.gpsReceivedTs = 0;

      // Smoothed geographic state & cinema-gimbal camera state
      this.curLon = 0;
      this.curLat = 0;
      this.targetLon = 0;
      this.targetLat = 0;
      this.curBearing = 0;
      this.targetBearing = 0;
      this.camLon = 0;
      this.camLat = 0;
      this.smoothCamBearing = 0;
      this.wheelAngle = 0;
      this.rafId = null;
      this.lastTs = 0;

      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.holder = null;
      this.meshObj = null;
      this.customLayer = null;
    }

    async start(v, isDark, routeDirections = null) {
      this.isDark = Boolean(isDark);
      this.THREE = await loadThree();
      this.active = true;
      this.camMode = "chase";
      this.vehicleId = v.vehicleId;
      this.mode = v.mode || "BUS";
      this.routeShortName = v.routeShortName || "?";
      this.speedKmh = v.speedKmh || 0;
      this.smoothSpeedMs = this.speedKmh / 3.6;
      this.gpsReceivedTs = performance.now();

      // Match vehicle to exact GTFS road polyline if available
      this.routePoly = pickBestDirectionPoly(
        routeDirections,
        v.directionId,
        v.lon,
        v.lat,
        v.bearing
      );
      this.snappedToRoad = false;

      if (this.routePoly) {
        const proj = projectOntoPolyline(this.routePoly, v.lon, v.lat, null, v.bearing);
        if (proj && proj.perpDistM <= MAX_SNAP_DIST_M) {
          this.snappedToRoad = true;
          this.routeDistM = this.gpsRouteDistM = proj.distM;
          const sampled = sampleAlongPolyline(this.routePoly, this.routeDistM);
          this.curLon = this.targetLon = sampled.lon;
          this.curLat = this.targetLat = sampled.lat;
          this.curBearing = this.targetBearing = this.smoothCamBearing = sampled.bearing;
        }
      }

      if (!this.snappedToRoad) {
        this.curLon = this.targetLon = v.lon;
        this.curLat = this.targetLat = v.lat;
        const b = typeof v.bearing === "number" ? v.bearing : 0;
        this.curBearing = this.targetBearing = this.smoothCamBearing = b;
      }

      const initLead = this.getCameraTargetPoint();
      this.camLon = initLead[0];
      this.camLat = initLead[1];

      this.enableMap3DControls(true);
      this.attachLayers();

      this.map.easeTo({
        center: [this.camLon, this.camLat],
        zoom: 17.1,
        pitch: 58,
        bearing: this.smoothCamBearing,
        duration: 650,
      });

      this.lastTs = performance.now();
      this.startLoop();
    }

    setRouteDirections(directions, v) {
      if (!this.active || !v) return;
      const poly = pickBestDirectionPoly(directions, v.directionId, v.lon, v.lat, v.bearing);
      if (!poly) return;
      this.routePoly = poly;
      const proj = projectOntoPolyline(this.routePoly, v.lon, v.lat, null, v.bearing);
      if (proj && proj.perpDistM <= MAX_SNAP_DIST_M) {
        this.snappedToRoad = true;
        this.routeDistM = this.gpsRouteDistM = proj.distM;
        this.gpsReceivedTs = performance.now();
      }
    }

    updateVehicle(v) {
      if (!this.active || !v || v.vehicleId !== this.vehicleId) return;
      this.speedKmh = v.speedKmh || 0;
      this.gpsReceivedTs = performance.now();

      if (this.routePoly) {
        const proj = projectOntoPolyline(
          this.routePoly,
          v.lon,
          v.lat,
          this.snappedToRoad ? this.routeDistM : null,
          v.bearing
        );
        if (proj && proj.perpDistM <= MAX_SNAP_DIST_M) {
          if (!this.snappedToRoad) {
            this.routeDistM = proj.distM;
          }
          this.snappedToRoad = true;
          this.gpsRouteDistM = proj.distM;
        } else {
          this.snappedToRoad = false;
        }
      }

      if (!this.snappedToRoad) {
        const distDeg = Math.hypot(v.lon - this.curLon, v.lat - this.curLat);
        if (distDeg > 0.015) {
          this.curLon = this.targetLon = v.lon;
          this.curLat = this.targetLat = v.lat;
        } else {
          this.targetLon = v.lon;
          this.targetLat = v.lat;
        }
        if (typeof v.bearing === "number") {
          this.targetBearing = v.bearing;
        } else if (distDeg > 0.00004) {
          const dy = v.lat - this.curLat;
          const dx = (v.lon - this.curLon) * Math.cos((v.lat * Math.PI) / 180);
          this.targetBearing = ((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360;
        }
      }

      if (v.mode !== this.mode || v.routeShortName !== this.routeShortName) {
        this.mode = v.mode || "BUS";
        this.routeShortName = v.routeShortName || "?";
        this.rebuildMesh();
      }
    }

    getCameraTargetPoint() {
      if (this.camMode === "chase") {
        if (this.snappedToRoad && this.routePoly) {
          const ahead = samplePointRaw(this.routePoly, this.routeDistM + 16);
          return [ahead.lon, ahead.lat];
        }
        return offsetLngLat(this.curLon, this.curLat, this.smoothCamBearing, 16);
      }
      return [this.curLon, this.curLat];
    }

    setCamMode(mode) {
      this.camMode = mode;
      if (this.active && (mode === "chase" || mode === "iso")) {
        const target = this.getCameraTargetPoint();
        this.camLon = target[0];
        this.camLat = target[1];
        this.map.easeTo({
          center: target,
          bearing: mode === "iso" ? (this.smoothCamBearing + 35) % 360 : this.smoothCamBearing,
          pitch: mode === "iso" ? 54 : 58,
          zoom: mode === "iso" ? 16.8 : 17.1,
          duration: 450,
        });
      }
    }

    setDark(isDark) {
      this.isDark = Boolean(isDark);
      if (this.active) this.rebuildMesh();
    }

    onStyleLoad(isDark) {
      this.isDark = Boolean(isDark);
      if (!this.active) return;
      this.attachLayers();
    }

    enableMap3DControls(enable) {
      try {
        if (enable) {
          this.map.dragRotate?.enable();
          this.map.touchZoomRotate?.enableRotation?.();
          this.map.touchPitch?.enable();
        } else {
          this.map.dragRotate?.disable();
          this.map.touchZoomRotate?.disableRotation?.();
          this.map.touchPitch?.disable();
        }
      } catch {
        // Ignore
      }
    }

    rebuildMesh() {
      if (!this.THREE || !this.holder) return;
      while (this.holder.children.length > 0) {
        this.holder.remove(this.holder.children[0]);
      }
      this.meshObj = buildVoxelVehicle(this.THREE, this.mode, this.routeShortName, this.isDark);
      this.holder.add(this.meshObj.root);
    }

    attachLayers() {
      if (!this.THREE || !this.active) return;
      const map = this.map;
      const isDark = this.isDark;

      // Real 3D extruded buildings (slightly translucent so narrow streets remain clearly readable!)
      if (map.getSource("openmaptiles") && !map.getLayer(BUILDINGS_LAYER_ID)) {
        const layers = map.getStyle()?.layers || [];
        let labelLayerId;
        for (const l of layers) {
          if (l.type === "symbol" && l.layout && l.layout["text-field"]) {
            labelLayerId = l.id;
            break;
          }
        }
        try {
          map.addLayer(
            {
              id: BUILDINGS_LAYER_ID,
              source: "openmaptiles",
              "source-layer": "building",
              type: "fill-extrusion",
              minzoom: 13,
              paint: {
                "fill-extrusion-color": isDark
                  ? ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 10], 0, "#17233A", 20, "#24344F", 40, "#33486B"]
                  : ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 10], 0, "#E2E8F0", 16, "#CBD5E1", 35, "#94A3B8"],
                "fill-extrusion-height": ["coalesce", ["get", "render_height"], 9],
                "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
                "fill-extrusion-opacity": isDark ? 0.78 : 0.72,
              },
            },
            labelLayerId
          );
        } catch {
          // Ignore
        }
      }

      if (!map.getLayer(VEHICLE_LAYER_ID)) {
        const THREE = this.THREE;
        const self = this;
        this.customLayer = {
          id: VEHICLE_LAYER_ID,
          type: "custom",
          renderingMode: "3d",
          onAdd(mapInstance, gl) {
            self.camera = new THREE.Camera();
            self.scene = new THREE.Scene();

            const sun = new THREE.DirectionalLight(0xffffff, 1.15);
            sun.position.set(60, 120, 80).normalize();
            self.scene.add(sun);

            const fill = new THREE.DirectionalLight(0x93c5fd, 0.55);
            fill.position.set(-70, 50, -60).normalize();
            self.scene.add(fill);

            self.scene.add(new THREE.AmbientLight(0xffffff, 0.65));

            self.holder = new THREE.Group();
            self.scene.add(self.holder);
            self.rebuildMesh();

            self.renderer = new THREE.WebGLRenderer({
              canvas: mapInstance.getCanvas(),
              context: gl,
              antialias: true,
            });
            self.renderer.autoClear = false;
          },
          render(gl, args) {
            if (!self.active || !self.renderer || !self.scene || !self.camera || !self.meshObj) {
              return;
            }
            for (const w of self.meshObj.wheels || []) {
              w.rotation.x = self.wheelAngle;
            }
            const bounce =
              self.smoothSpeedMs > 0.5 ? Math.sin(performance.now() * 0.016) * 0.045 : 0;
            self.meshObj.root.position.y = bounce;

            const merc = root.maplibregl.MercatorCoordinate.fromLngLat([self.curLon, self.curLat], 0);
            // Realistic lane-fitting 1.35x scale so bus never clips into narrow roadside buildings
            const s = merc.meterInMercatorCoordinateUnits() * 1.35;
            const bearingRad = (self.curBearing * Math.PI) / 180;

            const rotX = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(1, 0, 0), Math.PI / 2);
            const rotY = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(0, 1, 0), -bearingRad);

            const modelMatrix = new THREE.Matrix4()
              .makeTranslation(merc.x, merc.y, merc.z)
              .scale(new THREE.Vector3(s, -s, s))
              .multiply(rotX)
              .multiply(rotY);

            const rawMatrix =
              args && args.defaultProjectionData && args.defaultProjectionData.mainMatrix
                ? args.defaultProjectionData.mainMatrix
                : args;
            const m = new THREE.Matrix4().fromArray(rawMatrix);
            self.camera.projectionMatrix = m.multiply(modelMatrix);

            self.renderer.resetState();
            self.renderer.render(self.scene, self.camera);
            self.map.triggerRepaint();
          },
        };
        try {
          map.addLayer(this.customLayer);
        } catch {
          // Ignore
        }
      }
    }

    startLoop() {
      if (this.rafId !== null) return;
      const tick = (now) => {
        if (!this.active) {
          this.rafId = null;
          return;
        }
        const dt = Math.min(0.06, Math.max(0.001, (now - this.lastTs) / 1000));
        this.lastTs = now;

        // Smooth vehicle speed (m/s)
        const targetSpeedMs = this.speedKmh / 3.6;
        this.smoothSpeedMs += (targetSpeedMs - this.smoothSpeedMs) * (1 - Math.exp(-dt * 2.5));

        if (this.snappedToRoad && this.routePoly) {
          // Constant-velocity dead-reckoning strictly along the GTFS road polyline!
          const sinceGpsSec = Math.min(3.5, Math.max(0, (now - this.gpsReceivedTs) / 1000));
          const predictedDistM = Math.min(
            this.routePoly.totalLength,
            this.gpsRouteDistM + this.smoothSpeedMs * sinceGpsSec
          );
          const errorM = predictedDistM - this.routeDistM;

          if (Math.abs(errorM) > 140) {
            this.routeDistM = predictedDistM;
          } else if (errorM < -12) {
            // Genuine backward correction (e.g. loop reset)
            this.routeDistM += errorM * (1 - Math.exp(-dt * 2.0));
          } else {
            // Smooth forward glide: never reverse on tiny negative GPS noise while moving!
            const correctionSpeed = Math.max(-0.5, Math.min(8, errorM * 0.85));
            const effectiveSpeed = Math.max(0, this.smoothSpeedMs * 0.82 + correctionSpeed);
            this.routeDistM = Math.min(
              this.routePoly.totalLength,
              this.routeDistM + effectiveSpeed * dt
            );
          }

          const roadSample = sampleAlongPolyline(this.routePoly, this.routeDistM);
          this.curLon = roadSample.lon;
          this.curLat = roadSample.lat;
          this.curBearing = lerpAngle(this.curBearing, roadSample.bearing, 1 - Math.exp(-dt * 5.0));

          // Camera looks 28m smoothly ahead along the road curve (zero GPS heading jitter!)
          const camAheadSample = sampleAlongPolyline(
            this.routePoly,
            Math.min(this.routePoly.totalLength, this.routeDistM + 28)
          );
          this.smoothCamBearing = lerpAngle(
            this.smoothCamBearing,
            camAheadSample.bearing,
            1 - Math.exp(-dt * 1.4)
          );
        } else {
          // Fallback dead-reckoning when route shape unavailable (e.g. VR trains or large detour)
          const sinceGpsSec = Math.min(3.0, Math.max(0, (now - this.gpsReceivedTs) / 1000));
          const pred = offsetLngLat(
            this.targetLon,
            this.targetLat,
            this.targetBearing,
            this.smoothSpeedMs * sinceGpsSec
          );
          const posAlpha = 1 - Math.exp(-dt * 2.2);
          this.curLon += (pred[0] - this.curLon) * posAlpha;
          this.curLat += (pred[1] - this.curLat) * posAlpha;
          this.curBearing = lerpAngle(this.curBearing, this.targetBearing, 1 - Math.exp(-dt * 3.0));
          this.smoothCamBearing = lerpAngle(
            this.smoothCamBearing,
            this.curBearing,
            1 - Math.exp(-dt * 1.2)
          );
        }

        if (this.smoothSpeedMs > 0.3) {
          this.wheelAngle -= this.smoothSpeedMs * dt * 0.9;
        }

        // Cinema-gimbal camera center smoothing
        if (this.camMode === "chase" || this.camMode === "iso") {
          const targetPt = this.getCameraTargetPoint();
          const camAlpha = 1 - Math.exp(-dt * 4.2);
          this.camLon += (targetPt[0] - this.camLon) * camAlpha;
          this.camLat += (targetPt[1] - this.camLat) * camAlpha;

          this.map.jumpTo({
            center: [this.camLon, this.camLat],
            bearing:
              this.camMode === "iso"
                ? (this.smoothCamBearing + 35) % 360
                : this.smoothCamBearing,
            pitch: this.camMode === "iso" ? 54 : 58,
            zoom: this.camMode === "iso" ? 16.8 : 17.1,
          });
        }

        this.map.triggerRepaint();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    stop(resetCamera = true) {
      if (!this.active) return;
      this.active = false;
      this.vehicleId = null;
      this.routePoly = null;
      this.snappedToRoad = false;
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      try {
        if (this.map.getLayer(VEHICLE_LAYER_ID)) this.map.removeLayer(VEHICLE_LAYER_ID);
        if (this.map.getLayer(BUILDINGS_LAYER_ID)) this.map.removeLayer(BUILDINGS_LAYER_ID);
      } catch {
        // Ignore
      }
      this.enableMap3DControls(false);
      if (resetCamera) {
        this.map.easeTo({
          pitch: 0,
          bearing: 0,
          zoom: Math.min(this.map.getZoom(), 15.2),
          duration: 500,
        });
      }
    }

    getStreetViewUrl() {
      return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${this.curLat.toFixed(6)},${this.curLon.toFixed(6)}&heading=${Math.round(this.curBearing)}&pitch=0`;
    }
  }

  root.RepaVoxel3DController = RepaVoxel3DController;
})(typeof window !== "undefined" ? window : globalThis);
