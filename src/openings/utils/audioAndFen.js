// Wiederverwendbarer AudioContext verhindert Browser-Limits bei schnellen Zügen (insb. Safari/iOS)
let sharedAudioCtx = null;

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

export const playChessSound = (type, muted) => {
  if (muted) return;
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'capture') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.14);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'check') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(680, now + 0.08);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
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
