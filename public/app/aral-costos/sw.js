self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    await caches.delete('aral-costos-suscriptoras-v1');
  })());
});

// Mantener el reemplazo activo y dejar que el navegador cargue las versiones desde la red.
