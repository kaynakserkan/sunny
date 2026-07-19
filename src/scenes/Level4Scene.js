// Bölüm 4 - Sesler (.mp3, .wav, .ogg). Tüm oynanış mantığı BaseLevelScene'de;
// burada sadece bölüme özel veri ve sıradaki bölüm belirtiliyor.

class Level4Scene extends BaseLevelScene {
  constructor() {
    super("Level4Scene", LEVEL4_EXTENSIONS, LEVEL4_LAYOUT, "Level5Scene");
  }
}
