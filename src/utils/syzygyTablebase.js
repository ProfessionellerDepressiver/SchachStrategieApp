/**
 * Optionale Lichess Syzygy 7-Steiner-Endspiel-Tablebase (nur bei Internet & <= 7 Figuren).
 * Liefert mathematisch exakte Gewinn-/Remis-Urteile inkl. bestem Zug (dtz/dtm) mit In-Memory-Cache.
 */

const tbCache = new Map();

export function countPiecesInFen(fen) {
  if (!fen) return 32;
  const boardPart = fen.split(' ')[0] || '';
  let count = 0;
  for (let i = 0; i < boardPart.length; i++) {
    const ch = boardPart[i];
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
      count++;
    }
  }
  return count;
}

export async function querySyzygyTablebase(fen, signal = null) {
  if (!fen || countPiecesInFen(fen) > 7) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;

  const cacheKey = fen.split(' ').slice(0, 4).join(' ');
  if (tbCache.has(cacheKey)) {
    return tbCache.get(cacheKey);
  }

  try {
    const url = `https://tablebase.lichess.ovh/standard?fen=${encodeURIComponent(fen)}`;
    const resp = await fetch(url, { signal: signal || undefined });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || !data.category) return null;

    const sideToMove = fen.split(' ')[1] === 'b' ? 'Schwarz' : 'Weiß';
    const otherSide = sideToMove === 'Weiß' ? 'Schwarz' : 'Weiß';
    const cat = data.category; // 'win' | 'maybe-win' | 'cursed-win' | 'draw' | 'blessed-loss' | 'maybe-loss' | 'loss'
    const best = Array.isArray(data.moves) && data.moves.length > 0 ? data.moves[0] : null;
    const dtmMoves = data.dtm ? Math.ceil(Math.abs(data.dtm) / 2) : null;

    let label = 'Exaktes Remis (0.0)';
    let tone = 'draw';
    if (cat === 'win' || cat === 'maybe-win') {
      label = dtmMoves
        ? `Exakt: ${sideToMove} gewinnt (Matt in ${dtmMoves})`
        : `Exakt: ${sideToMove} gewinnt`;
      tone = 'win';
    } else if (cat === 'loss' || cat === 'maybe-loss') {
      label = dtmMoves
        ? `Exakt: ${otherSide} gewinnt (Matt in ${dtmMoves})`
        : `Exakt: ${otherSide} gewinnt`;
      tone = 'loss';
    } else if (cat === 'cursed-win' || cat === 'blessed-loss') {
      label = 'Exakt: Remis (50-Züge-Regel)';
      tone = 'draw';
    }

    const result = {
      fen,
      category: cat,
      label,
      tone,
      bestSan: best?.san || null,
      bestUci: best?.uci || null
    };
    tbCache.set(cacheKey, result);
    return result;
  } catch {
    return null;
  }
}
