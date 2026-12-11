/* TezTekk PWA Service Worker — Çevrimdışı Atölye & Fabrika Modu */
const CACHE_NAME = 'teztekk-pwa-v1';
const PRECACHE_URLS = [
    './',
    './index.html',
    './temel-seviye.html',
    './orta-seviye.html',
    './ileri-seviye.html',
    './plc-lab.html',
    './pinout.html',
    './stream-deck.html',
    './rehber-sertifika.html',
    './araclar.html',
    './serial-lab.html',
    './manifest.json',
    './assets/teztekk-kit.css',
    './assets/teztekk-kit.js',
    './assets/logo-icon.png',
    './assets/logo.jpg'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(PRECACHE_URLS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    // Network-first for HTML pages so live updates land immediately, cache fallback offline
    if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
        event.respondWith(
            fetch(req)
                .then(res => {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(req, copy));
                    return res;
                })
                .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
        );
        return;
    }

    // Cache-first with background refresh for CSS/JS/images
    event.respondWith(
        caches.match(req).then(cached => {
            const netFetch = fetch(req).then(res => {
                if (res && res.status === 200) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(req, copy));
                }
                return res;
            }).catch(() => cached);
            return cached || netFetch;
        })
    );
});
