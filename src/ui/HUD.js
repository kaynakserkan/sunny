// Sağ üst köşede puan ve pil yüzdesi (can) göstergesi. InfoCard sol üstte
// olduğu için bu HUD sağ üstte konumlanır, oynanış alanına girmez.

class HUD {
  constructor(scene) {
    this.scene = scene;

    const margin = 24;

    this.scoreText = scene.add
      .text(GAME_WIDTH - margin, margin, "Puan: 0", {
        fontFamily: "Arial, sans-serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(1, 0)
      .setScrollFactor(0)
      .setDepth(1000);

    this.batteryWidth = 140;
    this.batteryHeight = 28;
    this.batteryX = GAME_WIDTH - margin - this.batteryWidth;
    this.batteryY = margin + 36;

    this.batteryBg = scene.add.graphics().setScrollFactor(0).setDepth(1000);
    this.batteryFill = scene.add.graphics().setScrollFactor(0).setDepth(1001);
    this.batteryText = scene.add
      .text(this.batteryX + this.batteryWidth / 2, this.batteryY + this.batteryHeight / 2, "100%", {
        fontFamily: "Arial, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#0b1330",
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(1002);

    this._drawBatteryFrame();
    this.setHealth(100);
  }

  setScore(value) {
    this.scoreText.setText(`Puan: ${value}`);
  }

  setHealth(percent) {
    const ratio = Phaser.Math.Clamp(percent, 0, 100) / 100;
    const color = ratio > 0.5 ? 0x4dffc0 : ratio > 0.25 ? 0xffd23f : 0xff5050;
    const innerWidth = this.batteryWidth - 6;

    this.batteryFill.clear();
    this.batteryFill.fillStyle(color, 1);
    this.batteryFill.fillRoundedRect(this.batteryX + 3, this.batteryY + 3, innerWidth * ratio, this.batteryHeight - 6, 6);

    this.batteryText.setText(`${Math.round(percent)}%`);
  }

  _drawBatteryFrame() {
    const g = this.batteryBg;

    g.fillStyle(0x0b1330, 0.9);
    g.fillRoundedRect(this.batteryX, this.batteryY, this.batteryWidth, this.batteryHeight, 8);
    g.lineStyle(3, 0xffffff, 0.85);
    g.strokeRoundedRect(this.batteryX, this.batteryY, this.batteryWidth, this.batteryHeight, 8);

    // pil ucu (terminal)
    g.fillStyle(0xffffff, 0.85);
    g.fillRoundedRect(this.batteryX + this.batteryWidth, this.batteryY + this.batteryHeight / 2 - 6, 6, 12, 2);
  }
}
