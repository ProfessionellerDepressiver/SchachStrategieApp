/**
 * SCHNELL-DRILLS & SOLITAIRE CHESS
 * 1) BLUNDER_PREVENTER_DRILLS: 2-Optionen-Blitzdrill (Inspiration: Aimchess)
 *    Ein Zug ist solide/stark, der andere ist ein versteckter Patzer!
 * 2) SOLITAIRE_GAMES: "Guess the Move" Meisterpartien mit Punkte- & Performance-Elo-System.
 */

export const BLUNDER_PREVENTER_DRILLS = [
  {
    id: 'bp-1',
    title: 'Damenendspiel: Aktivität oder Bauern-Raub?',
    rating: '1550 Elo',
    side: 'white',
    fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
    optionA: { move: 'Qe8+', label: 'De8+' },
    optionB: { move: 'Kf2', label: 'Kf2' },
    safeOption: 'A',
    explanation:
      'De8+! erzwingt nach Kh7 De4+! den sofortigen Damentausch ins gewonnene Bauernendspiel. Kf2? ist ein Patzer, weil Schwarz mit ...Da2+! eindringt und a3 schlägt!'
  },
  {
    id: 'bp-2',
    title: 'Turmendspiel: Lucena-Technik',
    rating: '1600 Elo',
    side: 'white',
    fen: '4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1',
    optionA: { move: 'Kd7', label: 'Kd7' },
    optionB: { move: 'Rc4', label: 'Tc4' },
    safeOption: 'B',
    explanation:
      'Tc4! baut die berühmte Lucena-Brücke auf der 4. Reihe und gewinnt. Sofortiges Kd7? erlaubt Schwarz Dauerschach von hinten (Td2+ Kc6 Te2...) = Remis!'
  },
  {
    id: 'bp-3',
    title: 'Philidor-Verteidigung: Timing ist alles!',
    rating: '1600 Elo',
    side: 'black',
    fen: '4k3/R7/r7/4K3/4P3/8/8/8 b - - 0 1',
    optionA: { move: 'Rb6', label: 'Tb6' },
    optionB: { move: 'Ra1', label: 'Ta1' },
    safeOption: 'A',
    explanation:
      'Mit ...Tb6! hältst du die 6. Reihe und rettest Remis. Zu frühes ...Ta1? verliert sofort nach Kf6! (der weiße König versteckt sich vor dem Bauern)!'
  },
  {
    id: 'bp-4',
    title: 'Läufer gegen Springer: Struktur schützen',
    rating: '1550 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/7p/3n4/8/2B3P1/PP3P1P/6K1 w - - 0 28',
    optionA: { move: 'Kf1', label: 'Kf1' },
    optionB: { move: 'Bd4', label: 'Ld4' },
    safeOption: 'B',
    explanation:
      'Ld4! rettet deinen starken Läufer und greift a7 an. Nach Kf1? schlägt Schwarz ...Sxc3! bxc3 und ruiniert deine Bauernstruktur!'
  },
  {
    id: 'bp-5',
    title: 'Bauern-Durchbruch: Richtige Reihenfolge',
    rating: '1500 Elo',
    side: 'white',
    fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
    optionA: { move: 'b6', label: 'b6' },
    optionB: { move: 'a6', label: 'a6' },
    safeOption: 'A',
    explanation:
      'Nur der mittlere Bauer b6! gewinnt forciert. Zieht Weiß zuerst a6?, blockiert Schwarz mit ...b6! den gesamten Damenflügel – Remis!'
  },
  {
    id: 'bp-6',
    title: 'Patt-Rettung gegen die Dame',
    rating: '1600 Elo',
    side: 'black',
    fen: '8/8/8/8/Q7/4K3/2p5/1k6 b - - 0 1',
    optionA: { move: 'Kc1', label: 'Kc1' },
    optionB: { move: 'Kb2', label: 'Kb2' },
    safeOption: 'B',
    explanation:
      '...Kb2! deckt c2 und hält auf Schachs mit ...Ka1! die Patt-Festung. ...Kc1? blockiert den eigenen Bauern und verliert sofort nach Kd3!'
  },
  {
    id: 'bp-7',
    title: 'Ungleichfarbige Läufer: Blockade oder Bauern-Raub?',
    rating: '1550 Elo',
    side: 'black',
    fen: '6k1/pp3pp1/7p/4b3/2B1P3/3P2P1/PP3P1P/6K1 b - - 0 30',
    optionA: { move: 'Bxb2', label: 'Lxb2' },
    optionB: { move: 'Bd4', label: 'Ld4' },
    safeOption: 'B',
    explanation:
      '...Ld4! errichtet die unknackbare Blockade auf dunklen Feldern. Gieriges ...Lxb2? verlässt das Zentrum und verliert gegen d4-d5!'
  },
  {
    id: 'bp-8',
    title: 'Flügelangriff abwehren: Konter oder Abwarten?',
    rating: '1600 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP1P1/2N1BP2/PPPQ3P/2KR1B1R b - - 0 11',
    optionA: { move: 'd5', label: 'd5' },
    optionB: { move: 'h6', label: 'h6' },
    safeOption: 'A',
    explanation:
      '...d5! kontert sofort im Zentrum und stoppt den weißen Angriff. ...h6? gibt Weiß nur einen Angriffshaken für h4-h5!'
  }
];

export const SOLITAIRE_GAMES = [
  {
    id: 'sol-capablanca-tartakower',
    title: 'Capablanca vs. Tartakower (New York 1924)',
    subtitle: 'Das berühmteste Turmendspiel der Welt – finde Capablancas Königsmarsch!',
    side: 'white',
    startFen: '5k2/p1p4R/1pr5/3p1pP1/P2P1P2/2P2K2/8/8 w - - 0 35',
    moves: [
      'Kg3', 'Rxc3+', 'Kh4', 'Rf3', 'g6', 'Rxf4+', 'Kg5', 'Re4', 'Kf6', 'Kg8',
      'Rg7+', 'Kh8', 'Rxc7', 'Re8', 'Kxf5', 'Re4', 'Kf6', 'Rf4+', 'Ke5', 'Rg4'
    ],
    notes: {
      0: 'Capablanca opfert c3 für den unaufhaltsamen Königsmarsch nach g5-f6!',
      4: 'g6! droht Matt auf h8 und räumt f6 für den König frei.',
      8: 'Kf6! – König und Turm arbeiten jetzt perfekt zusammen.'
    }
  },
  {
    id: 'sol-rubinstein-salwe',
    title: 'Rubinstein vs. Salwe (Lodz 1908)',
    subtitle: 'Strategische Dominanz über das schwache Feld c5',
    side: 'white',
    startFen: 'r1b2rk1/p3bppp/2p2n2/1q1p4/N7/4B1P1/PP2PPBP/R2Q1RK1 w - - 6 13',
    moves: [
      'Rc1', 'Bg4', 'f3', 'Be6', 'Bc5', 'Rfe8', 'Rf2', 'Nd7', 'Bxe7', 'Rxe7',
      'Qd4', 'Ree8', 'Bf1', 'Rec8', 'e3', 'Qb7', 'Nc5', 'Nxc5', 'Rxc5'
    ],
    notes: {
      0: 'Tc1! besetzt die halboffene c-Linie gegen die Schwäche c6.',
      4: 'Lc5! tauscht den einzigen Verteidiger der dunklen Felder ab.',
      16: 'Sc5! pflanzt den Springer unvertreibbar auf den Vorposten.'
    }
  },
  {
    id: 'sol-botwinnik-capablanca',
    title: 'Botwinnik vs. Capablanca (AVRO 1938)',
    subtitle: 'Historisches Läuferopfer La3!! & Freibauer e7',
    side: 'white',
    startFen: '1n2r1k1/p4ppp/1p2p3/3pP3/q4P2/2PB2N1/P1Q3PP/4R1K1 w - - 0 24',
    moves: [
      'Qxa4', 'Re7', 'f5', 'exf5', 'Nxf5', 'Rc7', 'Qg4', 'g6', 'Nd6'
    ],
    notes: {
      0: 'Die schwarze Dame hängt – und danach startet der vernichtende Königsangriff f5!.',
      2: 'f5! reißt die f-Linie gegen den schwarzen König auf.'
    }
  }
];
