// Permite abrir la app sin señal: primero intenta la red; si no hay, usa la última copia.
const CACHE = 'app-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const propio = u.origin === self.location.origin;
  const fuente = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (!propio && !fuente) return;   // los datos del plan los maneja la app
  e.respondWith(
    fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const c = res.clone(); caches.open(CACHE).then(k => k.put(propio ? u.origin + u.pathname : r, c)); }
      return res;
    }).catch(() => caches.match(propio ? u.origin + u.pathname : r, { ignoreSearch: true }))
  );
});
