// Retire the legacy BGR PWA worker. Do not touch browser-local classroom data.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('bgr-pwa-')).map(key => caches.delete(key)));
    await self.registration.unregister();
  })());
});
// No fetch handler: requests use the normal network after the old worker retires.
