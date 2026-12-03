// Service Worker: App-Huelle immer frisch, Uebungsbilder dauerhaft im Cache.
const APP = "training-app-v3";
const IMG = "training-img-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== APP && k !== IMG).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const url = new URL(r.url);
  const sameOrigin = url.origin === self.location.origin;

  // Uebungsbilder: zuerst aus dem Cache, sie aendern sich nicht.
  if (sameOrigin && url.pathname.includes("/img/")) {
    e.respondWith(
      caches.match(r).then(hit => hit || fetch(r).then(res => {
        if (res && res.status === 200) { const cp = res.clone(); caches.open(IMG).then(c => c.put(r, cp)); }
        return res;
      }))
    );
    return;
  }

  // Alles andere: zuerst aus dem Netz, offline aus dem Cache.
  e.respondWith(
    fetch(r).then(res => {
      if (res && res.status === 200 && (sameOrigin || url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com"))) {
        const cp = res.clone();
        caches.open(APP).then(c => c.put(r, cp));
      }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match("./index.html")))
  );
});
