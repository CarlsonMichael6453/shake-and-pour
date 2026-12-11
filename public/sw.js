/* Shake & Pour service worker: real offline support.
   - Page loads: network first, falling back to the cached app shell offline.
   - Drink photos: cache first (they never change once published).
   - Other static files (scripts, styles, icons, fonts): stale-while-revalidate,
     so repeat visits are instant and the app keeps working with no signal. */

const VERSION = "v2";
const SHELL_CACHE = `sp-shell-${VERSION}`;
const IMAGE_CACHE = `sp-images-${VERSION}`;
const SHELL_URLS = ["./", "./index.html", "./404.html", "./manifest.webmanifest", "./icons/favicon-32.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== SHELL_CACHE && key !== IMAGE_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isDrinkPhoto(url) {
  return url.pathname.includes("/images/drinks/");
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // App navigations: fresh page when online, cached shell when not.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html", { cacheName: SHELL_CACHE })),
    );
    return;
  }

  // Drink photos are immutable: serve from cache, fill it on first view.
  if (url.origin === self.location.origin && isDrinkPhoto(url)) {
    event.respondWith(
      caches.match(request, { cacheName: IMAGE_CACHE }).then(
        (cached) =>
          cached ??
          fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(IMAGE_CACHE).then((cache) => cache.put(request, copy));
            return response;
          }),
      ),
    );
    return;
  }

  // Everything else (bundles, styles, icons, web fonts): serve the cached
  // copy immediately and refresh it in the background.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok || response.type === "opaque") {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached ?? network;
    }),
  );
});
