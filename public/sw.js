self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("venueos-static-v1").then((cache) =>
      cache.addAll(["/", "/booking", "/track", "/manifest.json"]),
    ),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request)),
  );
});
