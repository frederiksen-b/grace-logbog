'use strict';

const scope = self.registration.scope;
const cachePrefix = 'grace-logbog:' + scope + ':';
const cacheName = cachePrefix + '20261228-89';
const documentUrl = new URL('index.html', scope).href;
const scopeUrl = new URL(scope), indexUrl = new URL(documentUrl);
const assets = ['index.html?v=20261228-89', 'webapp.js?v=20261228-89', 'trip-sync.mjs?v=20261228-89', 'grace-storage.js?v=20261228-89', 'sw.js?v=20261228-89', 'app.webmanifest', 'ikon-192.png', 'ikon-512.png']
  .map(path => new URL(path, scope).href);
const index = assets[0];

self.addEventListener('install', event => {
  const freshAssets = assets.map(url => new Request(url, {cache: 'reload'}));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(freshAssets)));
});

async function rememberPreviousVersion() {
  // Activation removes older caches. The first populated cache therefore belongs
  // to the active release, even if a later release was previously waiting.
  const older = (await caches.keys()).filter(key => key.startsWith(cachePrefix) && key !== cacheName);
  for (const key of older) {
    const previous = await caches.open(key);
    const response = await previous.match(documentUrl, {ignoreSearch:true});
    if (!response) continue;
    const html = await response.text();
    const version = html.match(/<span id="app-version">(\d+\.\d+\.\d+)<\/span>/)
      ?? html.match(/Logbog · (\d+\.\d+\.\d+)/);
    if (!version) return;
    const current = await caches.open(cacheName);
    await current.put(new URL('app-update-receipt', scope).href,
      new Response(JSON.stringify({from:version[1], at:Date.now()})));
    return;
  }
}

self.addEventListener('message', event => {
  if (event.data?.type !== 'GRACE_ACTIVATE_UPDATE') return;
  event.waitUntil((async () => {
    if (!event.data.confirmationStored) await rememberPreviousVersion().catch(() => {});
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const isStart = request.mode === 'navigate' && url.origin === scopeUrl.origin && (url.pathname === scopeUrl.pathname || url.pathname === indexUrl.pathname);
  if (!isStart && !assets.includes(url.href)) return;
  // Serve files from the same installed version. Weather requests go to their
  // providers and never enter the offline cache.
  event.respondWith(caches.open(cacheName).then(async cache =>
    (await cache.match(isStart ? index : request)) || fetch(request)));
});
