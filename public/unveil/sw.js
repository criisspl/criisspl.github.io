// Service worker: keeps the whole app so that it opens fast and works offline. Photos never go through here.
// The build fills in the id and the list of files.
const CACHE = "unveil-5c32dda580";
const FILES = ["assets/barlow-latin-400-normal-qiz4-Cze.woff2","assets/barlow-latin-500-normal-BPAOfeC8.woff2","assets/barlow-latin-600-normal-DILqtrty.woff2","assets/barlow-semi-condensed-latin-700-normal-BpqDG8I9.woff2","assets/engine-B55rZzNF.wasm","assets/index-B4zfx-zt.js","assets/index-DpTvM5GZ.css","assets/worker-D10VbjG_.js"];
const BASE = new URL("./", self.location).pathname;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll(["", "manifest.webmanifest", "favicon.svg", ...FILES].map((f) => BASE + f))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n.startsWith("unveil-") && n !== CACHE).map((n) => caches.delete(n)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  // Pages: network first, to always get the latest version. The rest have a hash in their name: cache first.
  event.respondWith(
    request.mode === "navigate"
      ? fetch(request).catch(() => caches.match(BASE, { ignoreVary: true }))
      : caches.match(request, { ignoreVary: true }).then((hit) => hit ?? fetch(request))
  );
});
