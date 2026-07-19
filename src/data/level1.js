// Level 1 - Belgeler. Toplanabilir uzantı verileri ve bölüm yerleşimi.
// "description" alanı henüz kullanılmıyor; eğitsel bilgi kartı eklenince
// bu veriler doğrudan oradan okunacak.

const LEVEL1_EXTENSIONS = [
  {
    id: "txt",
    label: ".txt",
    title: "Metin Belgesi",
    description: "Sade, biçimlendirmesiz yazılar için kullanılır. Hemen her cihaz açabilir!",
    color: 0x4fc3f7,
  },
  {
    id: "pdf",
    label: ".pdf",
    title: "Taşınabilir Belge Formatı",
    description: "Yazı ve resimlerin bozulmadan, her cihazda aynı görünmesini sağlar!",
    color: 0xff7043,
  },
  {
    id: "xls",
    label: ".xls",
    title: "Hesap Tablosu",
    description: "Sayılarla çalışmak, hesaplama ve grafikler için kullanılır!",
    color: 0x66bb6a,
  },
  {
    id: "docx",
    label: ".docx",
    title: "Word Belgesi",
    description: "Mektup, rapor ve ödev gibi yazılı belgeler için kullanılır!",
    color: 0x42a5f5,
  },
  {
    id: "pptx",
    label: ".pptx",
    title: "Sunum Dosyası",
    description: "Slaytlarla görsel sunumlar hazırlamak için kullanılır!",
    color: 0xff8a65,
  },
];

const LEVEL1_WIDTH = 2560;

const LEVEL1_LAYOUT = {
  width: LEVEL1_WIDTH,
  backgroundKey: "circuitBg1",
  playerStart: { x: 120, y: GAME_HEIGHT - 200 },

  // tile birimiyle: { startTile, tileCount } - zemin şeritleri
  groundSegments: [
    { startTile: 0, tileCount: 14 },
    { startTile: 17, tileCount: 23 },
  ],

  // piksel birimiyle, sol-üst köşe: { x, y, tiles }
  platforms: [
    { x: 460, y: 526, tiles: 2 },
    { x: 620, y: 396, tiles: 2 },
    { x: 1150, y: 526, tiles: 2 },
    { x: 1400, y: 506, tiles: 2 },
    { x: 1560, y: 356, tiles: 2 },
    { x: 1720, y: 186, tiles: 3 },
    { x: 1960, y: 396, tiles: 2 },
    { x: 2200, y: 206, tiles: 3 },
  ],

  // piksel birimiyle, merkez: { extensionId, x, y }
  collectibles: [
    { extensionId: "txt", x: 300, y: 566 },
    { extensionId: "pdf", x: 684, y: 336 },
    { extensionId: "xls", x: 1214, y: 466 },
    { extensionId: "docx", x: 1784, y: 126 },
    { extensionId: "pptx", x: 2264, y: 146 },
  ],

  // piksel birimiyle, merkez: { x, y, range } - range: spawn noktasından
  // her yöne kaç piksel devriye gezeceği
  viruses: [
    { x: 700, y: 600, range: 140 },
    { x: 1300, y: 600, range: 150 },
    { x: 1784, y: 146, range: 50 },
    { x: 2264, y: 166, range: 50 },
  ],

  // piksel birimiyle, merkez: { x, y, range } - yer çekimsiz, dikey süzülen,
  // ölmesi üç darbe alan uçan virüs. Boşluğun üzerinde devriye geziyor.
  flyers: [{ x: 992, y: 440, range: 110 }],

  // piksel birimiyle, merkez - tüm uzantılar toplanana kadar gizli kalır
  door: { x: 2480, y: 586 },
};
