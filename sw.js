const CACHE_NAME = 'math-game-pwa-v2';

// Danh sách các file cốt lõi cần lưu cache để app độc lập tự khởi chạy
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/manifest.json',
    '/css/style.css',
    '/css/animation.css',
    '/css/responsive.css',
    '/js/storage.js',
    '/js/sound.js',
    '/js/questions.js',
    '/js/ui.js',
    '/js/game.js',
    '/js/app.js'
];

// Cài đặt bộ cài Service Worker tối ưu cho Vercel
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('Vercel PWA: Đang đóng gói bộ nhớ đệm chạy độc lập...');
            return cache.addAll(ASSETS_TO_CACHE);
        }).then(() => self.skipWaiting())
    );
});

// Kích hoạt dọn dẹp bộ nhớ đệm cũ khi có bản cập nhật mới
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('Vercel PWA: Đang xóa cache cũ...');
                        return caches.delete(cache);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// Thuật toán phản hồi mạng: Ưu tiên lấy file từ internet trước để cập nhật tính năng, 
// nếu mất mạng hoàn toàn sẽ tự động lôi file trong cache ra để bé chơi offline không bị gián đoạn
self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request).then((response) => {
                if (response) {
                    return response;
                }
                // Nếu gọi thư mục gốc, trả về file index.html trong cache
                if (event.request.mode === 'navigate') {
                    return caches.match('/index.html');
                }
            });
        })
    );
});