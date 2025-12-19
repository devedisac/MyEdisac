import { precacheAndRoute } from 'workbox-precaching'
import { StaleWhileRevalidate, NetworkFirst, CacheFirst } from 'workbox-strategies'
import { registerRoute, setCatchHandler } from 'workbox-routing'
import { CacheableResponsePlugin } from 'workbox-cacheable-response'
import { ExpirationPlugin } from 'workbox-expiration'

// Pré-cache des ressources
precacheAndRoute(self.__WB_MANIFEST)

// Cache des API en NetworkFirst
registerRoute(
  ({url}) => url.pathname.startsWith('/api/'),
  new NetworkFirst({
    cacheName: 'api-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200]
      }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 24 * 60 * 60
      })
    ]
  })
)

// Cache des ressources statiques
registerRoute(
  ({request}) => request.destination === 'style' || 
                  request.destination === 'script' ||
                  request.destination === 'image',
  new StaleWhileRevalidate({
    cacheName: 'static-resources'
  })
)

// Gestionnaire de fallback pour le mode hors ligne
setCatchHandler(({event}) => {
  switch (event.request.destination) {
    case 'document':
      return caches.match('/offline.html')
    default:
      return Response.error()
  }
})

// Synchronisation en arrière-plan
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData())
  }
})

async function syncData() {
  // Logique de synchronisation
  const requests = await getPendingRequests()
  for (const request of requests) {
    try {
      await fetch(request.url, request.options)
      await deleteRequest(request.id)
    } catch (error) {
      console.error('Sync failed:', error)
    }
  }
}