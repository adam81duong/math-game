const GameSound = {
    ctx: null,
    activeUtterance: null,

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    },

    playCorrect() {
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, this.ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.3);
    },

    playIncorrect() {
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.2);
    },

    executeSpeakWithVoice(text) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel(); 
        
        this.activeUtterance = new SpeechSynthesisUtterance(text);
        this.activeUtterance.lang = 'vi-VN';
        this.activeUtterance.rate = 0.65; // Giọng đọc siêu chậm rãi chuẩn sư phạm
        this.activeUtterance.pitch = 1.1;

        const voices = window.speechSynthesis.getVoices();
        let targetVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VI') || v.name.includes('Linh'));
        if (targetVoice) {
            this.activeUtterance.voice = targetVoice;
        }
        window.speechSynthesis.speak(this.activeUtterance);
    },

    // ====================================================
    // TÍNH NĂNG MỚI: BẤM CHỮ TO ĐỌC NHẮC LẠI 3 LẦN NGẮT QUÃNG
    // ====================================================
    speakLetterEcho(char) {
        let echoText = "";
        // Thuật toán dò tìm âm đánh vần chuẩn từ chữ cái gốc
        let soundName = char;
        if (char === 'B') soundName = 'Bờ';
        else if (char === 'C' || char === 'K') soundName = 'Cờ';
        else if (char === 'D') soundName = 'Dờ';
        else if (char === 'Đ') soundName = 'Đờ';
        else if (char === 'G') soundName = 'Gờ';
        else if (char === 'H') soundName = 'Hờ';
        else if (char === 'L') soundName = 'Lờ';
        else if (char === 'M') soundName = 'Mờ';
        else if (char === 'N') soundName = 'Nờ';
        else if (char === 'P') soundName = 'Pờ';
        else if (char === 'Q') soundName = 'Quờ';
        else if (char === 'R') soundName = 'Rờ';
        else if (char === 'S' || char === 'X') soundName = 'Sờ';
        else if (char === 'T') soundName = 'Tờ';
        else if (char === 'V') soundName = 'Vờ';

        // Lập trình chuỗi lặp lại 3 lần ngắt nghỉ dứt khoát
        echoText = `${soundName}... ${soundName}... ${soundName}...`;
        this.executeSpeakWithVoice(echoText);
    },

    speakLobbyIntro() {
        const text = "Chào con! Bạn Khủng Long đang bị đói bụng. Con hãy bấm làm toán hoặc học chữ kiếm xu mua thức ăn cho bạn nhé!";
        this.executeSpeakWithVoice(text);
    },

    speakQuestion(questionData) {
        let textToSpeak = "";
        const num1Str = questionData.num1;
        const num2Str = questionData.num2;
        const opStr = questionData.operator === '+' ? "cộng" : "trừ";

        if (questionData.displayFormat === 'normal') {
            textToSpeak = `${num1Str} ${opStr} ${num2Str} bằng mấy?`;
        } else if (questionData.displayFormat === 'blank1') {
            textToSpeak = `Mấy cộng ${num1Str} bằng ${num1Str + num2Str}?`;
        } else if (questionData.displayFormat === 'blank2') {
            textToSpeak = `${num1Str} cộng mấy bằng ${num1Str + num2Str}?`;
        }
        this.executeSpeakWithVoice(textToSpeak);
    },

    speakCorrectCelebration() {
        const praises = ["Bé giỏi quá!", "Đúng rồi, con thông minh lắm!", "Tuyệt vời! Chúc mừng con!"];
        const randomPraise = praises[Math.floor(Math.random() * praises.length)];
        this.executeSpeakWithVoice(randomPraise);
    },

    speakIncorrectHint() {
        const hints = ["Chưa đúng rồi, con chọn lại xem nhé!", "Ôi, chưa chính xác, con thử chọn lại nha!"];
        const randomHint = hints[Math.floor(Math.random() * hints.length)];
        this.executeSpeakWithVoice(randomHint);
    }
};

if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
