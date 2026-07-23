const GameQuestions = {
    emojis: ['🍎', '🥕', '🍓', '🍌', '🍊', '🍋', '🍇', '🍉'],

    generateQuestion(level) {
        let num1, num2, answer, operatorText, displayFormat;
        const currentEmoji = this.emojis[Math.floor(Math.random() * this.emojis.length)];

        // NÂNG CẤP ĐỘ KHÓ LÊN PHẠM VI 20 THEO Ý KIẾN CỦA P.O
        if (level === 1) {
            // Level 1: Cộng trong phạm vi 10
            num1 = Math.floor(Math.random() * 8) + 1; // 1 đến 8
            num2 = Math.floor(Math.random() * (10 - num1)) + 1; // Tổng <= 10
            answer = num1 + num2;
            operatorText = '+';
            displayFormat = 'normal';
        } else if (level === 2) {
            // Level 2: Trừ trong phạm vi 10
            num1 = Math.floor(Math.random() * 8) + 3; // 3 đến 10
            num2 = Math.floor(Math.random() * (num1 - 1)) + 1; // Hiệu >= 1
            answer = num1 - num2;
            operatorText = '-';
            displayFormat = 'normal';
        } else if (level === 3) {
            // Level 3: Cộng trừ phối hợp nâng cao trong phạm vi 20
            const isAddition = Math.random() > 0.5;
            if (isAddition) {
                num1 = Math.floor(Math.random() * 15) + 1; // 1 đến 15
                num2 = Math.floor(Math.random() * (20 - num1)) + 1; // Tổng <= 20
                answer = num1 + num2;
                operatorText = '+';
            } else {
                num1 = Math.floor(Math.random() * 16) + 4; // 4 đến 20
                num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
                answer = num1 - num2;
                operatorText = '-';
            }
            displayFormat = 'normal';
        } else {
            // Level 4: Điền vào ô trống thiên tài trong phạm vi 20
            const isFirstBlank = Math.random() > 0.5;
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * (20 - num1)) + 1; // Đảm bảo tổng <= 20
            answer = num2; // Số bé cần tìm điền vào ô trống
            operatorText = '+';
            displayFormat = isFirstBlank ? 'blank1' : 'blank2';
        }

        // Tạo 3 đáp án nhiễu ngẫu nhiên
        const options = new Set([answer]);
        while (options.size < 3) {
            let wrongAns = answer + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 1);
            if (wrongAns >= 0 && wrongAns <= 25) {
                options.add(wrongAns);
            }
        }

        return {
            num1,
            num2,
            operator: operatorText,
            answer,
            emoji: currentEmoji,
            displayFormat,
            options: Array.from(options).sort(() => Math.random() - 0.5)
        };
    }
};