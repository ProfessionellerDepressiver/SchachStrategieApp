const CACHE_NAME = 'schachmaster-offline-dev';
const PRECACHE_ASSETS = ['/', '/index.html'];

// Beim Installieren sofort ALLE App-Dateien (HTML, CSS, JS, Lazy-Chunks, Icons) in den Offline-Cache laden
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

// Alte App-Caches aufräumen (Stockfish-Caches bleiben erhalten!)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(
            (k) =>
              (k.startsWith('schachmaster-offline-') ||
                k.startsWith('schachapp-offline-') ||
                k.startsWith('schach-strategie-offline-')) &&
              k !== CACHE_NAME
          )
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation (App-Start komplett ohne Internet): Cache-First + Hintergrund-Update + Fallback auf /index.html
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.match('/index.html').then((cachedHtml) => {
        const netPromise = fetch(event.request)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put('/index.html', copy));
            }
            return res;
          })
          .catch(() => cachedHtml);
        return cachedHtml || netPromise;
      })
    );
    return;
  }

  // Alle App-Assets (JS, CSS, SVG, Manifest): Cache-First + Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const netPromise = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || netPromise;
    })
  );
});
