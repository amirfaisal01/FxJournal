'use strict';

// Cache only public, explicitly listed installation assets.
// Never cache the app's live HTML, Supabase requests, auth responses, signed
// screenshot URLs, or any other runtime requests.
const CACHE_PREFIX = 'fxjournal-pwa-' + self.registration.scope + '-';
const CACHE = CACHE_PREFIX + 'v2';
const BASE = self.registration.scope;
const OFFLINE = new URL('offline.html', BASE).href;
const STATIC = [
  OFFLINE,
  new URL('manifest.json', BASE).href,
  new URL('icons/icon-192.png', BASE).href,
  new URL('icons/icon-512.png', BASE).href,
  new URL('icons/icon-maskable-512.png', BASE).href,
  new URL('icons/apple-touch-icon.png', BASE).href
];
const APP_PATH = new URL(BASE).pathname;
const INDEX_PATH = new URL('index.html', BASE).pathname;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(STATIC.map(url => new Request(url, {
      cache: 'reload', credentials: 'omit'
    })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  // Do not intercept writes, cross-origin requests, or requests carrying auth.
  if (request.method !== 'GET' || url.origin !== self.location.origin ||
      request.headers.has('authorization') || request.headers.has('apikey')) return;

  // Always fetch the latest HTML from the network, including auth redirect URLs.
  // On a network failure show only a public, data-free offline message.
  if (request.mode === 'navigate' &&
      (url.pathname === APP_PATH || url.pathname === INDEX_PATH)) {
    event.respondWith(fetch(request, {cache: 'no-store'}).catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(OFFLINE)) || Response.error();
    }));
    return;
  }

  // No dynamic cache writes. Only exact, public static asset URLs are served.
  if (STATIC.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(url.href)) || fetch(request);
    })());
  }
});
