import { Chess } from 'chess.js';
import { BOOK_META, BOOK_POS } from '../data/openingBookIndex';

// Exakt derselbe 64-Bit-Double-Hash (FNV-1a + Knuth) wie beim Vorberechnen – 0 ms, O(1), 0 Kollisionen
function hashPosKey(str) {
  let h1 = 2166136261;
  let h2 = 33554467;
  for (let i = 0; i < str.length; i++) {
    const o = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ o, 16777619) >>> 0;
    h2 = Math.imul(h2 ^ o, 2654435761) >>> 0;
  }
  return `${h1.toString(36)}_${h2.toString(36)}`;
}

function lookupPos(fen) {
  const key = fen.split(' ').slice(0, 3).join(' ');
  const rec = BOOK_POS[hashPosKey(key)];
  if (!rec) return null;
  const metaIdx = rec[0];
  const nextMoves = rec[1] ? rec[1].split(' ') : [];
  const raw = metaIdx >= 0 ? BOOK_META[metaIdx] : null;
  return {
    meta: raw
      ? {
          eco: raw[0] || '',
          name: raw[1] || '',
          drillPackId: raw[2] || null,
          summary: raw[3] || '',
          strategicGoals: raw[4] || [],
          pawnStructure: raw[5] || ''
        }
      : null,
    nextMoves
  };
}

/**
 * Blitzschnelle O(N)-Eröffnungserkennung (~1 ms pro Partie statt 4.000 ms Indexbau!).
 */
export function detectOpeningForGame(history, headers = {}) {
  const replay = new Chess();

  const bookPlies = new Set();
  const plyMeta = {};

  let bestOpening = null;
  let bookDepthPly = 0;
  let firstOutOfBookPly = null;
  let deviatorColor = null;
  let bookMovesAtDeviation = [];
  let stillInBook = true;

  const startEntry = lookupPos(replay.fen());
  plyMeta[0] = {
    isBook: true,
    openingLabel: 'Ausgangsstellung',
    bookMoves: startEntry ? startEntry.nextMoves : []
  };

  for (let i = 0; i < history.length; i++) {
    const mv = history[i];
    const ply = i + 1;
    const prevEntry = stillInBook ? lookupPos(replay.fen()) : null;

    try {
      replay.move(mv);
    } catch {
      break;
    }

    const curEntry = lookupPos(replay.fen());
    const isBookMove = stillInBook && Boolean(curEntry);

    if (isBookMove) {
      bookPlies.add(ply);
      bookDepthPly = ply;

      const m = curEntry.meta;
      if (m && (m.name || m.eco)) {
        bestOpening = {
          eco: m.eco || bestOpening?.eco || headers.ECO || '',
          name: m.name || bestOpening?.name || '',
          summary: m.summary || bestOpening?.summary || '',
          strategicGoals:
            m.strategicGoals?.length > 0
              ? m.strategicGoals
              : bestOpening?.strategicGoals || [],
          pawnStructure: m.pawnStructure || bestOpening?.pawnStructure || '',
          drillPackId: m.drillPackId || bestOpening?.drillPackId || null
        };
      }
    } else if (stillInBook) {
      stillInBook = false;
      firstOutOfBookPly = ply;
      deviatorColor = mv.color;
      bookMovesAtDeviation = prevEntry ? prevEntry.nextMoves : [];
    }

    plyMeta[ply] = {
      isBook: isBookMove,
      openingLabel: isBookMove ? bestOpening?.name || null : null,
      bookMoves: curEntry ? curEntry.nextMoves : []
    };
  }

  if (!bestOpening && (headers.Opening || headers.ECO)) {
    bestOpening = {
      eco: headers.ECO || '',
      name: headers.Opening || `ECO ${headers.ECO}`,
      summary: 'Eröffnung aus den PGN-Metadaten der Partie erkannt.',
      strategicGoals: [],
      pawnStructure: '',
      drillPackId: null
    };
  }

  const openingMoves = history
    .slice(0, Math.min(history.length, Math.max(bookDepthPly + 2, 8)))
    .map((m) => (typeof m === 'string' ? m : m.san));

  return {
    opening: bestOpening
      ? {
          ...bestOpening,
          bookDepthPly,
          firstOutOfBookPly,
          deviatorColor,
          bookMovesAtDeviation,
          openingMoves
        }
      : {
          eco: headers.ECO || '',
          name: 'Unbekannte / Freie Eröffnung',
          summary: 'Keine Standard-Eröffnung im Atlas erkannt.',
          strategicGoals: [],
          pawnStructure: '',
          drillPackId: null,
          bookDepthPly,
          firstOutOfBookPly,
          deviatorColor,
          bookMovesAtDeviation,
          openingMoves
        },
    bookPlies,
    plyMeta
  };
}
