import { Chess } from 'chess.js';

export async function fetchLichessDailyPuzzle() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('Offline – Lichess-Tagespuzzle benötigt eine Internetverbindung.');
  }
  const resp = await fetch('https://lichess.org/api/puzzle/daily');
  if (!resp.ok) throw new Error('Lichess-Tagespuzzle ist gerade nicht erreichbar.');
  const data = await resp.json();
  const pgn = data?.game?.pgn;
  const initialPly = data?.puzzle?.initialPly;
  const solutionUci = data?.puzzle?.solution || [];
  if (!pgn || typeof initialPly !== 'number' || solutionUci.length === 0) {
    throw new Error('Ungültige Puzzle-Antwort von Lichess.');
  }

  const g = new Chess();
  g.loadPgn(pgn);
  const hist = g.history({ verbose: true });
  const replay = new Chess();
  for (let i = 0; i <= initialPly && i < hist.length; i++) replay.move(hist[i]);
  const startFen = replay.fen();
  const side = replay.turn() === 'w' ? 'white' : 'black';

  const solSans = [];
  for (const uci of solutionUci) {
    const mv = replay.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined });
    if (!mv) break;
    solSans.push(mv.san);
  }
  if (solSans.length === 0) throw new Error('Puzzle-Lösung konnte nicht gelesen werden.');

  return {
    id: `lichess-${data.puzzle.id || Date.now()}`,
    rating: data.puzzle.rating || 1800,
    themes: (data.puzzle.themes || []).slice(0, 3),
    fen: startFen,
    side,
    solution: solSans,
    step: 0
  };
}
