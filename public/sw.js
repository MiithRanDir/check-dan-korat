// SW จำเป็นสำหรับ installability — passthrough + cache หน้าเว็บไว้เปิด offline ครั้งถัดไป
const CACHE = "check-dan-v1";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/", "/icon-192.png"])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  // network-first, fallback cache — /api/dan ปล่อยให้ network เอง (มี error state บนหน้าแล้ว)
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (e.request.destination === "document") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((m) => m || Response.error()))
  );
});
