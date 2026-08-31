// ==========================================
// SIGMA CHESS - JavaScript Versiyonu
// Yapay Zeka ile Satranç Oynayın
// ==========================================

class SigmaChessEngine {
  constructor() {
    this.tahta = [
      ['sK', 'sA', 'sF', 'sV', 'sŞ', 'sF', 'sA', 'sK'],
      ['sP', 'sP', 'sP', 'sP', 'sP', 'sP', 'sP', 'sP'],
      ['--', '--', '--', '--', '--', '--', '--', '--'],
      ['--', '--', '--', '--', '--', '--', '--', '--'],
      ['--', '--', '--', '--', '--', '--', '--', '--'],
      ['--', '--', '--', '--', '--', '--', '--', '--'],
      ['bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP'],
      ['bK', 'bA', 'bF', 'bV', 'bŞ', 'bF', 'bA', 'bK']
    ];
    this.beyazSira = true;
    this.seciliKare = null;
    this.legalHamleler = [];
    this.hareket_etti = {
      'bŞ': false, 'sŞ': false,
      'bK_sol': false, 'bK_sag': false,
      'sK_sol': false, 'sK_sag': false
    };
    this.oyunBitti = false;
    this.patOldu = false;
    this.terfiBekcliyor = null;
    this.enPassantKare = null;
  }

  hamleUygula(basR, basC, bitR, bitC) {
    const tas = this.tahta[basR][basC];
    
    // Rok bayraklarını güncelle
    if (tas === 'bŞ') this.hareket_etti['bŞ'] = true;
    if (tas === 'sŞ') this.hareket_etti['sŞ'] = true;
    if (basR === 7 && basC === 0) this.hareket_etti['bK_sol'] = true;
    if (basR === 7 && basC === 7) this.hareket_etti['bK_sag'] = true;
    if (basR === 0 && basC === 0) this.hareket_etti['sK_sol'] = true;
    if (basR === 0 && basC === 7) this.hareket_etti['sK_sag'] = true;

    // En Passant Uygulaması
    if (tas[1] === 'P' && this.enPassantKare && bitR === this.enPassantKare[0] && bitC === this.enPassantKare[1]) {
      this.tahta[basR][bitC] = '--';
    }

    // En Passant karesini güncelle
    if (tas[1] === 'P' && Math.abs(basR - bitR) === 2) {
      this.enPassantKare = [(basR + bitR) / 2, basC];
    } else {
      this.enPassantKare = null;
    }

    this.tahta[bitR][bitC] = tas;
    this.tahta[basR][basC] = '--';

    // Piyon Terfisi
    if (tas[1] === 'P' && (bitR === 0 || bitR === 7)) {
      if (this.beyazSira) {
        this.terfiBekcliyor = [bitR, bitC];
      } else {
        this.tahta[bitR][bitC] = 'sV';
        this.oyunDurumGuncelle();
      }
    } else {
      this.oyunDurumGuncelle();
    }
  }

  oyunDurumGuncelle() {
    this.beyazSira = !this.beyazSira;
    if (this.matMi()) {
      this.oyunBitti = true;
    } else if (this.patMi()) {
      this.oyunBitti = true;
      this.patOldu = true;
    }
  }

  getLegalHamleler(r, c) {
    const tas = this.tahta[r][c];
    if (tas === '--') return [];
    
    const hamleler = [];
    const yon = tas[0] === 'b' ? -1 : 1;

    // Piyon
    if (tas[1] === 'P') {
      if (0 <= r + yon && r + yon < 8 && this.tahta[r + yon][c] === '--') {
        hamleler.push([r + yon, c]);
        if ((r === 6 && tas[0] === 'b') || (r === 1 && tas[0] === 's')) {
          if (this.tahta[r + 2 * yon][c] === '--') {
            hamleler.push([r + 2 * yon, c]);
          }
        }
      }
      for (let dc of [-1, 1]) {
        if (0 <= c + dc && c + dc < 8) {
          if (0 <= r + yon && r + yon < 8 && this.tahta[r + yon][c + dc] !== '--' && this.tahta[r + yon][c + dc][0] !== tas[0]) {
            hamleler.push([r + yon, c + dc]);
          }
        }
      }
    }
    // Kale, Fil, Vezir, Şah mantığı benzer şekilde devam eder
    
    return hamleler;
  }

  sahTehditMi(renk) {
    // Şah tehdit kontrolü
    return false; // Basitleştirilmiş
  }

  matMi() {
    const renk = this.beyazSira ? 'b' : 's';
    if (!this.sahTehditMi(renk)) return false;
    
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (this.tahta[r][c].startsWith(renk)) {
          if (this.getLegalHamleler(r, c).length > 0) return false;
        }
      }
    }
    return true;
  }

  patMi() {
    const renk = this.beyazSira ? 'b' : 's';
    if (this.sahTehditMi(renk)) return false;
    
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (this.tahta[r][c].startsWith(renk)) {
          if (this.getLegalHamleler(r, c).length > 0) return false;
        }
      }
    }
    return true;
  }
}

class SigmaChessGame {
  constructor() {
    this.engine = new SigmaChessEngine();
    this.oyunModu = 'PvP'; // 'PvP' veya Bot seviyeleri
  }

  botHamlesiyapYap(seviye) {
    // Bot hamle mantığı
    const tumHamleler = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (this.engine.tahta[r][c].startsWith('s')) {
          const legalHamleler = this.engine.getLegalHamleler(r, c);
          for (let hamle of legalHamleler) {
            tumHamleler.push([r, c, hamle[0], hamle[1]]);
          }
        }
      }
    }
    
    if (tumHamleler.length === 0) return;
    
    const seciliHamle = tumHamleler[Math.floor(Math.random() * tumHamleler.length)];
    this.engine.hamleUygula(seciliHamle[0], seciliHamle[1], seciliHamle[2], seciliHamle[3]);
  }
}

console.log('SİGMA CHESS - JavaScript Versiyonu');
console.log('Satranç motoru hazır!');

module.exports = SigmaChessGame;