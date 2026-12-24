// 开车导航 —— 离线缓存外壳（网络优先，保证更新能及时拿到；断网用缓存）
const CACHE = 'drive-sim-web-v3';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './app-0.txt', './app-1.txt', './app-2.txt', './app-3.txt', './app-4.txt', './app-5.txt', './app-6.txt'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 网络优先：拿到新的就用新的并写回缓存；断网才用缓存
  e.respondWith(
    fetch(req).then((resp) => {
      if (resp && resp.ok) {
        const copy = resp.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return resp;
    }).catch(() => caches.match(req))
  );
});
