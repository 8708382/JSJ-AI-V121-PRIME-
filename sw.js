const CACHE_NAME = 'jsj-ai-v51-cache';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/public/logo.svg',
  '/logo.svg',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[JSJ ServiceWorker] Pre-caching core assets');
      return cache.addAll(ASSETS_TO_CACHE).catch(err => {
        console.warn('[JSJ ServiceWorker] Direct pre-cache fetch skipped for some assets during install:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('[JSJ ServiceWorker] Cleared old cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // 1. Only handle GET requests; never touch POST/PUT/DELETE
  if (event.request.method !== 'GET') {
    return;
  }

  // 2. Never intercept API calls, streaming SSE, or dev server middleware
  const url = new URL(event.request.url);
  if (
    url.pathname.startsWith('/api') || 
    url.pathname.includes('/@') || 
    url.pathname.includes('event') || 
    url.pathname.includes('stream') ||
    url.searchParams.has('t')
  ) {
    return;
  }

  // 3. For navigation requests (loading index.html), ALWAYS use Network-First
  // This ensures newly built frontend bundles are never blocked by stale cache
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match('/') || caches.match('/index.html'))
    );
    return;
  }

  // 4. For static assets (images, icons, styles), Cache-First with background revalidation
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch((err) => {
        console.warn('[JSJ ServiceWorker] Asset fetch failed while offline:', err);
      });
    })
  );
});
