/* Static offline support. Regenerate offline-manifest.js after editing site files. */
importScripts('./offline-manifest.js');
const CACHE = 'botw-mobility-' + OFFLINE_VERSION;
const ROOT = new URL('./', self.location.href);
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Atomic installation: an incomplete download never replaces a working cache.
    const requests=OFFLINE_FILES.map(path => new Request(new URL(path, ROOT), {cache:'reload'}));
    let next=0;
    // A tile pyramid has many small files. Bound background traffic so caching
    // neither floods the static host nor competes with the player's live view.
    async function download(){while(next<requests.length)await cache.add(requests[next++]);}
    await Promise.all(Array.from({length:4},download));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('botw-mobility-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  // Documents and scripts come from one installed release. This prevents a live
  // deployment mixing new data with an older interface, even on a slow connection.
  // Normal SW update checks install the next complete release in the background.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request, {ignoreSearch:true});
    if (cached) return cached;
    try { return await fetch(event.request); }
    catch (error) {
      if (event.request.mode === 'navigate') return await cache.match(new URL('index.html', ROOT));
      throw error;
    }
  })());
});
