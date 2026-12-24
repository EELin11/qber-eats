// 到家通知：只負責收推播，不快取遊戲，所以更新照常生效
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil((async () => {
  const hello = e.data && e.data.text() === 'hello'; let shop = ''; try { const r = await (await caches.open('aq-bell')).match('shop'); if (r) shop = await r.text(); } catch { /* 沒有店名也沒關係 */ }
  await self.registration.showNotification(hello ? '通知開好了～' : '阿Q到家了！', { body: hello ? '阿Q到家時，就會像這樣告訴你。' : '阿Q把' + (shop || '餐點') + '買回來了～先摸摸牠的頭，再開動吧。', icon: 'icon-192.png', tag: hello ? 'hello' : 'home' });
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
