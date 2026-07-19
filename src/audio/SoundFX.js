// Henüz gerçek ses dosyalarımız yok, bu yüzden Web Audio API ile basit
// yer tutucu müzik/efektler üretiyoruz (görsellerle aynı yaklaşım). İleride
// bu dosya gerçek müzik/SFX dosyalarıyla değiştirilecek.

// Tek tonlu, başlangıç/bitiş frekansı kayan kısa bir efekt üretir.
function createToneBuffer(ctx, { duration, freqStart, freqEnd = freqStart, type = "sine", volume = 0.3 }) {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const progress = i / length;
    const freq = freqStart + (freqEnd - freqStart) * progress;
    const phase = 2 * Math.PI * freq * t;
    const sample = type === "square" ? Math.sign(Math.sin(phase)) : type === "triangle" ? (2 / Math.PI) * Math.asin(Math.sin(phase)) : Math.sin(phase);
    const envelope = Math.pow(1 - progress, 1.5);
    data[i] = sample * volume * envelope;
  }

  return buffer;
}

// Art arda çalan notalardan oluşan kısa bir ezgi/akor dizisi üretir.
function createSequenceBuffer(ctx, { notes, noteDuration, type = "square", volume = 0.28 }) {
  const sampleRate = ctx.sampleRate;
  const noteLength = Math.floor(sampleRate * noteDuration);
  const buffer = ctx.createBuffer(1, noteLength * notes.length, sampleRate);
  const data = buffer.getChannelData(0);

  notes.forEach((freq, noteIndex) => {
    const offset = noteIndex * noteLength;
    for (let i = 0; i < noteLength; i++) {
      const t = i / sampleRate;
      const progress = i / noteLength;
      const phase = 2 * Math.PI * freq * t;
      const sample = type === "square" ? Math.sign(Math.sin(phase)) : Math.sin(phase);
      const envelope = Math.sin(Math.PI * progress);
      data[offset + i] = sample * volume * envelope;
    }
  });

  return buffer;
}

const TONE_SFX = {
  sfxJump: { duration: 0.14, freqStart: 320, freqEnd: 680, type: "sine", volume: 0.35 },
  sfxStomp: { duration: 0.16, freqStart: 480, freqEnd: 140, type: "square", volume: 0.3 },
  sfxDamage: { duration: 0.22, freqStart: 180, freqEnd: 90, type: "square", volume: 0.35 },
  sfxDoor: { duration: 0.45, freqStart: 380, freqEnd: 900, type: "sine", volume: 0.3 },
  sfxFail: { duration: 0.6, freqStart: 420, freqEnd: 90, type: "triangle", volume: 0.35 },
  sfxWrong: { duration: 0.2, freqStart: 220, freqEnd: 160, type: "square", volume: 0.3 },
  sfxCorrect: { duration: 0.12, freqStart: 988, freqEnd: 988, type: "sine", volume: 0.35 },
  sfxClick: { duration: 0.05, freqStart: 700, freqEnd: 700, type: "square", volume: 0.2 },
};

const SEQUENCE_SFX = {
  sfxCollect: { notes: [880, 1320], noteDuration: 0.09, type: "square", volume: 0.28 },
  sfxLevelComplete: { notes: [523, 659, 784], noteDuration: 0.16, type: "square", volume: 0.3 },
  bgm: { notes: [392, 523, 659, 523, 440, 523, 659, 784], noteDuration: 0.32, type: "triangle", volume: 0.1 },
};

// Tüm prosedürel sesleri üretir ve Phaser'ın ses sistemine kaydeder; sonrasında
// herhangi bir sahneden scene.sound.play('sfxJump') gibi çağrılabilir.
function registerSoundFX(scene) {
  const ctx = scene.sound.context;

  Object.entries(TONE_SFX).forEach(([key, config]) => {
    scene.cache.audio.add(key, createToneBuffer(ctx, config));
    scene.sound.add(key);
  });

  Object.entries(SEQUENCE_SFX).forEach(([key, config]) => {
    scene.cache.audio.add(key, createSequenceBuffer(ctx, config));
    scene.sound.add(key);
  });
}
