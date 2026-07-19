// Kırmızı, dikenli bilgisayar virüsü. Spawn noktası etrafında belirlenen
// menzilde devriye gezer; üstüne zıplanırsa ölür, yandan/alttan değilirse
// Sunny'ye zarar verir (bu karar Level1Scene'in collider callback'inde alınır).

class Virus extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, range, speed = 80) {
    super(scene, x, y, "virus");

    this.dead = false;
    this.minX = x - range;
    this.maxX = x + range;
    this.speed = speed;
    this.direction = 1;

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setImmovable(true);
    this.body.setSize(this.width * 0.8, this.height * 0.8);
    this.setVelocityX(this.speed);
  }

  update() {
    if (this.dead) {
      return;
    }
    if (this.x <= this.minX) {
      this.direction = 1;
    } else if (this.x >= this.maxX) {
      this.direction = -1;
    }
    // Hız her karede yeniden onaylanır (yalnızca sınırlarda ayarlanmaz).
    // Bir çarpışma vb. yüzünden hız anlık olarak sıfırlanırsa, sınırların
    // ortasında kalıp sonsuza dek hareketsiz kalmaması için bu gerekli -
    // önceki sürümde tam olarak bu yüzden bir virüs kalıcı olarak donuyordu.
    this.setVelocityX(this.direction * this.speed);
    this.setFlipX(this.direction < 0);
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

  // Üstüne ezme darbesi alındığında çağrılır. Normal virüs tek darbede
  // ölür; daha zorlu türler (örn. ChaserVirus) bunu ezilmesi birden fazla
  // darbe gerekecek şekilde override eder. Bu darbe virüsü öldürdüyse true
  // döner (puan/efekt kararı bu dönüş değerine göre verilir).
  takeStompHit() {
    this.die();
    return true;
  }
}
