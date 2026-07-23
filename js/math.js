const GameUI = {
    showScreen(id) {
        document.querySelectorAll('.game-screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(id);
        if (target) target.classList.add('active');
    },
    triggerPetDanceAnimation() {
        const pet = document.getElementById('pet-character');
        if (pet) {
            pet.classList.remove('animate-bounce-slow');
            pet.classList.add('animate-pet-dance');
            setTimeout(() => {
                pet.classList.remove('animate-pet-dance');
                pet.classList.add('animate-bounce-slow');
            }, 1200);
        }
    },
    triggerCelebrateAnimation() {
        document.querySelectorAll('.visual-item').forEach(el => el.classList.add('animate-celebrate'));
    },
    showWrongAnswerEffect() {
        const board = document.querySelector('.game-board');
        if (board) {
            board.classList.add('animate-shake');
            setTimeout(() => board.classList.remove('animate-shake'), 400);
        }
    },
    showResult(score, coins, isNewRecord) {
        document.getElementById('final-score').innerText = score;
        document.getElementById('final-earned-coins').innerText = coins;
        const recText = document.getElementById('new-record-text');
        if (recText) {
            if (isNewRecord) recText.classList.remove('hidden');
            else recText.classList.add('hidden');
        }
        this.showScreen('screen-result');
    },
    updateGameStatus(score, coins, lives, level, correctInLevel) {
        const scoreDisp = document.getElementById('current-score');
        const coinsDisp = document.getElementById('game-earned-coins');
        const lvlDisp = document.getElementById('level-title-display');
        const progressFill = document.getElementById('level-progress-fill');
        
        if (scoreDisp) scoreDisp.innerText = score;
        if (coinsDisp) coinsDisp.innerText = coins;
        if (lvlDisp) lvlDisp.innerText = `VÒNG ${level}`;
        if (progressFill) progressFill.style.width = (correctInLevel * 20) + '%';

        const heartsBox = document.getElementById('lives-container');
        if (heartsBox) {
            heartsBox.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                heartsBox.innerHTML += i < lives ? '💖' : '🖤';
            }
        }
    },
    renderQuestion(questionData) {
        const visualArea = document.getElementById('visual-helper');
        const qDisplay = document.getElementById('question-display');
        if (!visualArea || !qDisplay) return;
        
        visualArea.innerHTML = '';
        
        if (questionData.displayFormat === 'normal') {
            qDisplay.innerText = `${questionData.num1} ${questionData.operator} ${questionData.num2} = ?`;
        } else if (questionData.displayFormat === 'blank1') {
            qDisplay.innerText = `? + ${questionData.num2} = ${questionData.num1 + questionData.num2}`;
        } else if (questionData.displayFormat === 'blank2') {
            qDisplay.innerText = `${questionData.num1} + ? = ${questionData.num1 + questionData.num2}`;
        }

        if (questionData.operator === '-') {
            for (let i = 0; i < questionData.num1; i++) {
                const el = document.createElement('span');
                el.className = 'visual-item';
                el.innerText = questionData.emoji;
                visualArea.appendChild(el);
            }
            setTimeout(() => {
                const items = visualArea.querySelectorAll('.visual-item');
                for (let i = 0; i < questionData.num2; i++) {
                    if (items[items.length - 1 - i]) {
                        items[items.length - 1 - i].style.opacity = "0";
                        items[items.length - 1 - i].style.transform = "scale(0)";
                        items[items.length - 1 - i].style.transition = "all 0.5s ease";
                    }
                }
            }, 2500);
        } else {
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

        const optButtons = document.querySelectorAll('.options-container .btn-option:not(.alpha-opt-btn)');
        optButtons.forEach((btn, index) => {
            btn.innerText = questionData.options[index];
            btn.className = "btn-option effect-3d";
            btn.disabled = false;
        });
    }
};
const MathGameController = {
    score: 0,
    earnedCoins: 0,
    lives: 3,
    currentLevel: 1,
    correctInLevel: 0,
    currentQuestion: null,
    isFirstAttempt: true,

    initMathLobby() {
        this.updateMathLobbyDisplays();
        
        document.querySelectorAll('.btn-shop-item').forEach(btn => {
            btn.replaceWith(btn.cloneNode(true));
        });
        document.querySelectorAll('.btn-shop-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemBtn = e.currentTarget;
                const price = parseInt(itemBtn.getAttribute('data-price'), 10);
                const itemType = itemBtn.getAttribute('data-item');
                this.handlePetFeeding(itemType, price);
            });
        });

        const introBtn = document.getElementById('btn-speak-intro');
        if (introBtn) {
            introBtn.replaceWith(introBtn.cloneNode(true));
            document.getElementById('btn-speak-intro').addEventListener('click', () => GameSound.speakLobbyIntro());
        }

        const playBtn = document.getElementById('btn-play');
        if (playBtn) {
            playBtn.replaceWith(playBtn.cloneNode(true));
            document.getElementById('btn-play').addEventListener('click', () => this.startNewGame());
        }
    },
    updateMathLobbyDisplays() {
        const coins = GameStorage.getTotalCoins();
        document.getElementById('subject-coins').innerText = coins;
        document.getElementById('lobby-coins').innerText = coins;
        
        const health = GameStorage.getPetHealth();
        const fill = document.getElementById('pet-health-fill');
        if (fill) {
            fill.style.width = health + '%';
            const bubble = document.getElementById('pet-bubble');
            if (bubble) {
                if (health >= 80) { fill.style.background = '#4CAF50'; bubble.innerText = "Tớ no căng bụng rồi! Cảm ơn bé 🥰"; }
                else if (health >= 40) { fill.style.background = '#FF9800'; bubble.innerText = "Tớ hơi đói rồi, cho tớ kẹo đi! 🍭"; }
                else { fill.style.background = '#F44336'; bubble.innerText = "Đói rã rời rồi, cứu tớ với! 😭"; }
            }
        }
    },

    handlePetFeeding(itemType, price) {
        const canBuy = GameStorage.deductCoins(price);
        if (canBuy) {
            let currentHealth = GameStorage.getPetHealth();
            let nutrition = itemType === 'candy' ? 15 : (itemType === 'meat' ? 30 : 50);
            let newHealth = Math.min(100, currentHealth + nutrition);
            GameStorage.savePetHealth(newHealth);
            GameSound.playCorrect();
            GameUI.triggerPetDanceAnimation();
            this.updateMathLobbyDisplays();
            setTimeout(() => {
                if (newHealth >= 90) GameSound.executeSpeakWithVoice("Oa, tớ no căng bụng rồi! Cảm ơn bé nha!");
                else GameSound.executeSpeakWithVoice("Ngon quá! Nhưng tớ vẫn hơi đói một chút, làm toán kiếm xu cho tớ ăn tiếp nhé!");
            }, 500);
        } else {
            GameSound.playIncorrect();
            GameSound.executeSpeakWithVoice("Ôi con chưa đủ xu vàng rồi, hãy chăm chỉ học tập để kiếm thêm xu nhé!");
        }
    },
    startNewGame() {
        GameController.gameMode = 'math';
        this.score = 0;
        this.earnedCoins = 0;
        this.lives = 3;
        this.currentLevel = 1;
        this.correctInLevel = 0;
        
        const resLine = document.getElementById('result-score-line');
        if (resLine) resLine.style.display = 'block'; 
        
        let currentHealth = GameStorage.getPetHealth();
        GameStorage.savePetHealth(currentHealth - 20); 

        GameUI.updateGameStatus(this.score, this.earnedCoins, this.lives, this.currentLevel, this.correctInLevel);
        GameUI.showScreen('screen-game');
        
        document.querySelectorAll('.options-container .btn-option:not(.alpha-opt-btn)').forEach(btn => {
            btn.replaceWith(btn.cloneNode(true));
        });
        document.querySelectorAll('.options-container .btn-option:not(.alpha-opt-btn)').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleAnswerSelect(e.target));
        });

        this.nextQuestion();
    },

    nextQuestion() {
        this.isFirstAttempt = true;
        this.currentQuestion = GameQuestions.generateQuestion(this.currentLevel);
        GameUI.renderQuestion(this.currentQuestion);
        GameSound.speakQuestion(this.currentQuestion);
    },

    handleAnswerSelect(clickedButton) {
        document.querySelectorAll('.options-container .btn-option:not(.alpha-opt-btn)').forEach(btn => btn.disabled = true);
        const chosenAnswer = parseInt(clickedButton.innerText, 10);
        if (chosenAnswer === this.currentQuestion.answer) {
            GameSound.playCorrect();
            GameSound.speakCorrectCelebration();
            clickedButton.classList.add('correct');
            GameUI.triggerCelebrateAnimation();
            
            this.score += 10;
            this.earnedCoins += this.isFirstAttempt ? 5 : 1; 
            this.correctInLevel++;

            if (this.correctInLevel >= 5) {
                this.currentLevel = Math.min(4, this.currentLevel + 1);
                this.correctInLevel = 0;
            }

            GameUI.updateGameStatus(this.score, this.earnedCoins, this.lives, this.currentLevel, this.correctInLevel);
            setTimeout(() => this.nextQuestion(), 2500);
        } else {
            this.isFirstAttempt = false;
            GameSound.playIncorrect();
            GameSound.speakIncorrectHint();
            clickedButton.classList.add('incorrect');
            GameUI.showWrongAnswerEffect();
            
            this.lives--;
            GameUI.updateGameStatus(this.score, this.earnedCoins, this.lives, this.currentLevel, this.correctInLevel);
            
            if (this.lives <= 0) {
                GameStorage.addCoins(this.earnedCoins);
                setTimeout(() => {
                    const isNewRecord = GameStorage.saveHighScore(this.score);
                    GameUI.showResult(this.score, this.earnedCoins, isNewRecord);
                }, 2500);
            } else {
                setTimeout(() => {
                    document.querySelectorAll('.options-container .btn-option:not(.alpha-opt-btn)').forEach(btn => {
                        if (!btn.classList.contains('incorrect')) btn.disabled = false;
                    });
                }, 2500);
            }
        }
    }
};
