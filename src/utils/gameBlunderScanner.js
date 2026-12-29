import { Chess } from 'chess.js';
import { runFallbackEngine } from '../engine/offlineEngine';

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

/**
 * Vollständige Chess.com-Style Partie-Auswertung:
 * - Eval-Verlauf für den interaktiven Graphen & das Analysebrett
 * - Genauigkeit (Accuracy %) für Weiß & Schwarz
 * - Zug-Klassifizierung inkl. Brillant (!!), Großartig (!), Fragwürdig (?!), Fehler (?), Patzer (??)
 * - from/to Felder für farbige Brett-Markierungen
 * - Automatisch extrahierte Patzer-Trainingsaufgaben
 */
export function analyzeOwnGame(pgnText, userSide = 'white', maxPuzzles = 5) {
  if (!pgnText || !pgnText.trim()) {
    throw new Error('Bitte füge zuerst den PGN-Text deiner Partie ein.');
  }

  const chess = new Chess();
  try {
    chess.loadPgn(pgnText.trim());
  } catch {
    throw new Error(
      'Der PGN-Text konnte nicht gelesen werden. Kopiere bitte die komplette PGN-Partie von chess.com oder Lichess.'
    );
  }

  const headers = chess.header();
  const history = chess.history({ verbose: true });
  if (history.length < 6) {
    throw new Error('Die Partie ist zu kurz (mindestens 6 Halbzüge benötigt).');
  }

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
      evalWhite: 0.2,
      fen: replay.fen(),
      fenBefore: replay.fen(),
      drop: 0,
      gain: 0,
      classification: 'book'
    }
  ];

  const counts = {
    w: { brilliant: 0, great: 0, best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 },
    b: { brilliant: 0, great: 0, best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 }
  };

  const accPoints = { w: [], b: [] };
  const candidates = [];

  for (let i = 0; i < history.length; i++) {
    const mv = history[i];
    const moverColor = mv.color; // 'w' or 'b'
    const sign = moverColor === 'w' ? 1 : -1;

    const fenBefore = replay.fen();
    const evalBeforeWhite = runFallbackEngine(fenBefore).numericEval;
    const evalBeforeMover = evalBeforeWhite * sign;

    replay.move(mv);
    const fenAfter = replay.fen();
    const evalAfterWhite = runFallbackEngine(fenAfter).numericEval;

    // 1-Ply taktischer Check (sofortige Gegenschläge)
    let worstForMover = evalAfterWhite * sign;
    const oppMoves = replay.moves({ verbose: true });
    for (const om of oppMoves) {
      if (om.captured || om.san.includes('+') || om.promotion) {
        replay.move(om);
        const e = runFallbackEngine(replay.fen()).numericEval * sign;
        if (e < worstForMover) worstForMover = e;
        replay.undo();
      }
    }

    const drop = Math.max(0, evalBeforeMover - worstForMover);
    const gain = Math.max(0, worstForMover - evalBeforeMover);

    // Klassifizierung wie bei Chess.com (inkl. Brillant !! & Großartig !)
    let classification = 'best';
    if (i < 4) {
      classification = 'book';
      counts[moverColor].best++;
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
      (gain >= 1.8 || (mv.san.includes('#')) || (mv.captured && mv.san.includes('+') && gain >= 1.0))
    ) {
      classification = 'brilliant';
      counts[moverColor].brilliant++;
      accPoints[moverColor].push(100);
    } else if (drop <= 0.15 && (gain >= 0.8 || mv.san.includes('+'))) {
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

    const plottedEvalWhite = Math.max(-8, Math.min(8, evalAfterWhite));

    timeline.push({
      ply: i + 1,
      moveNum: Math.floor(i / 2) + 1,
      san: mv.san,
      from: mv.from,
      to: mv.to,
      color: moverColor,
      evalWhite: Number(plottedEvalWhite.toFixed(1)),
      fen: fenAfter,
      fenBefore,
      drop: Number(drop.toFixed(1)),
      gain: Number(gain.toFixed(1)),
      classification
    });

    // Patzer-Aufgaben für die gewählte Farbe sammeln
    if (moverColor === userColor && i >= 6 && drop >= 1.2) {
      const testBoard = new Chess(fenBefore);
      const legalMoves = testBoard.moves({ verbose: true });
      let bestAltMove = null;
      let bestAltScore = -999;

      for (const lm of legalMoves) {
        if (lm.san === mv.san) continue;
        testBoard.move(lm);
        let scoreAfter = runFallbackEngine(testBoard.fen()).numericEval * sign;
        const oppReplies = testBoard.moves({ verbose: true });
        for (const orp of oppReplies) {
          if (orp.captured || orp.san.includes('+')) {
            testBoard.move(orp);
            const e2 = runFallbackEngine(testBoard.fen()).numericEval * sign;
            if (e2 < scoreAfter) scoreAfter = e2;
            testBoard.undo();
          }
        }
        testBoard.undo();
        if (scoreAfter > bestAltScore) {
          bestAltScore = scoreAfter;
          bestAltMove = lm.san;
        }
      }

      if (bestAltMove && bestAltScore - worstForMover >= 0.9) {
        candidates.push({
          id: `blunder-${Date.now()}-${i}`,
          ply: i + 1,
          moveNumber: Math.floor(i / 2) + 1,
          side: userSide,
          fen: fenBefore,
          blunderMove: mv.san,
          bestMove: bestAltMove,
          drop: Number(drop.toFixed(1)),
          title: `Zug ${Math.floor(i / 2) + 1}: Patzer ${mv.san}? korrigieren (-${drop.toFixed(1)})`,
          explanation: `In deiner Partie hast du ${mv.san}? gespielt (Verlust ca. ${drop.toFixed(1)}). Probiere hier frei bessere Züge aus (z.B. ${bestAltMove})!`
        });
      }
    }
  }

  candidates.sort((a, b) => b.drop - a.drop);
  const blunders = candidates.slice(0, maxPuzzles);

  const calcAcc = (arr) =>
    arr.length === 0
      ? 100
      : Math.round(arr.reduce((sum, v) => sum + v, 0) / arr.length);

  return {
    whiteName: headers.White && headers.White !== '?' ? headers.White : 'Weiß',
    blackName: headers.Black && headers.Black !== '?' ? headers.Black : 'Schwarz',
    result: headers.Result || '*',
    whiteAccuracy: calcAcc(accPoints.w),
    blackAccuracy: calcAcc(accPoints.b),
    counts,
    timeline,
    blunders
  };
}
