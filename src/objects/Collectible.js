// Bölüme özel dosya uzantısı ikonlarını temsil eden toplanabilir nesne.
// Her örnek kendi uzantı verisini (extensionData) taşır; bu veri ileride
// eğitsel bilgi kartı ve bölüm sonu quiz'i tarafından okunacak.

class Collectible extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, extensionData) {
    super(scene, x, y, `ext-${extensionData.id}`);

    this.extensionData = extensionData;
    this.collected = false;

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setAllowGravity(false);
    this.setImmovable(true);
    // Gövdenin kendi konumunu otoritatif sayıp sprite'ı her karede geri
    // çekmesini engeller; böylece tween (y/angle) konumu çekişmeden sürer.
    this.body.moves = false;

    scene.tweens.add({
      targets: this,
      y: y - 10,
      angle: 6,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });
  }

  collect() {
    if (this.collected) {
      return;
    }
    this.collected = true;
    this.body.enable = false;

    this.scene.tweens.add({
      targets: this,
      scale: 1.5,
      alpha: 0,
      duration: 220,
      ease: "Back.easeIn",
      onComplete: () => this.destroy(),
    });
  }
}
