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
    fen: '4k3/8/r7/4K3/4P3/8/8/R7 b - - 0 1',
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
    fen: '8/8/8/8/2Q5/4K3/2p5/1k6 b - - 0 1',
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
    fen: '6k1/pp3pp1/7p/4b3/2B1P3/1P1P2P1/P4P1P/6K1 b - - 0 30',
    optionA: { move: 'Bd4', label: 'Ld4' },
    optionB: { move: 'Bc3', label: 'Lc3' },
    safeOption: 'A',
    explanation:
      'Ld4! besetzt das ideale Blockadefeld auf dunklen Feldern und sichert die Festung. Lc3? steht abseits und überlässt Weiß das Zentrum!'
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
,
  {
    id: 'bp-9',
    title: 'Französisch: Welcher Gegenstoß ist richtig?',
    rating: '1500 Elo',
    side: 'black',
    fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
    optionA: { move: 'c5', label: 'c5' },
    optionB: { move: 'f6', label: 'f6' },
    safeOption: 'A',
    explanation:
      '3... c5! greift die Basis d4 der Bauernkette an. 3... f6? schwächt deinen unrochierten König gefährlich!'
  },
  {
    id: 'bp-10',
    title: 'Greek Gift: Sofort opfern oder vorbereiten?',
    rating: '1600 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPPN1PPP/R1BQ1RK1 w - - 0 9',
    optionA: { move: 'Qe2', label: 'De2' },
    optionB: { move: 'Bxh7+', label: 'Lxh7+' },
    safeOption: 'B',
    explanation:
      'Lxh7+! Kxh7 Sg5+ Kg8 Dh5! gewinnt forciert. De2? lässt Schwarz mit ...Te8 und ...Sf8 entkommen!'
  },
  {
    id: 'bp-11',
    title: 'Läuferpaar im Endspiel: Gieriger Bauernraub oder Kontrolle?',
    rating: '1650 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/2n1b2p/8/8/2B1B1P1/PP3P1P/6K1 w - - 0 27',
    optionA: { move: 'Bxa7', label: 'Lxa7' },
    optionB: { move: 'a3', label: 'a3' },
    safeOption: 'B',
    explanation:
      'a3! behält das starke Läuferpaar und nimmt dem Springer Felder. Gieriges Lxa7?? verliert nach ...Sxa7 einfach eine ganze Figur!'
  },
  {
    id: 'bp-12',
    title: 'Spanier Prophylaxe: ...b5 stoppen oder ignorieren?',
    rating: '1550 Elo',
    side: 'white',
    fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 2 8',
    optionA: { move: 'a4', label: 'a4' },
    optionB: { move: 'Na3', label: 'Sa3' },
    safeOption: 'A',
    explanation:
      'a4! erstickt ...b5 im Keim. Sa3? stellt den Springer ins Abseits und erlaubt sofortiges ...b5!'
  },
  {
    id: 'bp-13',
    title: 'Entwicklungsvorsprung: Öffnen oder abwarten?',
    rating: '1500 Elo',
    side: 'white',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5',
    optionA: { move: 'a3', label: 'a3' },
    optionB: { move: 'd4', label: 'd4' },
    safeOption: 'B',
    explanation:
      'd4! öffnet sofort das Zentrum gegen den unrochierten König. a3? schenkt Schwarz die Rochade!'
  },
  {
    id: 'bp-14',
    title: 'Karlsbader Struktur: Minderheitsangriff oder Springer-Tausch?',
    rating: '1600 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10',
    optionA: { move: 'Rb1', label: 'Tb1' },
    optionB: { move: 'Ne5', label: 'Se5' },
    safeOption: 'A',
    explanation:
      'Tb1! startet den Minderheitsangriff (b4-b5). Se5? Sxe5 dxe5 Lxe5 verliert deinen starken Läufer d3!'
  },
  {
    id: 'bp-15',
    title: 'Abtausch-Falle im Springerendspiel',
    rating: '1650 Elo',
    side: 'white',
    fen: '6k1/5pp1/4p2p/3nP3/3N1P2/6P1/6KP/8 w - - 0 35',
    optionA: { move: 'Nxe6', label: 'Sxe6' },
    optionB: { move: 'Kf3', label: 'Kf3' },
    safeOption: 'B',
    explanation:
      'Kf3! aktiviert den König nach e4 und gewinnt. Sxe6? fxe6 schenkt Schwarz ein blockiertes Remis-Bauernendspiel!'
  },
  {
    id: 'bp-16',
    title: 'Gelfands Squeeze: Ruhe oder verfrühtes b4?',
    rating: '1700 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1pbp/3p1np1/2pPp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 2 10',
    optionA: { move: 'Ne1', label: 'Se1' },
    optionB: { move: 'b4', label: 'b4' },
    safeOption: 'A',
    explanation:
      'Se1-d3! perfektioniert deine Figuren. b4? cxb4! schenkt dem schwarzen Springer sofort das Traumfeld c5!'
  },
  {
    id: 'bp-17',
    title: 'Saavedra-Studie: Erster Schlüsselzug',
    rating: '1750 Elo',
    side: 'white',
    fen: '8/8/1KP5/3r4/8/8/8/k7 w - - 0 1',
    optionA: { move: 'Kc7', label: 'Kc7' },
    optionB: { move: 'c7', label: 'c7' },
    safeOption: 'B',
    explanation:
      'Nur 1. c7! gewinnt im Zickzack. 1. Kc7? Tc5! schneidet den Bauern ab und hält sofort Remis!'
  },
  {
    id: 'bp-18',
    title: 'Tarraschs Regel im Turmendspiel',
    rating: '1550 Elo',
    side: 'black',
    fen: '6k1/5ppp/8/1P6/8/5PP1/r6P/1R4K1 b - - 0 32',
    optionA: { move: 'Ra8', label: 'Ta8' },
    optionB: { move: 'Kf8', label: 'Kf8' },
    safeOption: 'A',
    explanation:
      '...Ta8! bringt den Turm hinter den Freibauern. ...Kf8? b6! Ta8 b7 Tb8 mauert den Turm ein!'
  },
  {
    id: 'bp-19',
    title: 'Falscher Randbauer: Die rettende Ecke!',
    rating: '1500 Elo',
    side: 'black',
    fen: '6k1/8/7P/6K1/8/8/8/5B2 b - - 0 1',
    optionA: { move: 'Kf7', label: 'Kf7' },
    optionB: { move: 'Kh8', label: 'Kh8' },
    safeOption: 'B',
    explanation:
      '...Kh8! erreicht die dunkle Ecke, die der weißfeldrige Läufer nicht kontrolliert – Remis! ...Kf7? verliert sofort gegen h7!'
  },
  {
    id: 'bp-20',
    title: 'Lange Rochade: Prophylaxe oder Abtausch?',
    rating: '1600 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 2 10',
    optionA: { move: 'Kb1', label: 'Kb1' },
    optionB: { move: 'Nxc6', label: 'Sxc6' },
    safeOption: 'A',
    explanation:
      'Kb1! sichert deinen König und a2. Sxc6? bxc6 öffnet Schwarz die halboffene b-Linie direkt auf deinen König!'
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
,
  {
    id: 'sol-kasparov-karpov-1985',
    title: 'Kasparow vs. Karpow (WM 1985, Partie 16 – Schwarz!)',
    subtitle: 'Karpows unsterblicher Oktopus-Springer auf d3',
    side: 'black',
    startFen: 'r2qr1k1/5ppp/p4n2/1pbP1bB1/1n6/N1N2B2/PP1Q1PPP/3R1RK1 b - - 1 16',
    moves: ['Nd3', 'Nab1', 'h6', 'Bh4', 'b4', 'Na4', 'Bd6', 'Bg3', 'Rc8', 'b3', 'g5', 'Bxd6', 'Qxd6'],
    notes: {
      0: '16... Sd3! – Karpow pflanzt den Oktopus-Springer tief ins weiße Lager!',
      4: '18... b4! – Vertreibt den Verteidiger c3 und erobert Raum.',
      10: '21... g5! – Dynamische Einschnürung am Königsflügel!'
    }
  },
  {
    id: 'sol-morphy-opera-1858',
    title: 'Paul Morphy – Die Opernpartie (Paris 1858)',
    subtitle: 'Reine Entwicklung, Opfer & Matt auf der offenen d-Linie',
    side: 'white',
    startFen: 'rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10',
    moves: ['Nxb5', 'cxb5', 'Bxb5+', 'Nbd7', 'O-O-O', 'Rd8', 'Rxd7', 'Rxd7', 'Rd1', 'Qe6', 'Bxd7+', 'Nxd7', 'Qb8+', 'Nxb8', 'Rd8#'],
    notes: {
      0: '10. Sxb5! – Morphy opfert die Figur für vernichtenden Angriff auf den unrochierten König!',
      4: '12. 0-0-0! – Bringt den letzten Turm mit Tempo auf die d-Linie.',
      12: '16. Db8+!! – Legendäres Damenopfer zum Grundreihenmatt Td8#!'
    }
  },
  {
    id: 'sol-fischer-spassky-1972',
    title: 'Bobby Fischer vs. Boris Spassky (WM 1972, Partie 6)',
    subtitle: 'Die vielleicht harmonischste Positionspartie aller Zeiten',
    side: 'white',
    startFen: '2r2qk1/r2n2p1/p3p2p/2pp4/8/Q3P3/PP2BPPP/2R2RK1 w - - 0 20',
    moves: ['e4', 'd4', 'f4', 'Qe7', 'e5', 'Rb8', 'Bc4', 'Kh8', 'Qh3', 'Nf8', 'b3', 'a5', 'f5'],
    notes: {
      0: '20. e4! – Fischer sprengt das Zentrum genau im richtigen Moment.',
      2: '21. f4! – Bereitet den unaufhaltsamen Vorstoß e5 und f5 vor.',
      6: '23. Lc4! – Fesselt den schwachen Bauern e6 dauerhaft.'
    }
  },
  {
    id: 'sol-kasparov-anand-1995',
    title: "Garri Kasparow vs. Viswanathan Anand (1995)",
    subtitle: "Englischer Angriff im Najdorf: 6. Le3, g4-Sturm & Sd5!",
    side: 'white',
    startFen: 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6',
    moves: ['Be3', 'e6', 'g4', 'h6', 'f4', 'Nc6', 'Qf3', 'e5', 'Nf5', 'g6', 'Ng3', 'exf4', 'Qxf4', 'Be6', 'O-O-O', 'Qe7', 'Nd5', 'Bxd5', 'exd5', 'Ne5', 'Qa4+', 'Qd7', 'Qb3', 'Nfxg4', 'Bd4', 'Be7', 'h3', 'Nf6', 'Bxe5', 'dxe5', 'd6', 'Bd8', 'Bc4'],
    notes: {
      0: "6. Le3! – Der moderne Englische Angriff gegen Najdorf!",
      2: "7. g4! – Sofortiger Bauernsturm am Königsflügel.",
      8: "10. Sf5! – Der Springer stört die gesamte schwarze Koordination.",
      16: "14. Sd5! – Bricht das Zentrum vor dem schwarzen König auf."
    }
  },
  {
    id: 'sol-spassky-geller-1968',
    title: "Boris Spassky vs. Efim Geller (Sukhumi 1968)",
    subtitle: "Geschlossenes Sizilianisch: Spasskys klassischer Königsangriff",
    side: 'white',
    startFen: 'r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq - 1 6',
    moves: ['f4', 'Nf6', 'Nf3', 'O-O', 'O-O', 'Rb8', 'h3', 'b5', 'a3', 'a5', 'Be3', 'b4', 'axb4', 'axb4', 'Ne2', 'Bb7', 'b3', 'Ra8', 'Rc1', 'Ra2', 'g4', 'Qa8', 'Qe1', 'Qa6', 'Qf2', 'Na7', 'f5', 'Nb5', 'fxg6', 'hxg6', 'Ng5'],
    notes: {
      0: "6. f4! – Spasskys Raumgewinn bereitet den Königsangriff vor.",
      8: "10. a3! – Bremst den schwarzen Damenflügelsturm souverän aus.",
      20: "16. g4! – Eröffnet den direkten Angriff auf den schwarzen König.",
      26: "19. f5! – Reißt die f-Linie gegen g7/h7 endgültig auf."
    }
  },
  {
    id: 'sol-fischer-najdorf-1962',
    title: "Bobby Fischer vs. Miguel Najdorf (Varna 1962)",
    subtitle: "Fischers 6. h3 & g4-Sturm gegen die Najdorf-Variante",
    side: 'white',
    startFen: 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6',
    moves: ['h3', 'Nc6', 'g4', 'Nxd4', 'Qxd4', 'e5', 'Qd3', 'Be7', 'g5', 'Nd7', 'Be3', 'Nc5', 'Qd2', 'Be6', 'O-O-O', 'O-O', 'f3', 'Rc8', 'Kb1', 'Nd7', 'h4', 'b5', 'Bh3', 'Bxh3', 'Rxh3', 'Nb6', 'Bxb6', 'Qxb6', 'Nd5', 'Qd8', 'f4', 'exf4', 'Qxf4', 'Qd7', 'Qf5'],
    notes: {
      0: "6. h3! – Fischers legendäre Vorbereitung für g2-g4.",
      2: "7. g4! – Sofortiger Raumgewinn am Königsflügel.",
      18: "15. Kb1! – Pflicht-Prophylaxe nach langer Rochade.",
      28: "20. Sd5! – Besetzt das ewige Traumfeld d5 im Najdorf."
    }
  },
  {
    id: 'sol-kasparov-topalov-1999',
    title: "Garri Kasparow vs. Wesselin Topalow (Wijk aan Zee 1999)",
    subtitle: "Kasparows Unsterbliche: 150-Angriff gegen Pirc & Turmopfer Txd4!!",
    side: 'white',
    startFen: 'r1bqk2r/p2nppbp/2pp1np1/1p6/3PP3/2N1BP2/PPPQN1PP/R3KB1R w KQkq - 2 8',
    moves: ['Bh6', 'Bxh6', 'Qxh6', 'Bb7', 'a3', 'e5', 'O-O-O', 'Qe7', 'Kb1', 'a6', 'Nc1', 'O-O-O', 'Nb3', 'exd4', 'Rxd4', 'c5', 'Rd1', 'Nb6', 'g3', 'Kb8', 'Na5', 'Ba8', 'Bh3', 'd5', 'Qf4+', 'Ka7', 'Rhe1', 'd4', 'Nd5', 'Nbxd5', 'exd5', 'Qd6', 'Rxd4'],
    notes: {
      0: "8. Lh6! – Tauscht den wichtigen Verteidiger auf g7 ab.",
      8: "12. Kb1! – Sichert den König vor dem zentralen Sturm.",
      28: "22. Sd5! – Leitet die unsterbliche Kombination ein.",
      32: "24. Txd4!! – Eines der berühmtesten Turmopfer der Schachgeschichte!"
    }
  }
];
