/* אושר חסון | מאסטר NLP — service worker */
const CACHE = 'osher-hasson-v13';
const CORE = [
  '/Buda-/',
  '/Buda-/index.html',
  '/Buda-/manifest.json',
  '/Buda-/assets/logo.png',
  '/Buda-/mentor-leyazamim-tzeirim.html',
  '/Buda-/letzet-mimerutz-haachbarim.html',
  '/Buda-/pahad-lehathil-esek.html',
  '/Buda-/emunot-magbilot-kesef.html',
  '/Buda-/zugiyut-nlp.html',
  '/Buda-/letzet-mehaminus.html',
  '/Buda-/mentor-nlp-hadera.html',
  '/Buda-/livuy-ishi.html',
  '/Buda-/terms.html',
  '/Buda-/privacy.html',
  '/Buda-/accessibility.html',
  '/Buda-/harda-hevratit.html',
  '/Buda-/bitahon-atzmi-namuch.html',
  '/Buda-/lehathil-esek-mehabayit.html',
  '/Buda-/dahyanut.html',
  '/Buda-/pahad-mikishalon.html',
  '/Buda-/lehafsik-lidhot.html',
  '/Buda-/lama-mefahed-ma-yagidu.html',
  '/Buda-/letzet-mehaminus-bli-halvaa.html',
  '/Buda-/lehafsik-lahshov-al-haex.html',
  '/Buda-/lehathil-esek-bli-kesef.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => Promise.allSettled(CORE.map((u) => cache.add(u)))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
