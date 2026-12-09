import { Chess } from 'chess.js';

// PeSTO Piece-Square-Tables für sofortigen 100% Offline-Fallback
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

function evaluateBoardStatic(chess) {
  if (chess.isCheckmate()) {
    return chess.turn() === 'w' ? -9999 : 9999;
  }
  if (chess.isDraw()) return 0;

  const board = chess.board();
  let whiteMaterial = 0;
  let blackMaterial = 0;
  let score = 0;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      if (p.type !== 'k' && p.type !== 'p') {
        if (p.color === 'w') whiteMaterial += PIECE_VALUES[p.type];
        else blackMaterial += PIECE_VALUES[p.type];
      }
    }
  }

  const isEndgame = whiteMaterial + blackMaterial <= 1300;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const idx = p.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
      const table = p.type === 'k' && isEndgame ? PST.k_end : PST[p.type];
      const val = PIECE_VALUES[p.type] + (table ? table[idx] : 0);
      score += p.color === 'w' ? val : -val;
    }
  }

  return score;
}

function alphaBeta(chess, depth, alpha, beta, maximizing) {
  if (depth === 0 || chess.isGameOver()) {
    return evaluateBoardStatic(chess);
  }

  const moves = chess.moves({ verbose: true });
  moves.sort((a, b) => (b.captured ? 10 : 0) - (a.captured ? 10 : 0));

  if (maximizing) {
    let maxEval = -Infinity;
    for (const m of moves) {
      chess.move(m);
      const ev = alphaBeta(chess, depth - 1, alpha, beta, false);
      chess.undo();
      if (ev > maxEval) maxEval = ev;
      if (ev > alpha) alpha = ev;
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const m of moves) {
      chess.move(m);
      const ev = alphaBeta(chess, depth - 1, alpha, beta, true);
      chess.undo();
      if (ev < minEval) minEval = ev;
      if (ev < beta) beta = ev;
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export function runFallbackEngine(fen) {
  const chess = new Chess(fen);
  if (chess.isGameOver()) {
    return {
      evalText: chess.isCheckmate() ? (chess.turn() === 'w' ? '-M' : '+M') : '0.0',
      numericEval: chess.isCheckmate() ? (chess.turn() === 'w' ? -10 : 10) : 0,
      bestMove: null,
      source: 'Offline-Engine'
    };
  }

  const moves = chess.moves({ verbose: true });
  const isWhite = chess.turn() === 'w';
  let bestMove = moves[0] || null;
  let bestScore = isWhite ? -Infinity : Infinity;

  for (const m of moves) {
    chess.move(m);
    const sc = alphaBeta(chess, 2, -Infinity, Infinity, !isWhite);
    chess.undo();
    if (isWhite ? sc > bestScore : sc < bestScore) {
      bestScore = sc;
      bestMove = m;
    }
  }

  const pawns = bestScore / 100;
  const clamped = Math.max(-10, Math.min(10, pawns));
  const evalText =
    Math.abs(bestScore) > 9000
      ? bestScore > 0
        ? '+Matt'
        : '-Matt'
      : (pawns >= 0 ? '+' : '') + pawns.toFixed(1);

  return {
    evalText,
    numericEval: clamped,
    bestMove: bestMove ? { from: bestMove.from, to: bestMove.to, san: bestMove.san } : null,
    source: 'Offline-Engine'
  };
}

// Echtes Stockfish via Web Worker (mit automatischem Offline-Fallback)
export class StockfishManager {
  constructor() {
    this.worker = null;
    this.ready = false;
    this.failed = false;
    this.onUpdate = null;
    this.currentFen = null;
    this.init();
  }

  async init() {
    try {
      const sfUrl = 'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js';
      const response = await fetch(sfUrl);
      if (!response.ok) throw new Error('Stockfish fetch failed');
      const scriptText = await response.text();
      const blob = new Blob([scriptText], { type: 'application/javascript' });
      const workerUrl = URL.createObjectURL(blob);
      this.worker = new Worker(workerUrl);

      this.worker.onmessage = (e) => {
        const line = typeof e.data === 'string' ? e.data : '';
        if (line === 'uciok') {
          this.ready = true;
          if (this.currentFen) this.analyze(this.currentFen, this.onUpdate);
        }
        if (line.startsWith('info depth ') && line.includes(' pv ')) {
          const depthMatch = line.match(/depth (\d+)/);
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

            const depth = depthMatch ? depthMatch[1] : '15';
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

  analyze(fen, callback) {
    this.currentFen = fen;
    this.onUpdate = callback;

    // Sofortige lokale Basis-Bewertung liefern
    const instant = runFallbackEngine(fen);
    if (callback) callback(instant);

    if (this.worker && this.ready && !this.failed) {
      try {
        this.worker.postMessage('stop');
        this.worker.postMessage(`position fen ${fen}`);
        this.worker.postMessage('go depth 15');
      } catch (_) {
        this.failed = true;
      }
    }
  }

  destroy() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}

// Echtzeit-Prinzipien-Analysator (100% Offline für freie Stellungen im Mittelspiel & Endspiel)
export function analyzePositionPrinciples(fen) {
  const chess = new Chess(fen);
  const board = chess.board();
  const insights = [];
  let nonKingPieces = 0;
  let whiteBishops = 0;
  let blackBishops = 0;
  let whitePawnsPerFile = Array(8).fill(0);
  let blackPawnsPerFile = Array(8).fill(0);
  let whiteKingPos = null;
  let blackKingPos = null;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      if (p.type !== 'k' && p.type !== 'p') nonKingPieces++;
      if (p.type === 'b') {
        if (p.color === 'w') whiteBishops++;
        else blackBishops++;
      }
      if (p.type === 'p') {
        if (p.color === 'w') whitePawnsPerFile[c]++;
        else blackPawnsPerFile[c]++;
      }
      if (p.type === 'k') {
        if (p.color === 'w') whiteKingPos = { r, c };
        else blackKingPos = { r, c };
      }
    }
  }

  const isEndgame = nonKingPieces <= 4;

  if (isEndgame) {
    insights.push('Endspiel-Phase erkannt: Königszentralisierung hat höchste Priorität – der König wird zur aktiven Kampffigur.');
    if (whiteKingPos && (whiteKingPos.r === 7 || whiteKingPos.r === 0)) {
      insights.push('Weißer König steht noch auf der Grundreihe – aktiviere ihn Richtung Brettmitte (e3/d3/e4/d4).');
    }
    if (blackKingPos && (blackKingPos.r === 0 || blackKingPos.r === 7)) {
      insights.push('Schwarzer König steht noch auf der Grundreihe – bringe ihn sofort ins Zentrum (e6/d6/e5/d5).');
    }
    insights.push('Prinzip der zwei Schwächen: Greife eine gegnerische Schwäche an, binde die Figuren und öffne danach eine zweite Front am anderen Flügel.');
  } else {
    insights.push('Mittelspiel-Check: Prüfe vor jedem eigenen Bauernvorstoß die Prophylaxe – welchen Befreiungshebel plant der Gegner im nächsten Zug?');
    if (whiteBishops === 2 && blackBishops < 2) {
      insights.push('Läuferpaar für Weiß: Öffne die Stellung mit Bauernhebeln, damit beide Läufer lange Diagonalen beherrschen.');
    }
    if (blackBishops === 2 && whiteBishops < 2) {
      insights.push('Läuferpaar für Schwarz: Vermeide unnötigen Läuferabtausch und öffne das Zentrum.');
    }
  }

  const whiteDoubled = whitePawnsPerFile.filter((n) => n > 1).length;
  const blackDoubled = blackPawnsPerFile.filter((n) => n > 1).length;
  if (whiteDoubled > 0) {
    insights.push('Struktur-Hinweis Weiß: Doppelbauer vorhanden – nutze die dadurch geöffnete Linie für deine Türme, vermeide aber reinen Bauern-Abtausch.');
  }
  if (blackDoubled > 0) {
    insights.push('Struktur-Hinweis Schwarz: Doppelbauer vorhanden – halte die Figuren aktiv, bevor die Schwäche im Endspiel fixiert wird.');
  }

  if (chess.inCheck()) {
    insights.unshift('Schachgebot! Prüfe zuerst forcierte Gegenzüge und sichere Königsfelder.');
  }

  return {
    phase: isEndgame ? 'Endspiel-Analyse (Live)' : 'Mittelspiel-Analyse (Live)',
    insights
  };
}