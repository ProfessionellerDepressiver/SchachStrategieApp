// Wiederverwendbarer AudioContext + realistische Holzbrett-Zuggeräusche (100 % offline)
let sharedAudioCtx = null;
let cachedNoiseBuffer = null;

const getSharedAudioContext = () => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
};

const getNoiseBuffer = (ctx) => {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const len = Math.floor(ctx.sampleRate * 0.08);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    // Schnell abklingender Impuls für authentisches Holz-Klacken
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.012));
  }
  cachedNoiseBuffer = buf;
  return buf;
};

export const playChessSound = (type = 'move', muted = false) => {
  if (muted) return;
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Kurzer gefilterter Holz-Anschlag (Klack)
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(type === 'capture' ? 920 : 1250, now);
    filter.Q.setValueAtTime(1.8, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(type === 'capture' ? 0.34 : 0.22, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + (type === 'capture' ? 0.075 : 0.055));

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    // 2. Warmer Holz-Korpus-Thump
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.connect(oGain);
    oGain.connect(ctx.destination);

    if (type === 'capture') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.09);
      oGain.gain.setValueAtTime(0.24, now);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'check') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.setValueAtTime(640, now + 0.065);
      oGain.gain.setValueAtTime(0.18, now);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(82, now + 0.055);
      oGain.gain.setValueAtTime(0.16, now);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.065);
    }
  } catch {
    // Audio optional
  }
};

export const getPositionKey = (fen) => fen.split(' ').slice(0, 3).join(' ');
export const cleanFenKey = (fen) => fen.split(' ').slice(0, 4).join(' ');

export const THEORY_ARROW_COLORS = [
  'rgba(34, 197, 94, 0.90)',
  'rgba(59, 130, 246, 0.90)',
  'rgba(249, 115, 22, 0.90)',
  'rgba(168, 85, 247, 0.90)'
];

export const MASTER_GAME_ARROW_COLOR = 'rgba(239, 68, 68, 0.95)';
export const ENGINE_ARROW_COLOR = 'rgba(6, 182, 212, 0.92)';
