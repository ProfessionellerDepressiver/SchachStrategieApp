export const EVAL_ESTIMATOR_DRILLS = [
  {
    "id": "est-1",
    "title": "Karlsbader Struktur – Ausgeglichenes Mittelspiel",
    "fen": "r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10",
    "answer": "eq",
    "trueEval": "+0.2",
    "explanation": "Typische ausgeglichene Karlsbader Struktur (+0.2): Beide Seiten haben normale Entwicklung und ihre klaren Pläne (Weiß b4-b5 / e4, Schwarz ...e5 oder ...b5)."
  },
  {
    "id": "est-2",
    "title": "Greek Gift Lxh7+ bereit zum Zünden",
    "fen": "r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPPN1PPP/R1BQ1RK1 w - - 0 9",
    "answer": "w_win",
    "trueEval": "+3.5",
    "explanation": "Klar gewonnen für Weiß (+3.5)! 1. Lxh7+! Kxh7 2. Sg5+ Kg8 3. Dh5 bricht die schwarze Königsstellung ohne Verteidiger auf f6 sofort durch."
  },
  {
    "id": "est-3",
    "title": "Doppeltürme auf der 7. Reihe („Blind Pigs“)",
    "fen": "1r4k1/1pR2pp1/p3p2p/8/8/4P3/PP3PPP/3R2K1 w - - 0 22",
    "answer": "w_win",
    "trueEval": "+2.8",
    "explanation": "Klar besser / gewonnen für Weiß (+2.8): Nach 1. Tdd7! droht Txf7 und Schwarz ist auf der 7. Reihe völlig gelähmt."
  },
  {
    "id": "est-4",
    "title": "Philidor-Verteidigung (Schwarz am Zug)",
    "fen": "4k3/r7/8/4K3/4P3/8/7R/8 b - - 0 1",
    "answer": "eq",
    "trueEval": "0.0",
    "explanation": "Theoretisches Remis (0.0) trotz Minusbauern! Mit 1... Ta6! hält Schwarz die 6. Reihe und wechselt nach e5 auf die 1. Reihe für Dauerschach."
  },
  {
    "id": "est-5",
    "title": "Schwarzer Oktopus-Springer auf d3",
    "fen": "r2q1rk1/pp3ppp/3pbn2/2b1p3/1nP5/2N1P3/PP1QBPPP/R1B2RK1 b - - 2 11",
    "answer": "b_edge",
    "trueEval": "-1.2",
    "explanation": "Leichter bis klarer Vorteil für Schwarz (-1.2): Nach 1... Sd3! lähmt der Springer das gesamte weiße Spiel und erzwingt Zugeständnisse."
  },
  {
    "id": "est-6",
    "title": "Lucena-Brücke (Weiß am Zug)",
    "fen": "4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1",
    "answer": "w_win",
    "trueEval": "+5.5",
    "explanation": "Technisch glatt gewonnen für Weiß (+5.5): 1. Tc4! baut die Lucena-Brücke und der e7-Bauer verwandelt sich unaufhaltsam."
  },
  {
    "id": "est-7",
    "title": "Ungleichfarbige Läufer – Dunkelfeldrige Festung",
    "fen": "6k1/pp3pp1/7p/4b3/2B1P3/1P1P2P1/P4P1P/6K1 b - - 0 30",
    "answer": "eq",
    "trueEval": "+0.3",
    "explanation": "Praktisches Remis (+0.3) trotz weißem Mehrbauern! Nach 1... Ld4! und ...Kf8-e7 entsteht eine unknackbare Blockade auf dunklen Feldern."
  },
  {
    "id": "est-8",
    "title": "Mehrqualität im aktiven Turm-gegen-Läufer-Endspiel",
    "fen": "6k1/pp3ppp/2b1p3/8/3P4/4P3/PP3PPP/2R3K1 w - - 0 28",
    "answer": "w_win",
    "trueEval": "+3.2",
    "explanation": "Klar gewonnen für Weiß (+3.2): Der Turm dominiert die offene c-Linie und die vielen offenen Bauernziele lassen Schwarz keine Festung."
  },
  {
    "id": "est-9",
    "title": "Najdorf 6. Le3 e5! – Dynamisches Gleichgewicht",
    "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq - 1 7",
    "answer": "eq",
    "trueEval": "+0.3",
    "explanation": "Dynamisch völlig ausgeglichen (+0.3): Weiß kontrolliert d5, aber Schwarz hat exzellentes Figurenspiel, offene Linien und volle Gegenchancen."
  },
  {
    "id": "est-10",
    "title": "Entfernter Freibauer für Schwarz im Bauernendspiel",
    "fen": "8/5pp1/6k1/8/1p6/6P1/5PK1/8 b - - 0 42",
    "answer": "b_win",
    "trueEval": "-5.0",
    "explanation": "Klar gewonnen für Schwarz (-5.0): Der entfernte b4-Freibauer lenkt den weißen König komplett ab, während der schwarze König am Königsflügel abräumt!"
  }
];
