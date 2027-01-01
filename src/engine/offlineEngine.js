import { Chess } from 'chess.js';
import { buildNullMoveFen } from '../utils/deepReviewHelpers';

const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

const PST = {
  p: [
    0,  0,  0,  0,  0,  0,  0,  0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
     5,  5, 10, 25, 25, 10,  5,  5,
     0,  0,  0, 20, 20,  0,  0,  0,
     5, -5,-10,  0,  0,-10, -5,  5,
     5, 10, 10,-20,-20, 10, 10,  5,
     0,  0,  0,  0,  0,  0,  0,  0
  ],
  n: [
    -50,-40,-30,-30,-30,-30,-40,-50,
    -40,-20,  0,  0,  0,  0,-20,-40,
    -30,  0, 10, 15, 15, 10,  0,-30,
    -30,  5, 15, 20, 20, 15,  5,-30,
    -30,  0, 15, 20, 20, 15,  0,-30,
    -30,  5, 10, 15, 15, 10,  5,-30,
    -40,-20,  0,  5,  5,  0,-20,-40,
    -50,-40,-30,-30,-30,-30,-40,-50
  ],
  b: [
    -20,-10,-10,-10,-10,-10,-10,-20,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -10,  0,  5, 10, 10,  5,  0,-10,
    -10,  5,  5, 10, 10,  5,  5,-10,
    -10,  0, 10, 10, 10, 10,  0,-10,
    -10, 10, 10, 10, 10, 10, 10,-10,
    -10,  5,  0,  0,  0,  0,  5,-10,
    -20,-10,-10,-10,-10,-10,-10,-20
  ],
  r: [
     0,  0,  0,  0,  0,  0,  0,  0,
     5, 10, 10, 10, 10, 10, 10,  5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
     0,  0,  0,  5,  5,  0,  0,  0
  ],
  q: [
    -20,-10,-10, -5, -5,-10,-10,-20,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -10,  0,  5,  5,  5,  5,  0,-10,
     -5,  0,  5,  5,  5,  5,  0, -5,
      0,  0,  5,  5,  5,  5,  0, -5,
    -10,  5,  5,  5,  5,  5,  0,-10,
    -10,  0,  5,  0,  0,  0,  0,-10,
    -20,-10,-10, -5, -5,-10,-10,-20
  ],
  k: [
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -20,-30,-30,-40,-40,-30,-30,-20,
    -10,-20,-20,-20,-20,-20,-20,-10,
     20, 20,  0,  0,  0,  0, 20, 20,
     20, 30, 10,  0,  0, 10, 30, 20
  ],
  k_end: [
    -50,-40,-30,-20,-20,-30,-40,-50,
    -30,-20,-10,  0,  0,-10,-20,-30,
    -30,-10, 20, 30, 30, 20,-10,-30,
    -30,-10, 30, 40, 40, 30,-10,-30,
    -30,-10, 30, 40, 40, 30,-10,-30,
    -30,-10, 20, 30, 30, 20,-10,-30,
    -30,-30,  0,  0,  0,  0,-30,-30,
    -50,-30,-30,-30,-30,-30,-30,-50
  ]
};

export function runFallbackEngine(fen) {
  const boardPart = fen.split(' ')[0];
  const rows = boardPart.split('/');
  let whiteMat = 0;
  let blackMat = 0;
  let score = 0;

  for (let i = 0; i < boardPart.length; i++) {
    const ch = boardPart[i];
    const lower = ch.toLowerCase();
    if (lower === 'q' || lower === 'r' || lower === 'b' || lower === 'n') {
      if (ch === lower) blackMat += PIECE_VALUES[lower];
      else whiteMat += PIECE_VALUES[lower];
    }
  }

  const isEndgame = whiteMat + blackMat <= 1300;

  for (let r = 0; r < 8; r++) {
    const rowStr = rows[r] || '';
    let c = 0;
    for (let j = 0; j < rowStr.length; j++) {
      const ch = rowStr[j];
      if (ch >= '1' && ch <= '8') {
        c += ch.charCodeAt(0) - 48;
      } else {
        const isWhite = ch >= 'A' && ch <= 'Z';
        const type = ch.toLowerCase();
        const idx = isWhite ? r * 8 + c : (7 - r) * 8 + c;
        const table = type === 'k' && isEndgame ? PST.k_end : PST[type];
        const val = (PIECE_VALUES[type] || 0) + (table ? table[idx] : 0);
        score += isWhite ? val : -val;
        c++;
      }
    }
  }

  const pawns = score / 100;
  const clamped = Math.max(-10, Math.min(10, pawns));
  const evalText = (pawns >= 0 ? '+' : '') + pawns.toFixed(1);

  return {
    evalText,
    numericEval: clamped,
    bestMove: null,
    topLines: [],
    source: 'Sofort-Eval'
  };
}

// Echtes Stockfish im Hintergrund-Worker mit Multi-PV (Top-3) & Deep-Scan-Support
export class StockfishManager {
  constructor() {
    this.worker = null;
    this.ready = false;
    this.failed = false;
    this.onUpdate = null;
    this.currentFen = null;
    this.debounceTimer = null;
    this.lastEmitTime = 0;
    this.pvMap = {};
    this.pendingResolve = null;
    this.pendingBest = null;
    this.isBatchMode = false;
    this.activeMultiPv = 1;
    this.requestedMultiPv = 1;
    this.init();
  }

  async init() {
    try {
      // Stockfish-Upgrade: Versucht zuerst Stockfish 16/11 (schneller/stärker), mit sicherem Fallback auf Stockfish 10!
      const sfCandidates = [
        'https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js',
        'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js'
      ];
      let scriptText = null;

      for (const sfUrl of sfCandidates) {
        try {
          if ('caches' in window) {
            const cache = await caches.open('stockfish-engine-v2');
            const cachedResp = (await cache.match(sfUrl)) || (await caches.match(sfUrl));
            if (cachedResp) {
              scriptText = await cachedResp.text();
            } else {
              const netResp = await fetch(sfUrl);
              if (netResp.ok) {
                await cache.put(sfUrl, netResp.clone());
                scriptText = await netResp.text();
              }
            }
          } else {
            const netResp = await fetch(sfUrl);
            if (netResp.ok) scriptText = await netResp.text();
          }
          if (scriptText && scriptText.length > 50000) break;
        } catch {}
      }

      if (!scriptText) throw new Error('Stockfish unavailable');

      const blob = new Blob([scriptText], { type: 'application/javascript' });
      const workerUrl = URL.createObjectURL(blob);
      this.worker = new Worker(workerUrl);

      this.worker.onmessage = (e) => {
        const line = typeof e.data === 'string' ? e.data : '';
        if (line === 'uciok') {
          this.ready = true;
          this.activeMultiPv = this.requestedMultiPv || 1;
          this.worker.postMessage(`setoption name MultiPV value ${this.activeMultiPv}`);
          if (this.currentFen && !this.isBatchMode) this.startSearch(this.currentFen);
          return;
        }

        // Batch / Deep-Scan Abschluss
        if (this.isBatchMode && line.startsWith('bestmove ')) {
          if (this.pendingResolve) {
            const res = this.pendingBest || runFallbackEngine(this.currentFen);
            const resolve = this.pendingResolve;
            this.pendingResolve = null;
            this.pendingBest = null;
            resolve(res);
          }
          return;
        }

        if (line.startsWith('info depth ') && line.includes(' pv ')) {
          const depthMatch = line.match(/depth (\d+)/);
          const depth = depthMatch ? parseInt(depthMatch[1], 10) : 0;
          if (!this.isBatchMode && depth < 6) return;

          const multipvMatch = line.match(/multipv (\d+)/);
          const pvRank = multipvMatch ? parseInt(multipvMatch[1], 10) : 1;
          const cpMatch = line.match(/score cp (-?\d+)/);
          const mateMatch = line.match(/score mate (-?\d+)/);
          const pvFullMatch = line.match(/ pv (.+)$/);
          if (!pvFullMatch || !this.currentFen) return;
          const pvTokens = pvFullMatch[1].trim().split(/\s+/).filter((t) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(t));
          if (pvTokens.length === 0) return;

          const chess = new Chess(this.currentFen);
          const isWhite = chess.turn() === 'w';
          const uci = pvTokens[0];
          const from = uci.slice(0, 2);
          const to = uci.slice(2, 4);
          const promotion = uci[4] || undefined;

          let evalText = '0.0';
          let numericEval = 0;

          if (mateMatch) {
            const rawMate = parseInt(mateMatch[1], 10);
            const whiteMate = isWhite ? rawMate : -rawMate;
            evalText = whiteMate > 0 ? `+M${whiteMate}` : `-M${Math.abs(whiteMate)}`;
            numericEval = whiteMate > 0 ? 10 : -10;
          } else if (cpMatch) {
            const rawCp = parseInt(cpMatch[1], 10);
            const whiteCp = isWhite ? rawCp : -rawCp;
            const pawns = whiteCp / 100;
            evalText = (pawns >= 0 ? '+' : '') + pawns.toFixed(1);
            numericEval = Math.max(-10, Math.min(10, pawns));
          }

          let san = uci;
          const pvSans = [];
          try {
            for (let k = 0; k < Math.min(5, pvTokens.length); k++) {
              const tk = pvTokens[k];
              const mv = chess.move({ from: tk.slice(0, 2), to: tk.slice(2, 4), promotion: tk[4] || undefined });
              if (!mv) break;
              if (k === 0) san = mv.san;
              pvSans.push(mv.san);
            }
          } catch (_) {}

          const entry = { rank: pvRank, from, to, san, pvSans, evalText, numericEval, depth };

          if (this.isBatchMode) {
            if (pvRank === 1) {
              this.pendingBest = {
                evalText,
                numericEval,
                bestMove: { from, to, san },
                pvSans,
                source: `Stockfish • T${depth}`
              };
            }
            return;
          }

          this.pvMap[pvRank] = entry;

          const now = Date.now();
          const isFinalLine =
            depth >= 12 && (this.activeMultiPv === 1 || pvRank >= this.activeMultiPv);
          const isMateLine = Boolean(mateMatch) && pvRank === 1;
          if (!isFinalLine && !isMateLine && now - this.lastEmitTime < 350) {
            return;
          }
          // Bei MultiPV > 1 warten bis pvRank 1 vorliegt, bevor wir die UI updaten
          if (!this.pvMap[1]) return;
          this.lastEmitTime = now;

          const topLines =
            this.activeMultiPv > 1
              ? [1, 2, 3].map((r) => this.pvMap[r]).filter(Boolean)
              : [this.pvMap[1]];

          const primary = this.pvMap[1];
          if (primary && this.onUpdate) {
            this.onUpdate({
              evalText: primary.evalText,
              numericEval: primary.numericEval,
              bestMove: { from: primary.from, to: primary.to, san: primary.san },
              topLines,
              source: `Stockfish • T${primary.depth}`
            });
          }
        }
      };

      this.worker.onerror = () => {
        this.failed = true;
      };

      this.worker.postMessage('uci');
    } catch (_) {
      this.failed = true;
    }
  }

  startSearch(fen) {
    if (this.worker && this.ready && !this.failed && !this.isBatchMode) {
      try {
        this.pvMap = {};
        this.lastEmitTime = 0;
        this.worker.postMessage('stop');
        if (this.activeMultiPv !== this.requestedMultiPv) {
          this.activeMultiPv = this.requestedMultiPv;
          this.worker.postMessage(`setoption name MultiPV value ${this.activeMultiPv}`);
        }
        this.worker.postMessage(`position fen ${fen}`);
        this.worker.postMessage('go depth 12');
      } catch (_) {
        this.failed = true;
      }
    }
  }

  stop() {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.currentFen = null;
    this.onUpdate = null;
    if (this.worker && this.ready && !this.failed && !this.isBatchMode) {
      try {
        this.worker.postMessage('stop');
      } catch (_) {}
    }
  }

  analyze(fen, callback, options = {}) {
    if (this.isBatchMode) return;
    this.currentFen = fen;
    this.onUpdate = callback;
    this.requestedMultiPv = options.multiPv ? 3 : 1;
    this.pvMap = {};

    const instant = runFallbackEngine(fen);
    if (callback) callback(instant);

    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.startSearch(fen);
    }, 180);
  }

  // Einzelne Stellung für den Deep-Scan auswerten (Tiefe 10)
  evaluateFenOnce(fen, depth = 10) {
    return new Promise((resolve) => {
      if (!this.worker || !this.ready || this.failed) {
        resolve(runFallbackEngine(fen));
        return;
      }
      if (this.debounceTimer) clearTimeout(this.debounceTimer);
      this.isBatchMode = true;
      this.currentFen = fen;
      this.pendingBest = null;
      this.pendingResolve = (res) => {
        resolve(res);
      };

      // Sicherheits-Timeout (max 1.8s pro Halbzug)
      const safetyTimer = setTimeout(() => {
        if (this.pendingResolve) {
          const r = this.pendingResolve;
          const b = this.pendingBest || runFallbackEngine(fen);
          this.pendingResolve = null;
          this.pendingBest = null;
          r(b);
        }
      }, 1800);

      const origResolve = this.pendingResolve;
      this.pendingResolve = (res) => {
        clearTimeout(safetyTimer);
        origResolve(res);
      };

      try {
        this.worker.postMessage('stop');
        this.activeMultiPv = 1;
        this.worker.postMessage('setoption name MultiPV value 1');
        this.worker.postMessage(`position fen ${fen}`);
        this.worker.postMessage(`go depth ${depth}`);
      } catch (_) {
        clearTimeout(safetyTimer);
        this.isBatchMode = false;
        resolve(runFallbackEngine(fen));
      }
    });
  }

  async evaluateThreat(fen, depth = 8) {
    const nullFen = buildNullMoveFen(fen);
    if (!nullFen) return null;
    try {
      const res = await this.evaluateFenOnce(nullFen, depth);
      return res && res.bestMove
        ? {
            from: res.bestMove.from,
            to: res.bestMove.to,
            san: res.bestMove.san,
            pvSans: res.pvSans || [res.bestMove.san],
            evalText: res.evalText || '0.0'
          }
        : null;
    } finally {
      this.endBatchMode();
    }
  }

  endBatchMode() {
    this.isBatchMode = false;
    if (this.pendingResolve) {
      const r = this.pendingResolve;
      this.pendingResolve = null;
      this.pendingBest = null;
      r(null);
    }
    if (this.worker && this.ready && !this.failed) {
      try {
        this.worker.postMessage('stop');
        this.activeMultiPv = this.requestedMultiPv || 1;
        this.worker.postMessage(`setoption name MultiPV value ${this.activeMultiPv}`);
      } catch (_) {}
    }
  }

  destroy() {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}
