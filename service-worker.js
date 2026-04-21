// ═══════════════════════════════════════════════════════════════════════════
// LUMEN — Service Worker (enables offline use)
// ═══════════════════════════════════════════════════════════════════════════
// When you update the app's content, bump the CACHE_VERSION number so that
// users get the new version instead of the cached old one.
// ═══════════════════════════════════════════════════════════════════════════

const CACHE_VERSION = 'lumen-v1';
const CACHE_FILES = [
  './',
  './index.html',
  './app.js',
  './contemplations.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap'
];

// Install: pre-cache core files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      return cache.addAll(CACHE_FILES).catch(err => {
        console.log('Some files could not be cached:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activate: clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_VERSION)
            .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch: try cache first, fall back to network
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // Cache new successful GET requests (including fonts)
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_VERSION).then((cache) => {
            cache.put(event.request, clone).catch(() => {});
          });
        }
        return response;
      }).catch(() => {
        // Offline and not cached — just fail quietly
        return new Response('', { status: 408 });
      });
    })
  );
});
