// ColourCraft Service Worker

const CACHE_NAME = "colourcraft-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./css/style.css",
    "./css/responsive.css",
    "./js/app.js",
    "./js/storage.js",
    "./js/ui.js"
];

// Install Service Worker and cache website files
self.addEventListener("install", function(event) {

    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

});

// Activate Service Worker
self.addEventListener("activate", function(event) {

    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );

});

// Serve cached files when offline
self.addEventListener("fetch", function(event) {

    event.respondWith(
        caches.match(event.request).then(function(cachedResponse) {

            return cachedResponse || fetch(event.request);

        })
    );

});