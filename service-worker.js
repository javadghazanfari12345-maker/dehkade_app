const CACHE_NAME = 'dehkade-cache-v12';
const urlsToCache = [
  './index.html',
  './dashboard.html',
  './login.html',
  './shop.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
