const GameLettersData = {
    // TÁI CẤU TRÚC: KỊCH BẢN GIỌNG ĐỌC KÈM VÍ DỤ ĐÁNH VẦN TRỰC QUAN (CHUẨN SƯ PHẠM LỚP 1)
    vowelGroups: [
        {
            id: "day_1",
            name: "📅 Ngày 1: Làm quen chữ A, Ă, Â, B, C",
            description: "Hôm nay bé hãy làm quen với 5 bạn chữ cái đầu tiên nhé!",
            letters: [
                { char: "A", textSpeech: "Đây là chữ... A... phát âm là... a..." },
                { char: "Ă", textSpeech: "Đây là chữ... Ă... phát âm là... ă..." },
                { char: "Â", textSpeech: "Đây là chữ... Â... phát âm là... â..." },
                { char: "B", textSpeech: "Đây là chữ... Bê... phát âm là... Bờ... dùng để đánh vần... Bờ... a... ba... Bờ... e... be..." },
                { char: "C", textSpeech: "Đây là chữ... Cê... phát âm là... Cờ... dùng để đánh vần... Cờ... a... ca... Cờ... o... co..." }
            ]
        },
        {
            id: "day_2",
            name: "📅 Ngày 2: Làm quen chữ D, Đ, E, Ê, G",
            description: "Thử thách ngày thứ hai, cùng gặp gỡ 5 người bạn mới nào!",
            letters: [
                { char: "D", textSpeech: "Đây là chữ... Dê... phát âm là... Dờ... dùng để đánh vần... Dờ... a... da... Dờ... e... de..." },
                { char: "Đ", textSpeech: "Đây là chữ... Đê... phát âm là... Đờ... dùng để đánh vần... Đờ... a... đa... Đờ... e... đe..." },
                { char: "E", textSpeech: "Đây là chữ... E... phát âm là... e..." },
                { char: "Ê", textSpeech: "Đây là chữ... Ê... phát âm là... ê..." },
                { char: "G", textSpeech: "Đây là chữ... Giê... phát âm là... Gờ... dùng để đánh vần... Gờ... a... ga... Gờ... o... go..." }
            ]
        },
        {
            id: "day_3",
            name: "📅 Ngày 3: Làm quen chữ H, I, K, L, M",
            description: "Bé đã đi được nửa chặng đường rồi, chăm chỉ kiếm xu nhé!",
            letters: [
                { char: "H", textSpeech: "Đây là chữ... Hát... phát âm là... Hờ... dùng để đánh vần... Hờ... a... ha... Hờ... e... he..." },
                { char: "I", textSpeech: "Đây là chữ... I ngắn... phát âm là... i..." },
                { char: "K", textSpeech: "Đây là chữ... Ca... phát âm là... Cờ... dùng để đánh vần... Cờ... ê... kê... Cờ... i... ki..." },
                { char: "L", textSpeech: "Đây là chữ... E lờ... phát âm là... Lờ... dùng để đánh vần... Lờ... a... la... Lờ... e... le..." },
                { char: "M", textSpeech: "Đây là chữ... E mờ... phát âm là... Mờ... dùng để đánh vần... Mờ... a... ma... Mờ... e... me..." }
            ]
        },
        {
            id: "day_4",
            name: "📅 Ngày 4: Làm quen chữ N, O, Ô, Ơ, P",
            description: "Hôm nay chúng ta sẽ học các bạn chữ tròn xoe như quả trứng gà.",
            letters: [
                { char: "N", textSpeech: "Đây là chữ... E nờ... phát âm là... Nờ... dùng để đánh vần... Nờ... a... na... Nờ... e... ne..." },
                { char: "O", textSpeech: "Đây là chữ... O... phát âm là... o..." },
                { char: "Ô", textSpeech: "Đây là chữ... Ô... phát âm là... ô..." },
                { char: "Ơ", textSpeech: "Đây là chữ... Ơ... phát âm là... ơ..." },
                { char: "P", textSpeech: "Đây là chữ... Pê... phát âm là... Pờ... dùng để đánh vần... Pờ... i... pi... Pờ... ô... pô..." }
            ]
        },
        {
            id: "day_5",
            name: "📅 Ngày 5: Làm quen chữ Q, R, S, T, U",
            description: "Còn một ít chữ nữa thôi, bé cố gắng lên nhé!",
            letters: [
                { char: "Q", textSpeech: "Đây là chữ... Quy... phát âm là... Quờ... dùng để đánh vần... Quờ... a... qua... Quờ... ê... quê..." },
                { char: "R", textSpeech: "Đây là chữ... E rờ... phát âm là... Rờ... dùng để đánh vần... Rờ... a... ra... Rờ... e... re..." },
                { char: "S", textSpeech: "Đây là chữ... Ét sì... phát âm là... Sờ... dùng để đánh vần... Sờ... a... sa... Sờ... e... se..." },
                { char: "T", textSpeech: "Đây là chữ... Tê... phát âm là... Tờ... dùng để đánh vần... Tờ... a... ta... Tờ... e... te..." },
                { char: "U", textSpeech: "Đây là chữ... U... phát âm là... u..." }
            ]
        },
        {
            id: "day_6",
            name: "📅 Ngày 6: Làm quen chữ Ư, V, X, Y",
            description: "Chúc mừng bé đã đến ngày học cuối cùng của bảng chữ cái!",
            letters: [
                { char: "Ư", textSpeech: "Đây là chữ... Ư... phát âm là... ư..." },
                { char: "V", textSpeech: "Đây là chữ... Vê... phát âm là... Vờ... dùng để đánh vần... Vờ... a... va... Vờ... e... ve..." },
                { char: "X", textSpeech: "Đây là chữ... Ích xì... phát âm là... Sờ... dùng để đánh vần... Sờ... a... sa... Sờ... e... xe..." },
                { char: "Y", textSpeech: "Đây là chữ... I dài... phát âm là... i..." }
            ]
        }
    ]
};
