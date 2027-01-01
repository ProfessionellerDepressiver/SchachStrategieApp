import { Chess } from 'chess.js';
import { fetchChessComGames, fetchLichessGames } from './gameFetcher';

let matcherPromise = null;
function getMatcher() {
  if (!matcherPromise) matcherPromise = import('./openingBookMatcher');
  return matcherPromise;
}

export async function scoutOpponent(platform, username, limit = 20) {
  const cleanUser = (username || '').trim();
  if (!cleanUser) throw new Error('Bitte gib einen Gegner-Benutzernamen ein.');

  const games =
    platform === 'chesscom'
      ? await fetchChessComGames(cleanUser, limit)
      : await fetchLichessGames(cleanUser, limit);

  if (!games || games.length === 0) throw new Error(`Keine öffentlichen Partien für „${cleanUser}“ gefunden.`);

  const { detectOpeningForGame } = await getMatcher();
  const bySide = { white: {}, black: {} };
  let totalWins = 0, totalDraws = 0, totalLosses = 0;

  for (const gm of games) {
    const side = gm.userSide === 'black' ? 'black' : 'white';
    const c = new Chess();
    try { c.loadPgn(gm.pgn || ''); } catch { continue; }
    const hist = c.history({ verbose: true });
    if (hist.length < 4) continue;
    const headers = c.header();
    const info = detectOpeningForGame(hist.slice(0, 24), headers);
    const opName = info?.opening?.name || 'Unbekannte Eröffnung';
    const eco = info?.opening?.eco || '';
    const packId = info?.opening?.drillPackId || null;

    const res = headers.Result || '*';
    let outcome = 'draw';
    if ((res === '1-0' && side === 'white') || (res === '0-1' && side === 'black')) { outcome = 'win'; totalWins++; }
    else if ((res === '0-1' && side === 'white') || (res === '1-0' && side === 'black')) { outcome = 'loss'; totalLosses++; }
    else totalDraws++;

    const key = packId || opName;
    if (!bySide[side][key]) bySide[side][key] = { key, name: opName, eco, packId, games: 0, wins: 0, draws: 0, losses: 0 };
    bySide[side][key].games++;
    if (outcome === 'win') bySide[side][key].wins++;
    else if (outcome === 'loss') bySide[side][key].losses++;
    else bySide[side][key].draws++;
  }

  const formatList = (mapObj) =>
    Object.values(mapObj)
      .sort((a, b) => b.games - a.games)
      .slice(0, 5)
      .map((item) => ({
        ...item,
        scorePct: Math.round(((item.wins + item.draws * 0.5) / Math.max(1, item.games)) * 100)
      }));

  return {
    username: cleanUser,
    platform: platform === 'chesscom' ? 'Chess.com' : 'Lichess',
    gamesAnalyzed: games.length,
    record: { wins: totalWins, draws: totalDraws, losses: totalLosses },
    asWhite: formatList(bySide.white),
    asBlack: formatList(bySide.black)
  };
}
