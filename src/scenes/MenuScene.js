// Giriş ekranı. Sabit (kaymayan) tek kamera kullanır, bu yüzden Quiz'deki
// gibi kamera kayması kaynaklı tıklama sorunları burada söz konusu değildir.

class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    // Giriş ekranı oyun müziğini başlatan yer burası. "bgm" anahtarıyla
    // birden fazla Sound nesnesi olabilir (registerSoundFX'in BootScene'de
    // eklediği boşta duran nesne + her play() çağrısının oluşturduğu yeni
    // nesne); bu yüzden tek bir get() yerine, gerçekten çalan bir örnek var
    // mı diye getAll ile kontrol ediyoruz - "TEKRAR OYNA" ile tekrar bu
    // sahneye dönüldüğünde müziği üst üste bindirmemek için.
    const isBgmPlaying = this.sound.getAll("bgm").some((s) => s.isPlaying);
    if (!isBgmPlaying) {
      this.sound.play("bgm", { loop: true, volume: 0.5 });
    }

    this.cameras.main.setBackgroundColor(COLORS.background);
    this.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, "circuitBg").setOrigin(0, 0);

    this.add
      .text(GAME_WIDTH / 2, 140, "UZANTI AVCISI", {
        fontFamily: "Arial, sans-serif",
        fontSize: "64px",
        fontStyle: "bold",
        color: "#ffd23f",
      })
      .setOrigin(0.5)
      .setShadow(0, 4, "rgba(0,0,0,0.5)", 6);

    this.add
      .text(GAME_WIDTH / 2, 205, "Sunny'nin Macerası", {
        fontFamily: "Arial, sans-serif",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#2bd9ff",
      })
      .setOrigin(0.5);

    const sunny = this.add.image(GAME_WIDTH / 2, 350, "sunny").setScale(1.8);
    this.tweens.add({
      targets: sunny,
      y: 330,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });

    this._createPlayButton();

    new BtgBranding(this, GAME_WIDTH / 2, 585);

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT - 60, "← → hareket      ↑ / Boşluk: zıpla (havadayken bir daha bas, çift zıpla!)", {
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        color: "#9fb3d9",
      })
      .setOrigin(0.5);
  }

  _createPlayButton() {
    const x = GAME_WIDTH / 2;
    const y = 480;

    const bg = this.add.rectangle(x, y, 240, 64, 0x1f8a70, 1).setStrokeStyle(4, 0x4dffc0);
    this.add
      .text(x, y, "BAŞLA", {
        fontFamily: "Arial, sans-serif",
        fontSize: "28px",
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
      this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Level1Scene"));
    });
  }
}
