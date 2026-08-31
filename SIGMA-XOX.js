// ==========================================
// SIGMA X-O-X - JavaScript Versiyonu
// TikTacToe with AI
// ==========================================

class SigmaXOX {
  constructor() {
    this.tahta = Array(9).fill('');
    this.sira = 'X';
    this.mod = 'PvP'; // 'PvP', 'Kolay', 'Usta'
    this.oyunBitti = false;
  }

  hamle(index) {
    if (this.tahta[index] === '') {
      this.tahta[index] = this.sira;
      
      const kazanan = this.kazananKim();
      if (kazanan) {
        this.oyunBitti = true;
        return kazanan;
      }

      if (this.mod === 'PvP') {
        this.sira = this.sira === 'X' ? 'O' : 'X';
      } else {
        this.sira = 'O';
        this.botHamlesiYap();
        this.sira = 'X';
      }
    }
    return null;
  }

  botHamlesiYap() {
    const bosKareler = this.tahta.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);
    
    if (bosKareler.length === 0) return;

    let secim;
    if (this.mod === 'Kolay') {
      secim = bosKareler[Math.floor(Math.random() * bosKareler.length)];
    } else if (this.mod === 'Usta') {
      secim = this.enIyiHamleyiBul();
    }

    if (secim !== undefined && secim !== null) {
      this.tahta[secim] = 'O';
    }
  }

  kazananKim() {
    const w = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (let [a, b, c] of w) {
      if (this.tahta[a] && this.tahta[a] === this.tahta[b] && this.tahta[a] === this.tahta[c]) {
        return this.tahta[a];
      }
    }

    if (this.tahta.every(cell => cell !== '')) {
      return 'Berabere';
    }

    return null;
  }

  minimax(derinlik, isMaximizing) {
    const sonuc = this.kazananKim();
    
    if (sonuc === 'O') return 10 - derinlik;
    if (sonuc === 'X') return derinlik - 10;
    if (sonuc === 'Berabere') return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (this.tahta[i] === '') {
          this.tahta[i] = 'O';
          const score = this.minimax(derinlik + 1, false);
          this.tahta[i] = '';
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (this.tahta[i] === '') {
          this.tahta[i] = 'X';
          const score = this.minimax(derinlik + 1, true);
          this.tahta[i] = '';
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  }

  enIyiHamleyiBul() {
    let bestScore = -Infinity;
    let bestMove = null;

    for (let i = 0; i < 9; i++) {
      if (this.tahta[i] === '') {
        this.tahta[i] = 'O';
        const score = this.minimax(0, false);
        this.tahta[i] = '';
        
        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }

    return bestMove;
  }

  sifirla() {
    this.tahta = Array(9).fill('');
    this.sira = 'X';
    this.oyunBitti = false;
  }
}

console.log('SİGMA X-O-X - JavaScript Versiyonu');
console.log('Oyun motoru hazır!');

module.exports = SigmaXOX;