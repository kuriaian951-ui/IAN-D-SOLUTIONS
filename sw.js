/* =========================================================
   Service worker: lets the site open with no internet.
   - Pages, styles, scripts and lessons are saved on the phone
     the first time it is opened online.
   - When online, the newest version is used. If the network is
     slow (over 3 seconds) or off, the saved copy is shown.
   - Change VERSION whenever you add files to SHELL below.
   ========================================================= */
const VERSION = "v1";
const APP_CACHE = `ian-app-${VERSION}`;
const FONT_CACHE = `ian-fonts-${VERSION}`;

// Keep this address the same as the Google Fonts link in index.html
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Kalam:wght@400;700&display=swap";

// "./" is the home page. (We avoid "index.html" because some hosts redirect it.)
const SHELL = [
  "./",
  "css/styles.css",
  "js/config.js",
  "js/lessons.js",
  "js/main.js",
  "js/pwa.js",
  "manifest.webmanifest",
  "assets/logo-mark.svg",
  "assets/logo.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP_CACHE);
    await cache.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })));
    await prefetchFonts().catch(() => {}); // fonts are a bonus; never block the install
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keep = [APP_CACHE, FONT_CACHE];
    for (const key of await caches.keys()) if (!keep.includes(key)) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    event.respondWith(networkFirst(event, req));
  } else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(staleWhileRevalidate(event, req));
  }
  // Anything else (WhatsApp links, form services) goes straight to the network.
});

// A redirected response cannot be handed to a page from the cache, so rebuild it.
async function clean(res) {
  if (!res.redirected) return res;
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
}

function networkFirst(event, req) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (res) => { if (!done) { done = true; resolve(res); } };
    const fromCache = async () =>
      (await caches.match(req, { ignoreSearch: true })) ||
      (req.mode === "navigate" ? await caches.match("./") : undefined);

    const timer = setTimeout(async () => {
      const cached = await fromCache();
      if (cached) finish(cached); // slow network: show the saved copy now
    }, 3000);

    const work = fetch(req)
      .then(async (res) => {
        clearTimeout(timer);
        if (res.ok) {
          const copy = await clean(res.clone());
          await (await caches.open(APP_CACHE)).put(req, copy);
        }
        finish(res);
      })
      .catch(async () => {
        clearTimeout(timer);
        finish((await fromCache()) || Response.error());
      });
    event.waitUntil(work);
  });
}

async function staleWhileRevalidate(event, req) {
  const cache = await caches.open(FONT_CACHE);
  const cached = await cache.match(req, { ignoreVary: true });
  const fresh = fetch(req)
    .then((res) => {
      if (res.ok || res.type === "opaque") cache.put(req, res.clone());
      return res;
    })
    .catch(() => undefined);
  if (cached) { event.waitUntil(fresh); return cached; }
  return (await fresh) || Response.error();
}

// Save the font stylesheet and font files during install so they work offline straight away.
async function prefetchFonts() {
  const cache = await caches.open(FONT_CACHE);
  const cssRes = await fetch(FONT_CSS, { mode: "cors" });
  if (!cssRes.ok) return;
  const css = await cssRes.clone().text();
  await cache.put(FONT_CSS, cssRes);
  const files = [...new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g) || [])];
  await Promise.all(files.map(async (f) => {
    const r = await fetch(f, { mode: "cors" });
    if (r.ok) await cache.put(f, r);
  }));
}
