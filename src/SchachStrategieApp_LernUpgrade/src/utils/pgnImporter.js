import { Chess } from 'chess.js';

/**
 * Zerlegt einen PGN-Text (auch mit mehreren Partien/Kapiteln aus einer Lichess-Studie)
 * in saubere Lektions-Objekte für die SchachStrategieApp.
 */
export function parsePgnStudyToLessons(pgnRawText, targetCategoryId = 'midgame-plan') {
  if (!pgnRawText || !pgnRawText.trim()) {
    throw new Error('Der PGN-Text ist leer.');
  }

  // Mehrere Kapitel/Partien anhand von [Event ...] trennen
  const rawGames = pgnRawText
    .trim()
    .split(/(?=\[Event\s+")/)
    .map((block) => block.trim())
    .filter(Boolean);

  const lessons = [];

  rawGames.forEach((gameText, idx) => {
    const headers = extractHeaders(gameText);
    const bodyText = stripHeaders(gameText);

    const startFen =
      headers.FEN ||
      'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

    const chess = new Chess();
    try {
      chess.load(startFen);
    } catch {
      throw new Error(`Ungültiger FEN-Header in Kapitel ${idx + 1}: ${startFen}`);
    }

    const side = chess.turn() === 'b' ? 'black' : 'white';
    const parsedTokens = tokenizePgnBody(bodyText);

    const mainLine = [];
    const stepComments = {};
    const alternatives = [];
    let trap = null;
    let introComment = '';

    let plyIndex = 0;

    for (let i = 0; i < parsedTokens.length; i++) {
      const token = parsedTokens[i];

      if (token.type === 'comment') {
        if (plyIndex === 0) {
          introComment += (introComment ? ' ' : '') + token.value;
        } else {
          stepComments[plyIndex] =
            (stepComments[plyIndex] ? stepComments[plyIndex] + ' ' : '') +
            token.value;
        }
      } else if (token.type === 'variation') {
        // Nebenvariante bezieht sich auf den zuletzt gespielten Zug (plyIndex - 1)
        const varMoves = extractMovesFromTokens(token.tokens);
        const varComment = extractFirstCommentFromTokens(token.tokens);

        if (varMoves.length > 0 && plyIndex >= 1) {
          const isBlunderOrMistake =
            varComment.includes('?') ||
            /fehler|verlust|patzer|remis|verliert|schlecht/i.test(varComment);

          if (isBlunderOrMistake && !trap && plyIndex === 1) {
            trap = {
              move: varMoves[0],
              title: `Typischer Fehler: ${varMoves[0]}?`,
              explanation:
                varComment ||
                'Diese Nebenvariante gibt den Vorteil aus der Hand.',
              refutationLine: varMoves.slice(0, 6)
            };
          } else if (plyIndex === 1) {
            alternatives.push({
              move: varMoves[0],
              label: `Studien-Variante (${varMoves[0]})`,
              explanation:
                varComment ||
                `Alternative Fortsetzung aus der Studie: ${varMoves.slice(0, 4).join(' ')}`
            });
          }
        }
      } else if (token.type === 'move') {
        const moveResult = chess.move(token.value, { sloppy: true });
        if (!moveResult) {
          break;
        }
        mainLine.push(moveResult.san);
        plyIndex++;
      }
    }

    if (mainLine.length === 0) {
      return;
    }

    const whiteName = headers.White && headers.White !== '?' ? headers.White : '';
    const blackName = headers.Black && headers.Black !== '?' ? headers.Black : '';
    const matchup =
      whiteName || blackName ? `${whiteName || 'Weiß'} vs. ${blackName || 'Schwarz'}` : '';

    const title =
      headers.ChapterName ||
      (headers.Event && headers.Event !== '?' ? headers.Event : '') ||
      matchup ||
      `Importierte Studie #${idx + 1}`;

    const planSteps = Object.entries(stepComments)
      .slice(0, 4)
      .map(([ply, text]) => `Zug ${Math.ceil(Number(ply) / 2)}: ${text}`);

    if (planSteps.length === 0) {
      planSteps.push(
        `Hauptplan der Studie: ${mainLine.slice(0, 6).join(' ')}`
      );
    }

    lessons.push({
      id: `imported-${Date.now()}-${idx}`,
      categoryId: targetCategoryId,
      isCustomImport: true,
      title,
      rating: headers.WhiteElo ? `${headers.WhiteElo} Elo` : 'PGN-Studie',
      side,
      fen: startFen,
      diagnosis:
        introComment ||
        (matchup
          ? `Importierte Studien-Stellung (${matchup}). Finde den stärksten Planzug für ${side === 'white' ? 'Weiß' : 'Schwarz'}.`
          : `Importierte PGN-Aufgabe. Spiele die Hauptvariante aus der Studie nach.`),
      planSteps,
      pawnStructure: headers.Opening || 'Importierte Studien-Struktur',
      mainLine,
      acceptedFirstMoves: [
        mainLine[0],
        ...alternatives.map((a) => a.move)
      ],
      mainLineComment:
        stepComments[mainLine.length] ||
        stepComments[1] ||
        'Hauptvariante der importierten Studie erfolgreich abgeschlossen!',
      alternatives,
      trap
    });
  });

  if (lessons.length === 0) {
    throw new Error(
      'Es konnten keine gültigen Schachzüge im PGN-Text erkannt werden.'
    );
  }

  return lessons;
}

function extractHeaders(pgn) {
  const headers = {};
  const regex = /\[([A-Za-z0-9_]+)\s+"([^"]*)"\]/g;
  let match;
  while ((match = regex.exec(pgn)) !== null) {
    headers[match[1]] = match[2];
  }
  return headers;
}

function stripHeaders(pgn) {
  return pgn.replace(/\[[A-Za-z0-9_]+\s+"[^"]*"\]\s*/g, '').trim();
}

function tokenizePgnBody(body) {
  const tokens = [];
  let i = 0;

  while (i < body.length) {
    const ch = body[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    // Kommentar {...}
    if (ch === '{') {
      const end = body.indexOf('}', i + 1);
      if (end === -1) break;
      tokens.push({
        type: 'comment',
        value: body.slice(i + 1, end).replace(/\s+/g, ' ').trim()
      });
      i = end + 1;
      continue;
    }

    // Nebenvariante (...) mit Verschachtelung
    if (ch === '(') {
      let depth = 1;
      let j = i + 1;
      while (j < body.length && depth > 0) {
        if (body[j] === '(') depth++;
        else if (body[j] === ')') depth--;
        j++;
      }
      const inner = body.slice(i + 1, j - 1);
      tokens.push({
        type: 'variation',
        tokens: tokenizePgnBody(inner)
      });
      i = j;
      continue;
    }

    // Rest-Token bis Leerzeichen oder Klammer
    let j = i;
    while (j < body.length && !/[\s{}()]/.test(body[j])) {
      j++;
    }
    const word = body.slice(i, j);
    i = j;

    // Zugnummern (z.B. 1. oder 12...) & Ergebnis-Marker ignorieren
    if (
      /^\d+\.(\.\.)?$/.test(word) ||
      /^(1-0|0-1|1\/2-1\/2|\*)$/.test(word) ||
      word.startsWith('$')
    ) {
      continue;
    }

    // NAG-Suffixe wie !, ?, !?, ?! am Zugende bereinigen
    const cleanSan = word.replace(/[!?]+$/, '');
    if (cleanSan) {
      tokens.push({ type: 'move', value: cleanSan });
    }
  }

  return tokens;
}

function extractMovesFromTokens(tokens) {
  return tokens.filter((t) => t.type === 'move').map((t) => t.value);
}

function extractFirstCommentFromTokens(tokens) {
  const found = tokens.find((t) => t.type === 'comment');
  return found ? found.value : '';
}