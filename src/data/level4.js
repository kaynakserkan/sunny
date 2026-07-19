// Level 4 - Sesler. Toplanabilir uzantı verileri ve bölüm yerleşimi.

const LEVEL4_EXTENSIONS = [
  {
    id: "mp3",
    label: ".mp3",
    title: "Müzik Dosyası",
    description: "Müzik ve sesleri küçük boyutta saklayan en yaygın ses formatı!",
    color: 0xff5e5e,
  },
  {
    id: "wav",
    label: ".wav",
    title: "Sıkıştırılmamış Ses",
    description: "Sesi hiç sıkıştırmadan, orijinal kalitesiyle saklayan bir ses formatı!",
    color: 0xffd166,
  },
  {
    id: "ogg",
    label: ".ogg",
    title: "Açık Kaynaklı Ses",
    description: "Açık kaynaklı, kaliteli ve küçük boyutlu bir ses formatı!",
    color: 0x9d7bff,
  },
];

const LEVEL4_WIDTH = 2752;

// Önceki bölümlerden tamamen farklı bir ritim: zemin yalnızca başta ve
// sonda var. Ortada, altında zemin OLMAYAN, yüksekliği bir ses dalgası
// gibi inip çıkan tek karelik platformlardan oluşan uzun bir geçiş var -
// her adımda hem ileri hem yukarı/aşağı zıplamak gerekiyor. Bazı dalga
// platformlarının üzerinde de virüs duruyor (önceki bölümlerde görülmeyen
// bir yerleşim).
const LEVEL4_LAYOUT = {
  width: LEVEL4_WIDTH,
  backgroundKey: "circuitBg4",
  playerStart: { x: 120, y: GAME_HEIGHT - 200 },

  // tile birimiyle: { startTile, tileCount } - zemin şeritleri (sadece baş ve son)
  groundSegments: [
    { startTile: 0, tileCount: 7 },
    { startTile: 27, tileCount: 16 },
  ],

  // piksel birimiyle, sol-üst köşe: { x, y, tiles }
  platforms: [
    // ses dalgası geçişi (tek karelik, yüksekliği inip çıkıyor)
    { x: 560, y: 606, tiles: 1 },
    { x: 720, y: 526, tiles: 1 },
    { x: 880, y: 606, tiles: 1 },
    { x: 1040, y: 526, tiles: 1 },
    { x: 1200, y: 606, tiles: 1 },
    { x: 1360, y: 526, tiles: 1 },
    { x: 1520, y: 606, tiles: 1 },
    // bölüm sonu: tek ara adımla ulaşılan final platformu, .ogg
    { x: 2150, y: 506, tiles: 2 },
    { x: 2350, y: 326, tiles: 3 },
  ],

  // piksel birimiyle, merkez: { extensionId, x, y }
  collectibles: [
    { extensionId: "mp3", x: 280, y: 566 },
    { extensionId: "wav", x: 1072, y: 466 },
    { extensionId: "ogg", x: 2446, y: 266 },
  ],

  // piksel birimiyle, merkez: { x, y, range }
  viruses: [
    { x: 350, y: 600, range: 80 },
    { x: 912, y: 560, range: 15 },
    { x: 1232, y: 560, range: 15 },
    { x: 2446, y: 286, range: 50 },
  ],

  // piksel birimiyle, merkez: { x, y, range } - normal virüsten daha hızlı,
  // daha çok hasar veren ve ölmesi iki darbe alan takipçi virüs
  chasers: [{ x: 1900, y: 600, range: 150 }],

  // piksel birimiyle, merkez: { x, y, range } - yer çekimsiz, dikey süzülen,
  // ölmesi üç darbe alan uçan virüs. Ses dalgası geçişinin üzerinde devriye geziyor.
  flyers: [{ x: 1040, y: 320, range: 300 }],

  // piksel birimiyle, merkez - tüm uzantılar toplanana kadar gizli kalır
  door: { x: 2650, y: 586 },
};
