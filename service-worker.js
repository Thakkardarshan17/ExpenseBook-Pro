const CACHE_NAME = 'expensebook-pro-v1';
const ASSETS_TO_CACHE = [
  'index.html',
  'dashboard.html',
  'expenses.html',
  'income.html',
  'budget.html',
  'savings.html',
  'analytics.html',
  'reports.html',
  'calendar.html',
  'profile.html',
  'settings.html',
  'css/style.css',
  'css/dashboard.css',
  'js/app.js',
  'js/expense.js',
  'js/income.js',
  'js/analytics.js',
  'js/charts.js',
  'manifest.json'
];

// Install Event - cache assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Use no-cors for CDN assets if needed, but for local assets, cache normally
      return cache.addAll(ASSETS_TO_CACHE).catch(err => {
        console.warn("Service Worker cache.addAll warnings:", err);
      });
    })
  );
  self.skipWaiting();
});

// Activate Event - clear old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event - network-first fallback to cache
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Ignore API requests and third-party dependencies (like firebase/firestore socket/auth connections)
  const url = event.request.url;
  if (url.includes('firestore.googleapis.com') || url.includes('identitytoolkit') || url.includes('securetoken.googleapis.com')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Cache successful requests dynamically
        if (response && response.status === 200 && response.type === 'basic') {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // Return cached resource if network fails
        return caches.match(event.request);
      })
  );
});
