// Network first, cached copy when there is no signal. Only the loader and the encrypted bundle are stored.
const CACHE = 'fc-m26-19576d38b6';
const SHELL = ['./', 'index.html', 'app.enc'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fc-m26-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    try { const res = await fetch(e.request); if (res.ok) c.put(e.request, res.clone()); return res; }
    catch (err) { const hit = await c.match(e.request, {ignoreSearch: true}); if (hit) return hit; throw err; }
  }));
});
