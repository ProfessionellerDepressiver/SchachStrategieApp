/**
 * 15 VERIFIZIERTE ENDSPIEL-SPARRING-AUFGABEN (Live gegen Stockfish ausspielen)
 * Jede Stellung hat ein klares Ziel ('win' oder 'draw'), eine Ziel-Bewertung
 * für den Blunder-Wächter und einen kompakten Technik-Tipp.
 */

export const SPARRING_ENDGAMES = [
  // --- GEWINN-ENDSPIELE (Technik & Verwertung) ---
  {
    id: 'sp-lucena',
    group: 'Pflicht-Gewinne',
    title: 'Die Lucena-Brücke (Turmendspiel)',
    difficulty: '1500–1900 Elo',
    goalType: 'win',
    targetMoves: 12,
    side: 'white',
    fen: '4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1',
    hintMove: 'Rc4',
    blunderThreshold: 2.0,
    concept:
      'Stelle den Turm zuerst auf die 4. Reihe (Tc4! = Brückenbau), laufe dann mit dem König über d7-e6-d6-e5 heraus und blockiere das letzte Schach mit Te4!.',
    goalText: 'Spiele gegen Stockfish auf Gewinn (Dame umwandeln / Matt).'
  },
  {
    id: 'sp-key-squares',
    group: 'Pflicht-Gewinne',
    title: 'Schlüsselfelder & Opposition (Bauernendspiel)',
    difficulty: '1500–1750 Elo',
    goalType: 'win',
    targetMoves: 10,
    side: 'white',
    fen: '4k3/8/8/8/4P3/4K3/8/8 w - - 0 1',
    hintMove: 'Kd4',
    blunderThreshold: 1.8,
    concept:
      'Bringe deinen König IMMER vor deinen eigenen Bauern (Kd4! oder Kf4!), um die Schlüsselfelder d6/e6/f6 zu erobern. Ziehe nicht zu früh e5?!',
    goalText: 'Gewinne das Bauernendspiel gegen Stockfish.'
  },
  {
    id: 'sp-outside-passer',
    group: 'Pflicht-Gewinne',
    title: 'Entfernter Freibauer & Quadratregel',
    difficulty: '1500–1800 Elo',
    goalType: 'win',
    targetMoves: 8,
    side: 'white',
    fen: '8/5ppk/7p/1P6/8/5PP1/6KP/8 w - - 0 36',
    hintMove: 'b6',
    blunderThreshold: 2.5,
    concept:
      'Der schwarze König steht außerhalb des Quadrats von b6! Schiebe b6-b7-b8=D sofort durch, ohne am Königsflügel Zeit zu verlieren.',
    goalText: 'Verwandle den Freibauern gegen Stockfish.'
  },
  {
    id: 'sp-3vs3-breakthrough',
    group: 'Pflicht-Gewinne',
    title: '3-gegen-3 Bauern-Durchbruch (b6!)',
    difficulty: '1500–1850 Elo',
    goalType: 'win',
    targetMoves: 8,
    side: 'white',
    fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
    hintMove: 'b6',
    blunderThreshold: 2.5,
    concept:
      'Opfere zuerst den mittleren Bauern (b6!). Auf cxb6 folgt a6! (räumt c6-c8 frei), auf axb6 folgt c6! (räumt a6-a8 frei).',
    goalText: 'Erzwinge die Damenumwandlung gegen Stockfish.'
  },
  {
    id: 'sp-saavedra',
    group: 'Pflicht-Gewinne',
    title: 'Die echte Saavedra-Studie (1895)',
    difficulty: '1750–2100 Elo',
    goalType: 'win',
    targetMoves: 10,
    side: 'white',
    fen: '8/8/1KP5/3r4/8/8/8/k7 w - - 0 1',
    hintMove: 'c7',
    blunderThreshold: 2.0,
    concept:
      'Ziehe 1. c7!, laufe im Zickzack (Kb5-b4-b3-c2) auf den Turm zu und wähle im 6. Zug die Unterverwandlung c8=T! (c8=D?? ist Patt nach Tc4+!).',
    goalText: 'Gewinne gegen Stockfish (Achtung: Patt-Falle vermeiden!).'
  },
  {
    id: 'sp-queen-trade-win',
    group: 'Praxis-Verwertung',
    title: 'Damentausch erzwingen & Bauernendspiel gewinnen',
    difficulty: '1550–1900 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
    hintMove: 'Qe8+',
    blunderThreshold: 2.0,
    concept:
      'Mit De8+! Kh7 De4+! zwingst du den Damentausch ins gewonnene Bauernendspiel. Danach König über f2-e3-d4 ins Zentrum!',
    goalText: 'Wickle ab und gewinne das Endspiel gegen Stockfish.'
  },
  {
    id: 'sp-rook-to-pawn',
    group: 'Praxis-Verwertung',
    title: 'Turmendspiel mit zentralem Mehrbauern verwerten',
    difficulty: '1550–1900 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: '4r1k1/pp3ppp/8/2p1P3/8/2P2P2/PP2K1PP/4R3 w - - 0 28',
    hintMove: 'Rd1',
    blunderThreshold: 1.8,
    concept:
      'Übernehme mit Td1! die offene d-Linie, dringe auf d7 ein und tausche die Türme ab – oder marschiere mit deinem König nach e4.',
    goalText: 'Verwerte den Mehrbauern sauber gegen Stockfish.'
  },
  {
    id: 'sp-two-weaknesses',
    group: 'Praxis-Verwertung',
    title: 'Shereshevsky: „Nicht eilen“ & Königszentralisierung',
    difficulty: '1550–1850 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: '2r3k1/pp3ppp/2p5/8/8/2P1P1P1/PP3P1P/2R3K1 w - - 0 25',
    hintMove: 'Kf1',
    blunderThreshold: 1.8,
    concept:
      'Schiebe nicht vorschnell Bauern vor! Bringe zuerst den König über f1-e2-d3 ins Zentrum und besetze mit Td1 die offene Linie.',
    goalText: 'Verwerte die 4-gegen-3-Mehrheit gegen Stockfish.'
  },
  {
    id: 'sp-rook-7th-rank',
    group: 'Praxis-Verwertung',
    title: 'Turm auf der 7. Reihe + Königsmarsch',
    difficulty: '1600–1950 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: '3r2k1/p4ppp/8/8/8/2P2P2/P4P1P/1R4K1 w - - 0 26',
    hintMove: 'Rb7',
    blunderThreshold: 1.8,
    concept:
      'Besetze sofort mit Tb7! die 7. Reihe, fessle den schwarzen Turm an a7 und marschiere mit deinem König ins Zentrum.',
    goalText: 'Dominiere auf der 7. Reihe und gewinne gegen Stockfish.'
  },
  {
    id: 'sp-exchange-up',
    group: 'Praxis-Verwertung',
    title: 'Mehrqualität verwerten (Turm vs. Springer)',
    difficulty: '1550–1900 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: '6k1/pp3pp1/2n1p2p/8/2P5/4P1P1/PP3P1P/3R2K1 w - - 0 26',
    hintMove: 'Rd7',
    blunderThreshold: 1.8,
    concept:
      'Dringe mit Td7! sofort auf die 7. Reihe ein, nimm dem Springer alle zentralen Felder und aktiviere deinen König.',
    goalText: 'Verwerte die Mehrqualität gegen Stockfish.'
  },

  // --- REMIS-FESTUNGEN & VERTEIDIGUNG (Überleben gegen Stockfish) ---
  {
    id: 'sp-philidor',
    group: 'Remis-Rettung',
    title: 'Die Philidor-Verteidigung (Turmendspiel)',
    difficulty: '1500–1950 Elo',
    goalType: 'draw',
    targetMoves: 10,
    side: 'black',
    fen: '4k3/r7/8/4K3/4P3/8/7R/8 b - - 0 1',
    hintMove: 'Ra6',
    blunderThreshold: 1.8,
    concept:
      'Halte deinen Turm auf der 6. Reihe (...Ta6!), bis Weiß e5 zieht! Erst NACH e5 gehst du auf die 1. Reihe (...Tc1!) für Dauerschach von hinten.',
    goalText: 'Halte 10 Züge lang gegen Stockfish Remis (Eval nahe 0.0)!'
  },
  {
    id: 'sp-queen-vs-c2',
    group: 'Remis-Rettung',
    title: 'Patt-Festung: König + c2-Bauer gegen Dame',
    difficulty: '1500–1900 Elo',
    goalType: 'draw',
    targetMoves: 10,
    side: 'black',
    fen: '8/8/8/8/2Q5/4K3/2p5/1k6 b - - 0 1',
    hintMove: 'Kb2',
    blunderThreshold: 2.0,
    concept:
      'Decke c2 mit ...Kb2! und weiche auf Schachs IMMER in die Ecke (...Ka1!) aus – niemals nach c1! Schlägt Weiß auf c2, bist du Patt.',
    goalText: 'Rette das Remis trotz einer ganzen Dame weniger!'
  },
  {
    id: 'sp-opp-bishops',
    group: 'Remis-Rettung',
    title: 'Ungleichfarbige Läufer: 2 Bauern weniger halten',
    difficulty: '1500–1850 Elo',
    goalType: 'draw',
    targetMoves: 10,
    side: 'black',
    fen: '6k1/pp3pp1/7p/4b3/2B1P3/1P1P2P1/P4P1P/6K1 b - - 0 30',
    hintMove: 'Bd4',
    blunderThreshold: 1.8,
    concept:
      'Stelle deinen Läufer auf d4 und bringe deinen König nach d6 – auf den dunklen Feldern kann der weißfeldrige Läufer dich niemals vertreiben!',
    goalText: 'Errichte die dunkelfeldrige Blockade und halte Remis.'
  },
  {
    id: 'sp-wrong-rook-pawn',
    group: 'Remis-Rettung',
    title: 'Falscher Randbauer + Läufer: Ecke h8 erreichen',
    difficulty: '1500–1750 Elo',
    goalType: 'draw',
    targetMoves: 8,
    side: 'black',
    fen: '6k1/8/7P/6K1/8/8/8/5B2 b - - 0 1',
    hintMove: 'Kh8',
    blunderThreshold: 2.0,
    concept:
      'Der Läufer f1 ist weißfeldrig, aber h8 ist schwarzfeldrig! Gehe sofort nach ...Kh8! und pendle zwischen g8 und h8 – unknackbares Remis.',
    goalText: 'Erreiche die Ecke h8 und halte Remis gegen Stockfish.'
  },
  {
    id: 'sp-vancura',
    group: 'Remis-Rettung',
    title: 'Die Vančura-Verteidigung (Turm gegen a6-Bauer)',
    difficulty: '1700–2100 Elo',
    goalType: 'draw',
    targetMoves: 10,
    side: 'black',
    fen: '8/6k1/P7/8/8/2r5/8/R5K1 b - - 0 1',
    hintMove: 'Rc6',
    blunderThreshold: 1.8,
    concept:
      'Greife a6 mit ...Tc6! von der Seite an. Sobald Weiß a7 zieht, gibst du von der Seite und hinten Schachs – Weiß findet kein Schutzschild!',
    goalText: 'Halte die Vančura-Festung 10 Züge gegen Stockfish.'
  }
,
  // --- ADVANTAGE CAPITALIZATION (Mittelspiel-Vorteil sauber verwerten) ---
  {
    id: 'sp-adv-extra-exchange',
    group: 'Mittelspiel-Verwertung',
    title: 'Mehrqualität im Mittelspiel sauber verwerten (+2)',
    difficulty: '1550–1900 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: 'r2q2k1/ppp1bppp/2n1pn2/8/3P4/2PB1N2/PP3PPP/R2QR1K1 w - - 0 15',
    hintMove: 'Ne5',
    blunderThreshold: 2.0,
    concept:
      'Du hast eine ganze Qualität mehr (2 Türme gegen 1 Turm + Springer). Öffne Linien für deine Türme, tausche Damen ab und verwerte deinen Vorteil ohne Risiko!',
    goalText: 'Verwerte die Mehrqualität sauber gegen Stockfish.'
  },
  {
    id: 'sp-adv-extra-piece',
    group: 'Mittelspiel-Verwertung',
    title: 'Mehrfigur im Mittelspiel: Damen tauschen & Technik zeigen (+3)',
    difficulty: '1500–1800 Elo',
    goalType: 'win',
    targetMoves: 12,
    side: 'white',
    fen: 'r2q1rk1/pp2bppp/2n1p3/3p4/3P4/2NB1N2/PPP2PPP/R2Q1RK1 w - - 0 12',
    hintMove: 'Re1',
    blunderThreshold: 2.2,
    concept:
      'Du hast eine ganze Leichtfigur mehr! Deine einzige Aufgabe: Keine Gegentaktik zulassen, Figuren und Damen abtauschen und sicher gewinnen.',
    goalText: 'Bringe die Mehrfigur ohne Patzer zum Sieg!'
  },
  {
    id: 'sp-adv-passed-d-pawn',
    group: 'Mittelspiel-Verwertung',
    title: 'Starker Freibauer im Mittelspiel (dxe7!)',
    difficulty: '1600–1950 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: '2r2rk1/pp2bppp/3Pp3/8/8/2N1B3/PP3PPP/2RR2K1 w - - 0 20',
    hintMove: 'dxe7',
    blunderThreshold: 2.0,
    concept:
      'Dein Freibauer auf d6 spaltet das schwarze Lager! Gewinne sofort Material mit dxe7! und dominiere die 7. Reihe.',
    goalText: 'Verwerte den entscheidenden Freibauern gegen Stockfish.'
  },
  {
    id: 'sp-adv-kingside-attack',
    group: 'Mittelspiel-Verwertung',
    title: 'Gewonnener Greek-Gift-Angriff nach Lxh7+ zu Ende führen',
    difficulty: '1550–1900 Elo',
    goalType: 'win',
    targetMoves: 10,
    side: 'white',
    fen: 'r1bqr1k1/pppn1pp1/4p3/3pP1NQ/1b1P4/2P5/PP3PPP/R1B2RK1 w - - 4 12',
    hintMove: 'Qxf7+',
    blunderThreshold: 2.5,
    concept:
      'Nach Lxh7+ Kxh7 Sg5+ Kg8 Dh5 Te8 ist der schwarze König komplett schutzlos! Spiele jetzt Dxf7+! Kh8 Dh5+ Kg8 Dh7+ und führe den Mattangriff sauber zu Ende.',
    goalText: 'Führe den Mattangriff gegen Stockfish zum Sieg.'
  }
,
  // --- NEUE SPARRING-STELLUNGEN v4.0 (inkl. Schwarz-Perspektive, Triangulation, Springer) ---
  {
    id: 'sp-triangulation',
    group: 'Pflicht-Gewinne',
    title: 'Triangulation (Dreiecksmanöver & Zugzwang)',
    difficulty: '1650–2000 Elo',
    goalType: 'win',
    targetMoves: 10,
    side: 'white',
    fen: '3k4/8/2p1K3/2P5/3P4/8/8/8 w - - 0 1',
    hintMove: 'Kd6',
    blunderThreshold: 2.0,
    concept:
      'Dränge den schwarzen König mit Kd6! oder einem Dreiecksmanöver (Kf5-e5-d6) aus der Verteidigung von c6 und erobere den Bauern im Zugzwang!',
    goalText: 'Gewinne durch Königszugzwang gegen Stockfish.'
  },
  {
    id: 'sp-black-outside-passer',
    group: 'Pflicht-Gewinne',
    title: 'Schwarz am Zug: Entfernter Freibauer (Quadratregel)',
    difficulty: '1500–1800 Elo',
    goalType: 'win',
    targetMoves: 8,
    side: 'black',
    fen: '8/5pp1/6k1/8/1p6/5PP1/6KP/8 b - - 0 36',
    hintMove: 'b3',
    blunderThreshold: 2.5,
    concept:
      'Der weiße König steht auf g2 weit außerhalb des Quadrats von b3! Schiebe ...b3-b2-b1=D sofort durch.',
    goalText: 'Verwandle deinen Freibauern als Schwarz!'
  },
  {
    id: 'sp-black-lucena',
    group: 'Pflicht-Gewinne',
    title: 'Schwarz am Zug: Lucena-Brücke gespiegelt',
    difficulty: '1550–1950 Elo',
    goalType: 'win',
    targetMoves: 12,
    side: 'black',
    fen: '2r5/R7/8/8/8/8/4p1K1/4k3 b - - 0 1',
    hintMove: 'Rc5',
    blunderThreshold: 2.0,
    concept:
      'Baue die Brücke auf deiner 4. Reihe (5. Reihe: ...Tc5!), laufe mit dem König über d2-e3-d3-e4 heraus und blockiere das Schach mit ...Te5!.',
    goalText: 'Gewinne die gespiegelte Lucena-Stellung als Schwarz.'
  },
  {
    id: 'sp-knight-endgame-win',
    group: 'Praxis-Verwertung',
    title: 'Springer-Endspiel: Entfernter Freibauer + Aktivität',
    difficulty: '1600–1950 Elo',
    goalType: 'win',
    targetMoves: 12,
    side: 'white',
    fen: '8/5ppk/7p/1P6/3N4/5PP1/4n1KP/8 w - - 0 38',
    hintMove: 'Nxe2',
    blunderThreshold: 2.2,
    concept:
      'Nach Sxe2! entsteht sofort ein elementar gewonnenes Bauernendspiel, weil Schwarz außerhalb des Quadrats von b6 steht!',
    goalText: 'Wickle ins gewonnene Bauernendspiel ab.'
  },
  {
    id: 'sp-black-rook-7th',
    group: 'Praxis-Verwertung',
    title: 'Schwarz am Zug: Turm auf die 2. Reihe & Mehrbauer verwerten',
    difficulty: '1550–1900 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'black',
    fen: '4r1k1/pp3ppp/8/2p5/4p3/2P2P2/PP2K1PP/4R3 b - - 0 28',
    hintMove: 'exf3+',
    blunderThreshold: 2.0,
    concept:
      'Schlage mit ...exf3+! mit Schach, gewinne einen weiteren Bauern oder tausche Türme ins klar gewonnene Bauernendspiel.',
    goalText: 'Verwerte deinen Vorteil als Schwarz gegen Stockfish.'
  },
  {
    id: 'sp-queen-passer-win',
    group: 'Praxis-Verwertung',
    title: 'Damenendspiel: Freibauer mit der Dame begleiten',
    difficulty: '1650–2000 Elo',
    goalType: 'win',
    targetMoves: 12,
    side: 'white',
    fen: '6k1/4qpp1/7p/3P4/3Q4/7P/5PP1/6K1 w - - 0 34',
    hintMove: 'd6',
    blunderThreshold: 2.5,
    concept:
      'Zentralisiere deine Dame und schiebe den Freibauern entschlossen vor (d6!), während das Luftloch h3 deinen König vor Grundreihenmatt schützt – weiche Dauerschachs aktiv mit Gegenschach oder Damentausch aus!',
    goalText: 'Verwerte den d-Freibauern im Damenendspiel gegen Stockfish.'
  },
  {
    id: 'sp-exchange-down-fortress',
    group: 'Remis-Rettung',
    title: 'Minusqualität halten: Läufer-Festung auf dunklen Feldern',
    difficulty: '1650–2000 Elo',
    goalType: 'draw',
    targetMoves: 10,
    side: 'black',
    fen: '6k1/5pp1/4b2p/8/8/5PP1/4R1KP/8 b - - 0 35',
    hintMove: 'Kf8',
    blunderThreshold: 1.8,
    concept:
      'Alle Bauern stehen auf demselben Flügel! Halte deinen König nah bei den Bauern (...Kf8-e7), stelle die Bauern nicht auf die Farbe des Gegners und tausche möglichst viele Bauern ab.',
    goalText: 'Halte 10 Züge Remis trotz Minusqualität.'
  },
  {
    id: 'sp-black-adv-piece',
    group: 'Mittelspiel-Verwertung',
    title: 'Schwarz am Zug: Mehrfigur im Mittelspiel sicher verwerten (+3)',
    difficulty: '1500–1850 Elo',
    goalType: 'win',
    targetMoves: 12,
    side: 'black',
    fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/4PN2/PP3PPP/R1BQKB1R b KQ - 0 10',
    hintMove: 'Ne4',
    blunderThreshold: 2.2,
    concept:
      'Du hast eine ganze Leichtfigur mehr! Konsolidiere dein Zentrum, vermeide unnötige Risiken und tausche Figuren ab.',
    goalText: 'Verwerte die Mehrfigur als Schwarz gegen Stockfish.'
  },
  {
    id: 'sp-adv-queenside-majority',
    group: 'Mittelspiel-Verwertung',
    title: 'Freibauer + Damenflügel-Mehrheit verwerten',
    difficulty: '1600–1950 Elo',
    goalType: 'win',
    targetMoves: 14,
    side: 'white',
    fen: '2r2rk1/4bppp/p2qp3/1p1p4/1P6/P3BN2/2Q2PPP/2RR2K1 w - - 0 22',
    hintMove: 'Qxc8',
    blunderThreshold: 2.0,
    concept:
      'Mit Dxc8! Txc8 Txc8+ Lf8 Lc5! eroberst du die 8. Reihe und fesselst den schwarzen Läufer entscheidend!',
    goalText: 'Wickle in die gewonnene Taktik ab und gewinne.'
  },
  {
    "id": "sp-struct-carlsbad",
    "group": "Struktur-Sparring",
    "title": "Karlsbader Minderheitsangriff ausspielen",
    "difficulty": "1600–2000 Elo",
    "goalType": "win",
    "targetMoves": 14,
    "side": "white",
    "fen": "r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10",
    "hintMove": "Rb1",
    "blunderThreshold": 1.8,
    "concept": "Bereite mit Tb1 und b4-b5 den klassischen Minderheitsangriff gegen c6 vor und nutze die entstandenen Schwächen am Damenflügel.",
    "goalText": "Spiele den Karlsbader Plan 14 Züge sauber gegen Stockfish aus!"
  },
  {
    "id": "sp-struct-iqp-white",
    "group": "Struktur-Sparring",
    "title": "Isolani (IQP) aktiv angreifen",
    "difficulty": "1600–2000 Elo",
    "goalType": "win",
    "targetMoves": 14,
    "side": "white",
    "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP2QPPP/R1BR2K1 w - - 2 11",
    "hintMove": "Bg5",
    "blunderThreshold": 1.8,
    "concept": "Behalte die Figuren auf dem Brett, aktiviere Lg5/Se5 und starte mit Lc2 + Dd3 Druck auf den schwarzen König oder den Stoß d4-d5!",
    "goalText": "Nutze die Dynamik des Isolanis gegen Stockfish!"
  },
  {
    "id": "sp-struct-iqp-black",
    "group": "Struktur-Sparring",
    "title": "Gegen den Isolani blockieren & abtauschen",
    "difficulty": "1600–2000 Elo",
    "goalType": "draw",
    "targetMoves": 14,
    "side": "black",
    "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP2QPPP/R1BR2K1 b - - 2 11",
    "hintMove": "Nb4",
    "blunderThreshold": 1.8,
    "concept": "Kontrolliere d5, tausche aktive weiße Angreifer (wie den Ld3 via ...Sb4!) ab und verwandle d4 im Endspiel in eine Beute.",
    "goalText": "Neutralisiere den Isolani und übernimm im Endspiel!"
  },
  {
    "id": "sp-struct-french",
    "group": "Struktur-Sparring",
    "title": "Französische Bauernkette an der Basis sprengen",
    "difficulty": "1600–1950 Elo",
    "goalType": "draw",
    "targetMoves": 14,
    "side": "black",
    "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 1 4",
    "hintMove": "Nc6",
    "blunderThreshold": 1.8,
    "concept": "Häufe maximalen Druck auf die Basis d4 an (...Sc6, ...Db6, ...Sh6-f5) und tausche später deinen weißfeldrigen Läufer ab.",
    "goalText": "Halte volles Gegenspiel gegen die weiße Bauernkette!"
  },
  {
    "id": "sp-struct-najdorf",
    "group": "Struktur-Sparring",
    "title": "Najdorf 6... e5! – Dynamisches Gegenspiel",
    "difficulty": "1650–2050 Elo",
    "goalType": "draw",
    "targetMoves": 14,
    "side": "black",
    "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq - 1 7",
    "hintMove": "Be6",
    "blunderThreshold": 1.8,
    "concept": "Entwickle schnell mit ...Le6, ...Le7, ...0-0 und bereite aktives Spiel auf der c-Linie (...Tc8) und ...d6-d5 oder ...b5 vor.",
    "goalText": "Meistere die Najdorf-Struktur 14 Züge lang gegen Stockfish!"
  },
  {
    "id": "sp-struct-maroczy",
    "group": "Struktur-Sparring",
    "title": "Maróczy-Bind: Raumvorteil nutzen",
    "difficulty": "1650–2000 Elo",
    "goalType": "win",
    "targetMoves": 14,
    "side": "white",
    "fen": "r1bq1rk1/pp1nppbp/3p1np1/8/2P1P3/2N1B3/PP2BPPP/R2Q1RK1 w - - 2 9",
    "hintMove": "Qd2",
    "blunderThreshold": 1.8,
    "concept": "Halte ...b5 und ...d5 mit f3, Dd2, Tad1, b3 unter Kontrolle und erdrücke Schwarz langsam durch deinen Raumvorteil.",
    "goalText": "Schnüre Stockfish im Maróczy-Bind strategisch ein!"
  },
  {
    "id": "sp-struct-kid",
    "group": "Struktur-Sparring",
    "title": "Königsindischer Königssturm (...f5-f4!)",
    "difficulty": "1700–2100 Elo",
    "goalType": "draw",
    "targetMoves": 14,
    "side": "black",
    "fen": "r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1 b - - 2 9",
    "hintMove": "Nd7",
    "blunderThreshold": 1.8,
    "concept": "Räume mit ...Sd7 (oder ...Se8) die f-Linie frei, um sofort mit ...f5-f4 und ...g5-g4 deinen berühmten Königsangriff zu starten!",
    "goalText": "Entfache den Königsindischen Gegenangriff gegen Stockfish!"
  },
  {
    "id": "sp-struct-hanging",
    "group": "Struktur-Sparring",
    "title": "Hängende Bauern (c4 + d4) dynamisch führen",
    "difficulty": "1700–2050 Elo",
    "goalType": "win",
    "targetMoves": 14,
    "side": "white",
    "fen": "r2q1rk1/pb1nbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 0 10",
    "hintMove": "b3",
    "blunderThreshold": 1.8,
    "concept": "Entwickle harmonisch (b3, Lb2, Tc1, Dd3) und halte sowohl d4-d5! als auch c4-c5! als tödliche Durchbrüche in der Hinterhand.",
    "goalText": "Führe die hängenden Bauern dynamisch gegen Stockfish!"
  }
];
