// Oyun bitiş ekranı. Bölüm 5 testi geçilince buraya gelinir. MenuScene
// gibi sabit (kaymayan) tek kamera kullanır, tıklama sorunu olmaz.

class EndScene extends Phaser.Scene {
  constructor() {
    super("EndScene");
  }

  init(data) {
    this.finalScore = (data && data.score) || 0;
  }

  create() {
    this.cameras.main.setBackgroundColor(COLORS.background);
    this.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, "circuitBg").setOrigin(0, 0);

    this.add
      .text(GAME_WIDTH / 2, 60, "TEBRİKLER!", {
        fontFamily: "Arial, sans-serif",
        fontSize: "56px",
        fontStyle: "bold",
        color: "#ffd23f",
      })
      .setOrigin(0.5)
      .setShadow(0, 4, "rgba(0,0,0,0.5)", 6);

    this.add
      .text(GAME_WIDTH / 2, 112, "Sunny tüm dosya uzantılarını öğrendi ve bilgisayarı virüslerden kurtardı!", {
        fontFamily: "Arial, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#2bd9ff",
      })
      .setOrigin(0.5);

    const sunny = this.add.image(GAME_WIDTH / 2, 178, "sunny").setScale(1.3);
    this.tweens.add({
      targets: sunny,
      y: 168,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });

    this.add
      .text(GAME_WIDTH / 2, 240, `Toplam Puan: ${this.finalScore}`, {
        fontFamily: "Arial, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#4dffc0",
      })
      .setOrigin(0.5);

    // Bilgi kartı, ikon ızgarasının (9x2) ÜSTÜNDE, skor metni ile ızgara
    // arasında ayrılmış bir bantta gösterilir - ızgarayı asla kapatmaz.
    this.infoCard = new InfoCard(this, { x: GAME_WIDTH / 2, y: 337 });

    this._buildExtensionRecap();
    this._createPlayAgainButton();

    new BtgBranding(this, GAME_WIDTH / 2, 692);
  }

  _buildExtensionRecap() {
    const allExtensions = [
      ...LEVEL1_EXTENSIONS,
      ...LEVEL2_EXTENSIONS,
      ...LEVEL3_EXTENSIONS,
      ...LEVEL4_EXTENSIONS,
      ...LEVEL5_EXTENSIONS,
    ];

    this.add
      .text(GAME_WIDTH / 2, 430, "Öğrendiğin uzantılar (bilgi kartı için tıkla):", {
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        color: "#9fb3d9",
      })
      .setOrigin(0.5);

    const cols = 9;
    const spacing = 56;
    const startX = GAME_WIDTH / 2 - ((cols - 1) * spacing) / 2;
    const startY = 480;

    allExtensions.forEach((ext, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * spacing;
      const y = startY + row * spacing;

      const icon = this.add.image(x, y, `ext-${ext.id}`).setDisplaySize(40, 40);
      icon.setInteractive({ useHandCursor: true });
      icon.on("pointerover", () => icon.setDisplaySize(46, 46));
      icon.on("pointerout", () => icon.setDisplaySize(40, 40));
      icon.on("pointerdown", () => {
        this.sound.play("sfxClick", { volume: 0.3 });
        this.infoCard.show(ext);
      });
    });
  }

  _createPlayAgainButton() {
    const x = GAME_WIDTH / 2;
    const y = 620;

    const bg = this.add.rectangle(x, y, 240, 64, 0x1f8a70, 1).setStrokeStyle(4, 0x4dffc0);
    this.add
      .text(x, y, "TEKRAR OYNA", {
        fontFamily: "Arial, sans-serif",
        fontSize: "22px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    bg.setInteractive({ useHandCursor: true });
    bg.on("pointerover", () => bg.setFillStyle(0x26a888, 1));
    bg.on("pointerout", () => bg.setFillStyle(0x1f8a70, 1));
    bg.on("pointerdown", () => {
      bg.disableInteractive();
      this.sound.play("sfxClick", { volume: 0.4 });
      this.cameras.main.fadeOut(250, 11, 19, 48);
      this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("MenuScene"));
    });
  }
}
