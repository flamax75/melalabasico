const prefix = 'metallab-' + self.registration.scope + '-'
const version = prefix + '2'
const files = [
  './', './index.html', './style.css', './geist.woff2',
  './metallab_logo_naranja.png', './manifest.webmanifest',
  './icon-180.png', './icon-192.png', './icon-512.png'
]

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version)
      .map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  event.respondWith((async () => {
    const cache = await caches.open(version)
    return await cache.match(request) || fetch(request)
  })())
})
