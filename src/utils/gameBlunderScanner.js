import { Chess } from 'chess.js';
import { diagnoseMoveError, detectGameThemes } from './deepReviewHelpers';
import { runFallbackEngine } from '../engine/offlineEngine';
let _cachedMatcher = null;
async function getBookMatcher() {
  if (!_cachedMatcher) {
    _cachedMatcher = await import('./openingBookMatcher');
  }
  return _cachedMatcher;
}

function parsePgnClocks(pgnText) {
  const clocks = [];
  const regex = /\[%clk\s+(\d+):(\d+):(\d+(?:\.\d+)?)\]/g;
  let m;
  while ((m = regex.exec(pgnText || '')) !== null) {
    clocks.push(Number(m[1]) * 3600 + Number(m[2]) * 60 + Math.floor(Number(m[3])));
  }
  return clocks;
}

export function classifyTimeControl(tcHeader = '') {
  const s = String(tcHeader || '').trim();
  if (!s || s === '-' || s === '?') return 'other';
  const m = s.match(/^(\d+)(?:\+(\d+))?/);
  if (!m) return 'other';
  const estSec = Number(m[1]) + Number(m[2] || 0) * 40;
  if (estSec < 180) return 'bullet';
  if (estSec < 600) return 'blitz';
  if (estSec < 1800) return 'rapid';
  return 'classical';
}

export function formatClockSec(sec) {
  if (sec === null || sec === undefined || Number.isNaN(sec)) return null;
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export const MOVE_CLASS_META = {
  brilliant: {
    symbol: '!!',
    label: 'Brillant',
    color: '#1baca6',
    bg: 'rgba(27, 172, 166, 0.55)',
    textClass: 'text-teal-300',
    badgeClass: 'bg-teal-500/20 border-teal-400 text-teal-200'
  },
  great: {
    symbol: '!',
    label: 'Großartig',
    color: '#5c8bb0',
    bg: 'rgba(59, 130, 246, 0.52)',
    textClass: 'text-sky-300',
    badgeClass: 'bg-sky-500/20 border-sky-400 text-sky-200'
  },
  best: {
    symbol: '★',
    label: 'Bester Zug',
    color: '#81b64c',
    bg: 'rgba(129, 182, 76, 0.48)',
    textClass: 'text-emerald-400',
    badgeClass: 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
  },
  good: {
    symbol: '✓',
    label: 'Gut',
    color: '#96bc4b',
    bg: 'rgba(150, 188, 75, 0.35)',
    textClass: 'text-lime-300',
    badgeClass: 'bg-lime-500/15 border-lime-500/50 text-lime-200'
  },
  book: {
    symbol: '📖',
    label: 'Buchzug',
    color: '#a88865',
    bg: 'rgba(168, 136, 101, 0.35)',
    textClass: 'text-amber-300',
    badgeClass: 'bg-amber-500/15 border-amber-500/40 text-amber-200'
  },
  inaccuracy: {
    symbol: '?!',
    label: 'Fragwürdig',
    color: '#f7c631',
    bg: 'rgba(247, 198, 49, 0.52)',
    textClass: 'text-yellow-300',
    badgeClass: 'bg-yellow-500/20 border-yellow-400 text-yellow-200'
  },
  mistake: {
    symbol: '?',
    label: 'Fehler',
    color: '#e68a00',
    bg: 'rgba(230, 138, 0, 0.55)',
    textClass: 'text-orange-400',
    badgeClass: 'bg-orange-500/20 border-orange-400 text-orange-200'
  },
  blunder: {
    symbol: '??',
    label: 'Patzer',
    color: '#ca3431',
    bg: 'rgba(202, 52, 49, 0.62)',
    textClass: 'text-rose-400',
    badgeClass: 'bg-rose-500/25 border-rose-500 text-rose-200'
  }
};

function detectGamePhase(fen, moveNum) {
  if (moveNum <= 10) return 'opening';
  const boardPart = fen.split(' ')[0];
  let nonKingPieces = 0;
  for (let i = 0; i < boardPart.length; i++) {
    const ch = boardPart[i].toLowerCase();
    if (ch === 'q' || ch === 'r' || ch === 'b' || ch === 'n') nonKingPieces++;
  }
  return nonKingPieces <= 6 ? 'endgame' : 'midgame';
}

function buildReportFromEvals(headers, history, evalsWhite, bestMovesBefore, userSide, maxPuzzles, isDeep, bookInfo, pgnClocks = [], pvMaps = null) {
  const userColor = userSide === 'black' ? 'b' : 'w';
  const replay = new Chess();

  const timeline = [
    {
      ply: 0,
      moveNum: 0,
      san: 'Start',
      from: null,
      to: null,
      color: 'w',
      evalWhite: Number((evalsWhite[0] ?? 0.2).toFixed(1)),
      fen: replay.fen(),
      fenBefore: replay.fen(),
      drop: 0,
      gain: 0,
      classification: 'book',
      isBook: true,
      openingLabel: 'Ausgangsstellung',
      bookMoves: bookInfo.plyMeta[0]?.bookMoves || []
    }
  ];

  const counts = {
    w: { book: 0, brilliant: 0, great: 0, best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 },
    b: { book: 0, brilliant: 0, great: 0, best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 }
  };
  const phaseBlunders = { opening: 0, midgame: 0, endgame: 0 };
  const accPoints = { w: [], b: [] };
  const candidates = [];

  for (let i = 0; i < history.length; i++) {
    const mv = history[i];
    const moverColor = mv.color;
    const sign = moverColor === 'w' ? 1 : -1;
    const moveNum = Math.floor(i / 2) + 1;

    const fenBefore = replay.fen();
    replay.move(mv);
    const fenAfter = replay.fen();

    const evalBeforeMover = (evalsWhite[i] ?? 0) * sign;
    const evalAfterMover = (evalsWhite[i + 1] ?? 0) * sign;

    const drop = Math.max(0, evalBeforeMover - evalAfterMover);
    const gain = Math.max(0, evalAfterMover - evalBeforeMover);

    const plyMeta = bookInfo.plyMeta[i + 1] || {};
    const isBookPly = bookInfo.bookPlies.has(i + 1);
    let classification = 'best';
    if (isBookPly) {
      classification = 'book';
      counts[moverColor].book++;
      accPoints[moverColor].push(100);
    } else if (drop >= 2.0) {
      classification = 'blunder';
      counts[moverColor].blunder++;
      accPoints[moverColor].push(15);
    } else if (drop >= 1.1) {
      classification = 'mistake';
      counts[moverColor].mistake++;
      accPoints[moverColor].push(45);
    } else if (drop >= 0.55) {
      classification = 'inaccuracy';
      counts[moverColor].inaccuracy++;
      accPoints[moverColor].push(75);
    } else if (
      drop <= 0.15 &&
      (mv.san.includes('#') || gain >= 1.8 || (mv.captured && mv.san.includes('+') && gain >= 0.9))
    ) {
      classification = 'brilliant';
      counts[moverColor].brilliant++;
      accPoints[moverColor].push(100);
    } else if (drop <= 0.15 && (gain >= 0.7 || (bestMovesBefore[i] && mv.san === bestMovesBefore[i] && evalAfterMover >= 1.5))) {
      classification = 'great';
      counts[moverColor].great++;
      accPoints[moverColor].push(100);
    } else if (drop >= 0.2) {
      classification = 'good';
      counts[moverColor].good++;
      accPoints[moverColor].push(92);
    } else {
      classification = 'best';
      counts[moverColor].best++;
      accPoints[moverColor].push(100);
    }

    if (moverColor === userColor && (classification === 'blunder' || classification === 'mistake')) {
      const ph = detectGamePhase(fenBefore, moveNum);
      phaseBlunders[ph]++;
    }

    const plottedEvalWhite = Math.max(-8, Math.min(8, evalsWhite[i + 1] ?? 0));
    const refutationPv = pvMaps?.refutationPvByPly?.[i + 1] || [];
    const bestLinePv = pvMaps?.bestLinePvByPly?.[i + 1] || (bestMovesBefore[i] ? [bestMovesBefore[i]] : []);
    const errorReason = diagnoseMoveError({
      fenBefore, fenAfter, playedSan: mv.san, bestSan: bestMovesBefore[i] || null,
      refutationPv, bestLinePv, evalBeforeUser: evalBeforeMover, evalAfterUser: evalAfterMover, classification
    });

    timeline.push({
      ply: i + 1, moveNum, san: mv.san, from: mv.from, to: mv.to, color: moverColor,
      evalWhite: Number(plottedEvalWhite.toFixed(1)), fen: fenAfter, fenBefore,
      drop: Number(drop.toFixed(1)), gain: Number(gain.toFixed(1)),
      bestMove: bestMovesBefore[i] || null, refutationPv, bestLinePv, errorReason,
      classification, isBook: isBookPly, openingLabel: plyMeta.openingLabel || null,
      bookMoves: plyMeta.bookMoves || [],
      clockSec: pgnClocks[i] !== undefined ? pgnClocks[i] : null,
      timeSpentSec: pgnClocks[i] !== undefined && i >= 2 && pgnClocks[i - 2] !== undefined ? Math.max(0, pgnClocks[i - 2] - pgnClocks[i]) : null
    });

    if (moverColor === userColor && i >= 6 && drop >= 1.2) {
      const bestAlt = bestMovesBefore[i] || null;
      if (bestAlt && bestAlt !== mv.san) {
        candidates.push({
          id: `blunder-${Date.now()}-${i}`,
          ply: i + 1,
          moveNumber: moveNum,
          side: userSide,
          fen: fenBefore,
          blunderMove: mv.san,
          bestMove: bestAlt,
          drop: Number(drop.toFixed(1)),
          title: `Zug ${moveNum}: Patzer ${mv.san}? korrigieren (-${drop.toFixed(1)})`,
          explanation: `In deiner Partie hast du ${mv.san}? gespielt (Verlust ca. ${drop.toFixed(1)}). Stärker war z. B. ${bestAlt} – probiere es frei auf dem Brett aus!`
        });
      }
    }
  }

  candidates.sort((a, b) => b.drop - a.drop);
  const blunders = candidates.slice(0, maxPuzzles);

  const calcAcc = (arr) =>
    arr.length === 0 ? 100 : Math.round(arr.reduce((s, v) => s + v, 0) / arr.length);

  let clockStats = null;
  if (pgnClocks.length >= 4) {
    const userErrMoves = timeline.filter((pt) => pt.ply > 0 && pt.color === userColor && (pt.classification === 'blunder' || pt.classification === 'mistake'));
    clockStats = {
      hasClockData: true,
      totalUserErrors: userErrMoves.length,
      timeTroubleErrors: userErrMoves.filter((pt) => pt.clockSec !== null && pt.clockSec <= 60).length,
      rushErrors: userErrMoves.filter((pt) => pt.timeSpentSec !== null && pt.timeSpentSec <= 5).length
    };
  }

  const firstNonBook = timeline.find((pt) => pt.ply > 0 && !pt.isBook);
  const outOfBookPly = firstNonBook ? firstNonBook.ply : null;
  const gameThemes = detectGameThemes(timeline);

  const reasonCounts = { hanging: 0, tactic: 0, missed_win: 0, bad_trade: 0, king_safety: 0, positional: 0 };
  timeline.forEach((pt) => {
    if (pt.ply > 0 && pt.color === userColor && pt.errorReason?.code && reasonCounts[pt.errorReason.code] !== undefined) {
      reasonCounts[pt.errorReason.code]++;
    }
  });

  const userEvals = timeline.slice(1).map((pt) => (userColor === 'w' ? pt.evalWhite : -pt.evalWhite));
  const peakAdvantage = userEvals.length > 0 ? Number(Math.max(...userEvals).toFixed(1)) : 0;
  const worstDisadvantage = userEvals.length > 0 ? Number(Math.min(...userEvals).toFixed(1)) : 0;
  const resStr = headers.Result || '*';
  let userOutcome = 'unknown';
  if (resStr === '1-0') userOutcome = userColor === 'w' ? 'win' : 'loss';
  else if (resStr === '0-1') userOutcome = userColor === 'b' ? 'win' : 'loss';
  else if (resStr === '1/2-1/2') userOutcome = 'draw';
  const conversionStats = { peakAdvantage, worstDisadvantage, userOutcome };

  const coachMoments = [];
  const usedPlies = new Set();
  if (firstNonBook && firstNonBook.ply >= 3 && firstNonBook.ply <= 24) {
    coachMoments.push({ kind: 'out_of_book', label: 'Eröffnungs-Abweichung', ply: firstNonBook.ply, activeSolve: false });
    usedPlies.add(firstNonBook.ply);
  }
  const bestUserMove = timeline
    .filter((pt) => pt.ply > 4 && pt.color === userColor && !pt.isBook && ['brilliant', 'great'].includes(pt.classification))
    .sort((a, b) => b.gain - a.gain)[0];
  if (bestUserMove && !usedPlies.has(bestUserMove.ply)) {
    coachMoments.push({ kind: 'best_moment', label: 'Dein Glanzmoment', ply: bestUserMove.ply, activeSolve: false });
    usedPlies.add(bestUserMove.ply);
  }
  const missedWinMove = timeline
    .filter((pt) => pt.ply > 4 && pt.color === userColor && pt.errorReason?.code === 'missed_win' && pt.bestMove && pt.bestMove !== pt.san)
    .sort((a, b) => b.drop - a.drop)[0];
  if (missedWinMove && !usedPlies.has(missedWinMove.ply)) {
    coachMoments.push({ kind: 'missed_win', label: 'Verpasste Chance', ply: missedWinMove.ply, activeSolve: true });
    usedPlies.add(missedWinMove.ply);
  }
  const topErrors = timeline
    .filter((pt) => pt.ply > 4 && pt.color === userColor && ['blunder', 'mistake'].includes(pt.classification) && pt.bestMove && pt.bestMove !== pt.san && !usedPlies.has(pt.ply))
    .sort((a, b) => b.drop - a.drop)
    .slice(0, 3);
  topErrors.forEach((pt) => {
    coachMoments.push({
      kind: pt.classification === 'blunder' ? 'blunder' : 'mistake',
      label: pt.classification === 'blunder' ? 'Entscheidender Patzer' : 'Kritischer Fehler',
      ply: pt.ply,
      activeSolve: true
    });
    usedPlies.add(pt.ply);
  });
  coachMoments.sort((a, b) => a.ply - b.ply);

  return {
    id: `review-${Date.now()}`,
    analyzedAt: new Date().toLocaleDateString('de-DE'),
    timeControl: headers.TimeControl || '',
    timeClass: classifyTimeControl(headers.TimeControl || ''),
    clockStats, conversionStats, reasonCounts, outOfBookPly, gameThemes, coachMoments,
    isDeep, userSide,
    whiteName: headers.White && headers.White !== '?' ? headers.White : 'Weiß',
    blackName: headers.Black && headers.Black !== '?' ? headers.Black : 'Schwarz',
    result: headers.Result || '*',
    whiteAccuracy: calcAcc(accPoints.w),
    blackAccuracy: calcAcc(accPoints.b),
    opening: bookInfo.opening,
    counts, phaseBlunders, timeline, blunders
  };
}

// 1. Schneller Sofort-Scan (1-Ply taktisch)
export async function analyzeOwnGame(pgnText, userSide = 'white', maxPuzzles = 5) {
  if (!pgnText || !pgnText.trim()) {
    throw new Error('Bitte füge zuerst den PGN-Text deiner Partie ein.');
  }
  const chess = new Chess();
  try {
    chess.loadPgn(pgnText.trim());
  } catch {
    throw new Error('Der PGN-Text konnte nicht gelesen werden.');
  }
  const headers = chess.header();
  const history = chess.history({ verbose: true });
  if (history.length < 6) {
    throw new Error('Die Partie ist zu kurz (mindestens 6 Halbzüge benötigt).');
  }

  const replay = new Chess();
  const evalsWhite = [runFallbackEngine(replay.fen()).numericEval];
  const bestMovesBefore = [];

  for (let i = 0; i < history.length; i++) {
    const fenBefore = replay.fen();
    const mv = history[i];
    const sign = mv.color === 'w' ? 1 : -1;

    // Besten 1-Ply Zug schätzen
    const testB = new Chess(fenBefore);
    let bestSan = mv.san;
    let bestScore = -999;
    for (const lm of testB.moves({ verbose: true })) {
      testB.move(lm);
      let sc = runFallbackEngine(testB.fen()).numericEval * sign;
      for (const op of testB.moves({ verbose: true })) {
        if (op.captured || op.san.includes('+')) {
          testB.move(op);
          const e = runFallbackEngine(testB.fen()).numericEval * sign;
          if (e < sc) sc = e;
          testB.undo();
        }
      }
      testB.undo();
      if (sc > bestScore) {
        bestScore = sc;
        bestSan = lm.san;
      }
    }
    bestMovesBefore.push(bestSan);

    replay.move(mv);
    let evalW = runFallbackEngine(replay.fen()).numericEval;
    // Taktischer 1-Ply-Check
    let worstForMover = evalW * sign;
    for (const om of replay.moves({ verbose: true })) {
      if (om.captured || om.san.includes('+') || om.promotion) {
        replay.move(om);
        const e = runFallbackEngine(replay.fen()).numericEval * sign;
        if (e < worstForMover) worstForMover = e;
        replay.undo();
      }
    }
    evalsWhite.push(worstForMover * sign);
  }

  const { detectOpeningForGame } = await getBookMatcher();
  const bookInfo = detectOpeningForGame(history, headers);
  return buildReportFromEvals(headers, history, evalsWhite, bestMovesBefore, userSide, maxPuzzles, false, bookInfo, parsePgnClocks(pgnText));
}

// 2. Echter Stockfish-Deep-Scan (Tiefe 10 pro Stellung mit Fortschrittsbalken!)
export async function analyzeOwnGameDeep(pgnText, userSide = 'white', stockfishManager, onProgress, maxPuzzles = 5, shouldCancel = null) {
  if (!pgnText || !pgnText.trim()) {
    throw new Error('Bitte füge zuerst den PGN-Text deiner Partie ein.');
  }
  const chess = new Chess();
  try {
    chess.loadPgn(pgnText.trim());
  } catch {
    throw new Error('Der PGN-Text konnte nicht gelesen werden.');
  }
  const headers = chess.header();
  const history = chess.history({ verbose: true });
  if (history.length < 6) {
    throw new Error('Die Partie ist zu kurz (mindestens 6 Halbzüge benötigt).');
  }

  if (!stockfishManager || !stockfishManager.ready || stockfishManager.failed) {
    return analyzeOwnGame(pgnText, userSide, maxPuzzles);
  }

  const replay = new Chess();
  const fens = [replay.fen()];
  for (let i = 0; i < history.length; i++) {
    replay.move(history[i]);
    fens.push(replay.fen());
  }

  const evalsWhite = [];
  const bestMovesBefore = [];
  const refutationPvByPly = {};
  const bestLinePvByPly = {};
  const total = fens.length;

  try {
    for (let i = 0; i < total; i++) {
      if (shouldCancel && shouldCancel()) {
        const err = new Error('DEEP_SCAN_CANCELLED');
        err.isCancelled = true;
        throw err;
      }
      if (onProgress) onProgress(i + 1, total, 'Pass 1/2');
      const res = await stockfishManager.evaluateFenOnce(fens[i], 6);
      if (!res || (shouldCancel && shouldCancel())) {
        const err = new Error('DEEP_SCAN_CANCELLED');
        err.isCancelled = true;
        throw err;
      }
      evalsWhite.push(res.numericEval ?? 0);
      if (i < history.length) {
        bestMovesBefore.push(res.bestMove?.san || null);
        if (res.pvSans?.length > 0) bestLinePvByPly[i + 1] = res.pvSans;
      }
      if (i > 0 && res.pvSans?.length > 0) refutationPvByPly[i] = res.pvSans;
    }

    const swingCandidates = [];
    for (let i = 0; i < history.length; i++) {
      const mover = history[i].color;
      const beforeM = mover === 'w' ? evalsWhite[i] : -evalsWhite[i];
      const afterM = mover === 'w' ? evalsWhite[i + 1] : -evalsWhite[i + 1];
      const swing = Math.max(0, beforeM - afterM);
      if (swing >= 0.85) swingCandidates.push({ ply: i + 1, swing });
    }
    swingCandidates.sort((a, b) => b.swing - a.swing);
    const criticalPlies = swingCandidates.slice(0, 8).map((c) => c.ply);

    for (let k = 0; k < criticalPlies.length; k++) {
      if (shouldCancel && shouldCancel()) {
        const err = new Error('DEEP_SCAN_CANCELLED');
        err.isCancelled = true;
        throw err;
      }
      const ply = criticalPlies[k];
      if (onProgress) onProgress(k + 1, criticalPlies.length, 'Pass 2/2 (T12)');

      const resBefore = await stockfishManager.evaluateFenOnce(fens[ply - 1], 12);
      if (!resBefore || (shouldCancel && shouldCancel())) {
        const err = new Error('DEEP_SCAN_CANCELLED');
        err.isCancelled = true;
        throw err;
      }
      evalsWhite[ply - 1] = resBefore.numericEval ?? evalsWhite[ply - 1];
      if (resBefore.bestMove?.san) bestMovesBefore[ply - 1] = resBefore.bestMove.san;
      if (resBefore.pvSans?.length > 0) bestLinePvByPly[ply] = resBefore.pvSans;

      const resAfter = await stockfishManager.evaluateFenOnce(fens[ply], 12);
      if (!resAfter || (shouldCancel && shouldCancel())) {
        const err = new Error('DEEP_SCAN_CANCELLED');
        err.isCancelled = true;
        throw err;
      }
      evalsWhite[ply] = resAfter.numericEval ?? evalsWhite[ply];
      if (resAfter.pvSans?.length > 0) refutationPvByPly[ply] = resAfter.pvSans;
    }
  } finally {
    stockfishManager.endBatchMode();
  }

  const { detectOpeningForGame } = await getBookMatcher();
  const bookInfo = detectOpeningForGame(history, headers);
  return buildReportFromEvals(
    headers, history, evalsWhite, bestMovesBefore, userSide, maxPuzzles, true, bookInfo,
    parsePgnClocks(pgnText), { refutationPvByPly, bestLinePvByPly }
  );
}

// Ergänzt ältere gespeicherte Game-Reviews aus dem Archiv nachträglich um echte Buchzüge & Eröffnungsnamen
export async function enrichLegacyGameReview(report) {
  if (!report || !Array.isArray(report.timeline) || report.timeline.length <= 1) {
    return report;
  }
  if (report.opening && report.opening.name && report.timeline[1]?.bookMoves !== undefined) {
    return report;
  }
  const replay = new Chess();
  const history = [];
  for (let i = 1; i < report.timeline.length; i++) {
    const san = report.timeline[i]?.san;
    if (!san) break;
    try {
      const mv = replay.move(san);
      if (!mv) break;
      history.push(mv);
    } catch {
      break;
    }
  }
  if (history.length === 0) return report;
  const { detectOpeningForGame } = await getBookMatcher();
  const bookInfo = detectOpeningForGame(history, {});
  const nextTimeline = report.timeline.map((pt, idx) => {
    const meta = bookInfo.plyMeta[idx] || {};
    const isBook = idx === 0 ? true : bookInfo.bookPlies.has(idx);
    return {
      ...pt,
      isBook,
      classification: idx > 0 && isBook ? 'book' : pt.classification,
      openingLabel: meta.openingLabel || pt.openingLabel || null,
      bookMoves: meta.bookMoves || []
    };
  });
  const bookW = nextTimeline.filter((pt) => pt.ply > 0 && pt.color === 'w' && pt.isBook).length;
  const bookB = nextTimeline.filter((pt) => pt.ply > 0 && pt.color === 'b' && pt.isBook).length;
  return {
    ...report,
    opening: bookInfo.opening,
    counts: {
      w: { ...(report.counts?.w || {}), book: bookW },
      b: { ...(report.counts?.b || {}), book: bookB }
    },
    timeline: nextTimeline
  };
}
