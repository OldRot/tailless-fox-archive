/* TAILLESS FOX Archive — service worker (offline cache for the app shell) */
const CACHE = "tailless-fox-v33";
const CORE = [
  "./",
  "index.html",
  "assets/app.css",
  "assets/app.min.js",
  "assets/theme-init.js",
  "assets/favicon.svg",
  "assets/logo-tailed-fox.svg",
  "assets/logos/TF-000.svg",
  "assets/logos/TF-003.svg",
  "assets/logos/TF-004.svg",
  "assets/logos/TF-005.svg",
  "assets/logos/TF-006.svg",
  "assets/logos/TF-007.svg",
  "assets/logos/TF-011.svg",
  "assets/logos/TF-012.svg",
  "assets/logos/TF-013.svg",
  "projects.json",
  "profile.webp",
  "privacy.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // let fonts etc. go to network

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || caches.match("index.html"));
      return cached || network;
    })
  );
});
