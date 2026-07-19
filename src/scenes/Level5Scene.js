// Bölüm 5 - Sıkıştırılmış/Sistem Dosyaları (.zip, .rar, .exe). Oyunun son
// bölümü; geçilince EndScene'e (oyun bitiş ekranı) geçilir.

class Level5Scene extends BaseLevelScene {
  constructor() {
    super("Level5Scene", LEVEL5_EXTENSIONS, LEVEL5_LAYOUT, "EndScene");
  }
}
