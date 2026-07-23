document.addEventListener('DOMContentLoaded', () => {
    // Khởi chạy bộ điều khiển luồng game chính
    GameController.init();

    // Đăng ký Service Worker để lưu cache chạy offline khi không có mạng
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then(reg => console.log('Service Worker registered successfully!', reg.scope))
                .catch(err => console.log('Service Worker registration failed:', err));
        });
    }
});
