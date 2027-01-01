import { registerHooks } from 'node:module';
import { Chess, validateFen } from 'chess.js';

// Ermöglicht Vite-artige relative Imports ohne .js-Endung (z. B. in theoryData.js / drillBuilder.js)
if (typeof registerHooks === 'function') {
  registerHooks({
    resolve(specifier, context, nextResolve) {
      try {
        return nextResolve(specifier, context);
      } catch (err) {
        if (
          (specifier.startsWith('./') || specifier.startsWith('../')) &&
          !specifier.endsWith('.js') &&
          !specifier.endsWith('.mjs')
        ) {
          return nextResolve(`${specifier}.js`, context);
        }
        throw err;
      }
    }
  });
}

const { SPARRING_ENDGAMES } = await import('../src/data/sparringEndgames.js');
const { STRATEGY_QUIZZES } = await import('../src/data/strategyQuizzes.js');
const { BLUNDER_PREVENTER_DRILLS, SOLITAIRE_GAMES } = await import('../src/data/drillsAndSolitaire.js');
const { CHESS_BOOK_CHAPTERS } = await import('../src/data/chessBookTheory.js');
const { CORE_ENCYCLOPEDIA, OPENING_CATALOG, MASTER_GAMES_DB, findMatchingDrillPackId } = await import(
  '../src/openings/data/theoryData.js'
);
const { DRILL_REPERTOIRE_PACKS } = await import('../src/openings/data/drillPacks.js');
const { buildDrillsForPack } = await import('../src/openings/utils/drillBuilder.js');

const SQUARE_RE = /^[a-h][1-8]$/;

const errors = [];
const stats = {
  fensChecked: 0,
  movesChecked: 0,
  packRefsChecked: 0,
  staticCountsChecked: 0
};

const fail = (scope, message) => {
  errors.push(`[${scope}] ${message}`);
};

const checkFen = (fen, scope) => {
  stats.fensChecked++;
  if (typeof fen !== 'string' || !fen.trim()) {
    fail(scope, 'FEN fehlt oder ist leer.');
    return null;
  }
  const validation = validateFen(fen);
  if (!validation.ok) {
    fail(scope, `Ungültige FEN "${fen}": ${validation.error}`);
    return null;
  }
  try {
    return new Chess(fen);
  } catch (err) {
    fail(scope, `FEN konnte nicht mit chess.js geladen werden ("${fen}"): ${err.message}`);
    return null;
  }
};

const checkSide = (chess, side, scope) => {
  if (side !== 'white' && side !== 'black') {
    fail(scope, `Ungültige Seite "${side}" (erwartet "white" oder "black").`);
    return;
  }
  const expectedTurn = side === 'white' ? 'w' : 'b';
  if (chess && chess.turn() !== expectedTurn) {
    fail(scope, `Zugrecht-Konflikt: side="${side}", aber FEN hat Zugrecht "${chess.turn()}".`);
  }
};

const checkSingleMove = (fen, moveSan, scope) => {
  stats.movesChecked++;
  if (typeof moveSan !== 'string' || !moveSan.trim()) {
    fail(scope, 'Zug fehlt oder ist leer.');
    return false;
  }
  try {
    const g = new Chess(fen);
    const res = g.move(moveSan);
    if (!res) {
      fail(scope, `Illegaler Zug "${moveSan}" in FEN "${fen}".`);
      return false;
    }
    return true;
  } catch {
    fail(scope, `Illegaler Zug "${moveSan}" in FEN "${fen}".`);
    return false;
  }
};

const checkMoveSequence = (startFen, moves, scope) => {
  if (!Array.isArray(moves) || moves.length === 0) {
    fail(scope, 'Zugfolge fehlt oder ist leer.');
    return;
  }
  let g;
  if (startFen) {
    g = checkFen(startFen, scope);
    if (!g) return;
  } else {
    g = new Chess();
  }

  for (let i = 0; i < moves.length; i++) {
    const san = moves[i];
    stats.movesChecked++;
    if (typeof san !== 'string' || !san.trim()) {
      fail(scope, `Leerer Zug an Halbzug ${i + 1}.`);
      return;
    }
    try {
      const res = g.move(san);
      if (!res) {
        fail(scope, `Illegaler Zug "${san}" an Halbzug ${i + 1} (FEN davor: "${g.fen()}").`);
        return;
      }
    } catch {
      fail(scope, `Illegaler Zug "${san}" an Halbzug ${i + 1} (FEN davor: "${g.fen()}").`);
      return;
    }
  }
};

const checkUniqueId = (seenSet, id, scope) => {
  if (typeof id !== 'string' || !id.trim()) {
    fail(scope, 'ID fehlt oder ist leer.');
    return;
  }
  if (seenSet.has(id)) {
    fail(scope, `Doppelte ID "${id}".`);
  }
  seenSet.add(id);
};

// 1) src/openings/data/drillPacks.js (zuerst laden, um gültige Pack-IDs zu sammeln)
const validPackIds = new Set();
const packIdsSeen = new Set();
for (const pack of DRILL_REPERTOIRE_PACKS) {
  const scope = `drillPacks:${pack?.id || 'unknown'}`;
  checkUniqueId(packIdsSeen, pack?.id, scope);
  if (pack?.id) validPackIds.add(pack.id);

  if (pack.side !== 'white' && pack.side !== 'black') {
    fail(scope, `Ungültige Seite "${pack.side}".`);
  }
  if (!Array.isArray(pack.lines) || pack.lines.length === 0) {
    fail(scope, 'Paket enthält keine Varianten (lines).');
    continue;
  }

  pack.lines.forEach((line, idx) => {
    const lineScope = `${scope}#line${idx + 1}(${line?.label || 'ohne Label'})`;
    checkMoveSequence(line.startFen || null, line.moves, lineScope);
  });

  // Exakte staticCounts prüfen
  stats.staticCountsChecked++;
  if (!pack.staticCounts || typeof pack.staticCounts.chains !== 'number' || typeof pack.staticCounts.flashcards !== 'number') {
    fail(scope, 'staticCounts fehlen oder sind unvollständig.');
  } else {
    const built = buildDrillsForPack(pack);
    if (pack.staticCounts.chains !== built.drills.length || pack.staticCounts.flashcards !== built.flashcards.length) {
      fail(
        scope,
        `staticCounts veraltet: hinterlegt=[${pack.staticCounts.chains}, ${pack.staticCounts.flashcards}], berechnet=[${built.drills.length}, ${built.flashcards.length}].`
      );
    }
  }
}

const checkPackRef = (packId, fieldName, scope) => {
  if (packId === undefined || packId === null) return;
  stats.packRefsChecked++;
  if (typeof packId !== 'string' || !validPackIds.has(packId)) {
    fail(scope, `Ungültiger Verweis ${fieldName}="${packId}" (existiert nicht in drillPacks.js).`);
  }
};

// 2) src/data/sparringEndgames.js
const sparringIds = new Set();
for (const item of SPARRING_ENDGAMES) {
  const scope = `sparringEndgames:${item?.id || 'unknown'}`;
  checkUniqueId(sparringIds, item?.id, scope);
  const g = checkFen(item.fen, scope);
  if (g) {
    checkSide(g, item.side, scope);
    if (item.hintMove) {
      checkSingleMove(item.fen, item.hintMove, `${scope}:hintMove`);
    }
  }
}

// 3) src/data/strategyQuizzes.js
const quizIds = new Set();
for (const quiz of STRATEGY_QUIZZES) {
  const scope = `strategyQuizzes:${quiz?.id || 'unknown'}`;
  checkUniqueId(quizIds, quiz?.id, scope);
  const g = checkFen(quiz.fen, scope);
  if (g) {
    checkSide(g, quiz.side, scope);
    checkSingleMove(quiz.fen, quiz.bestMove, `${scope}:bestMove`);

    if (!Array.isArray(quiz.acceptedMoves) || quiz.acceptedMoves.length === 0) {
      fail(scope, 'acceptedMoves fehlt oder ist leer.');
    } else {
      for (const mv of quiz.acceptedMoves) {
        checkSingleMove(quiz.fen, mv, `${scope}:acceptedMoves`);
      }
      if (!quiz.acceptedMoves.includes(quiz.bestMove)) {
        fail(scope, `bestMove "${quiz.bestMove}" ist nicht in acceptedMoves enthalten.`);
      }
    }
  }

  if (!Array.isArray(quiz.options) || quiz.options.length === 0) {
    fail(scope, 'options fehlt oder ist leer.');
  } else {
    const correctCount = quiz.options.filter((o) => o.correct).length;
    if (correctCount !== 1) {
      fail(scope, `Erwartet genau 1 korrekte Option, gefunden: ${correctCount}.`);
    }
    for (const opt of quiz.options) {
      if (Array.isArray(opt.squares)) {
        for (const sq of opt.squares) {
          if (!SQUARE_RE.test(sq)) {
            fail(scope, `Ungültiges Markierungsfeld "${sq}" in Option "${opt.id}".`);
          }
        }
      }
    }
  }

  checkPackRef(quiz.relatedOpeningPackId, 'relatedOpeningPackId', scope);
}

// 4) src/data/drillsAndSolitaire.js
const blunderIds = new Set();
for (const drill of BLUNDER_PREVENTER_DRILLS) {
  const scope = `blunderPreventer:${drill?.id || 'unknown'}`;
  checkUniqueId(blunderIds, drill?.id, scope);
  const g = checkFen(drill.fen, scope);
  if (g) {
    checkSide(g, drill.side, scope);
    checkSingleMove(drill.fen, drill.optionA?.move, `${scope}:optionA`);
    checkSingleMove(drill.fen, drill.optionB?.move, `${scope}:optionB`);
    if (drill.optionA?.move && drill.optionA.move === drill.optionB?.move) {
      fail(scope, `optionA und optionB sind identisch ("${drill.optionA.move}").`);
    }
  }
  if (drill.safeOption !== 'A' && drill.safeOption !== 'B') {
    fail(scope, `Ungültige safeOption "${drill.safeOption}" (erwartet "A" oder "B").`);
  }
}

const solitaireIds = new Set();
for (const game of SOLITAIRE_GAMES) {
  const scope = `solitaireGames:${game?.id || 'unknown'}`;
  checkUniqueId(solitaireIds, game?.id, scope);
  const g = checkFen(game.startFen, scope);
  if (g) {
    checkSide(g, game.side, scope);
    checkMoveSequence(game.startFen, game.moves, scope);
  }
  if (game.notes && typeof game.notes === 'object') {
    for (const key of Object.keys(game.notes)) {
      const idx = Number(key);
      if (!Number.isInteger(idx) || idx < 0 || idx >= (game.moves?.length || 0)) {
        fail(scope, `Ungültiger Notiz-Index "${key}" (Zugfolge hat ${game.moves?.length || 0} Halbzüge).`);
      }
    }
  }
}

// 5) src/data/chessBookTheory.js
const chapterIds = new Set();
for (const chapter of CHESS_BOOK_CHAPTERS) {
  const scope = `chessBookTheory:${chapter?.id || 'unknown'}`;
  checkUniqueId(chapterIds, chapter?.id, scope);

  if (Array.isArray(chapter.sections)) {
    chapter.sections.forEach((sec, sIdx) => {
      if (sec.diagram) {
        const dScope = `${scope}:section${sIdx + 1}:diagram`;
        checkMoveSequence(sec.diagram.fen, sec.diagram.moves, dScope);
        if (Array.isArray(sec.diagram.moveNotes) && sec.diagram.moveNotes.length !== sec.diagram.moves?.length) {
          fail(
            dScope,
            `moveNotes-Länge (${sec.diagram.moveNotes.length}) weicht von moves-Länge (${sec.diagram.moves?.length || 0}) ab.`
          );
        }
      }
    });
  }

  if (chapter.mistakeDiagram) {
    checkMoveSequence(chapter.mistakeDiagram.fen, chapter.mistakeDiagram.moves, `${scope}:mistakeDiagram`);
  }

  checkPackRef(chapter.practiceLinks?.openingPackId, 'practiceLinks.openingPackId', scope);
}

// 6) src/openings/data/theoryData.js
for (const [fen, entry] of Object.entries(CORE_ENCYCLOPEDIA)) {
  const scope = `theoryData:CORE_ENCYCLOPEDIA(${entry?.name || fen})`;
  const g = checkFen(fen, scope);
  if (g && entry?.sidelineNotes && typeof entry.sidelineNotes === 'object') {
    for (const moveSan of Object.keys(entry.sidelineNotes)) {
      checkSingleMove(fen, moveSan, `${scope}:sidelineNotes`);
    }
  }
}

const catalogIds = new Set();
for (const op of OPENING_CATALOG) {
  const scope = `theoryData:OPENING_CATALOG:${op?.id || 'unknown'}`;
  checkUniqueId(catalogIds, op?.id, scope);
  checkMoveSequence(null, op.moves, scope);
  const matchedPackId = findMatchingDrillPackId(op);
  if (matchedPackId !== null) {
    checkPackRef(matchedPackId, 'findMatchingDrillPackId', scope);
  }
}

const masterIds = new Set();
for (const game of MASTER_GAMES_DB) {
  const scope = `theoryData:MASTER_GAMES_DB:${game?.id || 'unknown'}`;
  checkUniqueId(masterIds, game?.id, scope);
  checkMoveSequence(null, game.moves, scope);
  if (game.comments && typeof game.comments === 'object') {
    for (const key of Object.keys(game.comments)) {
      const idx = Number(key);
      if (!Number.isInteger(idx) || idx < 0 || idx >= (game.moves?.length || 0)) {
        fail(scope, `Ungültiger Kommentar-Index "${key}" (Zugfolge hat ${game.moves?.length || 0} Halbzüge).`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`\n❌ Schach-Datenprüfung fehlgeschlagen (${errors.length} Fehler):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error('');
  process.exit(1);
}

console.log(
  `✅ Alle Schach-Daten erfolgreich geprüft: ` +
    `${SPARRING_ENDGAMES.length} Sparring-Endspiele, ` +
    `${STRATEGY_QUIZZES.length} Plan-Quizzes, ` +
    `${BLUNDER_PREVENTER_DRILLS.length} Blunder-Drills, ` +
    `${SOLITAIRE_GAMES.length} Solitaire-Partien, ` +
    `${CHESS_BOOK_CHAPTERS.length} Buch-Kapitel, ` +
    `${OPENING_CATALOG.length} Atlas-Eröffnungen, ` +
    `${DRILL_REPERTOIRE_PACKS.length} Repertoire-Pakete ` +
    `(${stats.fensChecked} FENs, ${stats.movesChecked} Züge, ${stats.packRefsChecked} Pack-Verweise, ${stats.staticCountsChecked} staticCounts – 0 Fehler).`
);
