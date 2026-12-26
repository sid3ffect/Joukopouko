const CACHE_NAME = "repa-pwa-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./gtfs-rt-decoder.js",
  "./schedule-engine.js",
  "./digitransit.js",
  "./voxel-3d.js",
  "./vendor/mqtt.min.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== "GET") {
    return;
  }

  // Always revalidate HTML/JS/CSS against server (bypasses GitHub Pages 10-min max-age)
  const isAppAsset =
    event.request.mode === "navigate" ||
    /\.(html|js|css|webmanifest)$/i.test(url.pathname) ||
    url.pathname.endsWith("/");

  event.respondWith(
    fetch(event.request, isAppAsset ? { cache: "no-cache" } : undefined)
      .then((res) => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
