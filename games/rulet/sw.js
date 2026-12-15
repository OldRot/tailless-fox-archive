// Rulet Partisi PWA service worker (Bilardo vendor'lari paylasilir).
const CACHE = 'rulet-v1';
const ASSETS = [
  './', './index.html', './style.css', './game.js', './icon.svg',
  './manifest.webmanifest', './assets/revolver.glb',
  '../bilardo/vendor/three/three.module.js',
  '../bilardo/vendor/three/examples/jsm/loaders/GLTFLoader.js',
  '../bilardo/vendor/three/examples/jsm/utils/BufferGeometryUtils.js',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
