// ==========================================
// SIGMA ARENA - JavaScript Versiyonu
// Shoot'em Up Oyunu
// ==========================================

class SigmaArena {
  constructor(width = 900, height = 700) {
    this.width = width;
    this.height = height;
    this.oyuncular = [];
    this.dusmanlar = [];
    this.mermiler = [];
    this.puan = 0;
    this.yuklekSkor = 0;
    this.oyunBasladi = false;
    this.oyunDurdu = false;
    this.mod = '1P'; // '1P' veya '2P'
    this.bosHavaDa = false;
    this.bossHayata = 20;
  }

  oyuncuEkle(x, y, renk = 'lime') {
    const oyuncu = {
      x: x,
      y: y,
      genislik: 40,
      yukseklik: 40,
      hiz: 7,
      dashHiz: 18,
      yonelim: 'UP',
      can: 5,
      enerji: 0,
      mermi: [],
      renk: renk,
      id: this.oyuncular.length
    };
    this.oyuncular.push(oyuncu);
    return oyuncu;
  }

  dusman_olustur() {
    // Rastgele düşman oluştur
    const dusman = {
      x: Math.random() * (this.width - 50),
      y: Math.random() * (this.height - 200),
      genislik: 30,
      yukseklik: 30,
      hiz: Math.random() * 2 + 2,
      can: 1,
      ates_zamani: 0,
      ates_hizi: 90
    };
    this.dusmanlar.push(dusman);
  }

  boss_olustur() {
    if (!this.bosHavaDa && this.puan > 0 && this.puan % 160 === 0) {
      this.boss = {
        x: this.width / 2 - 50,
        y: 100,
        genislik: 100,
        yukseklik: 100,
        can: 20,
        ates_zamani: 0,
        ates_hizi: 60,
        hiz: 3,
        yonelim: 1
      };
      this.bosHavaDa = true;
    }
  }

  mermi_gonder(oyuncu, vx, vy) {
    const mermi = {
      x: oyuncu.x + 20,
      y: oyuncu.y + 20,
      vx: vx,
      vy: vy,
      sahip: oyuncu.id,
      yaricap: 5
    };
    this.mermiler.push(mermi);
  }

  guncelle(tuslar) {
    if (!this.oyunBasladi) return;
    if (this.oyunDurdu) return;

    // Oyuncu Hareketi
    for (let oyuncu of this.oyuncular) {
      oyuncu.x += oyuncu.hiz * (tuslar['ArrowRight'] || tuslar['d'] ? 1 : 0);
      oyuncu.x -= oyuncu.hiz * (tuslar['ArrowLeft'] || tuslar['a'] ? 1 : 0);
      oyuncu.y += oyuncu.hiz * (tuslar['ArrowDown'] || tuslar['s'] ? 1 : 0);
      oyuncu.y -= oyuncu.hiz * (tuslar['ArrowUp'] || tuslar['w'] ? 1 : 0);

      // Sınırlar
      oyuncu.x = Math.max(0, Math.min(oyuncu.x, this.width - oyuncu.genislik));
      oyuncu.y = Math.max(0, Math.min(oyuncu.y, this.height - oyuncu.yukseklik));

      // Enerji artışı
      oyuncu.enerji = Math.min(100, oyuncu.enerji + 0.5);
    }

    // Düşman Hareketi
    for (let dusman of this.dusmanlar) {
      dusman.x += dusman.hiz;
      if (dusman.x < 0 || dusman.x > this.width) dusman.hiz *= -1;
    }

    // Mermi Güncelleme
    for (let i = this.mermiler.length - 1; i >= 0; i--) {
      let mermi = this.mermiler[i];
      mermi.x += mermi.vx;
      mermi.y += mermi.vy;

      // Ekran Dışında mı?
      if (mermi.x < 0 || mermi.x > this.width || mermi.y < 0 || mermi.y > this.height) {
        this.mermiler.splice(i, 1);
        continue;
      }

      // Düşman Çarpışması
      for (let j = this.dusmanlar.length - 1; j >= 0; j--) {
        let dusman = this.dusmanlar[j];
        if (this.carpismaKontrol(mermi, dusman)) {
          dusman.can -= 1;
          this.mermiler.splice(i, 1);
          this.puan += 10;
          
          if (dusman.can <= 0) {
            this.dusmanlar.splice(j, 1);
          }
          break;
        }
      }
    }

    // Boss Güncelleme
    if (this.bosHavaDa && this.boss) {
      this.boss.x += this.boss.hiz * this.boss.yonelim;
      if (this.boss.x < 0 || this.boss.x > this.width - 100) {
        this.boss.yonelim *= -1;
      }

      this.boss.ates_zamani++;
      if (this.boss.ates_zamani >= this.boss.ates_hizi) {
        // Boss ateş etsin
        this.mermiler.push({
          x: this.boss.x + 50,
          y: this.boss.y + 80,
          vx: -3,
          vy: 5,
          sahip: 'boss',
          yaricap: 8
        });
        this.boss.ates_zamani = 0;
      }
    }

    this.boss_olustur();
  }

  carpismaKontrol(obj1, obj2) {
    return (
      obj1.x < obj2.x + obj2.genislik &&
      obj1.x + (obj1.yaricap || obj1.genislik) > obj2.x &&
      obj1.y < obj2.y + obj2.yukseklik &&
      obj1.y + (obj1.yaricap || obj1.yukseklik) > obj2.y
    );
  }

  baslat() {
    this.oyunBasladi = true;
    this.oyuncuEkle(100, this.height - 100, 'lime');
    if (this.mod === '2P') {
      this.oyuncuEkle(this.width - 100, this.height - 100, 'magenta');
    }
  }

  oyunuDurdur() {
    this.oyunDurdu = !this.oyunDurdu;
  }

  oyunuSifirla() {
    this.oyuncular = [];
    this.dusmanlar = [];
    this.mermiler = [];
    this.puan = 0;
    this.oyunBasladi = false;
    this.oyunDurdu = false;
    this.bosHavaDa = false;
    this.bossHayata = 20;
  }
}

console.log('SİGMA ARENA - JavaScript Versiyonu');
console.log('Oyun motoru hazır!');

module.exports = SigmaArena;