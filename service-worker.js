const CACHE_NAME = 'dehkade-app-v3'; // نسخه رو آوردیم روی 3
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png'
];

// نصب و ذخیره فایل‌ها در حافظه کش
self.addEventListener('install', event => {
    // پاک کردن کش‌های قبلی
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }
                })
            );
        }).then(() => {
            return caches.open(CACHE_NAME);
        }).then(cache => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
    self.skipWaiting(); // مجبور کردن سرویس ورکر به فعال شدن فوری
});

// فعال‌سازی
self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim());
});

// نمایش فایل‌ها از کش وقتی اینترنت قطع است
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                return response || fetch(event.request);
            })
    );
});
