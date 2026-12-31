/* 2027 跨年：离线缓存（网络优先，网络太慢或断网时用缓存） */
const CACHE = 'newyear-2027-v13';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg',
  './fw-boom-0.txt', './fw-boom-1.txt', './fw-boom-2.txt', './fw-boom-3.txt', './fw-boom-4.txt'].concat(
  Array.from({ length: 12 }, (_, i) => './p-' + i + '.txt')
);

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('newyear-2027-') && k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith('/newyear-2027/')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    }).catch(() => null);
    const slow = new Promise((resolve) => setTimeout(() => resolve(null), 2500));
    const first = await Promise.race([net, slow]);
    if (first) return first;
    if (cached) return cached;
    const late = await net;
    if (late) return late;
    return new Response('离线中，请联网后再试', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
