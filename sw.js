// Around the World service worker.
// App files: network first (updates arrive right away), cache when offline.
// Firebase SDK + fonts: cache first (they never change for a pinned version).
const CACHE = "our-atlas-v15";
const SHELL = ["./", "index.html", "lib.js", "countries.json", "world.json", "cities.json", "facts.json", "firebase-config.js", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
const CDN = ["www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html"))));
    return;
  }
  const cdn = CDN.includes(u.hostname) && (u.hostname !== "www.gstatic.com" || u.pathname.startsWith("/firebasejs/"));
  if (!cdn) return; // Firestore traffic goes straight to the network
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
});
