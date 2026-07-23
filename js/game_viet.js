const VietGameController = {
    studiedLetters: new Set(), 
    currentAlphaQuestion: null,
    alphaQuestionIndex: 0,
    draggedLetterValue: null,
    speakGroupLetters: [],
    speakIndex: 0,
    score: 0,
    earnedCoins: 0,
    lives: 3,
    isFirstAttempt: true,

    initVietLobby() {
        const coins = GameStorage.getTotalCoins();
        const coinElem = document.getElementById('alpha-menu-coins');
        if (coinElem) coinElem.innerText = coins;
        this.renderAlphaGroupMenu();
    },

    renderAlphaGroupMenu() {
        const container = document.getElementById('alpha-groups-container');
        if (!container) return;
        container.innerHTML = '';
        GameLettersData.vowelGroups.forEach((group, index) => {
            const card = document.createElement('div');
            card.className = 'lesson-group-card effect-3d';
            card.innerHTML = `
                <div class="lesson-card-title">${group.name}</div>
                <div class="lesson-card-desc">${group.description}</div>
            `;
            card.addEventListener('click', () => this.enterClassroom(index));
            container.appendChild(card);
        });
    },

    enterClassroom(groupIndex) {
        GameController.selectedGroupIndex = groupIndex;
        this.studiedLetters.clear(); 
        
        const group = GameLettersData.vowelGroups[groupIndex];
        const groupName = document.getElementById('classroom-group-name');
        if (groupName) groupName.innerText = group.name;
        
        const btn1 = document.getElementById('btn-start-alpha-exam');
        const btn2 = document.getElementById('btn-start-speak-exam');
        if (btn1) { btn1.className = 'btn-primary effect-3d'; btn1.disabled = false; }
        if (btn2) { btn2.className = 'btn-primary effect-3d card-alpha'; btn2.disabled = false; }

        const grid = document.getElementById('classroom-letters-grid');
        if (grid) {
            grid.innerHTML = '';
            group.letters.forEach(letter => {
                const btn = document.createElement('button');
                btn.className = 'btn-study-letter effect-3d';
                btn.innerText = letter.char;
                btn.addEventListener('click', (e) => this.handleStudyLetterClick(letter, e.target));
                grid.appendChild(btn);
            });
        }

        GameUI.showScreen('screen-alpha-classroom');
        GameSound.init();
        GameSound.executeSpeakWithVoice(`Chào mừng con bước vào bài học. ${group.description}`);
    },

    handleStudyLetterClick(letterData, buttonEl) {
        if (buttonEl) buttonEl.classList.add('studied');
        this.studiedLetters.add(letterData.char);

        const group = GameLettersData.vowelGroups[GameController.selectedGroupIndex];
        const modalBigChar = document.getElementById('modal-big-char');
        
        if (modalBigChar) {
            
            modalBigChar.innerText = letterData.char;
            const tipText = document.getElementById('modal-tip-text');
            if (tipText) tipText.innerText = "Đây là chữ " + letterData.char;
            modalBigChar.style.animation = 'none';
            setTimeout(() => {
                modalBigChar.style.animation = 'popup-once 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards, rainbow-text 4s linear infinite';
            }, 10);
             modalBigChar.replaceWith(modalBigChar.cloneNode(true)); 
            const newModalBigChar = document.getElementById('modal-big-char');
            newModalBigChar.addEventListener('click', () => {
                const currentChar = newModalBigChar.innerText;
                GameSound.speakLetterEcho(currentChar); 
            });
        
        }

        const modal = document.getElementById('alpha-popup-modal');
        if (modal) modal.classList.remove('hidden');

        const shortcutBar = document.getElementById('modal-shortcut-bar');
        if (shortcutBar) {
            shortcutBar.innerHTML = ''; 
            group.letters.forEach(item => {
                const shortBtn = document.createElement('button');
                shortBtn.className = 'btn-shortcut-item effect-3d';
                shortBtn.innerText = item.char;
                if (item.char === letterData.char) shortBtn.classList.add('active-now');

                shortBtn.addEventListener('click', () => {
                    const mainGridBtns = document.querySelectorAll('.btn-study-letter');
                    let targetMainBtn = Array.from(mainGridBtns).find(b => b.innerText === item.char);
                    this.handleStudyLetterClick(item, targetMainBtn);
                });
                shortcutBar.appendChild(shortBtn);
            });
        }

        GameSound.init();
        GameSound.executeSpeakWithVoice(letterData.textSpeech);
    },
    setupDragAndDropMechanics() {
        const dropZone = document.getElementById('drop-target-box');
        
        document.querySelectorAll('.draggable-letter-block').forEach(block => {
            block.addEventListener('dragstart', (e) => {
                this.draggedLetterValue = e.target.innerText;
                e.target.style.opacity = "0.4";
            });
            block.addEventListener('dragend', (e) => {
                e.target.style.opacity = "1";
            });
        });

        if (dropZone) {
            dropZone.replaceWith(dropZone.cloneNode(true));
            const newDropZone = document.getElementById('drop-target-box');
            
            newDropZone.addEventListener('dragover', (e) => e.preventDefault());
            newDropZone.addEventListener('dragenter', () => newDropZone.classList.add('drag-over-active'));
            newDropZone.addEventListener('dragleave', () => newDropZone.classList.remove('drag-over-active'));
            newDropZone.addEventListener('drop', () => {
                newDropZone.classList.remove('drag-over-active');
                this.processAlphaGameDrop(this.draggedLetterValue);
            });

            document.querySelectorAll('.draggable-letter-block').forEach(block => {
                block.replaceWith(block.cloneNode(true));
            });

            document.querySelectorAll('.draggable-letter-block').forEach(block => {
                let startX, startY;
                block.addEventListener('touchstart', (e) => {
                    const touch = e.touches[0];
                    this.draggedLetterValue = e.target.innerText;
                    const rect = e.target.getBoundingClientRect();
                    startX = touch.clientX - rect.left;
                    startY = touch.clientY - rect.top;
                    e.target.style.position = 'fixed'; 
                    e.target.style.zIndex = '9999';
                    e.target.style.width = rect.width + 'px';
                    e.target.style.height = rect.height + 'px';
                    e.target.style.left = rect.left + 'px';
                    e.target.style.top = rect.top + 'px';
                }, { passive: true });

                block.addEventListener('touchmove', (e) => {
                    if (e.touches.length === 0) return;
                    const touch = e.touches[0];
                    let posX = touch.clientX - startX;
                    let posY = touch.clientY - startY;
                    e.target.style.left = posX + 'px';
                    e.target.style.top = posY + 'px';
                    
                    const targetRect = newDropZone.getBoundingClientRect();
                    if (touch.clientX >= targetRect.left && touch.clientX <= targetRect.right &&
                        touch.clientY >= targetRect.top && touch.clientY <= targetRect.bottom) {
                        newDropZone.classList.add('drag-over-active');
                    } else {
                        newDropZone.classList.remove('drag-over-active');
                    }
                }, { passive: true });

                block.addEventListener('touchend', (e) => {
                    newDropZone.classList.remove('drag-over-active');
                    e.target.style.position = 'static';
                    e.target.style.zIndex = 'auto';
                    e.target.style.width = 'auto';
                    e.target.style.height = '75px';
                    
                    const touch = e.changedTouches[0];
                    const targetRect = newDropZone.getBoundingClientRect();
                    if (touch.clientX >= targetRect.left && touch.clientX <= targetRect.right &&
                        touch.clientY >= targetRect.top && touch.clientY <= targetRect.bottom) {
                        this.processAlphaGameDrop(this.draggedLetterValue);
                    }
                });
            });
        }
    },
    processAlphaGameDrop(droppedValue) {
        if (droppedValue === this.currentAlphaQuestion.correct) {
            GameSound.playCorrect();
            GameSound.speakCorrectCelebration();
            const tipZone = document.getElementById('drop-zone-tip');
            if (tipZone) tipZone.innerText = "🎉 CHÍNH XÁC 🎉";
            const hiddenLetter = document.querySelector('.viet-hidden-letter');
            if (hiddenLetter) {
                hiddenLetter.innerText = droppedValue;
                hiddenLetter.style.display = 'flex';
                hiddenLetter.style.animation = 'popup 0.4s forwards';
            }

            this.score += 10;
            this.earnedCoins += this.isFirstAttempt ? 5 : 1;
            this.updateAlphaGameUI();
            this.alphaQuestionIndex++;
            
            const totalInGroup = GameLettersData.vowelGroups[GameController.selectedGroupIndex].letters.length;
            if (this.alphaQuestionIndex >= totalInGroup) {
                GameStorage.addCoins(this.earnedCoins);
                setTimeout(() => {
                    const resLine = document.getElementById('result-score-line');
                    if (resLine) resLine.style.display = 'none';
                    GameUI.showResult(this.score, this.earnedCoins, false);
                }, 2000);
            } else {
                setTimeout(() => this.nextAlphaQuestion(), 2500);
            }
        } else {
            this.isFirstAttempt = false;
            GameSound.playIncorrect();
            GameSound.speakIncorrectHint();
            GameUI.showWrongAnswerEffect();

            document.querySelectorAll('.draggable-letter-block').forEach(b => {
                if (b.innerText === droppedValue) b.classList.add('incorrect-block'); 
            });

            this.lives--;
            this.updateAlphaGameUI();

            if (this.lives <= 0) {
                GameStorage.addCoins(this.earnedCoins);
                setTimeout(() => {
                    const resLine = document.getElementById('result-score-line');
                    if (resLine) resLine.style.display = 'none';
                    GameUI.showResult(this.score, this.earnedCoins, false);
                }, 2000);
            } else {
                const tipZone = document.getElementById('drop-zone-tip');
                if (tipZone) tipZone.innerText = "Sai rồi, con kéo chữ khác xem nào!";
            }
        }
    },

    startAlphaExam() {
        GameController.gameMode = 'alpha';
        this.score = 0;
        this.earnedCoins = 0;
        this.lives = 3;
        this.alphaQuestionIndex = 0;
        this.updateAlphaGameUI();
        GameUI.showScreen('screen-alpha-game');
        this.nextAlphaQuestion();
    },

    updateAlphaGameUI() {
        const coinsElem = document.getElementById('alpha-earned-coins');
        if (coinsElem) coinsElem.innerText = this.earnedCoins;
        const heartsBox = document.getElementById('alpha-lives-container');
        if (heartsBox) {
            heartsBox.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                heartsBox.innerHTML += i < this.lives ? '💖' : '🖤';
            }
        }
    },

    nextAlphaQuestion() {
        this.isFirstAttempt = true;
        const group = GameLettersData.vowelGroups[GameController.selectedGroupIndex];
        const correctLetter = group.letters[this.alphaQuestionIndex];
        
        const wrongOptions = new Set();
        while (wrongOptions.size < 2) {
            let randGroup = GameLettersData.vowelGroups[Math.floor(Math.random() * GameLettersData.vowelGroups.length)];
            let randLetter = randGroup.letters[Math.floor(Math.random() * randGroup.letters.length)];
            if (randLetter.char !== correctLetter.char) wrongOptions.add(randLetter.char);
        }

        const optionsList = Array.from(wrongOptions);
        optionsList.push(correctLetter.char);
        optionsList.sort(() => Math.random() - 0.5);

        this.currentAlphaQuestion = { correct: correctLetter.char, options: optionsList };
        const qText = document.getElementById('alpha-question-text');
        if (qText) qText.innerText = `Kéo chữ cái... ${correctLetter.char}... bỏ vào hộp quà!`;
        
        const tipZone = document.getElementById('drop-zone-tip');
        if (tipZone) tipZone.innerText = "Hãy kéo chữ đúng thả vào đây!";
        
        const hiddenLetter = document.querySelector('.viet-hidden-letter');
        if (hiddenLetter) hiddenLetter.style.display = 'none';

        const optBlocks = document.querySelectorAll('.draggable-letter-block');
        optBlocks.forEach((block, index) => {
            block.innerText = this.currentAlphaQuestion.options[index];
            block.className = "draggable-letter-block effect-3d alpha-opt-btn"; 
            block.style.transform = 'none';
        });

        this.setupDragAndDropMechanics();
        GameSound.executeSpeakWithVoice(`Con hãy cầm tay kéo chữ... ${correctLetter.char}... thả vào hộp quà bí ẩn màu đỏ nhé!`);
    },

    startSpeakExam() {
        GameController.gameMode = 'speak';
        this.score = 0;
        this.earnedCoins = 0;
        this.speakIndex = 0;
        const group = GameLettersData.vowelGroups[GameController.selectedGroupIndex];
        this.speakGroupLetters = group.letters.sort(() => Math.random() - 0.5); 
        GameUI.showScreen('screen-speak-game');
        this.nextSpeakQuestion();
    },

    nextSpeakQuestion() {
        const currentTargetLetter = this.speakGroupLetters[this.speakIndex];
        const bigCharElem = document.getElementById('speak-big-char');
        if (bigCharElem) bigCharElem.innerText = currentTargetLetter.char;
        GameSound.init();
        GameSound.executeSpeakWithVoice(`Bé ơi, chữ này phát âm là gì con nhỉ? Con hãy đọc thật to cho ba mẹ nghe nhé!`);
    },

        handleParentScoreDecision(isRight) {
        if (isRight) {
            // 1. BA MẸ BẤM ĐÚNG RỒI 👍
            GameSound.playCorrect();
            GameSound.speakCorrectCelebration();
            
            this.score += 10;
            this.earnedCoins += 5; // Thưởng nóng 5 xu vàng vào ví cho bé
            this.speakIndex++; // Tăng chỉ số để nhảy sang chữ cái tiếp theo

            const totalLetters = this.speakGroupLetters.length;
            if (this.speakIndex >= totalLetters) {
                // Nếu đã đố hết toàn bộ các chữ cái của ngày hôm đó -> Kết thúc bài học
                GameStorage.addCoins(this.earnedCoins);
                setTimeout(() => {
                    const resLine = document.getElementById('result-score-line');
                    if (resLine) resLine.style.display = 'none';
                    GameUI.showResult(this.score, this.earnedCoins, false);
                }, 1500);
            } else {
                // ĐÃ VÁ LỖI TỌA ĐỘ NGỮ CẢNH: Gọi đích danh VietGameController để nhảy chữ chắc chắn 100%!
                setTimeout(() => VietGameController.nextSpeakQuestion(), 1500);
            }
        } else {
            // 2. BA MẸ BẤM THỬ LẠI ↩️ (Bé đọc chưa chính xác)
            GameSound.playIncorrect();
            GameSound.speakIncorrectHint();
            
            const currentTargetLetter = this.speakGroupLetters[this.speakIndex];
            setTimeout(() => {
                GameSound.executeSpeakWithVoice(`Con nghĩ kỹ lại xem nào! Hình dáng bạn chữ... ${currentTargetLetter.char}... phát âm là gì con nhỉ?`);
            }, 1500);
        }
    }

};
