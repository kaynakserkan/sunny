// Henüz gerçek sanat varlıklarımız yok, bu yüzden Sunny ve platformlar için
// basit yer tutucu (placeholder) dokular üretiyoruz. İleride bu dosya
// gerçek spritesheet/atlas yüklemeleriyle değiştirilecek.

class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  create() {
    // Tek gerçek görsel varlığımız: BT Günlükleri logosu (künye şeridi için).
    // Dosyadan (this.load.image) değil, gömülü base64 veriden (BtgLogoData.js)
    // yüklüyoruz - oyun bir sunucu olmadan doğrudan (file://) açıldığında
    // tarayıcılar normal görsel isteklerini CORS politikasıyla engelliyor;
    // data URI bu isteği tamamen ortadan kaldırarak sorunu çözüyor.
    this.textures.once(Phaser.Textures.Events.ADD, () => this._continueBoot());
    this.textures.addBase64("btgLogo", BTG_LOGO_DATA_URI);
  }

  _continueBoot() {
    this._createSunnyTexture();
    this._createGroundTexture();
    this._createCircuitBackgroundTexture("circuitBg", null);
    this._createCircuitBackgroundTexture("circuitBg1", (ctx, size) => this._drawDocumentMotif(ctx, size));
    this._createCircuitBackgroundTexture("circuitBg2", (ctx, size) => this._drawVideoMotif(ctx, size));
    this._createCircuitBackgroundTexture("circuitBg3", (ctx, size) => this._drawImageMotif(ctx, size));
    this._createCircuitBackgroundTexture("circuitBg4", (ctx, size) => this._drawSoundMotif(ctx, size));
    this._createCircuitBackgroundTexture("circuitBg5", (ctx, size) => this._drawSystemMotif(ctx, size));
    this._createExtensionTextures();
    this._createVirusTexture();
    this._createChaserVirusTexture();
    this._createFlyingVirusTexture();
    this._createDoorTexture();
    this._createHealthPickupTexture();

    registerSoundFX(this);

    this.scene.start("MenuScene");
  }

  _createSunnyTexture() {
    const g = this.add.graphics();
    const w = PLAYER.width;
    const h = PLAYER.height;

    // klasör gövdesi
    g.fillStyle(COLORS.sunnyBody, 1);
    g.fillRoundedRect(0, h * 0.2, w, h * 0.8, 10);

    // klasör sekmesi
    g.fillStyle(COLORS.sunnyTab, 1);
    g.fillRoundedRect(w * 0.1, 0, w * 0.45, h * 0.32, 6);

    // kawaii gözler
    g.fillStyle(COLORS.sunnyEye, 1);
    g.fillCircle(w * 0.38, h * 0.62, 4);
    g.fillCircle(w * 0.62, h * 0.62, 4);

    // gülümseme
    g.lineStyle(3, COLORS.sunnyEye, 1);
    g.beginPath();
    g.arc(w * 0.5, h * 0.66, w * 0.14, 0, Math.PI, false);
    g.strokePath();

    g.generateTexture("sunny", w, h);
    g.destroy();
  }

  _createGroundTexture() {
    const g = this.add.graphics();
    const size = 64;

    g.fillStyle(COLORS.ground, 1);
    g.fillRect(0, 0, size, size);

    g.fillStyle(COLORS.groundEdge, 1);
    g.fillRect(0, 0, size, 6);

    g.generateTexture("ground", size, size);
    g.destroy();
  }

  _createCircuitBackgroundTexture(key, drawMotif) {
    const size = 128;
    const texture = this.textures.createCanvas(key, size, size);
    const ctx = texture.getContext();

    ctx.fillStyle = "#0b1330";
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = "rgba(43, 217, 255, 0.18)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.5);
    ctx.lineTo(size * 0.5, size * 0.5);
    ctx.lineTo(size * 0.5, 0);
    ctx.moveTo(size * 0.5, size);
    ctx.lineTo(size * 0.5, size * 0.75);
    ctx.lineTo(size, size * 0.75);
    ctx.stroke();

    ctx.fillStyle = "rgba(43, 217, 255, 0.35)";
    ctx.beginPath();
    ctx.arc(size * 0.5, size * 0.5, 4, 0, Math.PI * 2);
    ctx.fill();

    if (drawMotif) {
      drawMotif(ctx, size);
    }

    texture.refresh();
  }

  // Bölüm 1 (Belgeler) arka planı: kıvrık köşeli sayfa + metin satırları.
  _drawDocumentMotif(ctx, size) {
    ctx.save();
    ctx.translate(size * 0.72, size * 0.1);
    ctx.globalAlpha = 0.16;

    ctx.fillStyle = "#8fd6ff";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(22, 0);
    ctx.lineTo(28, 6);
    ctx.lineTo(28, 34);
    ctx.lineTo(0, 34);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0b1330";
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(22, 6);
    ctx.lineTo(28, 6);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(11, 19, 48, 0.65)";
    ctx.lineWidth = 1.6;
    [12, 18, 24].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(5, y);
      ctx.lineTo(23, y);
      ctx.stroke();
    });

    ctx.restore();
  }

  // Bölüm 2 (Videolar) arka planı: ekran + oynat üçgeni.
  _drawVideoMotif(ctx, size) {
    ctx.save();
    ctx.translate(size * 0.66, size * 0.08);
    ctx.globalAlpha = 0.16;

    ctx.fillStyle = "#d68bff";
    ctx.beginPath();
    ctx.roundRect(0, 0, 34, 24, 4);
    ctx.fill();

    ctx.fillStyle = "#0b1330";
    ctx.beginPath();
    ctx.moveTo(12, 6);
    ctx.lineTo(12, 18);
    ctx.lineTo(24, 12);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Bölüm 3 (Görseller) arka planı: fotoğraf çerçevesi + dağ/güneş silüeti.
  _drawImageMotif(ctx, size) {
    ctx.save();
    ctx.translate(size * 0.68, size * 0.08);
    ctx.globalAlpha = 0.16;

    ctx.fillStyle = "#ffd28a";
    ctx.beginPath();
    ctx.roundRect(0, 0, 32, 26, 4);
    ctx.fill();

    ctx.fillStyle = "#0b1330";
    ctx.fillRect(3, 3, 26, 20);

    ctx.fillStyle = "#ffd28a";
    ctx.beginPath();
    ctx.arc(10, 10, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, 21);
    ctx.lineTo(13, 10);
    ctx.lineTo(18, 16);
    ctx.lineTo(23, 9);
    ctx.lineTo(27, 21);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Bölüm 4 (Sesler) arka planı: ekolayzer/ses dalgası çubukları.
  _drawSoundMotif(ctx, size) {
    ctx.save();
    ctx.translate(size * 0.7, size * 0.1);
    ctx.globalAlpha = 0.16;

    ctx.fillStyle = "#ffb3b3";
    [
      { x: 0, h: 10 },
      { x: 9, h: 18 },
      { x: 18, h: 26 },
      { x: 27, h: 14 },
    ].forEach((bar) => {
      ctx.beginPath();
      ctx.roundRect(bar.x, 26 - bar.h, 6, bar.h, 2);
      ctx.fill();
    });

    ctx.restore();
  }

  // Bölüm 5 (Sıkıştırılmış/Sistem) arka planı: fermuarlı zip dosyası.
  _drawSystemMotif(ctx, size) {
    ctx.save();
    ctx.translate(size * 0.7, size * 0.06);
    ctx.globalAlpha = 0.16;

    ctx.fillStyle = "#ffe27a";
    ctx.beginPath();
    ctx.roundRect(0, 0, 24, 32, 4);
    ctx.fill();

    ctx.strokeStyle = "#0b1330";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(12, 2);
    for (let y = 6; y < 30; y += 6) {
      ctx.lineTo(12 + (y % 12 === 0 ? 3 : -3), y);
    }
    ctx.stroke();

    ctx.restore();
  }

  _createExtensionTextures() {
    const size = 60;
    const allExtensions = [
      ...LEVEL1_EXTENSIONS,
      ...LEVEL2_EXTENSIONS,
      ...LEVEL3_EXTENSIONS,
      ...LEVEL4_EXTENSIONS,
      ...LEVEL5_EXTENSIONS,
    ];

    allExtensions.forEach((ext) => {
      const texture = this.textures.createCanvas(`ext-${ext.id}`, size, size);
      const ctx = texture.getContext();
      const hexColor = `#${ext.color.toString(16).padStart(6, "0")}`;

      ctx.fillStyle = hexColor;
      ctx.beginPath();
      ctx.roundRect(2, 2, size - 4, size - 4, 14);
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.stroke();

      ctx.fillStyle = "#0b1330";
      ctx.font = "bold 13px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ext.label, size / 2, size / 2 + 1);

      texture.refresh();
    });
  }

  _createVirusTexture() {
    const g = this.add.graphics();
    const size = 56;
    const cx = size / 2;
    const cy = size / 2;
    const spikes = 10;
    const outerR = size / 2;
    const innerR = size / 2.6;

    g.fillStyle(COLORS.virusBody, 1);
    g.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI * i) / spikes;
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      if (i === 0) {
        g.moveTo(px, py);
      } else {
        g.lineTo(px, py);
      }
    }
    g.closePath();
    g.fillPath();

    // glitch rengi kayması (kromatik aberasyon hissi)
    g.fillStyle(COLORS.virusGlitchA, 0.25);
    g.fillCircle(cx - 4, cy - 2, innerR * 0.9);
    g.fillStyle(COLORS.virusGlitchB, 0.18);
    g.fillCircle(cx + 4, cy + 2, innerR * 0.9);

    // gözler
    g.fillStyle(0xffffff, 1);
    g.fillCircle(cx - 10, cy - 2, 7);
    g.fillCircle(cx + 10, cy - 2, 7);
    g.fillStyle(0x0b1330, 1);
    g.fillCircle(cx - 8, cy - 1, 3.5);
    g.fillCircle(cx + 12, cy - 1, 3.5);

    g.generateTexture("virus", size, size);
    g.destroy();
  }

  // ChaserVirus için daha büyük, koyu ve kızgın ifadeli bir doku.
  _createChaserVirusTexture() {
    const g = this.add.graphics();
    const size = 72;
    const cx = size / 2;
    const cy = size / 2;
    const spikes = 12;
    const outerR = size / 2;
    const innerR = size / 2.8;

    g.fillStyle(0x7a1438, 1);
    g.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI * i) / spikes;
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      if (i === 0) {
        g.moveTo(px, py);
      } else {
        g.lineTo(px, py);
      }
    }
    g.closePath();
    g.fillPath();

    g.fillStyle(0xff2b6b, 0.3);
    g.fillCircle(cx - 5, cy - 3, innerR);
    g.fillStyle(0x2bd9ff, 0.18);
    g.fillCircle(cx + 5, cy + 3, innerR);

    // büyük, kızgın gözler
    g.fillStyle(0xffffff, 1);
    g.fillCircle(cx - 14, cy - 3, 9);
    g.fillCircle(cx + 14, cy - 3, 9);
    g.fillStyle(0xff0000, 1);
    g.fillCircle(cx - 11, cy - 2, 4.5);
    g.fillCircle(cx + 17, cy - 2, 4.5);

    // çatık kaşlar
    g.lineStyle(3, 0xffffff, 1);
    g.beginPath();
    g.moveTo(cx - 22, cy - 14);
    g.lineTo(cx - 8, cy - 9);
    g.moveTo(cx + 22, cy - 14);
    g.lineTo(cx + 8, cy - 9);
    g.strokePath();

    g.generateTexture("chaserVirus", size, size);
    g.destroy();
  }

  // FlyingVirus için kanatlı, toksik yeşil bir doku.
  _createFlyingVirusTexture() {
    const g = this.add.graphics();
    const size = 64;
    const cx = size / 2;
    const cy = size / 2;
    const spikes = 10;
    const outerR = size / 2.3;
    const innerR = size / 3.2;

    // kanatlar (gövdenin arkasında kalsın diye önce çiziliyor)
    g.fillStyle(0xe8ffb0, 0.55);
    g.fillEllipse(cx - 23, cy - 6, 24, 14);
    g.fillEllipse(cx + 23, cy - 6, 24, 14);

    // dikenli gövde
    g.fillStyle(0x9acd32, 1);
    g.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI * i) / spikes;
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      if (i === 0) {
        g.moveTo(px, py);
      } else {
        g.lineTo(px, py);
      }
    }
    g.closePath();
    g.fillPath();

    g.fillStyle(0xffffff, 0.2);
    g.fillCircle(cx, cy, innerR);

    // gözler
    g.fillStyle(0xffffff, 1);
    g.fillCircle(cx - 9, cy - 2, 6);
    g.fillCircle(cx + 9, cy - 2, 6);
    g.fillStyle(0x0b1330, 1);
    g.fillCircle(cx - 7, cy - 1, 3);
    g.fillCircle(cx + 11, cy - 1, 3);

    g.generateTexture("flyingVirus", size, size);
    g.destroy();
  }

  _createDoorTexture() {
    const g = this.add.graphics();
    const w = 80;
    const h = 140;

    g.fillStyle(0x0b1330, 1);
    g.fillRoundedRect(4, 4, w - 8, h - 8, 14);

    g.lineStyle(5, COLORS.circuitLine, 1);
    g.strokeRoundedRect(4, 4, w - 8, h - 8, 14);

    g.fillStyle(COLORS.circuitLine, 0.35);
    g.fillRoundedRect(14, 14, w - 28, h - 28, 10);

    g.fillStyle(0xffffff, 0.9);
    g.fillTriangle(w / 2 - 10, h / 2 - 14, w / 2 - 10, h / 2 + 14, w / 2 + 14, h / 2);

    g.generateTexture("door", w, h);
    g.destroy();
  }

  // Can yükselten toplanabilir için pil+artı şeklinde bir doku.
  _createHealthPickupTexture() {
    const g = this.add.graphics();
    const w = 44;
    const h = 28;

    g.fillStyle(0x0b1330, 1);
    g.fillRoundedRect(0, 0, w, h, 6);
    g.lineStyle(3, 0x4dffc0, 1);
    g.strokeRoundedRect(0, 0, w, h, 6);

    // pil ucu (terminal)
    g.fillStyle(0x4dffc0, 1);
    g.fillRoundedRect(w, h / 2 - 5, 5, 10, 2);

    // dolum
    g.fillStyle(0x4dffc0, 0.85);
    g.fillRoundedRect(4, 4, w - 8, h - 8, 3);

    // artı işareti
    g.fillStyle(0x0b1330, 1);
    g.fillRect(w / 2 - 2, 6, 4, h - 12);
    g.fillRect(6, h / 2 - 2, w - 12, 4);

    g.generateTexture("healthPickup", w + 5, h);
    g.destroy();
  }
}
