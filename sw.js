// Service Worker - sw.js
const CACHE_NAME = 'program-10-10-v1';

self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => new Response('Offline'))));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return clients.openWindow('./');
  }));
});

self.addEventListener('message', e => {
  if (!e.data) return;
  if (e.data.type === 'SHOW_NOTIFICATION') {
    const {title, body, tag, icon} = e.data;
    self.registration.showNotification(title, {
      body, tag: tag||'app',
      icon: icon||'./icon.png',
      badge: './icon.png',
      vibrate: [300, 100, 300],
      requireInteraction: false
    });
  }
});
