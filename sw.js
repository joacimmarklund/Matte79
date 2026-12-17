/* sw.js – gör kursen installerbar och användbar utan internet.
   Höj VERSION när du ändrat i kursens filer, så hämtar appen de nya filerna. */
var VERSION = 'matte79-v2';
var KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/';
var FILER = [
  './', 'index.html', 'kurs.html', 'lektion.html', 'prov.html', 'formler.html', 'ordlista.html', 'larare.html',
  'style.css', 'kurs.js', 'hjaltar.js', 'python.js', 'app.js',
  'data-m1.js', 'data-m2.js', 'data-m3.js', 'data-m4.js', 'data-m5.js', 'data-m6.js', 'data-m7.js',
  'manifest.json', 'ikon-192.png', 'ikon-512.png', 'ikon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png',
  KATEX + 'katex.min.css', KATEX + 'katex.min.js', KATEX + 'contrib/auto-render.min.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILER); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (nycklar) {
    return Promise.all(nycklar.filter(function (k) { return k.indexOf('matte79-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  // Externa filer med versionsnummer (KaTeX, typsnitt, Pyodide): cache först.
  if (url.origin !== location.origin) {
    if (url.hostname !== 'cdn.jsdelivr.net') return;
    e.respondWith(caches.open(VERSION).then(function (c) {
      return c.match(req).then(function (svar) {
        return svar || fetch(req).then(function (n) { if (n.ok) c.put(req, n.clone()); return n; });
      });
    }));
    return;
  }
  // Kursens egna filer: visa sparad version direkt och uppdatera i bakgrunden.
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (sparad) {
      var natet = fetch(req).then(function (n) {
        if (n.ok) c.put(new Request(url.origin + url.pathname), n.clone());
        return n;
      }).catch(function () { return sparad; });
      return sparad || natet;
    });
  }));
});
