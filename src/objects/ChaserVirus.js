// Daha tehlikeli bir virüs türü. Normal virüsten farklı olarak: belirli bir
// mesafe içindeyse devriye gezmeyi bırakıp doğrudan Sunny'ye doğru koşar,
// daha hızlıdır, dokunduğunda daha çok hasar verir ve ölmesi için tek değil
// İKİ ezme darbesi gerekir (ilk darbede sadece sersemler).

const CHASER_DETECTION_RANGE = 380;
const CHASER_CHASE_SPEED = 150;
const CHASER_PATROL_SPEED = 95;
const CHASER_DAMAGE = 35;
const CHASER_HEALTH = 2;
const CHASER_SCORE_VALUE = 100;

class ChaserVirus extends Virus {
  constructor(scene, x, y, range) {
    super(scene, x, y, range, CHASER_PATROL_SPEED);

    this.setTexture("chaserVirus");
    this.body.setSize(this.width * 0.8, this.height * 0.8);

    this.health = CHASER_HEALTH;
    this.damageAmount = CHASER_DAMAGE;
    this.scoreValue = CHASER_SCORE_VALUE;

    // hafif nabız animasyonu - tehdidi görsel olarak vurgular
    scene.tweens.add({
      targets: this,
      scale: 1.12,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });
  }

  update() {
    if (this.dead) {
      return;
    }

    const player = this.scene.player;
    const withinLeash = this.x > this.minX && this.x < this.maxX;

    if (player && withinLeash) {
      const distanceToPlayer = player.x - this.x;
      if (Math.abs(distanceToPlayer) <= CHASER_DETECTION_RANGE) {
        const direction = distanceToPlayer >= 0 ? 1 : -1;
        this.setVelocityX(direction * CHASER_CHASE_SPEED);
        this.setFlipX(direction < 0);
        return;
      }
    }

    super.update();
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
}
