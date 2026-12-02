// Retirar el modo sin conexión mientras se valida el acceso.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('costalia-v2.4-local');
    await self.registration.unregister();
    await self.clients.claim();
  })());
});
// No interceptar solicitudes ni almacenar contenido offline.
