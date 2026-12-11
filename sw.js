// Sayfa açılışlarını her zaman sunucudan alır (tarayıcıda kalmış eski yönlendirmeleri atlar).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.mode !== "navigate" || req.method !== "GET") return;
  e.respondWith(
    fetch(req.url, { cache: "no-store", credentials: "same-origin", redirect: "follow" })
      .catch(() => fetch(req))
  );
});
