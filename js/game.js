const GameController = {
    gameMode: 'math',
    selectedGroupIndex: 0,

    init() {
        this.bindLobbyEvents();
        const totalCoins = GameStorage.getTotalCoins();
        const subCoinsElem = document.getElementById('subject-coins');
        if (subCoinsElem) subCoinsElem.innerText = totalCoins;
    },

    bindLobbyEvents() {
        // 1. Tổng đài điều hướng sang Phân hệ Học Toán (math.js)
        const btnChooseMath = document.getElementById('btn-choose-math');
        if (btnChooseMath) {
            btnChooseMath.addEventListener('click', () => {
                GameSound.init();
                GameUI.showScreen('screen-start');
                MathGameController.initMathLobby();
            });
        }

        // 2. Tổng đài điều hướng sang Phân hệ Học Chữ (game_viet.js)
        const btnChooseAlpha = document.getElementById('btn-choose-alpha');
        if (btnChooseAlpha) {
            btnChooseAlpha.addEventListener('click', () => {
                GameSound.init();
                GameUI.showScreen('screen-alpha-menu');
                VietGameController.initVietLobby();
            });
        }

        // VÁ LỖI CÁC NÚT QUAY LẠI ↩️ VÀ ĐÓNG VỀ SẢNH CHÍNH
        const backSub1 = document.getElementById('btn-back-subject-1');
        if (backSub1) backSub1.addEventListener('click', () => GameUI.showScreen('screen-subject'));
        
        const backSub2 = document.getElementById('btn-back-subject-2');
        if (backSub2) backSub2.addEventListener('click', () => GameUI.showScreen('screen-subject'));
        
        const backAlpha = document.getElementById('btn-back-alpha-menu');
        if (backAlpha) backAlpha.addEventListener('click', () => GameUI.showScreen('screen-alpha-menu'));

        const homeBtn = document.getElementById('btn-home');
        if (homeBtn) homeBtn.addEventListener('click', () => { GameUI.showScreen('screen-start'); MathGameController.initMathLobby(); });
        // 3. Nút bấm quay lại sảnh chọn môn từ màn hình kết quả chung
        const btnLobby = document.getElementById('btn-lobby');
        if (btnLobby) {
            btnLobby.addEventListener('click', () => {
                GameUI.showScreen('screen-subject');
                const totalCoins = GameStorage.getTotalCoins();
                const subCoinsElem = document.getElementById('subject-coins');
                if (subCoinsElem) subCoinsElem.innerText = totalCoins;
            });
        }

        // 4. Kích hoạt 2 nút bài tập Tiếng Việt
        const btnStartExam = document.getElementById('btn-start-alpha-exam');
        if (btnStartExam) btnStartExam.addEventListener('click', () => VietGameController.startAlphaExam());
        
        const btnStartSpeak = document.getElementById('btn-start-speak-exam');
        if (btnStartSpeak) btnStartSpeak.addEventListener('click', () => VietGameController.startSpeakExam());

        // 5. VÁ LỖI: BA MẸ CHẤM ĐIỂM 👍 / ↩️ ĐƯỢC CHUYỂN THẲNG SANG CHO VIETGAME TRỰC TIẾP XỬ LÝ CHẮC CHẮN 100% 🚀
        const parentRight = document.getElementById('btn-parent-right');
        if (parentRight) {
            parentRight.replaceWith(parentRight.cloneNode(true)); // Xóa sạch sự kiện giẫm chân cũ
            document.getElementById('btn-parent-right').addEventListener('click', () => VietGameController.handleParentScoreDecision(true));
        }

        const parentWrong = document.getElementById('btn-parent-wrong');
        if (parentWrong) {
            parentWrong.replaceWith(parentWrong.cloneNode(true)); // Xóa sạch sự kiện giẫm chân cũ
            document.getElementById('btn-parent-wrong').addEventListener('click', () => VietGameController.handleParentScoreDecision(false));
        }

        // 6. Kết nối chéo nút thoát trò chơi Tiếng Việt về phòng học bài
        const quitAlpha = document.getElementById('btn-quit-alpha-game');
        if (quitAlpha) quitAlpha.addEventListener('click', () => GameUI.showScreen('screen-alpha-classroom'));
        
        const quitSpeak = document.getElementById('btn-quit-speak-game');
        if (quitSpeak) quitSpeak.addEventListener('click', () => GameUI.showScreen('screen-alpha-classroom'));

        // 7. Gắn lệnh ẩn khóa cho nút đóng popup full screen màn hình chữ
        const btnCloseModal = document.getElementById('btn-close-modal');
        if (btnCloseModal) {
            btnCloseModal.addEventListener('click', () => {
                const modal = document.getElementById('alpha-popup-modal');
                if (modal) modal.classList.add('hidden'); 
            });
        }
    },

    renderAlphaGroupMenu() {} 
};
