// Lets the site open with no internet. It tries the internet first, so
// people always get the newest version when they are online.
const CACHE = 'pretend-tap-v4';
const FILES = ['./', 'index.html', 'style.css', 'icon.svg', 'bob.svg', 'hero.svg', 'duck.svg', 'js/dom.js', 'js/sound.js', 'js/game.js', 'js/prize.js', 'js/draw.js', 'js/lessons.js', 'js/store.js', 'js/player.js', 'js/maker.js', 'js/app.js', 'fonts/andika-latin-400-normal.woff2', 'fonts/andika-latin-700-normal.woff2'];

self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(event.request).then((answer) => {
    if (answer.ok) {
      const copy = answer.clone();
      event.waitUntil(caches.open(CACHE).then((c) => c.put(event.request, copy)));
    }
    return answer;
  }).catch(() => caches.match(event.request)));
});
