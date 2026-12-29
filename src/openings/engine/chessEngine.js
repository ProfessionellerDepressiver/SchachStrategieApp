import { Chess } from 'chess.js';

const PIECE_VALUES = [0, 100, 320, 330, 500, 900, 20000];

const PST_PAWN = [
   0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
   5,  5, 10, 25, 25, 10,  5,  5,
   0,  0,  0, 22, 22,  0,  0,  0,
   5, -5,-10,  0,  0,-10, -5,  5,
   5, 10, 10,-22,-22, 10, 10,  5,
   0,  0,  0,  0,  0,  0,  0,  0
];

const PST_KNIGHT = [
 -50,-40,-30,-30,-30,-30,-40,-50,
 -40,-20,  0,  0,  0,  0,-20,-40,
 -30,  0, 10, 15, 15, 10,  0,-30,
 -30,  5, 15, 20, 20, 15,  5,-30,
 -30,  0, 15, 20, 20, 15,  0,-30,
 -30,  5, 10, 15, 15, 10,  5,-30,
 -40,-20,  0,  5,  5,  0,-20,-40,
 -50,-40,-30,-30,-30,-30,-40,-50
];

const PST_BISHOP = [
 -20,-10,-10,-10,-10,-10,-10,-20,
 -10,  0,  0,  0,  0,  0,  0,-10,
 -10,  0,  5, 10, 10,  5,  0,-10,
 -10,  5,  5, 10, 10,  5,  5,-10,
 -10,  0, 10, 10, 10, 10,  0,-10,
 -10, 10, 10, 10, 10, 10, 10,-10,
 -10,  5,  0,  0,  0,  0,  5,-10,
 -20,-10,-10,-10,-10,-10,-10,-20
];

const PST_ROOK = [
   0,  0,  0,  0,  0,  0,  0,  0,
   5, 10, 10, 10, 10, 10, 10,  5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
   0,  0,  0,  5,  5,  0,  0,  0
];

const PST_QUEEN = [
 -20,-10,-10, -5, -5,-10,-10,-20,
 -10,  0,  0,  0,  0,  0,  0,-10,
 -10,  0,  5,  5,  5,  5,  0,-10,
  -5,  0,  5,  5,  5,  5,  0, -5,
   0,  0,  5,  5,  5,  5,  0, -5,
 -10,  5,  5,  5,  5,  5,  0,-10,
 -10,  0,  5,  0,  0,  0,  0,-10,
 -20,-10,-10, -5, -5,-10,-10,-20
];

const PST_KING = [
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -20,-30,-30,-40,-40,-30,-30,-20,
 -10,-20,-20,-20,-20,-20,-20,-10,
  20, 20,  0,  0,  0,  0, 20, 20,
  20, 30, 10,  0,  0, 10, 30, 20
];

const PST_MAP = [null, PST_PAWN, PST_KNIGHT, PST_BISHOP, PST_ROOK, PST_QUEEN, PST_KING];

const parseFenToArray = (fen) => {
  const board = new Int8Array(64);
  const parts = fen.split(' ');
  const rows = parts[0].split('/');
  const map = { P: 1, N: 2, B: 3, R: 4, Q: 5, K: 6, p: -1, n: -2, b: -3, r: -4, q: -5, k: -6 };
  for (let r = 0; r < 8; r++) {
    let c = 0;
    for (let i = 0; i < rows[r].length; i++) {
      const ch = rows[r][i];
      if (ch >= '1' && ch <= '8') {
        c += parseInt(ch, 10);
      } else {
        board[r * 8 + c] = map[ch] || 0;
        c++;
      }
    }
  }
  return { board, turn: parts[1] === 'w' ? 1 : -1 };
};

const evaluateBoardFast = (board) => {
  let score = 0;
  for (let sq = 0; sq < 64; sq++) {
    const p = board[sq];
    if (p === 0) continue;
    const absP = Math.abs(p);
    const pst = PST_MAP[absP];
    if (p > 0) {
      score += PIECE_VALUES[absP] + pst[sq];
    } else {
      score -= PIECE_VALUES[absP] + pst[sq ^ 56];
    }
  }
  return score;
};

const findKingSquare = (board, side) => {
  const target = 6 * side;
  for (let s = 0; s < 64; s++) {
    if (board[s] === target) return s;
  }
  return -1;
};

const isSquareAttackedBy = (board, sq, bySide) => {
  const r = sq >> 3;
  const c = sq & 7;

  // Pawns
  const pRow = r + bySide;
  if (pRow >= 0 && pRow < 8) {
    if (c > 0 && board[pRow * 8 + (c - 1)] === bySide) return true;
    if (c < 7 && board[pRow * 8 + (c + 1)] === bySide) return true;
  }

  // Knights
  const kOffsets = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  for (let i = 0; i < 8; i++) {
    const nr = r + kOffsets[i][0];
    const nc = c + kOffsets[i][1];
    if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board[nr * 8 + nc] === 2 * bySide) return true;
  }

  // King
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board[nr * 8 + nc] === 6 * bySide) return true;
    }
  }

  // Rook / Queen orthogonal
  const ortho = [[-1,0],[1,0],[0,-1],[0,1]];
  for (let i = 0; i < 4; i++) {
    let nr = r + ortho[i][0], nc = c + ortho[i][1];
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[nr * 8 + nc];
      if (p !== 0) {
        if (p === 4 * bySide || p === 5 * bySide) return true;
        break;
      }
      nr += ortho[i][0];
      nc += ortho[i][1];
    }
  }

  // Bishop / Queen diagonal
  const diag = [[-1,-1],[-1,1],[1,-1],[1,1]];
  for (let i = 0; i < 4; i++) {
    let nr = r + diag[i][0], nc = c + diag[i][1];
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[nr * 8 + nc];
      if (p !== 0) {
        if (p === 3 * bySide || p === 5 * bySide) return true;
        break;
      }
      nr += diag[i][0];
      nc += diag[i][1];
    }
  }

  return false;
};

const generateFastMoves = (board, side, capturesOnly = false) => {
  const moves = [];
  for (let sq = 0; sq < 64; sq++) {
    const p = board[sq];
    if (p === 0 || (side === 1 ? p < 0 : p > 0)) continue;
    const absP = Math.abs(p);
    const r = sq >> 3;
    const c = sq & 7;

    if (absP === 1) {
      const dir = -side;
      const startRow = side === 1 ? 6 : 1;
      const promoRow = side === 1 ? 0 : 7;
      const nr = r + dir;
      if (nr >= 0 && nr < 8) {
        if (!capturesOnly && board[nr * 8 + c] === 0) {
          moves.push({ from: sq, to: nr * 8 + c, cap: 0, promo: nr === promoRow ? 5 * side : 0 });
          const nnr = r + dir * 2;
          if (r === startRow && board[nnr * 8 + c] === 0) {
            moves.push({ from: sq, to: nnr * 8 + c, cap: 0, promo: 0 });
          }
        }
        for (const dc of [-1, 1]) {
          const nc = c + dc;
          if (nc >= 0 && nc < 8) {
            const target = board[nr * 8 + nc];
            if (target !== 0 && (side === 1 ? target < 0 : target > 0)) {
              moves.push({ from: sq, to: nr * 8 + nc, cap: Math.abs(target), promo: nr === promoRow ? 5 * side : 0 });
            }
          }
        }
      }
    } else if (absP === 2) {
      const kOffsets = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
      for (let i = 0; i < 8; i++) {
        const nr = r + kOffsets[i][0], nc = c + kOffsets[i][1];
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const target = board[nr * 8 + nc];
          if (target === 0 && !capturesOnly) {
            moves.push({ from: sq, to: nr * 8 + nc, cap: 0, promo: 0 });
          } else if (target !== 0 && (side === 1 ? target < 0 : target > 0)) {
            moves.push({ from: sq, to: nr * 8 + nc, cap: Math.abs(target), promo: 0 });
          }
        }
      }
    } else if (absP === 6) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const target = board[nr * 8 + nc];
            if (target === 0 && !capturesOnly) {
              moves.push({ from: sq, to: nr * 8 + nc, cap: 0, promo: 0 });
            } else if (target !== 0 && (side === 1 ? target < 0 : target > 0)) {
              moves.push({ from: sq, to: nr * 8 + nc, cap: Math.abs(target), promo: 0 });
            }
          }
        }
      }
    } else {
      const dirs = absP === 3
        ? [[-1,-1],[-1,1],[1,-1],[1,1]]
        : absP === 4
        ? [[-1,0],[1,0],[0,-1],[0,1]]
        : [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
      for (let i = 0; i < dirs.length; i++) {
        let nr = r + dirs[i][0], nc = c + dirs[i][1];
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const target = board[nr * 8 + nc];
          if (target === 0) {
            if (!capturesOnly) moves.push({ from: sq, to: nr * 8 + nc, cap: 0, promo: 0 });
          } else {
            if (side === 1 ? target < 0 : target > 0) {
              moves.push({ from: sq, to: nr * 8 + nc, cap: Math.abs(target), promo: 0 });
            }
            break;
          }
          nr += dirs[i][0];
          nc += dirs[i][1];
        }
      }
    }
  }
  moves.sort((a, b) => (b.cap * 10 + (b.promo ? 80 : 0)) - (a.cap * 10 + (a.promo ? 80 : 0)));
  return moves;
};

// Fix: Im Schach darf quiescenceSearch kein standPat zurückgeben, sondern muss echte Auswege prüfen
const quiescenceSearch = (board, alpha, beta, side, qDepth) => {
  const myKingSq = findKingSquare(board, side);
  const inCheck = myKingSq !== -1 && isSquareAttackedBy(board, myKingSq, -side);

  if (!inCheck) {
    const standPat = side * evaluateBoardFast(board);
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
    if (qDepth <= 0) return alpha;
  } else if (qDepth <= 0) {
    return side * evaluateBoardFast(board);
  }

  const moves = generateFastMoves(board, side, !inCheck);
  let legalCount = 0;

  for (let i = 0; i < moves.length; i++) {
    const m = moves[i];
    const movedPiece = board[m.from];
    const capturedPiece = board[m.to];
    board[m.to] = m.promo !== 0 ? m.promo : movedPiece;
    board[m.from] = 0;

    const kingSq = findKingSquare(board, side);
    const illegal = kingSq !== -1 && isSquareAttackedBy(board, kingSq, -side);

    let score = -99999;
    if (!illegal) {
      legalCount++;
      score = -quiescenceSearch(board, -beta, -alpha, -side, qDepth - 1);
    }

    board[m.from] = movedPiece;
    board[m.to] = capturedPiece;

    if (illegal) continue;
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }

  if (inCheck && legalCount === 0) {
    return -90000;
  }
  return alpha;
};

const alphaBetaSearch = (board, depth, alpha, beta, side) => {
  if (depth === 0) {
    return quiescenceSearch(board, alpha, beta, side, 3);
  }

  const moves = generateFastMoves(board, side, false);
  let legalCount = 0;

  for (let i = 0; i < moves.length; i++) {
    const m = moves[i];
    const movedPiece = board[m.from];
    const capturedPiece = board[m.to];
    board[m.to] = m.promo !== 0 ? m.promo : movedPiece;
    board[m.from] = 0;

    const kingSq = findKingSquare(board, side);
    const illegal = kingSq !== -1 && isSquareAttackedBy(board, kingSq, -side);

    let score = -99999;
    if (!illegal) {
      legalCount++;
      score = -alphaBetaSearch(board, depth - 1, -beta, -alpha, -side);
    }

    board[m.from] = movedPiece;
    board[m.to] = capturedPiece;

    if (illegal) continue;
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }

  if (legalCount === 0) {
    const kingSq = findKingSquare(board, side);
    if (kingSq !== -1 && isSquareAttackedBy(board, kingSq, -side)) {
      return -90000 - depth * 100;
    }
    return 0;
  }

  return alpha;
};

export const runOfflineEngine = (fen) => {
  const chess = new Chess(fen);
  if (chess.isCheckmate()) {
    return {
      evalScore: chess.turn() === 'w' ? -99.0 : 99.0,
      mateIn: 0,
      bestMove: null,
      depth: 3,
      engineName: 'Offline-Engine'
    };
  }
  if (chess.isDraw()) {
    return { evalScore: 0.0, mateIn: null, bestMove: null, depth: 3, engineName: 'Offline-Engine' };
  }

  const legalMoves = chess.moves({ verbose: true });
  if (legalMoves.length === 0) {
    return { evalScore: 0.0, mateIn: null, bestMove: null, depth: 3, engineName: 'Offline-Engine' };
  }

  const { turn } = parseFenToArray(fen);
  let bestScore = -100000;
  let bestMove = legalMoves[0];

  // Prioritize captures & central moves at root for fast pruning
  legalMoves.sort((a, b) => {
    const scoreA = (a.captured ? 10 : 0) + (['e4','d4','e5','d5'].includes(a.to) ? 3 : 0);
    const scoreB = (b.captured ? 10 : 0) + (['e4','d4','e5','d5'].includes(b.to) ? 3 : 0);
    return scoreB - scoreA;
  });

  for (let i = 0; i < legalMoves.length; i++) {
    const m = legalMoves[i];
    const nextChess = new Chess(fen);
    nextChess.move(m);
    const { board: nextBoard } = parseFenToArray(nextChess.fen());
    const score = -alphaBetaSearch(nextBoard, 2, -100000, 100000, -turn);
    if (score > bestScore) {
      bestScore = score;
      bestMove = m;
    }
  }

  const whiteCentipawns = bestScore * turn;
  const isMate = Math.abs(whiteCentipawns) > 80000;
  const matePlies = isMate ? Math.max(1, Math.round((90300 - Math.abs(whiteCentipawns)) / 100)) : null;

  return {
    evalScore: Number((whiteCentipawns / 100).toFixed(2)),
    mateIn: isMate ? (whiteCentipawns > 0 ? Math.ceil(matePlies / 2) : -Math.ceil(matePlies / 2)) : null,
    bestMove: bestMove ? { from: bestMove.from, to: bestMove.to, san: bestMove.san } : null,
    depth: 3,
    engineName: 'Offline-Engine'
  };
};

// ==========================================
// 2B-2. REAL STOCKFISH UCI WEB WORKER (WITH OFFLINE CACHE)
// ==========================================
const STOCKFISH_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js';

export const createStockfishWorker = async () => {
  let scriptSourceUrl = null;
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;

  // Cache Stockfish script locally so it works offline after the first load
  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open('stockfish-engine-v1');
      let cachedResponse = await cache.match(STOCKFISH_CDN_URL);
      if (!cachedResponse) {
        cachedResponse = await caches.match(STOCKFISH_CDN_URL);
      }
      if (!cachedResponse && !isOffline) {
        const fetched = await fetch(STOCKFISH_CDN_URL, { mode: 'cors' });
        if (fetched && fetched.ok) {
          await cache.put(STOCKFISH_CDN_URL, fetched.clone());
          cachedResponse = fetched;
        }
      }
      if (cachedResponse) {
        const scriptText = await cachedResponse.text();
        const engineBlob = new Blob([scriptText], { type: 'application/javascript' });
        scriptSourceUrl = URL.createObjectURL(engineBlob);
      }
    }
  } catch (e) {
    scriptSourceUrl = null;
  }

  // If offline and Stockfish was not cached yet, skip network worker immediately
  if (!scriptSourceUrl) {
    if (isOffline) return null;
    scriptSourceUrl = STOCKFISH_CDN_URL;
  }

  let workerUrl = null;
  try {
    const bootstrapCode = `
      try {
        importScripts(${JSON.stringify(scriptSourceUrl)});
      } catch (err) {
        self.postMessage('SF_LOAD_ERROR:' + (err && err.message ? err.message : 'Offline'));
      }
    `;
    const workerBlob = new Blob([bootstrapCode], { type: 'application/javascript' });
    workerUrl = URL.createObjectURL(workerBlob);
    const worker = new Worker(workerUrl);

    return {
      worker,
      cleanup: () => {
        worker.terminate();
        if (workerUrl) URL.revokeObjectURL(workerUrl);
        if (scriptSourceUrl && scriptSourceUrl.startsWith('blob:')) {
          URL.revokeObjectURL(scriptSourceUrl);
        }
      }
    };
  } catch (e) {
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    if (scriptSourceUrl && scriptSourceUrl.startsWith('blob:')) {
      URL.revokeObjectURL(scriptSourceUrl);
    }
    return null;
  }
};

// ==========================================
// 2C. OFFLINE REAL-TIME PRINCIPLE ANALYZER
// ==========================================
export const analyzePositionPrinciples = (fen, moveHistory, engineResult) => {
  const chess = new Chess(fen);
  const board = chess.board();
  const turn = chess.turn(); // 'w' or 'b'
  const ply = moveHistory.length;
  const lastSan = ply > 0 ? moveHistory[ply - 1] : null;
  const lastColor = ply > 0 ? (ply % 2 === 1 ? 'w' : 'b') : null;
  const lastSideLabel = lastColor === 'w' ? 'Weiß' : 'Schwarz';
  const currentSideLabel = turn === 'w' ? 'Weiß' : 'Schwarz';

  const strategicInsights = [];
  const tacticalWarnings = [];
  let verdictBadge = 'Solider Entwicklungszug';
  let verdictTone = 'neutral';

  // Count developed minor pieces & check back rank (board[7] = 1. Reihe, board[0] = 8. Reihe)
  let whiteDev = 0;
  let blackDev = 0;
  if (!(board[7][1]?.type === 'n' && board[7][1]?.color === 'w')) whiteDev++;
  if (!(board[7][6]?.type === 'n' && board[7][6]?.color === 'w')) whiteDev++;
  if (!(board[7][2]?.type === 'b' && board[7][2]?.color === 'w')) whiteDev++;
  if (!(board[7][5]?.type === 'b' && board[7][5]?.color === 'w')) whiteDev++;

  if (!(board[0][1]?.type === 'n' && board[0][1]?.color === 'b')) blackDev++;
  if (!(board[0][6]?.type === 'n' && board[0][6]?.color === 'b')) blackDev++;
  if (!(board[0][2]?.type === 'b' && board[0][2]?.color === 'b')) blackDev++;
  if (!(board[0][5]?.type === 'b' && board[0][5]?.color === 'b')) blackDev++;

  // Center control check (d4, e4, d5, e5)
  const centerCoords = [
    { r: 4, c: 3, name: 'd4' },
    { r: 4, c: 4, name: 'e4' },
    { r: 3, c: 3, name: 'd5' },
    { r: 3, c: 4, name: 'e5' }
  ];
  let whiteCenterPawns = 0;
  let blackCenterPawns = 0;
  centerCoords.forEach(({ r, c }) => {
    const cell = board[r][c];
    if (cell && cell.type === 'p') {
      if (cell.color === 'w') whiteCenterPawns++;
      else blackCenterPawns++;
    }
  });

  // Analyze last move if available
  if (lastSan && ply <= 22) {
    // 1. Early Queen move
    if (lastSan.startsWith('Q') && ply <= 12) {
      verdictBadge = 'Früher Damenausflug (Tempogefahr)';
      verdictTone = 'warn';
      tacticalWarnings.push(
        `${lastSideLabel} hat die Dame bereits im ${Math.ceil(ply / 2)}. Zug (${lastSan}) herausgezogen. ${currentSideLabel} kann sie jetzt oft mit Tempo durch natürliche Leichtfigurenzüge (Sc3/Sf3/Lc4 bzw. ...Sc6/...Sf6) jagen.`
      );
    }

    // 2. Flank pawn push (a3/h3/a6/h6/g4/g5/b4/b5) while undeveloped
    const flankRegex = /^(a3|h3|a6|h6|g4|g5|b4|b5|a4|h4|a5|h5)$/;
    const moverDev = lastColor === 'w' ? whiteDev : blackDev;
    if (flankRegex.test(lastSan) && moverDev <= 2 && ply <= 14) {
      verdictBadge = 'Unmotivierter Randbauernzug';
      verdictTone = 'warn';
      strategicInsights.push(
        `Der Flügelzug ${lastSan} entwickelt keine Figur und kämpft nicht direkt um das Zentrum. ${currentSideLabel} sollte diesen Zeitgewinn nutzen, um das Zentrum zu besetzen oder die eigenen Leichtfiguren schnell ins Spiel zu bringen.`
      );
    }

    // 3. Repeated piece move in opening
    if (ply >= 4) {
      const prevSameSideSan = moveHistory[ply - 3];
      if (
        prevSameSideSan &&
        /^[NBRQ]/.test(lastSan) &&
        lastSan[0] === prevSameSideSan[0] &&
        !lastSan.includes('x')
      ) {
        verdictBadge = 'Mehrfacher Zug derselben Figur';
        verdictTone = 'warn';
        strategicInsights.push(
          `${lastSideLabel} bewegt bereits zum zweiten Mal hintereinander eine Figur desselben Typs (${prevSameSideSan} → ${lastSan}), obwohl noch andere Figuren auf der Grundreihe warten.`
        );
      }
    }

    // 4. King diagonal weakening (f3/f6/g4/g5)
    if (/^(f3|f6|g4|g5)$/.test(lastSan) && ply <= 14) {
      verdictBadge = 'Königsflügel geschwächt';
      verdictTone = 'danger';
      tacticalWarnings.push(
        `Achtung: ${lastSan} öffnet die Königsdiagonale (e1-h4 bzw. e8-h5). Prüfe immer sofort taktische Schachs oder Springer-Einschläge gegen den Königsflügel!`
      );
    }
  }

  // Korrigierte Struktur-Checks: board[6]=2. Reihe (d2/c2), board[5]=3. Reihe (d3/c3), board[4]=4. Reihe (d4), board[1]=7. Reihe (d7), board[2]=6. Reihe (d6)
  if (
    board[6][3]?.type === 'p' && board[6][3]?.color === 'w' &&
    board[5][3]?.type === 'b' && board[5][3]?.color === 'w'
  ) {
    tacticalWarnings.push(
      'Strukturelle Blockade bei Weiß: Der Läufer auf d3 steht vor dem ungezogenen d2-Bauern und sperrt dadurch den Damenläufer auf c1 ein.'
    );
  }
  if (
    board[1][3]?.type === 'p' && board[1][3]?.color === 'b' &&
    board[2][3]?.type === 'b' && board[2][3]?.color === 'b'
  ) {
    tacticalWarnings.push(
      'Strukturelle Blockade bei Schwarz: Der Läufer auf d6 steht vor dem ungezogenen d7-Bauern und blockiert den eigenen Läufer auf c8.'
    );
  }
  if (
    board[4][3]?.type === 'p' && board[4][3]?.color === 'w' &&
    board[6][2]?.type === 'p' && board[6][2]?.color === 'w' &&
    board[5][2]?.type === 'n' && board[5][2]?.color === 'w'
  ) {
    strategicInsights.push(
      'Hinweis für Weiß: Der Springer auf c3 blockiert den c2-Bauern – in d4-Stellungen fehlt dadurch oft der wichtige Hebel c2-c4.'
    );
  }

  // Center & Development balance
  if (whiteCenterPawns === 0 && blackCenterPawns >= 1) {
    strategicInsights.push(
      'Zentrumsvorteil für Schwarz: Schwarz kontrolliert das Zentrum mit Bauern, während Weiß noch keinen Bauern ins Zentrum gestellt hat.'
    );
  } else if (blackCenterPawns === 0 && whiteCenterPawns >= 1) {
    strategicInsights.push(
      'Zentrumsvorteil für Weiß: Weiß dominiert die Zentralfelder mit Bauern – Schwarz muss rasch mit ...d5 oder ...c5 Gegendruck erzeugen.'
    );
  } else if (whiteCenterPawns === 0 && blackCenterPawns === 0 && ply >= 3) {
    strategicInsights.push(
      'Offenes / unbesetztes Zentrum: Keine Seite hat bisher Bauern auf e4/d4/e5/d5 fixiert – idealer Moment, um das Zentrum selbst in Besitz zu nehmen!'
    );
  }

  const devDiff = whiteDev - blackDev;
  if (devDiff >= 2) {
    strategicInsights.push(
      `Entwicklungsvorsprung für Weiß (${whiteDev} vs. ${blackDev} entwickelte Leichtfiguren): Weiß sollte jetzt das Zentrum öffnen, solange Schwarz noch hinterherhinkt.`
    );
  } else if (devDiff <= -2) {
    strategicInsights.push(
      `Entwicklungsvorsprung für Schwarz (${blackDev} vs. ${whiteDev} entwickelte Leichtfiguren): Schwarz kann mit zentralen Bauernstößen die Initiative übernehmen.`
    );
  }

  // King safety check after ply 12
  const whiteKingOnStart = board[7][4]?.type === 'k' && board[7][4]?.color === 'w';
  const blackKingOnStart = board[0][4]?.type === 'k' && board[0][4]?.color === 'b';
  if (ply >= 12) {
    if (whiteKingOnStart && !blackKingOnStart) {
      tacticalWarnings.push(
        'Königssicherheit: Schwarz hat bereits rochiert, während der weiße König noch unrochiert auf e1 steht – Schwarz sollte die e- oder d-Linie öffnen!'
      );
    } else if (blackKingOnStart && !whiteKingOnStart) {
      tacticalWarnings.push(
        'Königssicherheit: Weiß ist rochiert, während der schwarze König noch in der Brettmitte auf e8 steht – Weiß sollte sofort das Zentrum aufreißen!'
      );
    }
  }

  // Engine evaluation check for tactical blunders
  if (engineResult) {
    if (engineResult.evalScore >= 1.35 && lastColor === 'b') {
      verdictBadge = 'Ungenauigkeit / Fehler von Schwarz';
      verdictTone = 'danger';
    } else if (engineResult.evalScore <= -1.35 && lastColor === 'w') {
      verdictBadge = 'Ungenauigkeit / Fehler von Weiß';
      verdictTone = 'danger';
    }
  }

  if (strategicInsights.length === 0) {
    strategicInsights.push(
      `Ausgeglichene freie Mittelspiel-/Eröffnungsstruktur (${whiteDev} weiße vs. ${blackDev} schwarze Leichtfiguren entwickelt). Achte auf harmonische Figurenentwicklung und rechtzeitige Rochade.`
    );
  }

  if (engineResult?.bestMove) {
    const engineLabel = engineResult.engineName || 'Stockfish';
    tacticalWarnings.unshift(
      `${engineLabel} (Tiefe ${engineResult.depth}) Empfehlung für ${currentSideLabel}: ${engineResult.bestMove.san} (Stellungsbewertung: ${
        engineResult.mateIn !== null
          ? `Matt in ${Math.abs(engineResult.mateIn)}`
          : `${engineResult.evalScore > 0 ? '+' : ''}${engineResult.evalScore.toFixed(1)}`
      }).`
    );
  }

  return {
    verdictBadge,
    verdictTone,
    strategicInsights,
    tacticalWarnings,
    pawnStructureSummary: `Zentrumsbauern aktiv: Weiß ${whiteCenterPawns} / Schwarz ${blackCenterPawns} • Entwickelte Leichtfiguren: Weiß ${whiteDev}/4, Schwarz ${blackDev}/4.`
  };
};

const DRILL_PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
const PST_KING_END = [
  -50,-40,-30,-20,-20,-30,-40,-50,
  -30,-20,-10,  0,  0,-10,-20,-30,
  -30,-10, 20, 30, 30, 20,-10,-30,
  -30,-10, 30, 40, 40, 30,-10,-30,
  -30,-10, 30, 40, 40, 30,-10,-30,
  -30,-10, 20, 30, 30, 20,-10,-30,
  -30,-30,  0,  0,  0,  0,-30,-30,
  -50,-30,-30,-30,-30,-30,-30,-50
];
const DRILL_PST = { p: PST_PAWN, n: PST_KNIGHT, b: PST_BISHOP, r: PST_ROOK, q: PST_QUEEN, k: PST_KING, k_end: PST_KING_END };

const evaluateDrillBoard = (chess) => {
  if (chess.isCheckmate()) return -99000;
  if (chess.isDraw()) return 0;
  const board = chess.board();
  let nonKingPawnMat = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.type !== 'k' && p.type !== 'p') nonKingPawnMat += DRILL_PIECE_VALUES[p.type] || 0;
    }
  }
  const isEndgame = nonKingPawnMat <= 1300;
  let whiteScore = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const idx = p.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
      const table = p.type === 'k' && isEndgame ? DRILL_PST.k_end : DRILL_PST[p.type];
      const val = (DRILL_PIECE_VALUES[p.type] || 0) + (table ? table[idx] : 0);
      whiteScore += p.color === 'w' ? val : -val;
    }
  }
  return chess.turn() === 'w' ? whiteScore : -whiteScore;
};

export const orderDrillMoves = (moves) => {
  return moves.sort((a, b) => {
    const capA = a.captured ? 1000 + (DRILL_PIECE_VALUES[a.captured] || 0) * 2 - (DRILL_PIECE_VALUES[a.piece] || 0) : 0;
    const capB = b.captured ? 1000 + (DRILL_PIECE_VALUES[b.captured] || 0) * 2 - (DRILL_PIECE_VALUES[b.piece] || 0) : 0;
    const proA = a.promotion ? 900 : 0;
    const proB = b.promotion ? 900 : 0;
    const chkA = a.san.includes('+') || a.san.includes('#') ? 150 : 0;
    const chkB = b.san.includes('+') || b.san.includes('#') ? 150 : 0;
    return capB + proB + chkB - (capA + proA + chkA);
  });
};

const drillQuiescence = (chess, alpha, beta, qDepth) => {
  if (chess.isGameOver()) return chess.isCheckmate() ? -(99000 + qDepth) : 0;
  const inCheck = chess.inCheck();
  if (!inCheck) {
    const standPat = evaluateDrillBoard(chess);
    if (qDepth <= 0) return standPat;
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
  } else if (qDepth <= 0) {
    return evaluateDrillBoard(chess);
  }
  const allMoves = chess.moves({ verbose: true });
  const candidates = inCheck
    ? orderDrillMoves(allMoves)
    : orderDrillMoves(allMoves.filter((m) => m.captured || m.promotion));
  for (let i = 0; i < candidates.length; i++) {
    chess.move(candidates[i]);
    const score = -drillQuiescence(chess, -beta, -alpha, qDepth - 1);
    chess.undo();
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
};

const drillNegamax = (chess, depth, alpha, beta) => {
  if (chess.isGameOver()) return chess.isCheckmate() ? -(99000 + depth) : 0;
  if (depth <= 0) return drillQuiescence(chess, alpha, beta, 2);
  const moves = orderDrillMoves(chess.moves({ verbose: true }));
  let best = -100000;
  for (let i = 0; i < moves.length; i++) {
    chess.move(moves[i]);
    const score = -drillNegamax(chess, depth - 1, -beta, -alpha);
    chess.undo();
    if (score > best) best = score;
    if (score > alpha) alpha = score;
    if (alpha >= beta) break;
  }
  return best;
};

export const scoreDrillMove = (fen, moveSan, depth = 0) => {
  const g = new Chess(fen);
  let res = null;
  try {
    res = g.move(moveSan);
  } catch {
    return -100000;
  }
  if (!res) return -100000;
  return -drillNegamax(g, depth, -100000, 100000);
};
