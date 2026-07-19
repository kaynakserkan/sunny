// Can (pil) yüzdesini yükselten toplanabilir öge. Collectible'dan farklı
// olarak eğitsel bilgi kartı açmaz, sadece HUD'daki pil yüzdesini artırır.
// Konumu her bölümde BaseLevelScene tarafından rastgele seçilir.

class HealthPickup extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "healthPickup");

    this.collected = false;

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setAllowGravity(false);
    this.setImmovable(true);
    this.body.moves = false;

    scene.tweens.add({
      targets: this,
      y: y - 10,
      duration: 750,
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
