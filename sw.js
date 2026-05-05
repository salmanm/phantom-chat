// Phantom PWA Service Worker
// Caches app shell for offline/installable use
// Does NOT cache any messages — those are session-only

const CACHE_NAME = 'phantom-v1';
const SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
];

// Install: cache app shell
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL))
  );
  self.skipWaiting();
});

// Activate: clear old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch: shell-first strategy
self.addEventListener('fetch', event => {
  // Only cache GET requests for the app shell
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Don't cache PeerJS CDN or any external resource (let them hit network)
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        // Cache valid same-origin responses
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Offline fallback → serve index.html
        return caches.match('/index.html');
      });
    })
  );
});
