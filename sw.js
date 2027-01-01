const CACHE_NAME = 'bear-system-v2';
const urlsToCache = [
  './',
  './index.html',
  './rocket.html',
  './logo.png'
];
const HOME = [new URL('./', self.location).pathname, new URL('./index.html', self.location).pathname];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache.map(u => new Request(u, { cache: 'reload' })));
      })
  );
});

// 只清掉舊版首頁快取，其他快取與使用者資料不動
self.addEventListener('activate', event => {
  event.waitUntil(caches.delete('bear-system-v1').then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  // 首頁：先抓最新版，沒網路才用快取
  if (event.request.mode === 'navigate' && HOME.includes(new URL(event.request.url).pathname)) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});
