// Lets the site open with no internet. It tries the internet first, so
// people always get the newest version when they are online.
const CACHE = 'pretend-tap-v10';
const FILES = ['./', 'index.html', 'style.css', 'icon.svg', 'bob.svg', 'hero.svg', 'duck.svg', 'js/dom.js', 'js/sound.js', 'js/game.js', 'js/prize.js', 'js/draw.js', 'js/draw-more.js', 'js/draw-daily.js', 'js/draw-extra.js', 'js/lessons.js', 'js/wow.js', 'night.svg', 'js/store.js', 'js/player.js', 'js/maker.js', 'js/app.js', 'fonts/andika-latin-400-normal.woff2', 'fonts/andika-latin-700-normal.woff2'];

self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  // no-cache: ask if there is a newer file, so old and new files never mix.
  event.respondWith(fetch(event.request, { cache: 'no-cache' }).then((answer) => {
    if (answer.ok) {
      const copy = answer.clone();
      event.waitUntil(caches.open(CACHE).then((c) => c.put(event.request, copy)));
    }
    return answer;
  }).catch(() => caches.match(event.request)));
});
