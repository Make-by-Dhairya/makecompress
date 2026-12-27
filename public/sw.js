const CACHE = 'makecompress-v1';
const FILES = ['/', '/favicon.svg', '/icon-192.png', '/manifest.webmanifest',
  '/vendor/fflate.js', '/vendor/pdf-lib.min.js', '/vendor/libheif.mjs', '/vendor/wasm-feature-detect.js',
  '/vendor/webp/encode.js', '/vendor/webp/meta.js', '/vendor/webp/utils.js',
  '/vendor/webp/codec/enc/webp_enc.js', '/vendor/webp/codec/enc/webp_enc.wasm',
  '/vendor/webp/codec/enc/webp_enc_simd.js', '/vendor/webp/codec/enc/webp_enc_simd.wasm'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
// Network first, so a new deploy shows at once; cache only when offline.
// Firebase sign-in paths (/__/) are never cached.
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/__/')) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); }
    return res;
  }).catch(() => caches.match(r).then(hit => hit || (r.mode === 'navigate' ? caches.match('/') : Response.error()))));
});
