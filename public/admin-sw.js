// Brandsor Admin-Only Service Worker (scoped to /admin)
// Network-only by design: never caches private admin routes or /api/ responses.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Never cache API calls, non-GET requests, or admin navigations
  if (
    request.method !== "GET" ||
    url.pathname.startsWith("/api/") ||
    request.mode === "navigate"
  ) {
    event.respondWith(fetch(request));
    return;
  }

  // Pass everything else cleanly to the network
  event.respondWith(fetch(request));
});
