// Service Worker: macht die App offline-fähig.
// Bei jeder Änderung an der App VERSION erhöhen, damit Geräte das Update bekommen.
const VERSION = 'v2.3.0';
const CACHE = 'sprachen-' + VERSION;

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './config.js',
  './css/style.css',
  './js/app.js',
  './js/courses.js',
  './js/check.js',
  './js/content.js',
  './js/session.js',
  './js/speech.js',
  './js/store.js',
  './js/sync.js',
  './js/data/vocab.js',
  './js/data/grammar.js',
  './js/data/levels.js',
  './js/data/level-topics.js',
  './js/data/level-examples.js',
  './js/data/course-en.js',
  './js/data/course-es.js',
  './js/data/es/grammar.js',
  './js/data/es/vocab.js',
  './js/data/es/levels.js',
  './js/data/es/level-topics.js',
  './js/data/es/level-examples.js',
  './js/data/es/example-translations.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Supabase & CDN direkt übers Netz
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' && await cache.match('./index.html'));
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return new Response('Offline', { status: 503 });
    }
  })());
});
