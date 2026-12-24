// Service Worker for Progressive Web App
// Provides offline support and caching for Speed and Position app

const CACHE_NAME = 'speed-and-position-v2'

// Caches the page together with the scripts and styles it names. Their file
// names change with every build, so they are read from the page itself.
const precache = async () => {
  const page = await fetch('/', { cache: 'reload' })
  if (!page.ok) {
    throw new Error(`Could not fetch the page: ${page.status}`)
  }
  const html = await page.clone().text()
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(
    ([, url]) => url
  )

  const cache = await caches.open(CACHE_NAME)
  await cache.addAll(['/manifest.json', ...assets])
  await cache.put('/index.html', page.clone())
  await cache.put('/', page)
}

// Install event - if anything fails to cache, the install fails too, and the
// previous version stays active with its own cache intact
self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()))
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log('Service Worker: Clearing old cache', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        // Take control of all pages immediately
        return self.clients.claim()
      })
  )
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return
  }

  // Skip external requests (like map tiles)
  const url = new URL(event.request.url)
  if (url.origin !== self.location.origin) {
    return
  }

  event.respondWith(
    caches
      // Scripts are requested with an Origin header that precaching doesn't
      // send, so a `Vary: Origin` response would never match without this
      .match(event.request, { ignoreVary: true })
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response
        }

        // Clone the request
        const fetchRequest = event.request.clone()

        return fetch(fetchRequest).then((response) => {
          // Check if valid response
          if (
            !response ||
            response.status !== 200 ||
            response.type !== 'basic'
          ) {
            return response
          }

          // Clone the response
          const responseToCache = response.clone()

          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(event.request, responseToCache))
            .catch((err) => {
              console.error('Service Worker: Failed to cache response', err)
            })

          return response
        })
      })
      .catch(() => {
        // Return a custom offline page if available
        return caches.match('/index.html')
      })
  )
})
