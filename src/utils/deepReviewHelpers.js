import { Chess } from 'chess.js';

const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

export const ERROR_REASON_META = {
  hanging: { label: 'Hängende Figur / 1-Zug-Schlag', color: 'text-rose-300', bar: 'bg-rose-500' },
  tactic: { label: 'Taktik / Schach-Kombi', color: 'text-orange-300', bar: 'bg-orange-500' },
  missed_win: { label: 'Gewinnchance verpasst', color: 'text-amber-300', bar: 'bg-amber-400' },
  bad_trade: { label: 'Ungünstiger Abtausch', color: 'text-sky-300', bar: 'bg-sky-400' },
  king_safety: { label: 'Königssicherheit geschwächt', color: 'text-purple-300', bar: 'bg-purple-400' },
  positional: { label: 'Strategische Ungenauigkeit', color: 'text-stone-300', bar: 'bg-stone-400' }
};

export function diagnoseMoveError({
  fenBefore,
  fenAfter,
  playedSan,
  bestSan,
  refutationPv = [],
  bestLinePv = [],
  evalBeforeUser = 0,
  evalAfterUser = 0,
  classification = 'mistake'
}) {
  if (!['inaccuracy', 'mistake', 'blunder'].includes(classification)) return null;

  const firstRef = refutationPv[0] || '';
  const pvJoined = refutationPv.join(' ');
  const drop = Math.max(0, evalBeforeUser - evalAfterUser);

  if (fenAfter && firstRef) {
    try {
      const g = new Chess(fenAfter);
      const mv = g.move(firstRef);
      if (mv && mv.captured && mv.captured !== 'p') {
        const capVal = PIECE_VALUES[mv.captured] || 0;
        const attVal = PIECE_VALUES[mv.piece] || 0;
        const nextReply = refutationPv[1] || '';
        const recaptured = nextReply.includes('x') && nextReply.includes(mv.to);
        if (capVal > attVal || !recaptured) {
          return {
            code: 'hanging',
            badge: 'Hängende Figur',
            detail: `Dein Zug ${playedSan} lässt sofort ${firstRef}! zu (Materialverlust). Besser war ${bestSan || 'ein soliderer Zug'}.`
          };
        }
      }
    } catch {}
  }

  if (
    pvJoined.includes('#') ||
    refutationPv.some((m) => m.includes('+')) ||
    (firstRef.includes('x') && drop >= 2.0)
  ) {
    return {
      code: 'tactic',
      badge: 'Taktik zugelassen',
      detail: `Nach ${playedSan} nutzt der Gegner die taktische Folge ${refutationPv.slice(0, 4).join(' ')} aus.${bestSan ? ` Mit ${bestSan} hättest du das verhindert.` : ''}`
    };
  }

  if (evalBeforeUser >= 2.0 && evalAfterUser <= 1.0 && bestSan && bestSan !== playedSan) {
    return {
      code: 'missed_win',
      badge: 'Chance verpasst',
      detail: `Du hattest hier klaren Vorteil (+${evalBeforeUser.toFixed(1)}). Statt ${playedSan} hätte ${bestSan}${bestLinePv.length > 1 ? ` (${bestLinePv.slice(0, 3).join(' ')})` : ''} den Vorteil festgehalten.`
    };
  }

  if (playedSan && playedSan.includes('x')) {
    return {
      code: 'bad_trade',
      badge: 'Falscher Abtausch',
      detail: `Der Abtausch ${playedSan} verbessert die gegnerische Stellung bzw. das Endspiel (Verlust: -${drop.toFixed(1)}).${bestSan ? ` Stärker war ${bestSan}.` : ''}`
    };
  }

  if (fenBefore && playedSan && /^[fgh][3-6]$/.test(playedSan)) {
    try {
      const g = new Chess(fenBefore);
      const board = g.board();
      const kRow = g.turn() === 'w' ? 7 : 0;
      const kingOnKingside = [5, 6, 7].some(
        (c) => board[kRow][c]?.type === 'k' && board[kRow][c]?.color === g.turn()
      );
      if (kingOnKingside) {
        return {
          code: 'king_safety',
          badge: 'Königssicherheit',
          detail: `Der Bauernzug ${playedSan} schwächt Felder rund um deinen rochierten König.${bestSan ? ` Solider war ${bestSan}.` : ''}`
        };
      }
    } catch {}
  }

  return {
    code: 'positional',
    badge: 'Positionell',
    detail: `${playedSan} verliert ca. ${drop.toFixed(1)} Bauerneinheiten an Aktivität/Struktur.${bestSan ? ` Besser war ${bestSan}.` : ''}`
  };
}

export function buildNullMoveFen(fen) {
  if (!fen) return null;
  try {
    const g = new Chess(fen);
    if (g.inCheck() || g.isGameOver()) return null;
    const parts = fen.split(' ');
    if (parts.length < 4) return null;
    parts[1] = parts[1] === 'w' ? 'b' : 'w';
    parts[3] = '-';
    const nullFen = parts.join(' ');
    const check = new Chess(nullFen);
    if (check.inCheck()) return null;
    return nullFen;
  } catch {
    return null;
  }
}

export function detectGameThemes(timeline = []) {
  if (!Array.isArray(timeline) || timeline.length < 10) return [];
  const themes = [];
  const added = new Set();

  const addTheme = (id, label, bookChapterId, sparringGroup) => {
    if (added.has(id)) return;
    added.add(id);
    themes.push({ id, label, bookChapterId, sparringGroup });
  };

  const midIdx = Math.min(timeline.length - 1, 24);
  const midFen = timeline[midIdx]?.fen;
  if (midFen) {
    try {
      const g = new Chess(midFen);
      const b = g.board();
      const whitePawnFiles = new Set();
      const blackPawnFiles = new Set();
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const sq = b[r][c];
          if (sq?.type === 'p') {
            if (sq.color === 'w') whitePawnFiles.add(c);
            else blackPawnFiles.add(c);
          }
        }
      }
      if (
        (whitePawnFiles.has(3) && !whitePawnFiles.has(2) && !whitePawnFiles.has(4)) ||
        (blackPawnFiles.has(3) && !blackPawnFiles.has(2) && !blackPawnFiles.has(4))
      ) {
        addTheme('iqp', 'Isolierter Damenbauer (IQP)', 'ch-2-pawn-structures', null);
      }
      if (
        (!whitePawnFiles.has(2) && whitePawnFiles.has(3) && whitePawnFiles.has(4) && blackPawnFiles.has(2) && blackPawnFiles.has(3) && !blackPawnFiles.has(4)) ||
        (!blackPawnFiles.has(2) && blackPawnFiles.has(3) && blackPawnFiles.has(4) && whitePawnFiles.has(2) && whitePawnFiles.has(3) && !whitePawnFiles.has(4))
      ) {
        addTheme('carlsbad', 'Karlsbader Struktur', 'ch-1-imbalances', null);
      }
    } catch {}
  }

  const endStart = Math.max(16, Math.floor(timeline.length * 0.65));
  for (let i = endStart; i < timeline.length; i += 3) {
    const fen = timeline[i]?.fen;
    if (!fen) continue;
    try {
      const g = new Chess(fen);
      const counts = { wq: 0, bq: 0, wr: 0, br: 0, wb: 0, bb: 0, wn: 0, bn: 0 };
      const bSquares = { w: [], b: [] };
      const board = g.board();
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const sq = board[r][c];
          if (!sq || sq.type === 'k' || sq.type === 'p') continue;
          counts[`${sq.color}${sq.type}`]++;
          if (sq.type === 'b') bSquares[sq.color].push((r + c) % 2);
        }
      }
      const noQueens = counts.wq === 0 && counts.bq === 0;
      const minors = counts.wb + counts.bb + counts.wn + counts.bn;
      const rooks = counts.wr + counts.br;

      if (noQueens && rooks === 0 && minors === 0) {
        addTheme('pawn-eg', 'Reines Bauernendspiel', 'ch-8-endgame-theory', 'Pflicht-Theorie');
      } else if (noQueens && rooks >= 2 && minors === 0) {
        addTheme('rook-eg', 'Turmendspiel', 'ch-10-rook-endgames', 'Praxis-Verwertung');
      } else if (
        noQueens && rooks === 0 && counts.wb === 1 && counts.bb === 1 &&
        counts.wn === 0 && counts.bn === 0 && bSquares.w[0] !== bSquares.b[0]
      ) {
        addTheme('opp-bishops', 'Ungleichfarbige Läufer', 'ch-11-minor-pieces', 'Remis-Rettung');
      } else if (noQueens && rooks === 0 && minors >= 2) {
        addTheme('minor-eg', 'Läufer vs. Springer Endspiel', 'ch-11-minor-pieces', 'Praxis-Verwertung');
      }
    } catch {}
  }

  return themes.slice(0, 3);
}

export function saveOpeningGapToCustomDrill({
  timeline,
  gapPly,
  userSide = 'white',
  openingName = 'Eigene Partie',
  recommendedReply = null
}) {
  if (!Array.isArray(timeline) || gapPly < 2) {
    return { ok: false, msg: 'Keine gültige Eröffnungs-Abweichung gefunden.' };
  }
  const moves = [];
  const replay = new Chess();
  const limit = Math.min(timeline.length - 1, gapPly);
  for (let i = 1; i <= limit; i++) {
    const san = timeline[i]?.san;
    if (!san) break;
    try {
      const mv = replay.move(san);
      if (mv) moves.push(mv.san);
    } catch { break; }
  }
  if (recommendedReply) {
    try {
      const mv = replay.move(recommendedReply);
      if (mv) moves.push(mv.san);
    } catch {}
  }
  if (moves.length < 3) {
    return { ok: false, msg: 'Variante ist zu kurz für einen Eröffnungs-Drill.' };
  }

  const STORAGE_KEY = 'uom_custom_drill_packs_v1';
  let existing = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) existing = parsed;
  } catch {}

  const packId = `custom-gaps-${userSide}`;
  const label = `${openingName} (Zug ${Math.ceil(gapPly / 2)}: ${timeline[gapPly]?.san || ''})`;
  const newLine = {
    kind: 'trap',
    label,
    note: `Lücke aus eigener Partie: Nach ${timeline[gapPly]?.san || ''} empfiehlt Stockfish ${recommendedReply || moves[moves.length - 1]}.`,
    moves
  };

  const idx = existing.findIndex((p) => p.id === packId);
  if (idx >= 0) {
    const dup = (existing[idx].lines || []).some((l) => (l.moves || []).join(' ') === moves.join(' '));
    if (dup) {
      return { ok: true, packId, msg: 'Diese Abweichung ist bereits in deinem Lücken-Repertoire gespeichert!' };
    }
    existing[idx] = { ...existing[idx], lines: [newLine, ...(existing[idx].lines || [])].slice(0, 30) };
  } else {
    existing.unshift({
      id: packId,
      name: `Meine Partien-Lücken (${userSide === 'white' ? 'Weiß' : 'Schwarz'})`,
      eco: 'GAP',
      side: userSide,
      isCustom: true,
      minDeviationPly: userSide === 'white' ? 1 : 2,
      description: 'Automatisch gesammelte Eröffnungs-Abweichungen aus deinen eigenen Partien.',
      lines: [newLine]
    });
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    return {
      ok: true,
      packId,
      msg: `Gespeichert in „Meine Partien-Lücken (${userSide === 'white' ? 'Weiß' : 'Schwarz'})“ – sofort unter Eröffnungen → Abfrage übbar!`
    };
  } catch {
    return { ok: false, msg: 'Speicher voll (localStorage).' };
  }
}
