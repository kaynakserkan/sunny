// Bölüm sonu kapısı. Tüm uzantılar toplanana kadar görünmez ve etkileşimsizdir;
// reveal() çağrılınca belirip oyuncuyla çakışma kontrolüne açılır.

class Door extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "door");

    this.isOpen = false;

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setAllowGravity(false);
    this.body.moves = false;
    this.setImmovable(true);
    this.setAlpha(0);
    this.setScale(0.6);
    this.body.enable = false;
  }

  reveal() {
    if (this.isOpen) {
      return;
    }
    this.isOpen = true;
    this.body.enable = true;

    this.scene.tweens.add({
      targets: this,
      alpha: 1,
      scale: 1,
      duration: 500,
      ease: "Back.easeOut",
    });
  }
}
