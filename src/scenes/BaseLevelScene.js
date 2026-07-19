// Tüm bölümlerin ortak iskeleti: zemin/platform inşası, toplanabilirler,
// virüsler, kapı, quiz, puan/can sistemi ve bölümler arası geçiş. Her bölüm
// bu sınıfı extend edip kendi uzantı listesini, yerleşim verisini ve
// sıradaki bölümün sahne anahtarını (varsa) sağlar.

const SCORE_PER_COLLECTIBLE = 100;
const SCORE_PER_VIRUS_KILL = 50;
const VIRUS_DAMAGE = 25;
const INVINCIBILITY_MS = 900;
const PIT_FALL_DEATH_Y = GAME_HEIGHT + 50;
const FAIL_RESTART_DELAY_MS = 2000;
const HEALTH_PICKUP_COUNT = 2;
const HEALTH_PICKUP_MIN_GAP = 140;
const HEALTH_PICKUP_AMOUNT = 20;

class BaseLevelScene extends Phaser.Scene {
  constructor(sceneKey, extensions, layout, nextSceneKey) {
    super(sceneKey);
    this.extensions = extensions;
    this.layout = layout;
    this.nextSceneKey = nextSceneKey;
  }

  init(data) {
    this.incomingScore = (data && data.score) || 0;
    this.incomingHealth = data && typeof data.health === "number" ? data.health : 100;
  }

  create() {
    this.cameras.main.setBackgroundColor(COLORS.background);
    this._buildBackdrop();

    this.platforms = this.physics.add.staticGroup();
    this._buildGroundSegments();
    this._buildPlatforms();

    this.player = new Player(this, this.layout.playerStart.x, this.layout.playerStart.y);
    this.physics.add.collider(this.player, this.platforms);

    this.collectedExtensions = [];
    this.collectibles = this.physics.add.group();
    this._buildCollectibles();
    this.physics.add.overlap(this.player, this.collectibles, this._onCollect, undefined, this);

    this._buildHealthPickups();

    this.viruses = this.physics.add.group();
    this._buildViruses();
    this._buildChasers();
    this._buildFlyingViruses();
    this.physics.add.collider(this.viruses, this.platforms);
    this.physics.add.collider(this.player, this.viruses, this._onVirusCollide, undefined, this);

    this.door = new Door(this, this.layout.door.x, this.layout.door.y);
    this.physics.add.overlap(this.player, this.door, this._onReachDoor, undefined, this);

    this._setupWorldAndCamera();

    this.score = this.incomingScore;
    this.health = this.incomingHealth;
    this.isInvincible = false;
    this.levelComplete = false;
    this.quizActive = false;

    this.infoCard = new InfoCard(this);
    this.hud = new HUD(this);
    this.hud.setScore(this.score);
    this.hud.setHealth(this.health);

    // Quiz, sabit (kaymayan) ayrı bir kamerada gösterilir. Ana kamera
    // bölüm boyunca kaydığı için scrollFactor(0) tek başına tıklama
    // tespiti için güvenilir değildir (Phaser'da bilinen bir sınırlama).
    // Bu noktaya kadar eklenen her şeyi (oyun dünyası + InfoCard + HUD)
    // yeni kameraya görmezden getirterek, sonradan eklenecek quiz'i
    // sadece bu sabit kamerada bırakıyoruz.
    this.uiCamera = this.cameras.add(0, 0, GAME_WIDTH, GAME_HEIGHT);
    this.uiCamera.ignore(this.children.list.slice());

    this.quiz = new Quiz(this, this.extensions);
    this.cameras.main.ignore(this.quiz.container);
  }

  update(time, delta) {
    this.player.update();
    this.viruses.children.iterate((virus) => virus && virus.update(time, delta));

    if (!this.levelComplete && this.player.y > PIT_FALL_DEATH_Y) {
      this._onPlayerFellInPit();
    }
  }

  _buildBackdrop() {
    this.add
      .tileSprite(0, 0, this.layout.width, GAME_HEIGHT, this.layout.backgroundKey)
      .setOrigin(0, 0)
      .setScrollFactor(0.4);
  }

  _buildGroundSegments() {
    this.layout.groundSegments.forEach((segment) => {
      this._addPlatformRow(segment.startTile * TILE_SIZE, GAME_HEIGHT - TILE_SIZE, segment.tileCount);
    });
  }

  _buildPlatforms() {
    this.layout.platforms.forEach((platform) => {
      this._addPlatformRow(platform.x, platform.y, platform.tiles);
    });
  }

  _addPlatformRow(startX, y, tileCount) {
    for (let i = 0; i < tileCount; i++) {
      this.platforms
        .create(startX + i * TILE_SIZE, y, "ground")
        .setOrigin(0, 0)
        .refreshBody();
    }
  }

  _buildCollectibles() {
    this.layout.collectibles.forEach((entry) => {
      const extensionData = this.extensions.find((ext) => ext.id === entry.extensionId);
      const collectible = new Collectible(this, entry.x, entry.y, extensionData);
      this.collectibles.add(collectible);
    });
  }

  // Her bölümde, zemin/platform yüzeylerinden rastgele seçilen 2 noktada
  // can (pil) yüzdesini yükselten toplanabilirler oluşturur. Adaylar her
  // zaman ulaşılabilir bir yüzeyin üzerinden seçilir; toplanabilirlere,
  // kapıya ve oyuncunun başlangıcına çok yakın noktalar elenir.
  _buildHealthPickups() {
    const candidates = this._collectHealthPickupCandidates();
    const chosen = Phaser.Utils.Array.Shuffle(candidates).slice(0, HEALTH_PICKUP_COUNT);

    this.healthPickups = this.physics.add.group();
    chosen.forEach(({ x, y }) => {
      const pickup = new HealthPickup(this, x, y);
      this.healthPickups.add(pickup);
    });

    this.physics.add.overlap(this.player, this.healthPickups, this._onCollectHealth, undefined, this);
  }

  _collectHealthPickupCandidates() {
    const points = [];
    const blockers = [
      this.layout.door,
      ...this.layout.collectibles,
      { x: this.layout.playerStart.x, y: this.layout.playerStart.y },
    ];

    const isFarEnough = (x, y) =>
      points.every((p) => Phaser.Math.Distance.Between(p.x, p.y, x, y) > HEALTH_PICKUP_MIN_GAP) &&
      blockers.every((b) => Phaser.Math.Distance.Between(b.x, b.y, x, y) > HEALTH_PICKUP_MIN_GAP);

    this.layout.groundSegments.forEach((segment) => {
      const segStartX = segment.startTile * TILE_SIZE;
      const segWidth = segment.tileCount * TILE_SIZE;
      const y = GAME_HEIGHT - TILE_SIZE - 70;
      const sampleCount = Math.max(1, Math.floor(segWidth / 320));

      for (let i = 0; i < sampleCount; i++) {
        const x = segStartX + ((i + 1) * segWidth) / (sampleCount + 1);
        if (isFarEnough(x, y)) {
          points.push({ x, y });
        }
      }
    });

    this.layout.platforms.forEach((platform) => {
      const x = platform.x + (platform.tiles * TILE_SIZE) / 2;
      const y = platform.y - 70;
      if (isFarEnough(x, y)) {
        points.push({ x, y });
      }
    });

    return points;
  }

  _onCollectHealth(player, pickup) {
    if (pickup.collected) {
      return;
    }
    pickup.collect();
    this.health = Math.min(100, this.health + HEALTH_PICKUP_AMOUNT);
    this.hud.setHealth(this.health);
    this.sound.play("sfxCollect", { volume: 0.5 });
  }

  _buildViruses() {
    this.layout.viruses.forEach((entry) => {
      const virus = new Virus(this, entry.x, entry.y, entry.range);
      // physics.add.group()'a eklenen cisimler grubun varsayılanlarını
      // (velocityX=0 dahil) yeniden uygular; devriye hızını ekledikten
      // sonra tekrar veriyoruz.
      this.viruses.add(virus);
      virus.setVelocityX(virus.speed);
    });
  }

  _buildChasers() {
    (this.layout.chasers || []).forEach((entry) => {
      const chaser = new ChaserVirus(this, entry.x, entry.y, entry.range);
      this.viruses.add(chaser);
      chaser.setVelocityX(chaser.speed);
    });
  }

  _buildFlyingViruses() {
    // FlyingVirus konumunu kendi yönetir (body.moves=false), grubun
    // varsayılan hız sıfırlama davranışından etkilenmez - ek bir işlem
    // gerekmiyor.
    (this.layout.flyers || []).forEach((entry) => {
      const flyer = new FlyingVirus(this, entry.x, entry.y, entry.range);
      this.viruses.add(flyer);
    });
  }

  _onCollect(player, collectible) {
    if (collectible.collected) {
      return;
    }
    collectible.collect();
    this.collectedExtensions.push(collectible.extensionData);
    this.infoCard.show(collectible.extensionData);
    this._addScore(SCORE_PER_COLLECTIBLE);
    this.sound.play("sfxCollect", { volume: 0.5 });

    if (this.collectedExtensions.length === this.extensions.length) {
      this.door.reveal();
      this.sound.play("sfxDoor", { volume: 0.5 });
    }
  }

  _onVirusCollide(player, virus) {
    if (virus.dead) {
      return;
    }

    const isStomp = player.body.velocity.y >= 0 && player.body.bottom <= virus.body.top + 12;

    if (isStomp) {
      player.setVelocityY(-380);
      this.sound.play("sfxStomp", { volume: 0.5 });
      if (virus.takeStompHit()) {
        this._addScore(virus.scoreValue || SCORE_PER_VIRUS_KILL);
      }
    } else {
      this._damagePlayer(player, virus);
    }
  }

  _damagePlayer(player, virus) {
    if (this.isInvincible || this.levelComplete) {
      return;
    }

    const knockDirection = player.x < virus.x ? -1 : 1;
    player.setVelocity(knockDirection * 250, -200);

    this.health = Math.max(0, this.health - (virus.damageAmount || VIRUS_DAMAGE));
    this.hud.setHealth(this.health);
    this.sound.play("sfxDamage", { volume: 0.5 });

    this._applyInvincibility();

    if (this.health <= 0) {
      this._onPlayerDefeated();
    }
  }

  _applyInvincibility() {
    this.isInvincible = true;

    this.tweens.add({
      targets: this.player,
      alpha: 0.3,
      duration: 100,
      yoyo: true,
      repeat: 6,
      onComplete: () => this.player.setAlpha(1),
    });

    this.time.delayedCall(INVINCIBILITY_MS, () => {
      this.isInvincible = false;
    });
  }

  _onPlayerDefeated() {
    this._failLevel("PİL BİTTİ!", "Yeniden başlıyor...");
  }

  _onPlayerFellInPit() {
    this._failLevel("BOŞLUĞA DÜŞTÜN!", "Yeniden başlıyor...");
  }

  _failLevel(title, message) {
    if (this.levelComplete) {
      return;
    }
    this.levelComplete = true;
    this.physics.pause();
    this.sound.play("sfxFail", { volume: 0.5 });

    this._showMessagePanel(title, message, "#ff5050");

    // Yeniden başlarken, bu bölüme girerken sahip olunan puan/cana
    // dönülür (sıfıra değil) - aksi halde ölmek canı tam doldururdu.
    this.time.delayedCall(FAIL_RESTART_DELAY_MS, () =>
      this.scene.restart({ score: this.incomingScore, health: this.incomingHealth })
    );
  }

  _onReachDoor() {
    if (this.levelComplete || this.quizActive) {
      return;
    }
    this.quizActive = true;
    this.physics.pause();

    this.quiz.start(this.collectedExtensions, () => {
      this.quizActive = false;
      this.levelComplete = true;
      this._showLevelComplete();
    });
  }

  _showLevelComplete() {
    let title;
    let message;
    if (this.nextSceneKey === "EndScene") {
      title = "BÖLÜM TAMAMLANDI!";
      message = `Puan: ${this.score}\nOyun tamamlanıyor...`;
    } else if (this.nextSceneKey) {
      title = "BÖLÜM TAMAMLANDI!";
      message = `Puan: ${this.score}\nSıradaki bölüme geçiliyor...`;
    } else {
      title = "TEBRİKLER!";
      message = `Şimdilik tüm bölümler tamamlandı.\nPuan: ${this.score}`;
    }

    this.sound.play("sfxLevelComplete", { volume: 0.5 });
    this._showMessagePanel(title, message, "#4dffc0");

    if (this.nextSceneKey) {
      this.time.delayedCall(2200, () =>
        this.scene.start(this.nextSceneKey, { score: this.score, health: this.health })
      );
    }
  }

  // Quiz panelinin aynı görsel diliyle (koyu lacivert zemin, neon cyan
  // kenarlık/başlık şeridi) ortalanmış bir mesaj kartı gösterir. Bölüm
  // tamamlandı ve başarısızlık ekranları bunu paylaşır.
  _showMessagePanel(title, message, messageColor) {
    const panelWidth = 560;
    const panelHeight = 220;

    const container = this.add.container(GAME_WIDTH / 2, GAME_HEIGHT / 2);
    container.setScrollFactor(0);
    container.setDepth(3500);
    this.uiCamera.ignore(container);

    const backdrop = this.add.rectangle(0, 0, GAME_WIDTH * 2, GAME_HEIGHT * 2, 0x000000, 0.65);
    container.add(backdrop);

    const panel = this.add.graphics();
    panel.fillStyle(0x0b1330, 0.97);
    panel.fillRoundedRect(-panelWidth / 2, -panelHeight / 2, panelWidth, panelHeight, 20);
    panel.lineStyle(4, COLORS.circuitLine, 1);
    panel.strokeRoundedRect(-panelWidth / 2, -panelHeight / 2, panelWidth, panelHeight, 20);
    panel.fillStyle(COLORS.circuitLine, 0.15);
    panel.fillRoundedRect(-panelWidth / 2, -panelHeight / 2, panelWidth, 56, { tl: 20, tr: 20, bl: 0, br: 0 });
    container.add(panel);

    const titleText = this.add
      .text(0, -panelHeight / 2 + 28, title, {
        fontFamily: "Arial, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(0.5);
    container.add(titleText);

    const messageText = this.add
      .text(0, 30, message, {
        fontFamily: "Arial, sans-serif",
        fontSize: "19px",
        fontStyle: "bold",
        color: messageColor,
        align: "center",
      })
      .setOrigin(0.5);
    container.add(messageText);

    return container;
  }

  _addScore(amount) {
    this.score += amount;
    this.hud.setScore(this.score);
  }

  _setupWorldAndCamera() {
    // Fizik dünyası, oyuncunun bir boşluğa düştüğünde ekranın altına doğru
    // gerçekten düşebilmesi için görünür alandan daha uzun tutulur (aksi
    // halde dünya sınırı onu ekranın dışında görünmez şekilde "asılı"
    // bırakırdı). Kamera sınırı GAME_HEIGHT'te kalır, böylece dikey kayma
    // olmaz - oyuncu sadece ekranın altından kaybolur ve düşüş algılanır.
    this.physics.world.setBounds(0, 0, this.layout.width, PIT_FALL_DEATH_Y + 100);
    this.cameras.main.setBounds(0, 0, this.layout.width, GAME_HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
  }
}
