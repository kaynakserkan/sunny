// "BT Günlükleri" kanal/blog künyesi. Giriş ve bitiş ekranlarında aynı
// şekilde kullanılan, logo + metin + tıklanabilir bağlantılardan oluşan
// tek satırlık şerit.

const BTG_YOUTUBE_URL = "https://www.youtube.com/@BTG%C3%BCnl%C3%BCkleri";
const BTG_BLOG_URL = "https://btgunlukleri.blogspot.com/";

class BtgBranding {
  // (centerX, centerY): şeridin ortalanacağı nokta.
  constructor(scene, centerX, centerY) {
    this.scene = scene;
    this.container = scene.add.container(0, 0);
    this.container.setDepth(50);

    let cursorX = 0;
    const logo = scene.add.image(cursorX, 0, "btgLogo").setDisplaySize(34, 34).setOrigin(0, 0.5);
    this.container.add(logo);
    cursorX += logo.displayWidth + 10;

    const label = scene.add
      .text(cursorX, 0, "BT Günlükleri yapımıdır  •", {
        fontFamily: "Arial, sans-serif",
        fontSize: "14px",
        color: "#9fb3d9",
      })
      .setOrigin(0, 0.5);
    this.container.add(label);
    cursorX += label.width + 14;

    cursorX = this._addLink(cursorX, "YouTube", BTG_YOUTUBE_URL) + 16;
    this._addLink(cursorX, "Blog", BTG_BLOG_URL);

    const totalWidth = this.container.getBounds().width;
    this.container.setPosition(centerX - totalWidth / 2, centerY);
  }

  _addLink(x, text, url) {
    const link = this.scene.add
      .text(x, 0, text, {
        fontFamily: "Arial, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#2bd9ff",
      })
      .setOrigin(0, 0.5);
    link.setInteractive({ useHandCursor: true });
    link.on("pointerover", () => link.setColor("#4dffc0"));
    link.on("pointerout", () => link.setColor("#2bd9ff"));
    link.on("pointerdown", () => window.open(url, "_blank", "noopener"));
    this.container.add(link);
    return x + link.width;
  }
}
