// Level 2 - Videolar. Toplanabilir uzantı verileri ve bölüm yerleşimi.

const LEVEL2_EXTENSIONS = [
  {
    id: "mp4",
    label: ".mp4",
    title: "Video Dosyası",
    description: "Görüntü ve sesi birlikte küçük boyutta saklayan en yaygın video formatı!",
    color: 0x8e44ff,
  },
  {
    id: "avi",
    label: ".avi",
    title: "Eski Video Formatı",
    description: "Yüksek kaliteli ama dosya boyutu büyük olan, eskiden çok kullanılan bir video formatı!",
    color: 0xff6fcf,
  },
  {
    id: "mpeg",
    label: ".mpeg",
    title: "Sıkıştırılmış Video",
    description: "Videoları sıkıştırıp küçültmek için kullanılan standart bir format!",
    color: 0x4fd6ff,
  },
];

const LEVEL2_WIDTH = 2304;

// Bölüm 1'den farklı bir ritim: kısa bir giriş, ardından zeminin
// "taş adacıklara" bölündüğü uzun bir geçiş (level1'deki tek boşluk yerine
// art arda küçük sıçramalar), sonunda da sıkı bir iki adımlı tırmanış.
const LEVEL2_LAYOUT = {
  width: LEVEL2_WIDTH,
  backgroundKey: "circuitBg2",
  playerStart: { x: 120, y: GAME_HEIGHT - 200 },

  // tile birimiyle: { startTile, tileCount } - zemin şeritleri
  groundSegments: [
    { startTile: 0, tileCount: 10 },
    { startTile: 21, tileCount: 15 },
  ],

  // piksel birimiyle, sol-üst köşe: { x, y, tiles }
  platforms: [
    // taş adacıklar (tek karelik), zemin ile aralarında oyuncunun gövdesinden
    // (genişlik ~51px) geniş, sıçranabilir gerçek boşluklar var (116-160px)
    { x: 800, y: 656, tiles: 1 },
    { x: 980, y: 656, tiles: 1 },
    { x: 1160, y: 656, tiles: 1 },
    // bölüm sonu tırmanışı, çift zıplama gerektirir
    { x: 1500, y: 506, tiles: 2 },
    { x: 1660, y: 366, tiles: 2 },
    { x: 1820, y: 186, tiles: 3 },
  ],

  // piksel birimiyle, merkez: { extensionId, x, y }
  collectibles: [
    { extensionId: "mp4", x: 300, y: 566 },
    { extensionId: "avi", x: 1012, y: 596 },
    { extensionId: "mpeg", x: 1884, y: 126 },
  ],

  // piksel birimiyle, merkez: { x, y, range }
  viruses: [
    { x: 400, y: 600, range: 140 },
    { x: 1450, y: 600, range: 90 },
    { x: 1884, y: 146, range: 50 },
  ],

  // piksel birimiyle, merkez: { x, y, range } - yer çekimsiz, dikey süzülen,
  // ölmesi üç darbe alan uçan virüs. Taş adacık geçişinin üzerinde devriye geziyor.
  flyers: [{ x: 980, y: 480, range: 180 }],

  // piksel birimiyle, merkez - tüm uzantılar toplanana kadar gizli kalır
  door: { x: 2200, y: 586 },
};
