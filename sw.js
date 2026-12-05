// Thiên Đạo Luân Hồi: Ta Vạn Kiếp Tu Tiên: chế độ mở nhanh. Chỉ lưu tạm các file của chính trang game.
// Mọi yêu cầu tới máy chủ (Supabase) luôn đi thẳng, không lưu, để dữ liệu nhiều người chơi luôn mới.
const C = 'tvktt-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // máy chủ và thư viện ngoài: đi thẳng
  // Lấy bản mới nhất từ mạng trước, mất mạng mới dùng bản đã lưu
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
