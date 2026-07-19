// Toplanan uzantı için ekranda 5sn görünen eğitsel bilgi kartı.
// Bu süre içinde yeni bir uzantı toplanırsa içerik değişir ve 5sn'lik
// süre o yeni uzantı için sıfırdan başlar.

class InfoCard {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.hideTimer = null;

    this.panelWidth = 560;
    this.panelHeight = 150;

    // Varsayılan: sol-üst köşe - bölümlerdeki tüm zemin/platform/toplanabilir
    // konumları bu alanın altında veya sağında kalıyor, oynanışı kapatmıyor.
    // EndScene gibi oynanış olmayan ekranlar farklı bir konum verebilir.
    const margin = 24;
    const x = options.x ?? margin + this.panelWidth / 2;
    const y = options.y ?? margin + this.panelHeight / 2;
    this.container = scene.add.container(x, y);
    this.container.setScrollFactor(0);
    this.container.setDepth(1000);
    this.container.setAlpha(0);
    this.container.setScale(0.85);

    this.background = scene.add.graphics();
    this.container.add(this.background);

    this.icon = scene.add.image(-this.panelWidth / 2 + 70, 0, "ext-txt");
    this.icon.setDisplaySize(72, 72);
    this.container.add(this.icon);

    const textX = -this.panelWidth / 2 + 130;

    this.labelText = scene.add.text(textX, -48, "", {
      fontFamily: "Arial, sans-serif",
      fontSize: "15px",
      fontStyle: "bold",
      color: "#2bd9ff",
    });
    this.container.add(this.labelText);

    this.titleText = scene.add.text(textX, -26, "", {
      fontFamily: "Arial, sans-serif",
      fontSize: "21px",
      fontStyle: "bold",
      color: "#ffffff",
    });
    this.container.add(this.titleText);

    this.descriptionText = scene.add.text(textX, 4, "", {
      fontFamily: "Arial, sans-serif",
      fontSize: "15px",
      color: "#d7e6ff",
      wordWrap: { width: this.panelWidth - 160, useAdvancedWrap: true },
    });
    this.container.add(this.descriptionText);
  }

  show(extensionData) {
    if (this.hideTimer) {
      this.hideTimer.remove(false);
    }

    this._drawBackground(extensionData.color);
    this.icon.setTexture(`ext-${extensionData.id}`);
    this.labelText.setText(extensionData.label);
    this.titleText.setText(extensionData.title);
    this.descriptionText.setText(extensionData.description);

    this.scene.tweens.killTweensOf(this.container);
    this.container.setAlpha(0);
    this.container.setScale(0.85);
    this.scene.tweens.add({
      targets: this.container,
      alpha: 1,
      scale: 1,
      duration: 220,
      ease: "Back.easeOut",
    });

    this.hideTimer = this.scene.time.delayedCall(5000, () => this._hide());
  }

  _hide() {
    this.hideTimer = null;
    this.scene.tweens.killTweensOf(this.container);
    this.scene.tweens.add({
      targets: this.container,
      alpha: 0,
      scale: 0.85,
      duration: 200,
      ease: "Back.easeIn",
    });
  }

  _drawBackground(color) {
    const w = this.panelWidth;
    const h = this.panelHeight;
    const g = this.background;

    g.clear();
    g.fillStyle(0x0b1330, 0.92);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
    g.lineStyle(4, color, 1);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);
  }
}
