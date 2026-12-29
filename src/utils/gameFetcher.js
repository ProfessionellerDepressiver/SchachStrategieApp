/**
 * 1-Klick-Import der letzten Partien über die öffentlichen APIs von
 * Chess.com und Lichess (funktioniert direkt im Browser ohne API-Key).
 */

export async function fetchChessComGames(username, limit = 15) {
  const cleanUser = (username || '').trim().toLowerCase();
  if (!cleanUser) throw new Error('Bitte gib deinen Chess.com-Benutzernamen ein.');

  const archResp = await fetch(
    `https://api.chess.com/pub/player/${encodeURIComponent(cleanUser)}/games/archives`
  );
  if (!archResp.ok) {
    throw new Error(`Chess.com-Nutzer „${username}“ wurde nicht gefunden.`);
  }
  const archData = await archResp.json();
  const archives = archData.archives || [];
  if (archives.length === 0) {
    throw new Error('Keine öffentlichen Partien für diesen Account gefunden.');
  }

  const collected = [];
  for (let i = archives.length - 1; i >= 0 && collected.length < limit; i--) {
    const mResp = await fetch(archives[i]);
    if (!mResp.ok) continue;
    const mData = await mResp.json();
    const games = (mData.games || []).slice().reverse();
    for (const g of games) {
      if (!g.pgn || g.rules !== 'chess') continue;
      const whiteName = g.white?.username || 'Weiß';
      const blackName = g.black?.username || 'Schwarz';
      const isWhite = whiteName.toLowerCase() === cleanUser;
      const userResult = isWhite ? g.white?.result : g.black?.result;
      collected.push({
        id: g.url || `cc-${g.end_time}-${collected.length}`,
        platform: 'Chess.com',
        white: whiteName,
        black: blackName,
        whiteRating: g.white?.rating || '',
        blackRating: g.black?.rating || '',
        timeClass: g.time_class || 'rapid',
        userSide: isWhite ? 'white' : 'black',
        resultBadge: userResult === 'win' ? 'Sieg' : userResult === 'agreed' || userResult === 'repetition' || userResult === 'stalemate' || userResult === 'insufficient' ? 'Remis' : 'Niederlage',
        date: g.end_time ? new Date(g.end_time * 1000).toLocaleDateString('de-DE') : '',
        pgn: g.pgn
      });
      if (collected.length >= limit) break;
    }
  }

  if (collected.length === 0) {
    throw new Error('Keine Standard-Schachpartien mit PGN gefunden.');
  }
  return collected;
}

export async function fetchLichessGames(username, limit = 15) {
  const cleanUser = (username || '').trim();
  if (!cleanUser) throw new Error('Bitte gib deinen Lichess-Benutzernamen ein.');

  const resp = await fetch(
    `https://lichess.org/api/games/user/${encodeURIComponent(cleanUser)}?max=${limit}&pgnInJson=true&clocks=false&evals=false`,
    { headers: { Accept: 'application/x-ndjson' } }
  );
  if (!resp.ok) {
    throw new Error(`Lichess-Nutzer „${username}“ wurde nicht gefunden.`);
  }
  const text = await resp.text();
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const collected = [];
  for (const line of lines) {
    try {
      const g = JSON.parse(line);
      if (!g.pgn || (g.variant && g.variant !== 'standard')) continue;
      const whiteName = g.players?.white?.user?.name || 'Weiß';
      const blackName = g.players?.black?.user?.name || 'Schwarz';
      const isWhite = whiteName.toLowerCase() === cleanUser.toLowerCase();
      let resultBadge = 'Remis';
      if (g.winner) {
        resultBadge =
          (g.winner === 'white' && isWhite) || (g.winner === 'black' && !isWhite)
            ? 'Sieg'
            : 'Niederlage';
      }
      collected.push({
        id: g.id || `lc-${collected.length}`,
        platform: 'Lichess',
        white: whiteName,
        black: blackName,
        whiteRating: g.players?.white?.rating || '',
        blackRating: g.players?.black?.rating || '',
        timeClass: g.speed || 'rapid',
        userSide: isWhite ? 'white' : 'black',
        resultBadge,
        date: g.createdAt ? new Date(g.createdAt).toLocaleDateString('de-DE') : '',
        pgn: g.pgn
      });
    } catch {}
  }

  if (collected.length === 0) {
    throw new Error('Keine Standard-Partien auf Lichess gefunden.');
  }
  return collected;
}
