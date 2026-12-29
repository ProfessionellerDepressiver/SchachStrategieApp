import { Chess } from 'chess.js';
import { runFallbackEngine } from '../engine/offlineEngine';

/**
 * Scannt eine eigene PGN-Partie (z.B. von chess.com oder Lichess)
 * und findet automatisch die größten Patzer (Material-/Bewertungs-Abstürze),
 * um sie direkt als personalisierte Trainingsaufgaben in der App zu speichern.
 */
export function scanPgnForBlunders(pgnText, userSide = 'white', maxPuzzles = 5) {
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

  const history = chess.history({ verbose: true });
  if (history.length < 6) {
    throw new Error('Die Partie ist zu kurz (mindestens 6 Halbzüge benötigt).');
  }

  const userColor = userSide === 'black' ? 'b' : 'w';
  const sign = userColor === 'w' ? 1 : -1;

  // Replay game and evaluate before/after each user move
  const replay = new Chess();
  const candidates = [];

  for (let i = 0; i < history.length; i++) {
    const mv = history[i];
    const fenBefore = replay.fen();
    const evalBefore = runFallbackEngine(fenBefore).numericEval * sign;

    replay.move(mv);

    if (mv.color === userColor && i >= 6) {
      // Look 1 ply ahead (opponent's best immediate capture/response)
      const fenAfterUser = replay.fen();
      const oppMoves = replay.moves({ verbose: true });
      let worstEvalForUser = runFallbackEngine(fenAfterUser).numericEval * sign;

      for (const om of oppMoves) {
        if (om.captured || om.san.includes('+') || om.promotion) {
          replay.move(om);
          const e = runFallbackEngine(replay.fen()).numericEval * sign;
          if (e < worstEvalForUser) worstEvalForUser = e;
          replay.undo();
        }
      }

      const drop = evalBefore - worstEvalForUser;
      if (drop >= 1.3) {
        // Find a better safe move from fenBefore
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

        if (bestAltMove && bestAltScore - worstEvalForUser >= 1.0) {
          candidates.push({
            id: `blunder-${Date.now()}-${i}`,
            moveNumber: Math.floor(i / 2) + 1,
            side: userSide,
            fen: fenBefore,
            blunderMove: mv.san,
            bestMove: bestAltMove,
            drop: Number(drop.toFixed(1)),
            title: `Zug ${Math.floor(i / 2) + 1}: Patzer ${mv.san}? korrigieren (-${drop.toFixed(1)})`,
            explanation: `In deiner Partie hast du ${mv.san}? gespielt (Bewertungs-Verlust ca. ${drop.toFixed(1)}). Finde stattdessen einen deutlich stärkeren Zug (z.B. ${bestAltMove})!`
          });
        }
      }
    }
  }

  candidates.sort((a, b) => b.drop - a.drop);
  const topBlunders = candidates.slice(0, maxPuzzles);

  if (topBlunders.length === 0) {
    throw new Error(
      'Stark gespielt! Es wurden keine groben Material-Patzer (> 1.3) für diese Farbe gefunden. Probiere eine andere Partie oder wechsle die Farbe.'
    );
  }

  return topBlunders;
}
