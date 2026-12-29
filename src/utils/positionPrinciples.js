import { Chess } from 'chess.js';

// ==========================================
// 2C. OFFLINE REAL-TIME PRINCIPLE ANALYZER
// ==========================================
export const analyzePositionPrinciples = (fen, moveHistory, engineResult) => {
  const chess = new Chess(fen);
  const board = chess.board();
  const turn = chess.turn(); // 'w' or 'b'
  const ply = moveHistory.length;
  const lastSan = ply > 0 ? moveHistory[ply - 1] : null;
  const lastColor = ply > 0 ? (ply % 2 === 1 ? 'w' : 'b') : null;
  const lastSideLabel = lastColor === 'w' ? 'Weiß' : 'Schwarz';
  const currentSideLabel = turn === 'w' ? 'Weiß' : 'Schwarz';

  const strategicInsights = [];
  const tacticalWarnings = [];
  let verdictBadge = 'Solider Entwicklungszug';
  let verdictTone = 'neutral';

  // Count developed minor pieces & check back rank (board[7] = 1. Reihe, board[0] = 8. Reihe)
  let whiteDev = 0;
  let blackDev = 0;
  if (!(board[7][1]?.type === 'n' && board[7][1]?.color === 'w')) whiteDev++;
  if (!(board[7][6]?.type === 'n' && board[7][6]?.color === 'w')) whiteDev++;
  if (!(board[7][2]?.type === 'b' && board[7][2]?.color === 'w')) whiteDev++;
  if (!(board[7][5]?.type === 'b' && board[7][5]?.color === 'w')) whiteDev++;

  if (!(board[0][1]?.type === 'n' && board[0][1]?.color === 'b')) blackDev++;
  if (!(board[0][6]?.type === 'n' && board[0][6]?.color === 'b')) blackDev++;
  if (!(board[0][2]?.type === 'b' && board[0][2]?.color === 'b')) blackDev++;
  if (!(board[0][5]?.type === 'b' && board[0][5]?.color === 'b')) blackDev++;

  // Center control check (d4, e4, d5, e5)
  const centerCoords = [
    { r: 4, c: 3, name: 'd4' },
    { r: 4, c: 4, name: 'e4' },
    { r: 3, c: 3, name: 'd5' },
    { r: 3, c: 4, name: 'e5' }
  ];
  let whiteCenterPawns = 0;
  let blackCenterPawns = 0;
  centerCoords.forEach(({ r, c }) => {
    const cell = board[r][c];
    if (cell && cell.type === 'p') {
      if (cell.color === 'w') whiteCenterPawns++;
      else blackCenterPawns++;
    }
  });

  // Analyze last move if available
  if (lastSan && ply <= 22) {
    // 1. Early Queen move
    if (lastSan.startsWith('Q') && ply <= 12) {
      verdictBadge = 'Früher Damenausflug (Tempogefahr)';
      verdictTone = 'warn';
      tacticalWarnings.push(
        `${lastSideLabel} hat die Dame bereits im ${Math.ceil(ply / 2)}. Zug (${lastSan}) herausgezogen. ${currentSideLabel} kann sie jetzt oft mit Tempo durch natürliche Leichtfigurenzüge (Sc3/Sf3/Lc4 bzw. ...Sc6/...Sf6) jagen.`
      );
    }

    // 2. Flank pawn push (a3/h3/a6/h6/g4/g5/b4/b5) while undeveloped
    const flankRegex = /^(a3|h3|a6|h6|g4|g5|b4|b5|a4|h4|a5|h5)$/;
    const moverDev = lastColor === 'w' ? whiteDev : blackDev;
    if (flankRegex.test(lastSan) && moverDev <= 2 && ply <= 14) {
      verdictBadge = 'Unmotivierter Randbauernzug';
      verdictTone = 'warn';
      strategicInsights.push(
        `Der Flügelzug ${lastSan} entwickelt keine Figur und kämpft nicht direkt um das Zentrum. ${currentSideLabel} sollte diesen Zeitgewinn nutzen, um das Zentrum zu besetzen oder die eigenen Leichtfiguren schnell ins Spiel zu bringen.`
      );
    }

    // 3. Repeated piece move in opening
    if (ply >= 4) {
      const prevSameSideSan = moveHistory[ply - 3];
      if (
        prevSameSideSan &&
        /^[NBRQ]/.test(lastSan) &&
        lastSan[0] === prevSameSideSan[0] &&
        !lastSan.includes('x')
      ) {
        verdictBadge = 'Mehrfacher Zug derselben Figur';
        verdictTone = 'warn';
        strategicInsights.push(
          `${lastSideLabel} bewegt bereits zum zweiten Mal hintereinander eine Figur desselben Typs (${prevSameSideSan} → ${lastSan}), obwohl noch andere Figuren auf der Grundreihe warten.`
        );
      }
    }

    // 4. King diagonal weakening (f3/f6/g4/g5)
    if (/^(f3|f6|g4|g5)$/.test(lastSan) && ply <= 14) {
      verdictBadge = 'Königsflügel geschwächt';
      verdictTone = 'danger';
      tacticalWarnings.push(
        `Achtung: ${lastSan} öffnet die Königsdiagonale (e1-h4 bzw. e8-h5). Prüfe immer sofort taktische Schachs oder Springer-Einschläge gegen den Königsflügel!`
      );
    }
  }

  // Korrigierte Struktur-Checks: board[6]=2. Reihe (d2/c2), board[5]=3. Reihe (d3/c3), board[4]=4. Reihe (d4), board[1]=7. Reihe (d7), board[2]=6. Reihe (d6)
  if (
    board[6][3]?.type === 'p' && board[6][3]?.color === 'w' &&
    board[5][3]?.type === 'b' && board[5][3]?.color === 'w'
  ) {
    tacticalWarnings.push(
      'Strukturelle Blockade bei Weiß: Der Läufer auf d3 steht vor dem ungezogenen d2-Bauern und sperrt dadurch den Damenläufer auf c1 ein.'
    );
  }
  if (
    board[1][3]?.type === 'p' && board[1][3]?.color === 'b' &&
    board[2][3]?.type === 'b' && board[2][3]?.color === 'b'
  ) {
    tacticalWarnings.push(
      'Strukturelle Blockade bei Schwarz: Der Läufer auf d6 steht vor dem ungezogenen d7-Bauern und blockiert den eigenen Läufer auf c8.'
    );
  }
  if (
    board[4][3]?.type === 'p' && board[4][3]?.color === 'w' &&
    board[6][2]?.type === 'p' && board[6][2]?.color === 'w' &&
    board[5][2]?.type === 'n' && board[5][2]?.color === 'w'
  ) {
    strategicInsights.push(
      'Hinweis für Weiß: Der Springer auf c3 blockiert den c2-Bauern – in d4-Stellungen fehlt dadurch oft der wichtige Hebel c2-c4.'
    );
  }

  // Center & Development balance
  if (whiteCenterPawns === 0 && blackCenterPawns >= 1) {
    strategicInsights.push(
      'Zentrumsvorteil für Schwarz: Schwarz kontrolliert das Zentrum mit Bauern, während Weiß noch keinen Bauern ins Zentrum gestellt hat.'
    );
  } else if (blackCenterPawns === 0 && whiteCenterPawns >= 1) {
    strategicInsights.push(
      'Zentrumsvorteil für Weiß: Weiß dominiert die Zentralfelder mit Bauern – Schwarz muss rasch mit ...d5 oder ...c5 Gegendruck erzeugen.'
    );
  } else if (whiteCenterPawns === 0 && blackCenterPawns === 0 && ply >= 3) {
    strategicInsights.push(
      'Offenes / unbesetztes Zentrum: Keine Seite hat bisher Bauern auf e4/d4/e5/d5 fixiert – idealer Moment, um das Zentrum selbst in Besitz zu nehmen!'
    );
  }

  const devDiff = whiteDev - blackDev;
  if (devDiff >= 2) {
    strategicInsights.push(
      `Entwicklungsvorsprung für Weiß (${whiteDev} vs. ${blackDev} entwickelte Leichtfiguren): Weiß sollte jetzt das Zentrum öffnen, solange Schwarz noch hinterherhinkt.`
    );
  } else if (devDiff <= -2) {
    strategicInsights.push(
      `Entwicklungsvorsprung für Schwarz (${blackDev} vs. ${whiteDev} entwickelte Leichtfiguren): Schwarz kann mit zentralen Bauernstößen die Initiative übernehmen.`
    );
  }

  // King safety check after ply 12
  const whiteKingOnStart = board[7][4]?.type === 'k' && board[7][4]?.color === 'w';
  const blackKingOnStart = board[0][4]?.type === 'k' && board[0][4]?.color === 'b';
  if (ply >= 12) {
    if (whiteKingOnStart && !blackKingOnStart) {
      tacticalWarnings.push(
        'Königssicherheit: Schwarz hat bereits rochiert, während der weiße König noch unrochiert auf e1 steht – Schwarz sollte die e- oder d-Linie öffnen!'
      );
    } else if (blackKingOnStart && !whiteKingOnStart) {
      tacticalWarnings.push(
        'Königssicherheit: Weiß ist rochiert, während der schwarze König noch in der Brettmitte auf e8 steht – Weiß sollte sofort das Zentrum aufreißen!'
      );
    }
  }

  // Engine evaluation check for tactical blunders
  if (engineResult) {
    if (engineResult.evalScore >= 1.35 && lastColor === 'b') {
      verdictBadge = 'Ungenauigkeit / Fehler von Schwarz';
      verdictTone = 'danger';
    } else if (engineResult.evalScore <= -1.35 && lastColor === 'w') {
      verdictBadge = 'Ungenauigkeit / Fehler von Weiß';
      verdictTone = 'danger';
    }
  }

  if (strategicInsights.length === 0) {
    strategicInsights.push(
      `Ausgeglichene freie Mittelspiel-/Eröffnungsstruktur (${whiteDev} weiße vs. ${blackDev} schwarze Leichtfiguren entwickelt). Achte auf harmonische Figurenentwicklung und rechtzeitige Rochade.`
    );
  }

  if (engineResult?.bestMove) {
    const engineLabel = engineResult.engineName || 'Stockfish';
    tacticalWarnings.unshift(
      `${engineLabel} (Tiefe ${engineResult.depth}) Empfehlung für ${currentSideLabel}: ${engineResult.bestMove.san} (Stellungsbewertung: ${
        engineResult.mateIn !== null
          ? `Matt in ${Math.abs(engineResult.mateIn)}`
          : `${engineResult.evalScore > 0 ? '+' : ''}${engineResult.evalScore.toFixed(1)}`
      }).`
    );
  }

  return {
    verdictBadge,
    verdictTone,
    strategicInsights,
    tacticalWarnings,
    pawnStructureSummary: `Zentrumsbauern aktiv: Weiß ${whiteCenterPawns} / Schwarz ${blackCenterPawns} • Entwickelte Leichtfiguren: Weiß ${whiteDev}/4, Schwarz ${blackDev}/4.`
  };
};
