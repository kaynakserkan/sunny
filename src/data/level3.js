// Level 3 - Görseller. Toplanabilir uzantı verileri ve bölüm yerleşimi.

const LEVEL3_EXTENSIONS = [
  {
    id: "jpg",
    label: ".jpg",
    title: "Fotoğraf Dosyası",
    description: "Fotoğrafları küçük boyutta saklayan, en yaygın resim formatı!",
    color: 0xffb340,
  },
  {
    id: "png",
    label: ".png",
    title: "Şeffaf Resim",
    description: "Şeffaf arka planı destekleyen, kaliteli bir resim formatı!",
    color: 0x55e6c1,
  },
  {
    id: "gif",
    label: ".gif",
    title: "Animasyonlu Resim",
    description: "Birden fazla kareyi art arda oynatarak küçük animasyonlar oluşturan format!",
    color: 0xff66a3,
  },
  {
    id: "svg",
    label: ".svg",
    title: "Vektörel Resim",
    description: "Vektörlerle çizilen, her boyuta büyütülünce bile bozulmayan bir resim formatı!",
    color: 0x6c8cff,
  },
];

const LEVEL3_WIDTH = 2752;

// Bölüm 1 (tek geniş boşluk) ve Bölüm 2'den (taş adacık geçişi) farklı bir
// ritim: başta zigzag (sağ-sol-sağ) bir tırmanış, ortada iki ayrı boşluk
// arasında bir ada, sonunda da yükseklikte ilerleyen çift platformlu final.
const LEVEL3_LAYOUT = {
  width: LEVEL3_WIDTH,
  backgroundKey: "circuitBg3",
  playerStart: { x: 120, y: GAME_HEIGHT - 200 },

  // tile birimiyle: { startTile, tileCount } - zemin şeritleri
  groundSegments: [
    { startTile: 0, tileCount: 7 },
    { startTile: 10, tileCount: 10 },
    { startTile: 23, tileCount: 20 },
  ],

  // piksel birimiyle, sol-üst köşe: { x, y, tiles }
  platforms: [
    // zigzag tırmanış (sağ-sol-sağ), .jpg'ye çıkar
    { x: 260, y: 556, tiles: 2 },
    { x: 180, y: 436, tiles: 2 },
    { x: 320, y: 316, tiles: 2 },
    // orta adadaki küçük sıçrama, .png
    { x: 860, y: 586, tiles: 2 },
    // bölüm sonu: yükselen platformlar, .gif'e çift zıplama gerektirir
    { x: 1600, y: 526, tiles: 2 },
    { x: 1820, y: 396, tiles: 2 },
    { x: 2040, y: 216, tiles: 3 },
    // yatay sıçramayla ulaşılan final platformu, .svg
    { x: 2400, y: 216, tiles: 3 },
  ],

  // piksel birimiyle, merkez: { extensionId, x, y }
  collectibles: [
    { extensionId: "jpg", x: 384, y: 256 },
    { extensionId: "png", x: 924, y: 526 },
    { extensionId: "gif", x: 2136, y: 156 },
    { extensionId: "svg", x: 2496, y: 156 },
  ],

  // piksel birimiyle, merkez: { x, y, range }
  viruses: [
    { x: 720, y: 600, range: 80 },
    { x: 1580, y: 600, range: 90 },
    { x: 2136, y: 176, range: 50 },
    { x: 2496, y: 176, range: 50 },
  ],

  // piksel birimiyle, merkez: { x, y, range } - yer çekimsiz, dikey süzülen,
  // ölmesi üç darbe alan uçan virüs. İlk boşluğun üzerinde devriye geziyor.
  flyers: [{ x: 544, y: 420, range: 70 }],

  // piksel birimiyle, merkez - tüm uzantılar toplanana kadar gizli kalır
  door: { x: 2640, y: 586 },
};
