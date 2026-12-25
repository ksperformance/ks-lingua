const C = 'ks-lingua-v25';
const FILES = ['./', './index.html', './manifest.webmanifest', './kurs-angielski-nie-gryzie.json', './kurs-rosyjski-cyrylica.json', './kurs-gruzinski-a1.json', './kurs-angielski-repetytorium-b2c1.json', './kurs-rosyjski-czyrko-1.json', './kurs-rosyjski-czyrko-2.json', './kurs-rosyjski-czyrko-3.json', './kurs-rosyjski-czyrko-4.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// sieć najpierw (żeby poprawki docierały od razu), pamięć podręczna jako zapas offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(C).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html')))
  );
});
