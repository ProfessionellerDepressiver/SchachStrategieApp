const explorerCache = new Map();

export async function queryLichessExplorer(fen, db = 'masters', signal = null) {
  if (!fen) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;

  const key = `${db}|${fen.split(' ').slice(0, 4).join(' ')}`;
  if (explorerCache.has(key)) return explorerCache.get(key);

  try {
    const base =
      db === 'lichess'
        ? `https://explorer.lichess.ovh/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=1600,1800,2000,2200&moves=5&fen=${encodeURIComponent(fen)}`
        : `https://explorer.lichess.ovh/masters?moves=5&fen=${encodeURIComponent(fen)}`;

    const resp = await fetch(base, { signal: signal || undefined });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || !Array.isArray(data.moves)) return null;

    const totalGames = (data.white || 0) + (data.draws || 0) + (data.black || 0);
    const moves = data.moves.slice(0, 5).map((m) => {
      const tot = (m.white || 0) + (m.draws || 0) + (m.black || 0);
      return {
        san: m.san,
        total: tot,
        whitePct: tot > 0 ? Math.round((m.white / tot) * 100) : 0,
        drawPct: tot > 0 ? Math.round((m.draws / tot) * 100) : 0,
        blackPct: tot > 0 ? Math.round((m.black / tot) * 100) : 0
      };
    });

    const result = { db, totalGames, moves };
    explorerCache.set(key, result);
    return result;
  } catch {
    return null;
  }
}
