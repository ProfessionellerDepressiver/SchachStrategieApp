import { Chess } from 'chess.js';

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

// Ultraschnelle 0.2ms Bewertung direkt aus dem FEN-String (blockiert NIEMALS das UI)
export function runFallbackEngine(fen) {
  const boardPart = fen.split(' ')[0];
  const rows = boardPart.split('/');
  let whiteMat = 0;
  let blackMat = 0;
  let score = 0;

  // Zuerst Material zählen für Endspiel-Erkennung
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
    source: 'Sofort-Eval'
  };
}

// Echtes Stockfish im Hintergrund-Worker (mit Browser-Cache & Throttling gegen UI-Lag)
export class StockfishManager {
  constructor() {
    this.worker = null;
    this.ready = false;
    this.failed = false;
    this.onUpdate = null;
    this.currentFen = null;
    this.debounceTimer = null;
    this.lastEmitTime = 0;
    this.init();
  }

  async init() {
    try {
      const sfUrl = 'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js';
      let scriptText = null;

      if ('caches' in window) {
        const cache = await caches.open('stockfish-engine-v1');
        const cachedResp = await cache.match(sfUrl);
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

      if (!scriptText) throw new Error('Stockfish unavailable');

      const blob = new Blob([scriptText], { type: 'application/javascript' });
      const workerUrl = URL.createObjectURL(blob);
      this.worker = new Worker(workerUrl);

      this.worker.onmessage = (e) => {
        const line = typeof e.data === 'string' ? e.data : '';
        if (line === 'uciok') {
          this.ready = true;
          if (this.currentFen) this.startSearch(this.currentFen);
          return;
        }

        if (line.startsWith('info depth ') && line.includes(' pv ')) {
          const depthMatch = line.match(/depth (\d+)/);
          const depth = depthMatch ? parseInt(depthMatch[1], 10) : 0;
          if (depth < 6) return; // Erste flache Tiefen überspringen

          const now = Date.now();
          if (depth < 12 && now - this.lastEmitTime < 300) return; // Max. 3 Updates/Sekunde
          this.lastEmitTime = now;

          const cpMatch = line.match(/score cp (-?\d+)/);
          const mateMatch = line.match(/score mate (-?\d+)/);
          const pvMatch = line.match(/ pv ([a-h][1-8][a-h][1-8][qrbn]?)/);

          if (pvMatch && this.onUpdate && this.currentFen) {
            const chess = new Chess(this.currentFen);
            const isWhite = chess.turn() === 'w';
            const uci = pvMatch[1];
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
            try {
              const mv = chess.move({ from, to, promotion });
              if (mv) san = mv.san;
            } catch (_) {}

            this.onUpdate({
              evalText,
              numericEval,
              bestMove: { from, to, san },
              source: `Stockfish • T${depth}`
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
    if (this.worker && this.ready && !this.failed) {
      try {
        this.worker.postMessage('stop');
        this.worker.postMessage(`position fen ${fen}`);
        this.worker.postMessage('go depth 12');
      } catch (_) {
        this.failed = true;
      }
    }
  }

  analyze(fen, callback) {
    this.currentFen = fen;
    this.onUpdate = callback;

    // 1. Sofortige 0.2ms Basis-Bewertung
    const instant = runFallbackEngine(fen);
    if (callback) callback(instant);

    // 2. Stockfish erst nach 120ms starten, damit die Brett-Animation komplett flüssig bleibt
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.startSearch(fen);
    }, 120);
  }

  destroy() {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}

// Schneller Echtzeit-Prinzipien-Analysator direkt aus FEN
export function analyzePositionPrinciples(fen) {
  const boardPart = fen.split(' ')[0];
  const rows = boardPart.split('/');
  const insights = [];
  let nonKingPieces = 0;
  let whiteBishops = 0;
  let blackBishops = 0;
  const whitePawnsPerFile = [0, 0, 0, 0, 0, 0, 0, 0];
  const blackPawnsPerFile = [0, 0, 0, 0, 0, 0, 0, 0];
  let whiteKingRow = -1;
  let blackKingRow = -1;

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
        if (type !== 'k' && type !== 'p') nonKingPieces++;
        if (type === 'b') {
          if (isWhite) whiteBishops++;
          else blackBishops++;
        }
        if (type === 'p') {
          if (isWhite) whitePawnsPerFile[c]++;
          else blackPawnsPerFile[c]++;
        }
        if (type === 'k') {
          if (isWhite) whiteKingRow = r;
          else blackKingRow = r;
        }
        c++;
      }
    }
  }

  const isEndgame = nonKingPieces <= 4;

  if (isEndgame) {
    insights.push('Endspiel-Phase: Königszentralisierung hat höchste Priorität – der König wird zur aktiven Kampffigur.');
    if (whiteKingRow === 7) {
      insights.push('Weißer König steht noch auf der Grundreihe – aktiviere ihn Richtung Zentrum (e3/d3/e4).');
    }
    if (blackKingRow === 0) {
      insights.push('Schwarzer König steht noch auf der Grundreihe – bringe ihn sofort ins Zentrum (e6/d6/e5).');
    }
    insights.push('Prinzip der zwei Schwächen: Binde die Figuren an eine Schwäche und öffne danach eine zweite Front am anderen Flügel.');
  } else {
    insights.push('Mittelspiel-Check: Prüfe vor jedem eigenen Vorstoß die Prophylaxe – welchen Befreiungshebel plant der Gegner?');
    if (whiteBishops === 2 && blackBishops < 2) {
      insights.push('Läuferpaar für Weiß: Öffne die Stellung mit Bauernhebeln für lange Diagonalen.');
    }
    if (blackBishops === 2 && whiteBishops < 2) {
      insights.push('Läuferpaar für Schwarz: Vermeide unnötigen Läuferabtausch und öffne das Zentrum.');
    }
  }

  if (whitePawnsPerFile.some((n) => n > 1)) {
    insights.push('Struktur-Hinweis Weiß: Doppelbauer vorhanden – nutze die geöffnete Linie für deine Türme.');
  }
  if (blackPawnsPerFile.some((n) => n > 1)) {
    insights.push('Struktur-Hinweis Schwarz: Doppelbauer vorhanden – halte die Figuren aktiv, bevor das Endspiel entsteht.');
  }

  return {
    phase: isEndgame ? 'Endspiel-Analyse (Live)' : 'Mittelspiel-Analyse (Live)',
    insights
  };
}