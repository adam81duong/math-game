const GameUI = {
    showScreen(screenId) {
        document.querySelectorAll('.game-screen').forEach(screen => screen.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    },

    updateLobby() {
        document.getElementById('lobby-high-score').innerText = GameStorage.getHighScore();
        document.getElementById('lobby-coins').innerText = GameStorage.getTotalCoins();
        
        // Vẽ lại thanh sức khỏe của chú Khủng Long 🦖
        const health = GameStorage.getPetHealth();
        const fill = document.getElementById('pet-health-fill');
        fill.style.width = health + '%';
        
        // Thay đổi màu sắc và lời thoại theo mức độ đói bụng
        const bubble = document.getElementById('pet-bubble');
        if (health >= 80) {
            fill.style.background = '#4CAF50';
            bubble.innerText = "Tớ no căng bụng rồi! Moah moah 🥰";
        } else if (health >= 40) {
            fill.style.background = '#FF9800';
            bubble.innerText = "Tớ hơi đói rồi, cho tớ kẹo đi! 🍭";
        } else {
            fill.style.background = '#F44336';
            bubble.innerText = "Đói rã rời rồi, cứu tớ với! 😭";
        }
    },

    updateGameStatus(score, earnedCoins, lives, level, correctInLevel) {
        document.getElementById('current-score').innerText = score;
        document.getElementById('game-earned-coins').innerText = earnedCoins;
        document.getElementById('level-title-display').innerText = `VÒNG ${level}`;
        
        // Cập nhật thanh tiến trình tăng vòng (Cứ đúng 5 câu lên 1 cấp)
        const progressPercent = (correctInLevel / 5) * 100;
        document.getElementById('level-progress-fill').style.width = progressPercent + '%';

        // Vẽ hệ thống mạng chơi bằng Trái tim 💖 sinh động thay cho số thô khan
        const livesBox = document.getElementById('lives-container');
        livesBox.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            livesBox.innerHTML += i < lives ? '💖' : '🖤';
        }
    },

    renderQuestion(questionData) {
        const displayBox = document.getElementById('question-display');
        
        // Xử lý hiển thị chữ theo chuẩn Cấp độ ô trống của Sprint 2
        if (questionData.displayFormat === 'normal') {
            displayBox.innerText = `${questionData.num1} ${questionData.operator} ${questionData.num2} = ?`;
        } else if (questionData.displayFormat === 'blank1') {
            displayBox.innerText = `? + ${questionData.num1} = ${questionData.num1 + questionData.num2}`;
        } else if (questionData.displayFormat === 'blank2') {
            displayBox.innerText = `${questionData.num1} + ? = ${questionData.num1 + questionData.num2}`;
        }

        const optionButtons = document.querySelectorAll('.btn-option');
        optionButtons.forEach((btn, index) => {
            btn.innerText = questionData.options[index];
            btn.className = 'btn-option effect-3d';
            btn.disabled = false;
        });

        const visualArea = document.getElementById('visual-helper');
        visualArea.innerHTML = '';

        // DỰNG HÌNH HOA QUẢ HỖ TRỢ PHÉP TRỪ CHUẨN UX (Bớt đi thì mờ đi)
        // DỰNG HÌNH HOA QUẢ CHUẨN UX: CHỐNG LỖI ĐOÁN MÒ TRONG PHÉP TRỪ
        if (questionData.operator === '-') {
            // Chỉ vẽ tổng số quả ban đầu (Số bị trừ - num1)
            for (let i = 0; i < questionData.num1; i++) {
                const el = document.createElement('span');
                el.className = 'visual-item';
                el.innerText = questionData.emoji;
                visualArea.appendChild(el);
            }
            
            // THUẬT TOÁN GIẤU HÌNH: Sau khi hiện hình 2.5 giây (đủ để bé nhìn tổng số quả), 
            // các quả bị trừ đi (num2) sẽ bị ẩn hoàn toàn để ép bé phải tự làm phép tính trừ trong đầu
            setTimeout(() => {
                const items = visualArea.querySelectorAll('.visual-item');
                // Tiến hành ẩn các quả từ phía cuối danh sách ngược lên
                for (let i = 0; i < questionData.num2; i++) {
                    if (items[items.length - 1 - i]) {
                        // Thêm hiệu ứng mờ hẳn và biến mất biến mất
                        items[items.length - 1 - i].style.opacity = "0";
                        items[items.length - 1 - i].style.transform = "scale(0)";
                        items[items.length - 1 - i].style.transition = "all 0.5s ease";
                    }
                }
            }, 2500); // 2.5 giây là khoảng thời gian máy đọc xong đề bài, hình sẽ tự biến mất cực kỳ ảo diệu
        } else {
            // Phép cộng dựng hình thông thường (giữ nguyên)
            for (let i = 0; i < questionData.num1; i++) {
                const el = document.createElement('span');
                el.className = 'visual-item';
                el.innerText = questionData.emoji;
                visualArea.appendChild(el);
            }
            const opEl = document.createElement('span');
            opEl.className = 'visual-item';
            opEl.innerText = '+';
            visualArea.appendChild(opEl);
            for (let i = 0; i < questionData.num2; i++) {
                const el = document.createElement('span');
                el.className = 'visual-item';
                el.innerText = questionData.emoji;
                visualArea.appendChild(el);
            }
        }
    },

    triggerCelebrateAnimation() {
        document.querySelectorAll('.visual-item').forEach(el => {
            el.classList.add('animate-celebrate');
        });
    },

    triggerPetDanceAnimation() {
        const pet = document.getElementById('pet-character');
        pet.classList.remove('animate-bounce-slow');
        pet.classList.add('animate-pet-dance');
        pet.addEventListener('animationend', () => {
            pet.classList.remove('animate-pet-dance');
            pet.classList.add('animate-bounce-slow');
        }, { once: true });
    },

    showWrongAnswerEffect() {
        const board = document.querySelector('.game-board');
        board.classList.add('animate-shake');
        board.addEventListener('animationend', () => board.classList.remove('animate-shake'), { once: true });
    },

    showResult(score, earnedCoins, isNewRecord) {
        document.getElementById('final-score').innerText = score;
        document.getElementById('final-earned-coins').innerText = earnedCoins;
        const recordText = document.getElementById('new-record-text');
        if (isNewRecord) recordText.classList.remove('hidden');
        else recordText.classList.add('hidden');
        this.showScreen('screen-result');
    }
};
