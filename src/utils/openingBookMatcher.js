import { Chess } from 'chess.js';
import {
  CORE_ENCYCLOPEDIA,
  OPENING_CATALOG,
  findMatchingDrillPackId
} from '../openings/data/theoryData';
import { DRILL_REPERTOIRE_PACKS } from '../openings/data/drillPacks';
import { getPositionKey } from '../openings/utils/audioAndFen';
import { DRILL_STORAGE_CUSTOM_PACKS_KEY } from '../openings/utils/drillBuilder';

let cachedBookIndex = null;

function buildBookIndex() {
  if (cachedBookIndex) return cachedBookIndex;

  const positions = new Map();
  const coreByKey = new Map(
    Object.entries(CORE_ENCYCLOPEDIA).map(([fen, val]) => [getPositionKey(fen), val])
  );

  const ensureEntry = (posKey) => {
    let entry = positions.get(posKey);
    if (!entry) {
      entry = {
        nextMoves: new Set(),
        catalogMatch: null,
        catalogDepth: -1,
        packMatch: null,
        coreData: coreByKey.get(posKey) || null
      };
      positions.set(posKey, entry);
    }
    return entry;
  };

  // Startstellung registrieren
  const startChess = new Chess();
  ensureEntry(getPositionKey(startChess.fen()));

  // 1. Alle 174 kommentierten Eröffnungs-Atlas-Linien indizieren
  for (let i = 0; i < OPENING_CATALOG.length; i++) {
    const op = OPENING_CATALOG[i];
    const g = new Chess();
    let prevKey = getPositionKey(g.fen());
    const drillPackId = findMatchingDrillPackId(op);

    for (let ply = 0; ply < op.moves.length; ply++) {
      let mv = null;
      try {
        mv = g.move(op.moves[ply]);
      } catch {
        mv = null;
      }
      if (!mv) break;

      const prevEntry = ensureEntry(prevKey);
      prevEntry.nextMoves.add(mv.san);

      const curKey = getPositionKey(g.fen());
      const curEntry = ensureEntry(curKey);
      const depth = ply + 1;

      // Tiefere / spezifischere Eröffnungszuordnung bevorzugen
      if (!curEntry.catalogMatch || depth > curEntry.catalogDepth) {
        curEntry.catalogMatch = {
          id: op.id,
          eco: op.eco,
          name: op.name,
          category: op.category,
          reputation: op.reputation,
          badge: op.badge,
          summary: op.summary,
          drillPackId
        };
        curEntry.catalogDepth = depth;
      }
      prevKey = curKey;
    }
  }

  // 2. Alle 32 Repertoire-Abfrage-Pakete (Haupt- & Nebenvarianten) mit einbeziehen
  for (let p = 0; p < DRILL_REPERTOIRE_PACKS.length; p++) {
    const pack = DRILL_REPERTOIRE_PACKS[p];
    for (let l = 0; l < pack.lines.length; l++) {
      const line = pack.lines[l];
      const g = new Chess();
      let prevKey = getPositionKey(g.fen());
      for (let ply = 0; ply < line.moves.length; ply++) {
        let mv = null;
        try {
          mv = g.move(line.moves[ply]);
        } catch {
          mv = null;
        }
        if (!mv) break;

        const prevEntry = ensureEntry(prevKey);
        prevEntry.nextMoves.add(mv.san);

        const curKey = getPositionKey(g.fen());
        const curEntry = ensureEntry(curKey);
        if (!curEntry.packMatch) {
          curEntry.packMatch = {
            eco: pack.eco,
            name: `${pack.name} (${line.label})`,
            summary: line.note || pack.description,
            drillPackId: pack.id
          };
        }
        prevKey = curKey;
      }
    }
  }

  cachedBookIndex = positions;
  return cachedBookIndex;
}

/**
 * Analysiert die Züge einer Partie gegen den gesamten Eröffnungs-Atlas (174 Linien)
 * und alle 32 Repertoire-Pakete (inkl. Zugumstellungen über FEN-Positionsschlüssel).
 */
export function detectOpeningForGame(history, headers = {}) {
  const index = buildBookIndex();
  const replay = new Chess();

  const bookPlies = new Set();
  const plyMeta = {};

  let bestOpening = null;
  let bookDepthPly = 0;
  let firstOutOfBookPly = null;
  let deviatorColor = null;
  let bookMovesAtDeviation = [];
  let stillInBook = true;

  const startKey = getPositionKey(replay.fen());
  const startEntry = index.get(startKey);
  plyMeta[0] = {
    isBook: true,
    openingLabel: 'Ausgangsstellung',
    bookMoves: startEntry ? Array.from(startEntry.nextMoves).slice(0, 6) : []
  };

  for (let i = 0; i < history.length; i++) {
    const mv = history[i];
    const ply = i + 1;
    const prevKey = getPositionKey(replay.fen());
    const prevEntry = index.get(prevKey);

    try {
      replay.move(mv);
    } catch {
      break;
    }

    const curKey = getPositionKey(replay.fen());
    const curEntry = index.get(curKey);

    const isKnownPosition = Boolean(curEntry);
    const isBookMove = stillInBook && isKnownPosition;

    if (isBookMove) {
      bookPlies.add(ply);
      bookDepthPly = ply;

      const core = curEntry.coreData;
      const cat = curEntry.catalogMatch;
      const pk = curEntry.packMatch;

      if (cat || core || pk) {
        const eco = cat?.eco || pk?.eco || bestOpening?.eco || headers.ECO || '';
        const name =
          (ply >= 4 && cat?.name) ||
          core?.name ||
          cat?.name ||
          pk?.name ||
          bestOpening?.name ||
          '';
        const drillPackId =
          cat?.drillPackId ||
          pk?.drillPackId ||
          bestOpening?.drillPackId ||
          (name ? findMatchingDrillPackId({ id: cat?.id || '', name }) : null);

        bestOpening = {
          eco,
          name,
          category: cat?.category || bestOpening?.category || '',
          reputation: cat?.reputation || bestOpening?.reputation || '',
          summary:
            core?.explanation ||
            cat?.summary ||
            pk?.summary ||
            bestOpening?.summary ||
            '',
          strategicGoals:
            core?.strategicGoals?.length > 0
              ? core.strategicGoals
              : bestOpening?.strategicGoals || [],
          pawnStructure:
            core?.pawnStructure || bestOpening?.pawnStructure || '',
          drillPackId,
          catalogId: cat?.id || bestOpening?.catalogId || null
        };
      }
    } else if (stillInBook) {
      stillInBook = false;
      firstOutOfBookPly = ply;
      deviatorColor = mv.color;
      bookMovesAtDeviation = prevEntry
        ? Array.from(prevEntry.nextMoves).slice(0, 5)
        : [];
    }

    plyMeta[ply] = {
      isBook: isBookMove,
      openingLabel: isBookMove ? bestOpening?.name || null : null,
      bookMoves: curEntry ? Array.from(curEntry.nextMoves).slice(0, 5) : []
    };
  }

  // Fallback auf PGN-Header falls sehr frühe seltene Abweichung
  if (!bestOpening && (headers.Opening || headers.ECO)) {
    const fallbackName = headers.Opening || `ECO ${headers.ECO}`;
    bestOpening = {
      eco: headers.ECO || '',
      name: fallbackName,
      category: '',
      reputation: '',
      summary: 'Eröffnung aus den PGN-Metadaten der Partie erkannt.',
      strategicGoals: [],
      pawnStructure: '',
      drillPackId: findMatchingDrillPackId({ id: '', name: fallbackName }),
      catalogId: null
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
          category: '',
          reputation: '',
          summary: 'Keine Standard-Eröffnung im Atlas erkannt.',
          strategicGoals: [],
          pawnStructure: '',
          drillPackId: null,
          catalogId: null,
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

/**
 * Speichert die Eröffnungssequenz einer eigenen Partie als abfragbares
 * Custom-Paket direkt im Speicher des Eröffnungs-Abfrage-Modus.
 */
export function saveOpeningLineAsCustomPack({ title, side = 'white', moves = [], note = '' }) {
  const cleanMoves = (moves || []).filter(Boolean).slice(0, 20);
  if (cleanMoves.length < 2) {
    throw new Error('Mindestens 2 Halbzüge werden für einen Eröffnungs-Drill benötigt.');
  }

  const g = new Chess();
  const verified = [];
  for (const san of cleanMoves) {
    try {
      const res = g.move(san);
      if (!res) break;
      verified.push(res.san);
    } catch {
      break;
    }
  }
  if (verified.length < 2) {
    throw new Error('Die Eröffnungszüge konnten nicht als gültige Partie gelesen werden.');
  }

  const newPack = {
    id: `custom-game-${Date.now()}`,
    name: title || 'Eigene Partie (Eröffnung)',
    eco: 'PARTIE',
    side: side === 'black' ? 'black' : 'white',
    isCustom: true,
    minDeviationPly: side === 'black' ? 2 : 1,
    description:
      note ||
      `Aus deiner analysierten Partie gespeichert (${Math.ceil(verified.length / 2)} Züge).`,
    lines: [
      {
        kind: 'main',
        startFen: null,
        label: title || 'Eigene Partie',
        note: note || `Sequenz aus deiner Partie: ${verified.join(' ')}`,
        moves: verified
      }
    ]
  };

  let existing = [];
  try {
    const raw = localStorage.getItem(DRILL_STORAGE_CUSTOM_PACKS_KEY);
    existing = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(existing)) existing = [];
  } catch {
    existing = [];
  }

  const updated = [newPack, ...existing];
  localStorage.setItem(DRILL_STORAGE_CUSTOM_PACKS_KEY, JSON.stringify(updated));
  return newPack;
}
