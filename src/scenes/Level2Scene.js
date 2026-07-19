// Bölüm 2 - Videolar (.mp4, .avi, .mpeg). Tüm oynanış mantığı
// BaseLevelScene'de; burada sadece bölüme özel veri ve sıradaki bölüm
// belirtiliyor.

class Level2Scene extends BaseLevelScene {
  constructor() {
    super("Level2Scene", LEVEL2_EXTENSIONS, LEVEL2_LAYOUT, "Level3Scene");
  }
}
