/* MamanBol — self-destroying service worker.
   Removes any previously cached (old) version so every visitor
   always gets the current site. No caching is performed. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.clients.claim();
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => { try { c.navigate(c.url); } catch (e) {} });
    } finally {
      await self.registration.unregister();
    }
  })());
});
