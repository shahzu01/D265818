// Offline cache for the tracker page (map tiles need a connection).
const C = 'd265818-v3';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.webmanifest'].concat(['1','1A','1B','1C','1D','1E','1F','2','2A','3','3A','3B','4','5','5A','5B','6','7','7A','8','8A','9','9A','9B','9C','10','10A','10B','11','11A','11B','12','12A','12B','13','13A'].map(t => './types/T' + t + '.jpg'))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); if (r.ok && new URL(e.request.url).origin === location.origin) caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request)));
});
