// File này được tạo tự động từ tools/sw.template.js khi build. Không sửa trực tiếp.
const VERSION = '6aafd1ee881d', CACHE = 'emo-' + VERSION, FILES = ["./assets/index-CnQByIA0.css","./assets/index-D0c0Zwji.js","./content/content.json","./content/packs.json","./icons/apple-180.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest"]
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE)
  // Tải đủ mọi file thì mới coi là cài xong. Thiếu một file thì bản cũ vẫn chạy.
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))
  if (!self.registration.active) await self.skipWaiting()
})()))
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('emo-') && k !== CACHE) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting() })
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/packs/')) return
  e.respondWith((async () => {
    const hit = await caches.match(e.request.mode === 'navigate' ? './index.html' : e.request, { cacheName: CACHE, ignoreSearch: true })
    return hit ?? fetch(e.request)
  })())
})
