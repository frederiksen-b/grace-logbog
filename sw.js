'use strict';

const scope = self.registration.scope;
const cachePrefix = 'grace-logbog:' + scope + ':';
const cacheName = cachePrefix + '20270102-008';
const documentUrl = new URL('index.html', scope).href;
const scopeUrl = new URL(scope), indexUrl = new URL(documentUrl);
const assets = ['index.html?v=20270102-008','release.json','webapp.js?v=20270102-008','trip-sync.mjs?v=20270102-008','grace-register-sync.mjs?v=20270102-008','grace-storage.js?v=20270102-008','grace-preferences.js?v=20270102-008','grace-ux.js?v=20270102-008','grace-map-data.js?v=20270102-008','grace-gpx.js?v=20270102-008','grace-local-work.js?v=20270102-008','grace-insights.js?v=20270102-008','grace-maintenance.js?v=20270102-008','grace-primary.js?v=20270102-008','sw.js?v=20270102-008','grace.css?v=20270102-008','vessel-identity.js?v=20270102-008','grace-core.js?v=20270102-008','grace-dmi.js?v=20270102-008','grace-ports.js?v=20270102-008','grace-annual-view.js?v=20270102-008','grace-port-view.js?v=20270102-008','grace-wind-charts.js?v=20270102-008','grace-app.js?v=20270102-008','grace-trim.js?v=20270102-008','grace-calendar.js?v=20270102-008','app.webmanifest','ikon-192.png','ikon-512.png','grace-photo-01621c587b1e.webp','grace-photo-0c1c198fedfe.webp','grace-photo-1ee74f907567.webp','grace-photo-1f15e5297d47.webp','grace-photo-200f6a116b91.webp','grace-photo-24dec9607aa5.webp','grace-photo-307290a8b5d0.webp','grace-photo-3bb6ebd7b1bf.webp','grace-photo-45dbbfdd715f.webp','grace-photo-4ea44d46cf2f.webp','grace-photo-54cc68a5fba6.webp','grace-photo-61c8c199babf.webp','grace-photo-84ebe8846428.webp','grace-photo-be184326fe34.webp','grace-photo-becff31305c4.webp','grace-photo-c2f91c1c59a8.webp','grace-photo-d2afd59bd228.webp','grace-photo-d5f266e76270.webp','grace-photo-e9a8efb0c49c.webp','grace-photo-f320c38870bc.webp']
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
  const registerDependency = url.href === new URL('grace-register-sync.mjs?v=20261228-100', scope).href
    ? assets.find(asset=>new URL(asset).pathname===url.pathname) : null;
  if (!isStart && !registerDependency && !assets.includes(url.href)) return;
  // Serve files from the same installed version. Weather requests go to their
  // providers and never enter the offline cache.
  event.respondWith(caches.open(cacheName).then(async cache =>
    (await cache.match(isStart ? index : registerDependency || request)) || fetch(registerDependency || request)));
});

self.addEventListener('notificationclick',event=>{
 if(!event.notification.tag?.startsWith('grace-wind-alert-'))return;
 event.notification.close();
 event.waitUntil((async()=>{const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});const active=windows.find(client=>client.url.startsWith(scope));if(active)return active.focus();return self.clients.openWindow(documentUrl);})());
});
