// Sunny - oyuncu tarafından kontrol edilen klasör karakteri.
// Sağ/sol hareket, ivmeli yavaşlama ve çift zıplama içeren platform fiziği.

class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "sunny");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setMaxVelocity(PLAYER.moveSpeed, 1000);
    this.setDragX(PLAYER.drag);
    this.body.setSize(PLAYER.width * 0.8, PLAYER.height * 0.85);

    this.jumpsUsed = 0;

    this.cursors = scene.input.keyboard.createCursorKeys();
    this.keys = scene.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      jump: Phaser.Input.Keyboard.KeyCodes.SPACE,
    });
  }

  update() {
    this._handleHorizontalMovement();
    this._handleJump();
  }

  _handleHorizontalMovement() {
    const movingLeft = this.cursors.left.isDown || this.keys.left.isDown;
    const movingRight = this.cursors.right.isDown || this.keys.right.isDown;

    if (movingLeft) {
      this.setAccelerationX(-PLAYER.acceleration);
      this.setFlipX(true);
    } else if (movingRight) {
      this.setAccelerationX(PLAYER.acceleration);
      this.setFlipX(false);
    } else {
      this.setAccelerationX(0);
    }
  }

  _handleJump() {
    if (this.body.onFloor()) {
      this.jumpsUsed = 0;
    }

    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.keys.jump);

    if (jumpPressed && this.jumpsUsed < PLAYER.maxJumps) {
      this.setVelocityY(-PLAYER.jumpVelocity);
      this.jumpsUsed += 1;
      this.scene.sound.play("sfxJump", { volume: 0.4 });
    }
  }
}
