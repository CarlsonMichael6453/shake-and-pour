/* Shaker Tap service worker: real offline support.
   - Page loads: network first, falling back to the cached app shell offline.
   - Drink photos, large and small: cache first (they never change once published).
   - Other static files (scripts, styles, icons, fonts): stale-while-revalidate,
     so repeat visits are instant and the app keeps working with no signal. */

const VERSION = "v4";
const SHELL_CACHE = `sp-shell-${VERSION}`;
// Photos never change once published, so this cache keeps its name across
// app updates and nobody has to download their photos again.
const IMAGE_CACHE = "sp-images-v2";
const SHELL_URLS = ["./", "./index.html", "./404.html", "./manifest.webmanifest", "./icons/favicon-32x32.png"];

// The app's script and style files have a different name in every build, so
// read them out of the page itself and save them at install time. Without
// this, someone who opens the app once and then loses signal gets a blank
// page, because the page is saved but the code that draws it is not.
async function precacheBundles(cache) {
  try {
    const response = await fetch("./index.html", { cache: "no-cache" });
    if (!response.ok) return;
    const html = await response.text();
    const urls = new Set();
    const pattern = /(?:src|href)="([^"]+\.(?:js|css))"/g;
    let match = pattern.exec(html);
    while (match) {
      const url = new URL(match[1], self.location.href);
      if (url.origin === self.location.origin) urls.add(url.href);
      match = pattern.exec(html);
    }
    await cache.addAll([...urls]);
  } catch {
    // Not fatal: these files are still saved the first time they load.
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_URLS).then(() => precacheBundles(cache)))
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

// Full photos and the small list photos alike.
function isDrinkPhoto(url) {
  return url.pathname.includes("/images/");
}

// The app's own front page, as opposed to a drink's page.
const APP_ROOT = new URL("./", self.location.href).pathname;

// Keeps the saved front page current for people who come in through a link
// to a drink and never open the front page itself.
function refreshShell() {
  fetch("./index.html", { cache: "no-cache" })
    .then((response) => {
      if (response.ok) caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", response));
    })
    .catch(() => {});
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
          // Only a good copy of the front page replaces the saved one. An
          // error page from the host must never become what people see
          // offline, and neither should one drink's page stand in for all.
          if (response.ok && (url.pathname === APP_ROOT || url.pathname === `${APP_ROOT}index.html`)) {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", copy));
          } else if (response.ok) {
            refreshShell();
          }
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
            if (response.ok) {
              const copy = response.clone();
              caches.open(IMAGE_CACHE).then((cache) => cache.put(request, copy));
            }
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
