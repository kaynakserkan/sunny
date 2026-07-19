// Level 5 - Sıkıştırılmış/Sistem Dosyaları. Oyunun son bölümü.

const LEVEL5_EXTENSIONS = [
  {
    id: "zip",
    label: ".zip",
    title: "Sıkıştırılmış Dosya",
    description: "ZIP, evrensel uyumluluğa ve yüksek hıza sahip, ücretsiz ve açık kaynaklı bir sıkıştırma formatıdır.",
    color: 0xffd700,
  },
  {
    id: "rar",
    label: ".rar",
    title: "Gelişmiş Arşiv",
    description: "RAR, daha iyi sıkıştırma oranları, şifreleme ve gelişmiş veri kurtarma özellikleri sunan sıkıştırma formatıdır.",
    color: 0xff8c42,
  },
  {
    id: "exe",
    label: ".exe",
    title: "Çalıştırılabilir Dosya",
    description: "EXE, Windows işletim sisteminde programları veya yükleyicileri başlatmak için kullanılan çalıştırılabilir dosya uzantısıdır.",
    color: 0xff4757,
  },
];

const LEVEL5_WIDTH = 2368;

// Önceki dört bölümden farklı bir ritim: tek boşluk, taş adacık zinciri,
// çift boşluklu ada ya da sürekli dalga değil - boyu ve aralarındaki boşluk
// genişliği DÜZENSİZ olan üç küçük ada (kısa-boşluk-kısa-dar boşluk-kısa-
// geniş boşluk), ardından oyunun en zorlu finali: merdiven + tepedeki
// platformda DURAN bir virüsle birlikte, tırmanış ortasında da bir virüs.
const LEVEL5_LAYOUT = {
  width: LEVEL5_WIDTH,
  backgroundKey: "circuitBg5",
  playerStart: { x: 120, y: GAME_HEIGHT - 200 },

  // tile birimiyle: { startTile, tileCount } - düzensiz boy/boşluklu adalar
  groundSegments: [
    { startTile: 0, tileCount: 6 }, // A: 0-384
    { startTile: 9, tileCount: 3 }, // B: 576-768 (dar boşluktan sonra)
    { startTile: 14, tileCount: 4 }, // C: 896-1152 (çok dar boşluktan sonra)
    { startTile: 21, tileCount: 16 }, // D: 1344-2368 (geniş boşluktan sonra)
  ],

  // piksel birimiyle, sol-üst köşe: { x, y, tiles }
  platforms: [
    { x: 1000, y: 586, tiles: 2 },
    // bölüm sonu tırmanışı - oyunun en zorlu finali
    { x: 1636, y: 506, tiles: 2 },
    { x: 1860, y: 356, tiles: 2 },
    { x: 2100, y: 176, tiles: 3 },
  ],

  // piksel birimiyle, merkez: { extensionId, x, y }
  collectibles: [
    { extensionId: "zip", x: 672, y: 586 },
    { extensionId: "rar", x: 1064, y: 526 },
    { extensionId: "exe", x: 2196, y: 116 },
  ],

  // piksel birimiyle, merkez: { x, y, range }
  viruses: [
    { x: 650, y: 600, range: 60 },
    { x: 940, y: 600, range: 35 },
    { x: 1400, y: 600, range: 50 },
    { x: 1924, y: 336, range: 30 }, // tırmanış ortasındaki platformda duruyor
    { x: 2196, y: 136, range: 50 }, // final platformunu koruyor
  ],

  // piksel birimiyle, merkez: { x, y, range } - normal virüsten daha hızlı,
  // daha çok hasar veren ve ölmesi iki darbe alan takipçi virüs. Oyunun son
  // bölümü olduğu için tırmanıştan hemen önce, en zorlu noktada bekliyor.
  chasers: [{ x: 1560, y: 600, range: 50 }],

  // piksel birimiyle, merkez: { x, y, range } - yer çekimsiz, dikey süzülen,
  // ölmesi üç darbe alan uçan virüs. En geniş boşluğun üzerinde devriye geziyor.
  flyers: [{ x: 1248, y: 460, range: 90 }],

  // piksel birimiyle, merkez - tüm uzantılar toplanana kadar gizli kalır
  door: { x: 2280, y: 586 },
};
