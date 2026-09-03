const CACHE = 'mydrop-v2';
const SHELL = ['/index.html', '/manifest.json'];

self.addEventListener('install', e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()))
);

self.addEventListener('activate', e =>
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
);

self.addEventListener('fetch', e => {
  // Don't intercept WebSocket or signaling calls
  if (e.request.url.includes('/health') || e.request.url.startsWith('ws')) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        // Cache fresh shell assets
        if (r.ok && SHELL.some(s => e.request.url.endsWith(s))) {
          const clone = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
