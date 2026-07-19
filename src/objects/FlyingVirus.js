// Uçan, en zor ölen virüs türü. Yer çekiminden etkilenmez; yatayda devriye
// gezerken dikey olarak sinüs dalgasıyla süzülür. Konumunu (Collectible/Door
// gibi) doğrudan kendisi yönetir - body.moves=false olduğu için fizik
// motoruyla çekişmez. Uçabildiği için boşlukların/uçurumların üzerinde de
// devriye gezebilir. Ölmesi için ÜÇ ezme darbesi gerekir (ilk iki darbede
// sadece sersemler).

const FLYING_HEALTH = 3;
const FLYING_DAMAGE = 30;
const FLYING_SCORE_VALUE = 120;
const FLYING_SPEED = 70;
const FLYING_BOB_AMPLITUDE = 50;
const FLYING_BOB_SPEED = 2.2; // radyan/sn

class FlyingVirus extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, range) {
    super(scene, x, y, "flyingVirus");

    this.dead = false;
    this.minX = x - range;
    this.maxX = x + range;
    this.baseY = y;
    this.direction = 1;
    this.bobAngle = Math.random() * Math.PI * 2; // her biri farklı fazda başlasın

    this.health = FLYING_HEALTH;
    this.damageAmount = FLYING_DAMAGE;
    this.scoreValue = FLYING_SCORE_VALUE;

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setAllowGravity(false);
    this.setImmovable(true);
    this.body.moves = false;
    this.body.setSize(this.width * 0.8, this.height * 0.8);
  }

  update(time, delta) {
    if (this.dead) {
      return;
    }

    const dt = delta / 1000;

    this.x += this.direction * FLYING_SPEED * dt;
    if (this.x <= this.minX) {
      this.direction = 1;
      this.setFlipX(false);
    } else if (this.x >= this.maxX) {
      this.direction = -1;
      this.setFlipX(true);
    }

    this.bobAngle += FLYING_BOB_SPEED * dt;
    this.y = this.baseY + Math.sin(this.bobAngle) * FLYING_BOB_AMPLITUDE;
  }

  takeStompHit() {
    this.health -= 1;
    if (this.health <= 0) {
      this.die();
      return true;
    }

    this._flashHurt();
    return false;
  }

  _flashHurt() {
    this.scene.tweens.add({
      targets: this,
      alpha: 0.3,
      duration: 80,
      yoyo: true,
      repeat: 2,
      onComplete: () => this.setAlpha(1),
    });
  }

  die() {
    if (this.dead) {
      return;
    }
    this.dead = true;
    this.body.enable = false;

    this.scene.tweens.add({
      targets: this,
      scaleX: 1.3,
      scaleY: 0.2,
      alpha: 0,
      duration: 250,
      ease: "Cubic.easeIn",
      onComplete: () => this.destroy(),
    });
  }
}
