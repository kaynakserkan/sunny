// Bölüm 1 - Belgeler (.txt, .pdf, .xls, .docx, .pptx). Tüm oynanış mantığı
// BaseLevelScene'de; burada sadece bölüme özel veri ve sıradaki bölüm
// belirtiliyor.

class Level1Scene extends BaseLevelScene {
  constructor() {
    super("Level1Scene", LEVEL1_EXTENSIONS, LEVEL1_LAYOUT, "Level2Scene");
  }
}
