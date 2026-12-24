// Lets the app open without internet after the first visit.
// It always tries the website first and only falls back to its saved copy of the app's files.
// It never sees or stores your readings: those stay in the browser's own storage.
const CACHE = 'chills-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './icon-512-maskable.png'];
const fill = () => caches.open(CACHE).then((c) => c.addAll(FILES));
self.addEventListener('install', (e) => e.waitUntil(fill().then(() => self.skipWaiting())));
// Other apps can share this web address, so only delete this app's own old copies.
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('chills-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // If the saved copy has gone missing, save it again.
  if (req.mode === 'navigate') e.waitUntil(caches.has(CACHE).then((has) => (has ? null : fill())).catch(() => {}));
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.has(CACHE).then((has) => (has ? caches.open(CACHE).then((c) => c.put(req, copy)) : null)).catch(() => {})); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html'))));
});
