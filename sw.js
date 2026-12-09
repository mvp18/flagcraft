/* ==========================================================================
   FlagCraft — Progressive Web App Service Worker (Offline + Fast Updates)
   - Network-first for HTML/JS/CSS so GitHub Pages updates appear immediately
   - Cache-first for local icons & illustrations
   - Never intercepts Cloudflare Worker API calls
   ========================================================================== */

const CACHE_NAME = 'flagcraft-pwa-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './js/config.js',
  './js/sound.js',
  './js/data-flags.js',
  './js/lore-data.js',
  './js/insights.js',
  './js/trivia-engine.js',
  './js/tsne-data.js',
  './js/cluster-map.js',
  './js/flag-renderer.js',
  './js/auth.js',
  './js/telemetry.js',
  './js/app.js',
  './assets/fun-with-flags.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never cache Cloudflare Worker API calls or cross-origin requests
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/')) return;

  // Cache-first for static image assets
  if (/\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first with offline cache fallback for HTML, JS, CSS, manifest
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
