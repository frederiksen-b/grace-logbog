'use strict';

const scope = self.registration.scope;
const cachePrefix = 'grace-logbog:' + scope + ':';
const cacheName = cachePrefix + '20261226-6';
const assets = ['index.html', 'webapp.js?v=20261226-6', 'trip-sync.mjs?v=20261226-6', 'app.webmanifest', 'ikon-192.png', 'ikon-512.png']
  .map(path => new URL(path, scope).href);
const index = assets[0];

self.addEventListener('install', event => {
  const freshAssets = assets.map(url => new Request(url, {cache: 'reload'}));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(freshAssets)));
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
  const isStart = request.mode === 'navigate' && (url.href === scope || url.href === index);
  if (!isStart && !assets.includes(url.href)) return;
  // Serve files from the same installed version. Weather requests go to their
  // providers and never enter the offline cache.
  event.respondWith(caches.open(cacheName).then(async cache =>
    (await cache.match(isStart ? index : request)) || fetch(request)));
});
