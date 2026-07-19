// Bölüm 3 - Görseller (.jpg, .png, .gif, .svg). Tüm oynanış mantığı
// BaseLevelScene'de; burada sadece bölüme özel veri ve sıradaki bölüm
// belirtiliyor.

class Level3Scene extends BaseLevelScene {
  constructor() {
    super("Level3Scene", LEVEL3_EXTENSIONS, LEVEL3_LAYOUT, "Level4Scene");
  }
}
