// Oyun genelinde paylaşılan sabitler. Tüm script tag'leri global scope'ta
// çalıştığı için burada tanımlanan değişkenler diğer dosyalardan erişilebilir.

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;
const TILE_SIZE = 64;

const COLORS = {
  background: 0x0b1330,   // anakart gecesi - koyu lacivert
  circuitLine: 0x2bd9ff,  // neon cyan veri akışı
  ground: 0x1f8a70,       // devre kartı yeşili
  groundEdge: 0x4dffc0,   // neon üst kenar
  sunnyBody: 0xffd23f,    // Sunny'nin sarı klasör rengi
  sunnyTab: 0xffb700,     // klasör sekmesi - daha koyu sarı
  sunnyEye: 0x1a1a2e,
  virusBody: 0xe53950,
  virusGlitchA: 0x2bd9ff,
  virusGlitchB: 0xff2bd9,
};

const PLAYER = {
  width: 64,
  height: 56,
  moveSpeed: 320,
  acceleration: 2400,
  drag: 1800,
  jumpVelocity: 620,
  maxJumps: 2, // çift zıplama
  gravityY: 1500,
};
