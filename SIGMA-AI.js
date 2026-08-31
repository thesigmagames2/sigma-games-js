// ==========================================
// SIGMA AI - JavaScript Versiyonu
// Yapay Zeka Destekçiniz
// ==========================================

const fs = require('fs');
const readline = require('readline');
const https = require('https');

class SigmaAI {
  constructor() {
    this.dosyaYolu = 'sigma_hafiza.txt';
    this.kullaniciAdi = this.ismiYukle();
    this.hesapAsama = 0;
    this.tkmAsama = 0;
    this.sayi1 = 0;
    this.islem = '';
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    this.baslanticMesaji();
  }

  ismiYukle() {
    try {
      if (fs.existsSync(this.dosyaYolu)) {
        return fs.readFileSync(this.dosyaYolu, 'utf-8').trim();
      }
    } catch (e) {
      console.error('Dosya okuma hatası:', e);
    }
    return '';
  }

  ismiKaydet(isim) {
    try {
      fs.writeFileSync(this.dosyaYolu, isim, 'utf-8');
    } catch (e) {
      console.error('Dosya yazma hatası:', e);
    }
  }

  asistanYaz(mesaj) {
    console.log(`\x1b[33m>>> \x1b[0m${mesaj}`);
  }

  baslanticMesaji() {
    this.asistanYaz('SİSTEM HAZIR.');
    if (this.kullaniciAdi) {
      this.asistanYaz(`Tekrar hoş geldin ${this.kullaniciAdi}! Cevabını Bekliyorum...`);
    } else {
      this.asistanYaz('Cevap bekleniyor...');
    }
    this.sorAl();
  }

  sorAl() {
    const kim = this.kullaniciAdi || 'Kullanıcı';
    this.rl.question(`${kim}: `, (hamSoru) => {
      if (!hamSoru.trim()) {
        this.sorAl();
        return;
      }
      this.cevapVer(hamSoru);
    });
  }

  cevapVer(hamSoru) {
    const soru = hamSoru.toLowerCase().trim();
    const kim = this.kullaniciAdi || 'Kullanıcı';

    // TAŞKAĞITMAKAS MODU
    if (this.tkmAsama === 1) {
      const secenekler = ['taş', 'kağıt', 'makas'];
      if (secenekler.includes(soru)) {
        const botSecim = secenekler[Math.floor(Math.random() * secenekler.length)];
        this.asistanYaz(`Benim seçimim: ${botSecim.toUpperCase()} 🤖`);
        
        if (soru === botSecim) {
          this.asistanYaz('Berabere! İkimiz de aynı şeyi düşündük.');
        } else if (
          (soru === 'taş' && botSecim === 'makas') ||
          (soru === 'kağıt' && botSecim === 'taş') ||
          (soru === 'makas' && botSecim === 'kağıt')
        ) {
          this.asistanYaz(`Tebrikler ${kim}, sen kazandın! 🎉`);
        } else {
          this.asistanYaz('Ha ha! Ben kazandım! 😎');
        }
        this.tkmAsama = 0;
      } else if (['çık', 'yeter', 'iptal'].some(t => soru.includes(t))) {
        this.asistanYaz('Sigma Taş Kağıt Makas oyunundan çıkıldı.');
        this.tkmAsama = 0;
      } else {
        this.asistanYaz('Lütfen sadece taş, kağıt veya makas yaz. (Çıkmak için iptal yazabilirsin)');
      }
      this.sorAl();
      return;
    }

    // HESAP MAKİNESİ MODU
    if (this.hesapAsama === 1) {
      if (['çık', 'iptal'].some(t => soru.includes(t))) {
        this.asistanYaz('Hesap makinesi modundan çıkıldı.');
        this.hesapAsama = 0;
        this.sorAl();
        return;
      }
      const sayi = parseFloat(soru);
      if (!isNaN(sayi)) {
        this.sayi1 = sayi;
        this.asistanYaz(`İşlemi gir ${kim}: (+, -, *, /)`);
        this.hesapAsama = 2;
      } else {
        this.asistanYaz('Hata! Lütfen geçerli bir sayı gir.');
      }
      this.sorAl();
      return;
    }

    if (this.hesapAsama === 2) {
      if (['+', '-', '*', '/'].includes(soru)) {
        this.islem = soru;
        this.asistanYaz(`İkinci sayıyı gir ${kim}:`);
        this.hesapAsama = 3;
      } else {
        this.asistanYaz('Sadece +, -, * veya / girebilirsin.');
      }
      this.sorAl();
      return;
    }

    if (this.hesapAsama === 3) {
      const sayi2 = parseFloat(soru);
      if (!isNaN(sayi2)) {
        let sonuc;
        if (this.islem === '+') sonuc = this.sayi1 + sayi2;
        else if (this.islem === '-') sonuc = this.sayi1 - sayi2;
        else if (this.islem === '*') sonuc = this.sayi1 * sayi2;
        else if (this.islem === '/') sonuc = sayi2 !== 0 ? this.sayi1 / sayi2 : 'Sıfıra bölünemez!';
        
        this.asistanYaz(`Sonuç: ${sonuc}`);
        this.hesapAsama = 0;
      } else {
        this.asistanYaz('Hata! Lütfen bir sayı gir.');
      }
      this.sorAl();
      return;
    }

    // KOMUTLAR
    const komutlar = {
      'taş kağıt makas': () => {
        this.asistanYaz('Sigma Taş Kağıt Makasa hoş geldin! Seçimini yap: Taş, Kağıt veya Makas?');
        this.tkmAsama = 1;
      },
      'hesap': () => {
        this.asistanYaz(`Sigma Hesap Modu aktif. Birinci sayıyı gir ${kim}:`);
        this.hesapAsama = 1;
      },
      'kimsin': () => {
        this.asistanYaz('Ben Sigma AI. Senin kişisel, profesyonel ve yenilmez yapay zeka asistanım! 🚀');
      },
      'zar at': () => {
        const zar = Math.floor(Math.random() * 6) + 1;
        this.asistanYaz(`Zar atılıyor... 🎲 Ve sonuç: ${zar}!`);
      },
      'yazı tura': () => {
        const para = Math.random() > 0.5 ? 'Yazı' : 'Tura';
        this.asistanYaz(`Demir para havaya atıldı... Düştü! Sonuç: ${para}`);
      }
    };

    // Komut kontrolü
    for (const [komut, fonksiyon] of Object.entries(komutlar)) {
      if (soru.includes(komut)) {
        fonksiyon();
        this.sorAl();
        return;
      }
    }

    // İsim Ayarlama
    if (soru.startsWith('adım ') || soru.startsWith('ismim ') || soru.startsWith('benim adım ')) {
      const yeniIsim = hamSoru.split(' ').pop().charAt(0).toUpperCase() + hamSoru.split(' ').pop().slice(1);
      this.kullaniciAdi = yeniIsim;
      this.ismiKaydet(yeniIsim);
      this.asistanYaz(`Seni anladım! Artık sana '${yeniIsim}' olarak hitap edeceğim! ✅`);
      this.sorAl();
      return;
    }

    // Bilinmeyen Komut
    this.asistanYaz(`Ne dediğini tam olarak anlayamadım ${kim}. Lütfen küçük harfle yazarsan anlayabilirim.`);
    this.sorAl();
  }
}

// BAŞLAT
const sigma = new SigmaAI();