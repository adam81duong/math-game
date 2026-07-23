const GameStorage = {
    HIGH_SCORE_KEY: 'math_game_high_score',
    COINS_KEY: 'math_game_total_coins',
    PET_HEALTH_KEY: 'math_game_pet_health',

    getHighScore() {
        const score = localStorage.getItem(this.HIGH_SCORE_KEY);
        return score ? parseInt(score, 10) : 0;
    },

    saveHighScore(score) {
        const currentHigh = this.getHighScore();
        if (score > currentHigh) {
            localStorage.setItem(this.HIGH_SCORE_KEY, score);
            return true;
        }
        return false;
    },

    // LẤY VÀ LƯU XU VÀNG CỦA BÉ
    getTotalCoins() {
        const coins = localStorage.getItem(this.COINS_KEY);
        return coins ? parseInt(coins, 10) : 0;
    },

    addCoins(amount) {
        const currentCoins = this.getTotalCoins();
        localStorage.setItem(this.COINS_KEY, currentCoins + amount);
    },

    deductCoins(amount) {
        const currentCoins = this.getTotalCoins();
        if (currentCoins >= amount) {
            localStorage.setItem(this.COINS_KEY, currentCoins - amount);
            return true;
        }
        return false; // Không đủ tiền
    },

    // QUAN LÝ SỨC KHỎE THÚ CƯNG KHỦNG LONG
    getPetHealth() {
        const health = localStorage.getItem(this.PET_HEALTH_KEY);
        return health ? parseInt(health, 10) : 50; // Mặc định đói 50%
    },

    savePetHealth(health) {
        let h = Math.max(0, Math.min(100, health)); // Khóa mốc 0 - 100%
        localStorage.setItem(this.PET_HEALTH_KEY, h);
    }
};
