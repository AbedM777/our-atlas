// Around the World service worker — keeps the app and map data available offline.
const CACHE = "our-atlas-v4";
const SHELL = ["./", "index.html", "lib.js", "countries.json", "world.json", "cities.json", "firebase-config.js", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
const CDN = ["www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const own = u.origin === location.origin, cdn = CDN.includes(u.hostname) && (u.hostname !== "www.gstatic.com" || u.pathname.startsWith("/firebasejs/"));
  if (!own && !cdn) return; // Firestore & Auth traffic goes straight to the network
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: own});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
