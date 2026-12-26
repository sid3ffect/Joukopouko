// On-demand 3D Voxel Vehicle & 3D Buildings controller for Repa MapLibre GL map.
// Dynamically imports Three.js ONLY when the user activates "3D-seuranta" (zero initial load cost!).
(function (root) {
  const THREE_CDN = "https://unpkg.com/three@0.169.0/build/three.module.js";
  const BUILDINGS_LAYER_ID = "repa-3d-buildings";
  const VEHICLE_LAYER_ID = "repa-3d-voxel-bus";

  let threePromise = null;
  function loadThree() {
    if (!threePromise) {
      threePromise = import(THREE_CDN);
    }
    return threePromise;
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
      opacity: isDark ? 0.5 : 0.28,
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
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.4, 7.5, 6), beamMat);
        cone.rotation.x = Math.PI / 2;
        cone.position.set(sx, 0.7, frontZ - 3.9);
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
      // Repa Fjord-Blue City Bus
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

      // Smoothed real-time GPS state
      this.curLon = 0;
      this.curLat = 0;
      this.targetLon = 0;
      this.targetLat = 0;
      this.curBearing = 0;
      this.targetBearing = 0;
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

    async start(v, isDark) {
      this.isDark = Boolean(isDark);
      this.THREE = await loadThree();
      this.active = true;
      this.camMode = "chase";
      this.vehicleId = v.vehicleId;
      this.mode = v.mode || "BUS";
      this.routeShortName = v.routeShortName || "?";
      this.speedKmh = v.speedKmh || 0;
      this.curLon = this.targetLon = v.lon;
      this.curLat = this.targetLat = v.lat;
      const b = typeof v.bearing === "number" ? v.bearing : 0;
      this.curBearing = this.targetBearing = this.smoothCamBearing = b;

      this.enableMap3DControls(true);
      this.attachLayers();

      const lead = offsetLngLat(this.curLon, this.curLat, this.smoothCamBearing, 20);
      this.map.easeTo({
        center: lead,
        zoom: 17.4,
        pitch: 65,
        bearing: this.smoothCamBearing,
        duration: 700,
      });

      this.lastTs = performance.now();
      this.startLoop();
    }

    updateVehicle(v) {
      if (!this.active || !v || v.vehicleId !== this.vehicleId) return;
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
      this.speedKmh = v.speedKmh || 0;
      if (v.mode !== this.mode || v.routeShortName !== this.routeShortName) {
        this.mode = v.mode || "BUS";
        this.routeShortName = v.routeShortName || "?";
        this.rebuildMesh();
      }
    }

    setCamMode(mode) {
      this.camMode = mode;
      if (this.active && (mode === "chase" || mode === "iso")) {
        const lead =
          mode === "chase"
            ? offsetLngLat(this.curLon, this.curLat, this.smoothCamBearing, 20)
            : [this.curLon, this.curLat];
        this.map.easeTo({
          center: lead,
          bearing: mode === "iso" ? (this.smoothCamBearing + 35) % 360 : this.smoothCamBearing,
          pitch: mode === "iso" ? 56 : 65,
          zoom: mode === "iso" ? 16.9 : 17.4,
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
        // Ignore handler differences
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

      // 1. Real 3D extruded buildings from OpenFreeMap openmaptiles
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
                "fill-extrusion-opacity": isDark ? 0.88 : 0.82,
              },
            },
            labelLayerId
          );
        } catch {
          // Ignore if style lacks building layer
        }
      }

      // 2. Three.js 3D Voxel Vehicle custom WebGL layer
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
            const bounce = self.speedKmh > 1 ? Math.sin(performance.now() * 0.018) * 0.06 : 0;
            self.meshObj.root.position.y = bounce;

            const merc = root.maplibregl.MercatorCoordinate.fromLngLat([self.curLon, self.curLat], 0);
            const s = merc.meterInMercatorCoordinateUnits() * 1.85;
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
        const dt = Math.min(0.1, (now - this.lastTs) / 1000);
        this.lastTs = now;

        // Smooth real-time GPS interpolation
        const posLerp = Math.min(1, dt * 3.2);
        this.curLon += (this.targetLon - this.curLon) * posLerp;
        this.curLat += (this.targetLat - this.curLat) * posLerp;
        this.curBearing = lerpAngle(this.curBearing, this.targetBearing, Math.min(1, dt * 4.5));
        this.smoothCamBearing = lerpAngle(this.smoothCamBearing, this.curBearing, Math.min(1, dt * 2.0));

        if (this.speedKmh > 0.5) {
          this.wheelAngle -= (this.speedKmh / 3.6) * dt * 0.9;
        }

        if (this.camMode === "chase") {
          const lead = offsetLngLat(this.curLon, this.curLat, this.smoothCamBearing, 20);
          this.map.jumpTo({
            center: lead,
            bearing: this.smoothCamBearing,
            pitch: 65,
            zoom: 17.4,
          });
        } else if (this.camMode === "iso") {
          this.map.jumpTo({
            center: [this.curLon, this.curLat],
            bearing: (this.smoothCamBearing + 35) % 360,
            pitch: 56,
            zoom: 16.9,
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
