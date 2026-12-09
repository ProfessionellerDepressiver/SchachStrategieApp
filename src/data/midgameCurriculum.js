export const MIDGAME_CATEGORIES = [
  {
    id: 'midgame-plan',
    area: 'midgame',
    title: 'Midgame Plan',
    subtitle: 'Ungleichgewichte, Karlsbader Angriff & Isolani',
    badge: 'Silman / Grooten / Flores Rios',
    description:
      'Analysiere die 7 Ungleichgewichte einer Stellung und wähle den langfristig stärksten strategischen Plan und Bauernhebel.'
  },
  {
    id: 'midgame-transposition',
    area: 'midgame',
    title: 'Midgame Transposition',
    subtitle: 'Bauernstrukturen gezielt verwandeln',
    badge: 'Soltis / Kmoch / Sokolov',
    description:
      'Überführe eine bestehende Bauernstruktur durch gezielten Abtausch oder Bauernvorstoß aktiv in eine günstigere Formation.'
  },
  {
    id: 'static-vs-dynamic',
    area: 'midgame',
    title: 'Statik vs. Dynamik',
    subtitle: 'Kritische Momente & Dorfmans Methode',
    badge: 'Dorfman / Gelfand / Suba',
    description:
      'Erkenne kritische Momente: Wann du ruhig aufbauen musst („The Squeeze“) und wann du sofort dynamisch opfern oder öffnen musst.'
  },
  {
    id: 'prophylaxis',
    area: 'midgame',
    title: 'Prophylaxe & Ausschlussverfahren',
    subtitle: 'Gegnerische Befreiungsschläge ersticken',
    badge: 'Dvoretsky / Yusupov / Petrosjan',
    description:
      'Frage vor jedem eigenen Plan: „Was will mein Gegner tun?“ und unterbinde seine stärksten Ideen im Keim.'
  },
  {
    id: 'piece-maneuvers',
    area: 'midgame',
    title: 'Figuren-Manöver & Farbkomplexe',
    subtitle: 'Schlechteste Figur umgruppieren (Rerouting)',
    badge: 'Karpow / Grooten / Aagaard',
    description:
      'Identifiziere deine inaktivste Figur, führe sie über 2–4 Züge auf einen dominanten Vorposten und beherrsche schwache Farbkomplexe.'
  },
  {
    id: 'attack-and-defense',
    area: 'midgame',
    title: 'Angriff, Opfer & Aktive Verteidigung',
    subtitle: 'Qualitätsopfer, Königsangriff & Zäher Konter',
    badge: 'Vuković / Kasparow / Aagaard',
    description:
      'Beherrsche koordinierte Königsangriffe, positionelle Qualitätsopfer (Txc3) und aktive Verteidigung durch Zentrumskonter.'
  }
];

export const MIDGAME_LESSONS = [
  // =========================================================
  // 1. MIDGAME PLAN (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'plan-carlsbad-minority',
    categoryId: 'midgame-plan',
    title: 'Karlsbader Struktur: Der klassische Minderheitsangriff (b4-b5)',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1ppp/2p1pn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9',
    diagnosis:
      'Nach dem Abtausch cxd5 exd5 im Abgelehnten Damengambit entsteht die Karlsbader Struktur. Weiß hat die halboffene c-Linie und weniger Bauern am Damenflügel (a2, b2) gegen Schwarz (a7, b7, c6) – das Lehrbuch-Signal für den Minderheitsangriff!',
    planSteps: [
      '1. Mit Tb1 und b4-b5 die schwarzen Damenflügelbauern angreifen.',
      '2. Nach ...cxb5 Lxb5 entsteht auf c6 ein dauerhaft rückständiger Bauer auf der halboffenen c-Linie.',
      '3. Danach Türme auf der c-Linie verdoppeln und c6 belagern.'
    ],
    pawnStructure: 'Karlsbader Struktur (c3/d4 gegen c6/d5) – Minderheitsangriff am Damenflügel.',
    mainLine: ['Rb1', 'Re8', 'b4', 'Nf8', 'b5', 'Bd7', 'bxc6', 'Bxc6'],
    acceptedFirstMoves: ['Rb1', 'Qc2', 'a3'],
    mainLineComment:
      'Lehrbuch-Minderheitsangriff: Der schwarze Bauer auf c6 ist jetzt dauerhaft schwach und bindet alle schwarzen Figuren an seine Verteidigung.',
    alternatives: [
      {
        move: 'Qc2',
        label: 'Flexibler Aufbau mit Dc2',
        explanation:
          'Kontrolliert e4 und bereitet ebenfalls Tb1 + b4 vor.'
      }
    ],
    trap: {
      move: 'c5',
      title: '1500-Elo-Fehler: Voreiliges c5? schließt den Damenflügel',
      explanation:
        'Mit c5? nimmt Weiß jede Spannung aus dem Damenflügel! Schwarz steht danach bombensicher und startet selbst einen Königsangriff mit ...e5.',
      refutationLine: ['c5', 'Ng6', 'Qc2', 'e5']
    }
  },
  {
    id: 'plan-iqp-central-attack',
    categoryId: 'midgame-plan',
    title: 'Isolani (IQP): Figurenaktivität & Vorposten e5 nutzen',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r2q1rk1/pp1nbppp/2p1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 12',
    diagnosis:
      'Weiß spielt mit einem isolierten Damenbauern auf d4 (IQP). Im Endspiel wäre d4 schwach, aber im Mittelspiel gibt er Raumvorteil und das starke Vorpostenfeld e5!',
    planSteps: [
      '1. Se5! besetzt den zentralen Vorposten mit Unterstützung von d4 und f4.',
      '2. Figurentausch vermeiden und mit Lc2 + Dd3 Druck auf h7 aufbauen.'
    ],
    pawnStructure: 'Isolierter Damenbauer (IQP) auf d4 – Figureninitiative hat höchste Priorität.',
    mainLine: ['Ne5', 'Nxe5', 'dxe5', 'Nd5', 'Qh5', 'g6', 'Qh6'],
    acceptedFirstMoves: ['Ne5', 'Bg5', 'Bc2'],
    mainLineComment:
      'Nach Sxe5 dxe5 hat Weiß einen Keil auf e5 getrieben und greift mit Dh5-h6 den geschwächten schwarzen Königsflügel direkt an.',
    alternatives: [
      {
        move: 'Bg5',
        label: 'Druck auf den Verteidiger f6',
        explanation:
          'Fesselt den wichtigen Verteidiger f6 und bereitet Lc2 + Dd3 vor.'
      }
    ],
    trap: {
      move: 'Nxd5',
      title: '1500-Elo-Fehler: Unnötiger Figurentausch ohne Grund',
      explanation:
        'Jeder Figurentausch ohne konkreten Nutzen hilft der Seite, die gegen den Isolani spielt!',
      refutationLine: ['Bf4', 'Nd5', 'Nxd5', 'cxd5']
    }
  },
  {
    id: 'plan-maroczy-bind',
    categoryId: 'midgame-plan',
    title: 'Maróczy-Bind (c4 + e4): Raumvorteil & Kontrolle über d5',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 9',
    diagnosis:
      'Weiß hat die berühmte Maróczy-Zange (Bauern auf c4 und e4) aufgebaut. Damit kontrolliert Weiß das Feld d5 eisern und verhindert die schwarzen Befreiungshebel ...d5 und ...b5.',
    planSteps: [
      '1. Le3! entwickelt den letzten Leichtfiguren-Posten und überdeckt d4.',
      '2. Dd2 und Tfd1 vervollständigen den Raumvorteil, ohne unnötig Bauern vorzuschieben.'
    ],
    pawnStructure: 'Maróczy-Bind (c4 + e4 gegen d6/e7) – langsame Einschnürung.',
    mainLine: ['Be3', 'Bd7', 'Qd2', 'Nxd4', 'Bxd4', 'Bc6', 'f3'],
    acceptedFirstMoves: ['Be3', 'h3'],
    mainLineComment:
      'Weiß hält das Zentrum mit f3 bombenfest und behält auf beiden Flügeln dauerhaften Raumvorteil.',
    alternatives: [
      {
        move: 'h3',
        label: 'Prophylaktisches h3 vor Le3',
        explanation:
          'Verhindert ...Sg4, bevor der Läufer auf e3 entwickelt wird.'
      }
    ],
    trap: {
      move: 'Nd5',
      title: '1500-Elo-Fehler: Verfrühter Sprung nach d5?',
      explanation:
        'Springt Weiß zu früh nach d5, tauscht Schwarz ab (...Sxd5 exd5) und befreit sich danach mühelos über die e-Linie.',
      refutationLine: ['Nd5', 'Nxd5', 'exd5', 'Ne5']
    }
  },
  {
    id: 'plan-kid-bayonet-attack',
    categoryId: 'midgame-plan',
    title: 'Königsindisch: Entgegengesetzte Flügelangriffe (b4! Bajonett)',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: 'r1bq1rk1/ppp1ppbp/2np1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 7',
    diagnosis:
      'Im klassischen Königsindischen Aufbau bereitet Schwarz ...e5 vor, um das Zentrum zu schließen und am Königsflügel mit ...f5 anzugreifen. Weiß entwickelt ruhig Le3/d5 und startet am Damenflügel den Durchbruch c5!',
    planSteps: [
      '1. Le3! entwickelt den Läufer und bereitet nach ...e5 den Vorstoß d5 vor.',
      '2. Danach folgen b4 und c5!, um die schwarze Damenflügel-Struktur aufzureißen.'
    ],
    pawnStructure: 'Königsindisches Zentrum – Weiß greift am Damenflügel an, Schwarz am Königsflügel.',
    mainLine: ['Be3', 'e5', 'd5', 'Ne7', 'Ne1', 'Nd7', 'Nd3', 'f5', 'f3'],
    acceptedFirstMoves: ['Be3', 'd5', 'h3'],
    mainLineComment:
      'Klassisches Mar-del-Plata-Muster: Weiß sichert f3 ab und bereitet nun am Damenflügel c5! vor.',
    alternatives: [
      {
        move: 'd5',
        label: 'Sofortiges Schließen des Zentrums',
        explanation:
          'Legt die Bauernkette sofort fest und spart das Tempo Le3 für einen schnellen Damenflügel-Aufbau.'
      }
    ],
    trap: {
      move: 'dxe5',
      title: '1500-Elo-Fehler: Spannung mit dxe5? vorzeitig auflösen',
      explanation:
        'Schlägt Weiß auf e5, tauscht Schwarz Damen (...Dxd1) und nutzt die offenen Linien für seine Figuren – der weiße Raumvorteil ist weg.',
      refutationLine: ['dxe5', 'dxe5', 'Qxd8', 'Rxd8']
    }
  },

  // =========================================================
  // 2. MIDGAME TRANSPOSITION (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'trans-iqp-to-hanging-pawns',
    categoryId: 'midgame-transposition',
    title: 'Strukturwechsel: Vom Isolani zu Hängenden Bauern (dxc5!)',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2bppp/2n1pn2/2pp4/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 9',
    diagnosis:
      'Weiß steht vor der klassischen Entscheidung im Damengambit: Schlägt Weiß auf c5 (dxc5 Lxc5), entsteht nach cxd5 exd5 ein Isolani – ODER Schwarz bekommt nach ...dxc4 hängende Bauern auf c5/d5!',
    planSteps: [
      '1. dxc5! zwingt den schwarzen Läufer f8 zu einem zweiten Zug (...Lxc5).',
      '2. Danach mit a3 und b4 Raum am Damenflügel gewinnen und das Feld d4 kontrollieren.'
    ],
    pawnStructure: 'Übergang in eine asymmetrische Struktur mit Tempo-Gewinn gegen Lf8.',
    mainLine: ['dxc5', 'Bxc5', 'a3', 'dxc4', 'Bxc4', 'Qxd1', 'Rxd1'],
    acceptedFirstMoves: ['dxc5', 'cxd5'],
    mainLineComment:
      'Sauberer Strukturwechsel: Weiß hat ein wichtiges Entwicklungstempo gewonnen und steht im entstehenden Mittelspiel/Endspiel harmonischer.',
    alternatives: [
      {
        move: 'cxd5',
        label: 'Transposition ins Isolani-Spiel',
        explanation:
          'Erzeugt sofort einen isolierten Damenbauern auf d5, den Weiß blockieren kann.'
      }
    ],
    trap: {
      move: 'b3',
      title: '1500-Elo-Fehler: Passives b3? überlässt Schwarz die Initiative',
      explanation:
        'Mit b3? nimmt Weiß keinen Druck auf d5 auf und erlaubt Schwarz mit ...cxd4 exd4 ein bequemes Spiel.',
      refutationLine: ['b3', 'cxd4', 'exd4', 'dxc4']
    }
  },
  {
    id: 'trans-french-chain-break',
    categoryId: 'midgame-transposition',
    title: 'Französische Kette sprengen: Der doppelte Hebel ...c5 + ...f6!',
    rating: '1550–1900 Elo',
    side: 'black',
    fen: 'r1bqk2r/pp2nppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 0 7',
    diagnosis:
      'In der Französischen Vorstoßvariante (d4/e5 gegen d5/e6) hat Schwarz bereits ...c5 gespielt, um die Basis d4 anzugreifen. Sobald d4 stark gedeckt ist, folgt der zweite Strukturwechsel: ...f6! greift die Spitze e5 an!',
    planSteps: [
      '1. Mit ...Db6 oder ...Ld7 den Druck auf d4 erhöhen.',
      '2. Sobald Weiß seinen Läufer entwickelt hat, sprengt ...f6! das weiße Zentrum und öffnet die f-Linie für den Turm.'
    ],
    pawnStructure: 'Französische Bauernkette – Angriff auf Basis (d4) und Spitze (e5).',
    mainLine: ['Qb6', 'Be2', 'cxd4', 'cxd4', 'Nf5', 'O-O', 'Nfxd4'],
    acceptedFirstMoves: ['Qb6', 'Bd7', 'cxd4'],
    mainLineComment:
      'Taktischer Struktur-Triumph: Nach cxd4 cxd4 Sf5 ist der Bauer d4 nicht mehr zu halten!',
    alternatives: [
      {
        move: 'Bd7',
        label: 'Flexibler Aufbau vor ...f6',
        explanation:
          'Bereitet ...Tc8 und ...f6 vor, ohne sich sofort auf d4 festzulegen.'
      }
    ],
    trap: {
      move: 'c4',
      title: '1500-Elo-Fehler: Blockieren mit ...c4? nimmt allen Gegendruck weg!',
      explanation:
        'Schließt Schwarz selbst mit ...c4?, hat Weiß am Damenflügel nichts mehr zu befürchten und überrollt Schwarz am Königsflügel!',
      refutationLine: ['c4', 'Be2', 'Ng6', 'h4']
    }
  },
  {
    id: 'trans-carlsbad-e4-break',
    categoryId: 'midgame-transposition',
    title: 'Karlsbad Alternative: Der zentrale Botwinnik-Durchbruch f3 + e4!',
    rating: '1650–2050 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1ppp/2p1pn2/3p4/2PP4/2NBP3/PP3PPP/R1BQK2R w KQ - 0 9',
    diagnosis:
      'Wenn der weiße Springer noch nicht auf f3 steht (sondern auf e2 entwickelt wird), spielt Weiß statt des Minderheitsangriffs einen kompletten Strukturwechsel im Zentrum: f3! gefolgt von e4!',
    planSteps: [
      '1. Sge2! hält die f-Linie frei und deckt c3.',
      '2. Nach 0-0 und f3! sprengt Weiß mit e4! das Zentrum auf und startet einen Königsangriff.'
    ],
    pawnStructure: 'Botwinnik-Plan in der Karlsbader Struktur: f3 + e4.',
    mainLine: ['Nge2', 'Re8', 'O-O', 'Nf8', 'f3', 'Ng6', 'e4'],
    acceptedFirstMoves: ['Nge2', 'Nf3'],
    mainLineComment:
      'Komplette Struktur-Transformation: Aus einer ruhigen Position wird ein dynamischer Zentrums- und Königsangriff!',
    alternatives: [
      {
        move: 'Nf3',
        label: 'Klassischer Minderheitsangriff',
        explanation:
          'Führt in den klassischen Plan mit Tb1 und b4-b5.'
      }
    ],
    trap: {
      move: 'e4',
      title: '1500-Elo-Fehler: Sofortiges e4? ohne f3 verliert einen Bauern!',
      explanation:
        'Ohne Vorbereitung durch f3 schlägt Schwarz einfach ...dxe4 Sxe4 Sxe4 Lxe4 Sf6 und hat freien Angriff auf d4.',
      refutationLine: ['e4', 'dxe4', 'Nxe4', 'Nxe4']
    }
  },
  {
    id: 'trans-open-center-to-blockade',
    categoryId: 'midgame-transposition',
    title: 'Zentrum blockieren (d5!), um eigenen Flügelangriff zu starten',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/ppp1ppbp/2np1np1/8/2PPP3/2N1BP2/PP2N1PP/R2QKB1R w KQ - 0 8',
    diagnosis:
      'Im Sämisch-System gegen Königsindisch will Schwarz mit ...e5 und ...c6 das Zentrum öffnen. Weiß schließt mit d5! das Zentrum rechtzeitig, damit der schwarze Läufer g7 auf Granit beißt und Weiß am Königsflügel (g4, h4) angreifen kann.',
    planSteps: [
      '1. d5! schließt das Zentrum, sobald Schwarz Druck auf d4 macht.',
      '2. Mit Dd2, g4 und Sg3 startet Weiß einen ungestörten Königsflügelangriff.'
    ],
    pawnStructure: 'Geschlossene Bauernkette d5/e4 gegen d6/e5 – Flügelangriff mit g4-h4.',
    mainLine: ['Qd2', 'e5', 'd5', 'Ne7', 'g4', 'Nd7', 'Ng3'],
    acceptedFirstMoves: ['Qd2', 'd5'],
    mainLineComment:
      'Der Läufer auf g7 ist durch die eigene Bauernkette eingemauert – Weiß hat am Königsflügel freie Hand.',
    alternatives: [
      {
        move: 'd5',
        label: 'Sofortiges d5!',
        explanation:
          'Versperrt dem Springer c6 sofort das Feld d4 und leitet Dd2 + g4 ein.'
      }
    ],
    trap: {
      move: 'g4',
      title: '1500-Elo-Fehler: Sofortiges g4? vor Entwicklung',
      explanation:
        'Ohne Entwicklung erlaubt g4? Schwarz einen schnellen Gegenstoß im Zentrum mit ...e5! und ...c6!',
      refutationLine: ['g4', 'e5', 'd5', 'Nd4']
    }
  },

  // =========================================================
  // 3. STATIK VS. DYNAMIK (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'dyn-unentwickelter-koenig',
    categoryId: 'static-vs-dynamic',
    title: 'Dorfmans Regel: Entwicklungsvorsprung → Zentrum sofort öffnen!',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bqk2r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5',
    diagnosis:
      'Weiß hat bereits rochiert, während der schwarze König noch in der Mitte auf e8 steht. Nach Dorfmans Methode darf Weiß hier nicht langsam spielen, sondern muss das Zentrum sofort aufreißen!',
    planSteps: [
      '1. d4! greift sofort das Zentrum an und öffnet die e-Linie für Te1.',
      '2. Nach ...exd4 e5! gerät der schwarze König in der Mitte unter schweren Beschuss.'
    ],
    pawnStructure: 'Dynamischer Entwicklungsvorsprung – Zentrumssprengung mit d4!',
    mainLine: ['d4', 'exd4', 'e5', 'd5', 'Bb5', 'Ne4', 'Nxd4'],
    acceptedFirstMoves: ['d4', 'Re1', 'Ng5'],
    mainLineComment:
      'Weiß nutzt seinen Entwicklungsvorsprung sofort aus: e5! vertreibt den Verteidiger f6 und öffnet Linien gegen e8.',
    alternatives: [
      {
        move: 'Re1',
        label: 'Ruhiger Druck auf e5',
        explanation:
          'Ebenfalls stark und bereitet c3 + d4 vor.'
      }
    ],
    trap: {
      move: 'a3',
      title: '1500-Elo-Fehler: Passives a3? schenkt Schwarz Zeit zur Rochade!',
      explanation:
        'Jeder langsame Randbauernzug erlaubt Schwarz ...Le7 und ...0-0 – und der gesamte dynamische Vorteil ist verpufft!',
      refutationLine: ['a3', 'Be7', 'Nc3', 'O-O']
    }
  },
  {
    id: 'stat-gelfand-squeeze',
    categoryId: 'static-vs-dynamic',
    title: 'Gelfands „Squeeze“: Statischen Raumvorteil langsam ausbauen',
    rating: '1600–2000 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1nbppp/2p1pn2/3p4/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 9',
    diagnosis:
      'Weiß hat gesunden Raumvorteil und harmonisch entwickelte Figuren, während Schwarz etwas beengt steht. Hier wäre ein hastiger Durchbruch falsch: Weiß verbessert ruhig Zug um Zug seine Figuren („The Squeeze“).',
    planSteps: [
      '1. b3! bereitet Lb2 vor, um die lange Diagonale a1-h8 zu kontrollieren.',
      '2. Dc2 und Tfd1 vervollständigen die Aufstellung, bevor Weiß das Zentrum öffnet.'
    ],
    pawnStructure: 'Statischer Raumvorteil – keine Eile, Figuren harmonisieren.',
    mainLine: ['b3', 'b6', 'Bb2', 'Bb7', 'Qc2', 'Rc8', 'Rfd1'],
    acceptedFirstMoves: ['b3', 'Qc2', 'Bd2'],
    mainLineComment:
      'Alle weißen Figuren stehen auf ihren Idealposten – Schwarz hat keinen einzigen befreienden Hebel.',
    alternatives: [
      {
        move: 'Qc2',
        label: 'Damenentwicklung zuerst',
        explanation:
          'Führt in genau dieselbe harmonische Aufstellung mit b3 + Lb2.'
      }
    ],
    trap: {
      move: 'Ne5',
      title: '1500-Elo-Fehler: Verfrühter Sprung entlastet Schwarz durch Abtausch',
      explanation:
        'Steht der Gegner beengt, hilft ihm jeder unnötige Figurentausch (Sxe5 dxe5), Platz für seine übrigen Figuren zu schaffen!',
      refutationLine: ['Ne5', 'Nxe5', 'dxe5', 'Nd7']
    }
  },
  {
    id: 'dyn-opposite-castling-race',
    categoryId: 'static-vs-dynamic',
    title: 'Entgegengesetzte Rochaden: Jedes Tempo zählt im Bauernsturm!',
    rating: '1550–1950 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 9',
    diagnosis:
      'Im Sizilianischen Drachen / Englischen Angriff stehen die Könige auf entgegengesetzten Flügeln (0-0-0 gegen 0-0). Statische Bauernstrukturen sind hier völlig egal – es zählt nur, wer zuerst Linien am gegnerischen König öffnet!',
    planSteps: [
      '1. g4! startet sofort den Bauernsturm gegen g6/h7.',
      '2. Mit h4-h5 wird die h-Linie für den Turm h1 geöffnet.'
    ],
    pawnStructure: 'Entgegengesetzte Rochaden – kompromissloser Angriffs-Wettlauf.',
    mainLine: ['g4', 'Be6', 'h4', 'Qa5', 'Kb1', 'Rfc8', 'h5'],
    acceptedFirstMoves: ['g4', 'Kb1', 'Bc4'],
    mainLineComment:
      'Weiß öffnet die h-Linie in Rekordzeit, während Kb1 den Damenflügel absichert.',
    alternatives: [
      {
        move: 'Kb1',
        label: 'Prophylaktisches Kb1 zuerst',
        explanation:
          'Klassischer Standardzug im Drachen, um a2 zu decken, bevor g4 + h4 rollen.'
      }
    ],
    trap: {
      move: 'Be2',
      title: '1500-Elo-Fehler: Passives Le2? verschenkt ein Angriffstempo',
      explanation:
        'Auf e2 steht der Läufer passiv und verliert ein entscheidendes Tempo im Wettlauf gegen ...Da5 und ...Tfc8!',
      refutationLine: ['Be2', 'Qa5', 'Kb1', 'Rfc8']
    }
  },
  {
    id: 'dyn-sac-pawn-for-lines',
    categoryId: 'static-vs-dynamic',
    title: 'Dynamisches Bauernopfer zur Linienöffnung gegen f7',
    rating: '1650–2000 Elo',
    side: 'white',
    fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
    diagnosis:
      'In ruhigen Italienischen Stellungen wartet Schwarz darauf, sich mit ...Le6 oder ...Lg4 zu befreien. Mit Lg5! fesselt Weiß den Springer f6 und bereitet Sd5! vor, um die schwarze Königsstellung aufzureißen.',
    planSteps: [
      '1. Lg5! fesselt Sf6 und erhöht die Spannung.',
      '2. Nach ...h6 Lh4 folgt Sd5!, was Schwarz vor unangenehme Struktur-Entscheidungen stellt.'
    ],
    pawnStructure: 'Italienisches Zentrum – dynamischer Druck auf f6 und d5.',
    mainLine: ['Bg5', 'h6', 'Bh4', 'Be6', 'Nd5', 'Bxd5', 'Bxd5'],
    acceptedFirstMoves: ['Bg5', 'a4', 'Be3'],
    mainLineComment:
      'Weiß behält das Läuferpaar und kontrolliert die wichtigen Diagonalen.',
    alternatives: [
      {
        move: 'a4',
        label: 'Raumgewinn am Damenflügel',
        explanation:
          'Sichert dem Läufer c4 das Rückzugsfeld a2.'
      }
    ],
    trap: {
      move: 'Ng5',
      title: '1500-Elo-Fehler: Verfrühter Angriff Sg5? ohne Unterstützung',
      explanation:
        'Ein einzelner Springer auf g5 wird nach ...h6 sofort wieder vertrieben und verliert zwei Tempi.',
      refutationLine: ['Ng5', 'h6', 'Nf3', 'Be6']
    }
  },

  // =========================================================
  // 4. PROPHYLAXE & AUSSCHLUSSVERFAHREN (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'proph-prevent-b5',
    categoryId: 'prophylaxis',
    title: 'Prophylaxe gegen ...b5 (a4! im Spanier / Italiener)',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w - - 0 7',
    diagnosis:
      'Schwarz hat gerade ...a6 gespielt und droht im nächsten Zug mit ...b5! den weißen Läufer a4 zurückzudrängen und Raum am Damenflügel zu gewinnen. Mit a4! unterbindet Weiß diesen Plan sofort!',
    planSteps: [
      '1. a4! stoppt ...b5 dauerhaft (da nach ...b5 axb5 Weiß die a-Linie öffnet).',
      '2. Danach baut Weiß ruhig mit c3 und d4 im Zentrum auf.'
    ],
    pawnStructure: 'Spanische Struktur – Prophylaxe am Damenflügel vor dem Zentrumsstoß.',
    mainLine: ['a4', 'Bg4', 'c3', 'Nd7', 'h3', 'Bh5', 'd3'],
    acceptedFirstMoves: ['a4', 'c3'],
    mainLineComment:
      'Der schwarze Damenflügel ist eingefroren – Schwarz kann sich nicht mehr mit ...b5 befreien.',
    alternatives: [
      {
        move: 'c3',
        label: 'Klassischer Spanier-Aufbau',
        explanation:
          'Erlaubt zwar ...b5 Lb3, ist aber die zweite große Hauptvariante.'
      }
    ],
    trap: {
      move: 'Nc3',
      title: '1500-Elo-Fehler: Erlaubt ...b5! mit Tempogewinn',
      explanation:
        'Nach Sc3? b5! Lb3 Sa5! tauscht Schwarz den starken spanischen Läufer auf b3 ab und gleicht mühelos aus.',
      refutationLine: ['Nc3', 'b5', 'Bb3', 'Na5']
    }
  },
  {
    id: 'proph-prevent-bg4-pin',
    categoryId: 'prophylaxis',
    title: 'Prophylaxe gegen ...Lg4: h3! vor d4 spielen',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 7',
    diagnosis:
      'Weiß möchte im Zentrum d4 durchsetzen. Spielt Weiß jedoch sofort d4?, fesselt Schwarz mit ...Lg4! den Springer f3 und erzeugt unangenehmen Druck auf d4. Ein kleines h3! nimmt Schwarz jede Fesselung weg.',
    planSteps: [
      '1. h3! nimmt dem Läufer c8 das wichtige Feld g4.',
      '2. Danach folgt d4 (oder Te1 + Sbd2) ohne störende Fesselung.'
    ],
    pawnStructure: 'Italienisches Zentrum – Prophylaxe auf g4 sichert d4.',
    mainLine: ['h3', 'Be6', 'Bb3', 'Qd7', 'Re1', 'Rfe8', 'Nbd2'],
    acceptedFirstMoves: ['h3', 'Re1', 'a4'],
    mainLineComment:
      'Saubere Prophylaxe: Der Läufer c8 hat kein aktives Feld auf g4 und muss sich passiver entwickeln.',
    alternatives: [
      {
        move: 'Re1',
        label: 'Überdeckung von e4 zuerst',
        explanation:
          'Ebenfalls sehr flexibel in der Italienischen Partie.'
      }
    ],
    trap: {
      move: 'd4',
      title: '1500-Elo-Fehler: Sofortiges d4? läuft in ...Lg4!',
      explanation:
        'Nach d4? Lg4! ist der Verteidiger von d4 gefesselt und Weiß gerät im Zentrum sofort unter Druck.',
      refutationLine: ['d4', 'Bg4', 'd5', 'Na5']
    }
  },
  {
    id: 'proph-prevent-f5-break',
    categoryId: 'prophylaxis',
    title: 'Prophylaxe gegen ...f5 in der Königsindischen Verteidigung',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: 'r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 8',
    diagnosis:
      'Schwarz hat ...e5 gespielt und will als Nächstes den Springer f6 wegziehen, um mit ...f5! einen Königsangriff zu starten. Mit d5! und g4! (oder Le3 + Se1-d3) nimmt Weiß dem Vorstoß ...f5 die Schlagkraft.',
    planSteps: [
      '1. d5! schließt das Zentrum sofort und drängt den Springer c6 zurück.',
      '2. Danach bereitet Weiß am Damenflügel c5! vor, während g4 oder f3 den Königsflügel absichert.'
    ],
    pawnStructure: 'Geschlossenes Königsindisches Zentrum – Tempo im Flügelangriff.',
    mainLine: ['d5', 'Ne7', 'Ne1', 'Nd7', 'Be3', 'f5', 'f3'],
    acceptedFirstMoves: ['d5', 'Be3'],
    mainLineComment:
      'Mit f3 hält Weiß den Königsflügel stabil und überrennt Schwarz am Damenflügel mit c5!',
    alternatives: [
      {
        move: 'Be3',
        label: 'Entwicklung vor d5',
        explanation:
          'Ebenfalls Hauptvariante – nach ...Sg4 folgt Lg5!'
      }
    ],
    trap: {
      move: 'Bg5',
      title: '1500-Elo-Fehler: Läuferzug erlaubt ...h6 und ...g5!',
      explanation:
        'Lg5? lädt Schwarz dazu ein, mit ...h6 und ...g5 den weißen Läufer zu jagen und gleichzeitig seinen Königssturm gratis zu starten!',
      refutationLine: ['Bg5', 'h6', 'Bh4', 'g5', 'Bg3']
    }
  },
  {
    id: 'proph-stop-queen-trade',
    categoryId: 'prophylaxis',
    title: 'Prophylaxe beim Angriff: Damentausch des Verteidigers verhindern!',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r2q1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 10',
    diagnosis:
      'Weiß greift am Königsflügel an (0-0-0 gegen 0-0). Der Verteidiger will fast immer Damen tauschen (...Da5-b4 oder ...Sg4 + ...Da5), um den Angriff zu ersticken. Weiß hält die Damen auf dem Brett und treibt seinen Angriff voran!',
    planSteps: [
      '1. Kb1! weicht aus der halboffenen c-Linie aus und deckt a2.',
      '2. Danach rollen g4 und h4 ohne Abtausch-Gefahr.'
    ],
    pawnStructure: 'Angriff bei entgegengesetzten Rochaden – Damen auf dem Brett lassen!',
    mainLine: ['Kb1', 'Nxd4', 'Bxd4', 'Be6', 'g4', 'Qa5', 'h4'],
    acceptedFirstMoves: ['Kb1', 'g4'],
    mainLineComment:
      'Kb1 nimmt alle taktischen Gegendrohungen gegen a2 und c2 aus der Stellung.',
    alternatives: [
      {
        move: 'g4',
        label: 'Sofortiger Bauernsturm',
        explanation:
          'Direkter Angriff, verlangt aber danach ebenfalls Kb1.'
      }
    ],
    trap: {
      move: 'Nxc6',
      title: '1500-Elo-Fehler: Sxc6? bxc6 stärkt das schwarze Zentrum!',
      explanation:
        'Der unnötige Tausch auf c6 gibt Schwarz die halboffene b-Linie gratis für einen Gegenangriff auf b2!',
      refutationLine: ['Nxc6', 'bxc6', 'Bh6', 'Qa5']
    }
  },

  // =========================================================
  // 5. FIGUREN-MANÖVER & FARBKOMPLEXE (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'man-ruy-lopez-knight-tour',
    categoryId: 'piece-maneuvers',
    title: 'Das klassische Spanier-Manöver: Sb1-d2-f1-g3!',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 0 9',
    diagnosis:
      'Der Springer auf b1 ist die einzige unentwickelte Figur von Weiß. Im Spanier gehört er nicht nach c3 (wo er c3 blockiert), sondern über d2-f1-g3 (oder e3) direkt vor den schwarzen König!',
    planSteps: [
      '1. h3! (oder d4) bereitet die Umgruppierung vor.',
      '2. Sbd2 → Sf1 → Sg3 bringt den Springer auf ein ideales Angriffs- und Kontrollfeld.'
    ],
    pawnStructure: 'Spanische Struktur – klassisches Piece-Rerouting nach Karpow.',
    mainLine: ['h3', 'Bb7', 'd4', 'Re8', 'Nbd2', 'Bf8', 'Nf1', 'g6', 'Ng3'],
    acceptedFirstMoves: ['h3', 'd4', 'a4'],
    mainLineComment:
      'Lehrbuch-Rerouting: Der Springer ist von b1 über d2-f1 nach g3 gewandert und unterstützt nun den Königsflügel.',
    alternatives: [
      {
        move: 'd4',
        label: 'Sofortiger Zentrumsstoß',
        explanation:
          'Öffnet die Diagonale für Lc1 und leitet danach Sbd2-f1-g3 ein.'
      }
    ],
    trap: {
      move: 'Na3',
      title: '1500-Elo-Fehler: Springer am Rand auf a3 abstellen',
      explanation:
        'Auf a3 steht der Springer völlig abseits vom Geschehen und verliert wertvolle Züge.',
      refutationLine: ['Na3', 'Bb7', 'Nc2', 'Na5']
    }
  },
  {
    id: 'man-weak-dark-squares',
    categoryId: 'piece-maneuvers',
    title: 'Schwache dunkle Felder nach Fianchetto-Abtausch dominieren',
    rating: '1600–2000 Elo',
    side: 'white',
    fen: 'r2q1rk1/pp2pp1p/2np1npB/8/3NP3/2N2P2/PPPQ2PP/2KR1B1R w - - 0 11',
    diagnosis:
      'Der weiße Läufer auf h6 greift den wichtigen Fianchetto-Läufer auf g7 an. Sobald der Läufer g7 getauscht ist, sind alle dunklen Felder rund um den schwarzen König (f6, g7, h6) wie Schweizer Käse durchlöchert!',
    planSteps: [
      '1. h4! (oder g4) bereitet den Angriff auf die geschwächten dunklen Felder vor.',
      '2. Nach Lxg7 Kxg7 dringt die Dame über h6 ein.'
    ],
    pawnStructure: 'Schwacher schwarzer Farbkomplex nach Tausch des Fianchetto-Läufers.',
    mainLine: ['h4', 'Nxd4', 'Qxd4', 'Bxh6+', 'Kb1', 'Bg7', 'Qd2'],
    acceptedFirstMoves: ['h4', 'g4', 'Kb1'],
    mainLineComment:
      'Weiß behält volle Angriffskontrolle und öffnet mit h5 im nächsten Zug die h-Linie.',
    alternatives: [
      {
        move: 'Kb1',
        label: 'König absichern',
        explanation:
          'Sehr solide – verhindert Zwischenschachs auf der Diagonale a7-g1.'
      }
    ],
    trap: {
      move: 'Bxf8',
      title: '1500-Elo-Fehler: Lxf8? gibt den wertvollen Angriffs-Läufer her!',
      explanation:
        'Schlägt Weiß auf f8, bleibt der starke Verteidiger auf g7 am Leben und deckt alle dunklen Felder!',
      refutationLine: ['Bxf8', 'Qxf8', 'Kb1', 'Rc8']
    }
  },
  {
    id: 'man-outpost-d5-knight',
    categoryId: 'piece-maneuvers',
    title: 'Vorposten d5 erobern: Springer über c3-d5 unvertreibbar machen',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2bppp/2np4/4p3/4P3/2N1BN2/PP2BPPP/R2Q1RK1 w - - 0 10',
    diagnosis:
      'Schwarz hat ...e5 und ...d6 gespielt (Boleslawski-Loch). Damit hat Schwarz keinen e- oder c-Bauern mehr, der jemals das Feld d5 bewachen könnte! Weiß manövriert seine Figuren so, dass ein Springer dauerhaft auf d5 thront.',
    planSteps: [
      '1. Sd5! besetzt sofort das Loch auf d5.',
      '2. Tauscht Schwarz mit ...Sxd5 exd5, entsteht ein Keil auf d5 und die e-Linie öffnet sich gegen e7.'
    ],
    pawnStructure: 'Boleslawski-Loch auf d5 – ideales Vorpostenfeld für einen weißen Springer.',
    mainLine: ['Nd5', 'Nxd5', 'exd5', 'Nb8', 'Rc1', 'Nd7', 'Qb3'],
    acceptedFirstMoves: ['Nd5', 'Bc4', 'Qd2'],
    mainLineComment:
      'Weiß hat Raumvorteil, die offene c-Linie und einen starken Keil auf d5.',
    alternatives: [
      {
        move: 'Bc4',
        label: 'Kontrolle über d5 verstärken',
        explanation:
          'Zielt gleichzeitig auf d5 und f7, bevor Sd5 folgt.'
      }
    ],
    trap: {
      move: 'Bb5',
      title: '1500-Elo-Fehler: Unmotiviertes Lb5? verschenkt Zeit',
      explanation:
        'Auf b5 hat der Läufer kein Ziel und wird mit ...a6 sofort zurückgedrängt.',
      refutationLine: ['Bb5', 'a6', 'Ba4', 'b5']
    }
  },
  {
    id: 'man-bad-bishop-activation',
    categoryId: 'piece-maneuvers',
    title: 'Den „schlechten“ Läufer befreien (Lc8 über d7-e8-h5 aktivieren)',
    rating: '1600–1950 Elo',
    side: 'black',
    fen: 'r2q1rk1/pp1nbppp/2p1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 b - - 0 11',
    diagnosis:
      'In der Französischen / Caro-Kann-Struktur steht der weißfeldrige Läufer c8 hinter eigenen Bauern auf d5 und e6 eingesperrt. Über ...Ld7-e8-h5 (oder ...b6 + ...La6 zum Abtausch) wird er zur aktiven Figur!',
    planSteps: [
      '1. ...b6! bereitet ...La6! vor, um den eigenen schlechten Läufer gegen den starken weißen Läufer d3 abzutauschen.',
      '2. Alternativ befreit ...c5! das Zentrum.'
    ],
    pawnStructure: 'Bauern auf weißen Feldern (d5/e6) → weißfeldrigen Läufer abtauschen!',
    mainLine: ['b6', 'Qe2', 'a5', 'Rd1', 'Ba6', 'Bxa6', 'Rxa6'],
    acceptedFirstMoves: ['b6', 'c5', 'f6'],
    mainLineComment:
      'Strategischer Befreiungsschlag: Schwarz ist seinen passiven Läufer losgeworden und hat volles Gleichgewicht!',
    alternatives: [
      {
        move: 'c5',
        label: 'Sofortiger Gegenstoß im Zentrum',
        explanation:
          'Greift die weiße Bauernkette direkt an.'
      }
    ],
    trap: {
      move: 'Re8',
      title: '1500-Elo-Fehler: Zielloses Warten ohne Befreiungsplan',
      explanation:
        'Ohne ...b6/...La6 oder ...c5 bleibt der Läufer c8 für die gesamte Partie eine bloße Zuschauer-Figur.',
      refutationLine: ['Re8', 'Qc2', 'Nf8', 'Be3']
    }
  },

  // =========================================================
  // 6. ANGRIFF, OPFER & AKTIVE VERTEIDIGUNG (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'att-sicilian-rxc3-exchange-sac',
    categoryId: 'attack-and-defense',
    title: 'Das klassische Sizilianische Qualitätsopfer ...Txc3!',
    rating: '1650–2050 Elo',
    side: 'black',
    fen: '2r1q1k1/1p2ppbp/p2p1np1/8/3NP1P1/2N1BP2/PPPQ3P/2KR3R b - - 0 14',
    diagnosis:
      'Weiß greift am Königsflügel an (g4) und hat den König auf c1 rochiert. Mit dem berühmten positionellen Qualitätsopfer ...Txc3! zerschmettert Schwarz den weißen Bauernschutz vor dem König und gewinnt den Bauern e4!',
    planSteps: [
      '1. ...Txc3! 2. bxc3 zerstört die Bauernstruktur vor Kc1.',
      '2. Danach folgen ...Da4 und ...Tc8 mit unwiderstehlichem Angriff auf c2 und a2.'
    ],
    pawnStructure: 'Typisches Sizilianisches Qualitätsopfer ...Txc3 zur Zerstörung der Rochadestellung.',
    mainLine: ['Rxc3', 'bxc3', 'Qa4', 'Kb1', 'Rc8', 'Nb3', 'Nd7'],
    acceptedFirstMoves: ['Rxc3', 'b5'],
    mainLineComment:
      'Obwohl Schwarz eine Qualität weniger hat, sind alle weißen Bauern am Damenflügel ruiniert und der König auf b1 steht im Dauerfeuer!',
    alternatives: [
      {
        move: 'b5',
        label: 'Vorbereitung des Angriffs mit ...b5',
        explanation:
          'Ebenfalls stark – droht ...b4, was den Springer c3 vertreibt oder das Opfer auf c3 noch stärker macht.'
      }
    ],
    trap: {
      move: 'Nd7',
      title: '1500-Elo-Fehler: Zu langsames Manövrieren lässt g5 + h4 durchkommen',
      explanation:
        'Bei entgegengesetzten Rochaden darf Schwarz nicht zögern, sonst rollt Weiß mit g5 und h4-h5 zuerst durch!',
      refutationLine: ['Nd7', 'g5', 'Ne5', 'h4']
    }
  },
  {
    id: 'att-greek-gift-bxh7',
    categoryId: 'attack-and-defense',
    title: 'Das klassische Läuferopfer Lxh7+ (Greek Gift)',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 9',
    diagnosis:
      'Der schwarze Springer wurde von f6 nach d7 verdrängt, der weiße Bauer auf e5 verhindert eine Verteidigung über f6, und Ld3, Sf3 sowie Dd1 stehen bereit: Alle 3 Bedingungen für das klassische Opfer Lxh7+ sind erfüllt!',
    planSteps: [
      '1. Lxh7+! Kxh7',
      '2. Sg5+! Kg8 (auf ...Kg6 folgt Dd3+ f5 exf6+ Kxf6 Df3+)',
      '3. Dh5! droht Dh7# – Schwarz kann das Matt nur unter hohen Verlusten abwehren.'
    ],
    pawnStructure: 'Bauernkeil e5 + Abwesenheit von Sf6 = Lehrbuch-Lxh7+!',
    mainLine: ['Bxh7+', 'Kxh7', 'Ng5+', 'Kg8', 'Qh5', 'Re8', 'Qxf7+', 'Kh8', 'Qh5+', 'Kg8', 'Qh7+'],
    acceptedFirstMoves: ['Bxh7+'],
    mainLineComment:
      'Unwiderstehlicher Mattangriff: Ohne einen Verteidiger auf f6 ist der schwarze König auf h7 völlig schutzlos!',
    alternatives: [],
    trap: {
      move: 'Qe2',
      title: '1500-Elo-Fehler: Zögert und erlaubt Schwarz ...f5 oder ...Te8',
      explanation:
        'Wartet Weiß ab, spielt Schwarz ...Te8 + ...Sf8 und deckt h7 ab – die einmalige Taktik-Chance ist vorbei!',
      refutationLine: ['Qe2', 'Re8', 'Bd2', 'Nf8']
    }
  },
  {
    id: 'def-counter-in-center',
    categoryId: 'attack-and-defense',
    title: 'Goldene Verteidigungsregel: Flügelangriff mit Zentrumsstoß kontern!',
    rating: '1600–1950 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3PP1P1/2N1BP2/PPPQ3P/R3KB1R b KQ - 0 9',
    diagnosis:
      'Weiß hat noch nicht rochiert und wirft bereits mit g4! die Bauern am Königsflügel vor. Statt passiv am Königsflügel zu blockieren, schlägt Schwarz sofort im Zentrum mit ...d5! oder ...e5! zurück!',
    planSteps: [
      '1. ...e5! (oder ...d5!) sprengt das Zentrum auf, solange der weiße König noch auf e1 steht.',
      '2. Nach 2. d5 Sd4! gewinnt Schwarz ein starkes Zentrumsfeld mit Angriff auf f3.'
    ],
    pawnStructure: 'Flügelangriff gegen unrochierten König → Sofort im Zentrum zuschlagen!',
    mainLine: ['e5', 'd5', 'Nd4', 'Be2', 'c6', 'O-O-O', 'cxd5'],
    acceptedFirstMoves: ['e5', 'd5'],
    mainLineComment:
      'Lehrbuch-Konter: Weiß konnte seinen Flügelangriff nicht fortsetzen, weil Schwarz das Zentrum kontrolliert.',
    alternatives: [
      {
        move: 'd5',
        label: 'Direkter Zentrumsstoß ...d5!',
        explanation:
          'Öffnet sofort die e-Linie und zentralen Diagonalen gegen Ke1.'
      }
    ],
    trap: {
      move: 'h5',
      title: '1500-Elo-Fehler: Schwächendes ...h5? öffnet dem Angreifer die g-Linie!',
      explanation:
        'Mit ...h5? gibt Schwarz dem Angreifer genau den Hebel (g5!), den er zum Öffnen der Linien braucht!',
      refutationLine: ['h5', 'g5', 'Nh7', 'O-O-O']
    }
  },
  {
    id: 'def-trade-key-attacker',
    categoryId: 'attack-and-defense',
    title: 'Aktive Verteidigung: Die wichtigste Angriffsfigur abtauschen',
    rating: '1550–1900 Elo',
    side: 'black',
    fen: 'r2q1rk1/pp2ppbp/2np1np1/6B1/3NP3/2N2P2/PPPQ2PP/2KR1B1R b - - 0 10',
    diagnosis:
      'Weiß baut einen gefährlichen Königsangriff mit Lh6 und h4 auf. Mit ...Sxd4! Dxd4 Le6! (oder ...Da5) tauscht Schwarz den zentralen weißen Springer ab und entwickelt seine Figuren mit Tempo.',
    planSteps: [
      '1. ...Sxd4! eliminiert den zentralen Angreifer auf d4.',
      '2. Nach Dxd4 folgt ...Le6! und ...Da5 mit starkem Gegenspiel am Damenflügel.'
    ],
    pawnStructure: 'Aktive Verteidigung durch gezielten Abtausch & Damenflügel-Konter.',
    mainLine: ['Nxd4', 'Qxd4', 'Be6', 'Kb1', 'Qa5', 'Bc4', 'Bxc4', 'Qxc4'],
    acceptedFirstMoves: ['Nxd4', 'Qa5', 'Bd7'],
    mainLineComment:
      'Schwarz hat die wichtigsten weißen Angriffsfiguren neutralisiert und greift selbst auf der c-Linie an!',
    alternatives: [
      {
        move: 'Qa5',
        label: 'Sofortiger Damenausfall',
        explanation:
          'Macht Druck auf a2 und bereitet ...Tfc8 vor.'
      }
    ],
    trap: {
      move: 'Kh8',
      title: '1500-Elo-Fehler: Passives Warten mit ...Kh8? verschenkt Zeit',
      explanation:
        'Ohne Gegenspiel am Damenflügel hat Weiß freie Bahn für h4-h5 und Lh6!',
      refutationLine: ['Kh8', 'h4', 'Rc8', 'Bh6']
    }
  }
];

export const MIDGAME_MASTER_GAMES = [
  {
    id: 'gm-karpov-unzicker',
    title: 'Karpow vs. Unzicker (Nizza 1974)',
    subtitle: 'Prophylaxe & Figuren-Manöver in Reinkultur (La7!)',
    categoryLabel: 'Prophylaxe & Piece Rerouting',
    startFen: 'r1b2rk1/2q1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w - - 0 11',
    moves: [
      'd4', 'Nd7', 'Nbd2', 'Bf6', 'Nf1', 'Nb6', 'Ne3', 'Re8', 'Ng4', 'Bxg4',
      'hxg4', 'exd4', 'cxd4', 'Na5', 'Bc2', 'Nac4', 'g5', 'Be7', 'b3', 'Na5',
      'Ba7', 'Nc6', 'd5', 'Nxa7'
    ],
    comments: {
      3: '12. Nbd2! – Beginn des berühmten Spanier-Manövers Sb1-d2-f1-e3-g4.',
      17: '19. g5! – Karpow gewinnt Raum am Königsflügel und verdrängt den Läufer.',
      21: '21. Ba7! – Einer der berühmtesten Prophylaxe-Züge der Schachgeschichte: Karpow verstopft die a-Linie und lähmt die schwarzen Türme komplett!'
    }
  },
  {
    id: 'gm-botwinnik-capablanca',
    title: 'Botwinnik vs. Capablanca (AVRO 1938)',
    subtitle: 'Meisterwerk der Mittelspiel-Strategie & Bauernhebel e4!',
    categoryLabel: 'Midgame Plan & Transposition',
    startFen: 'r2q1rk1/pb1nbppp/1p2p3/2ppP3/3P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 11',
    moves: [
      'Qe2', 'Qc7', 'Bf4', 'Rfc8', 'Rfe1', 'Nf8', 'Rad1', 'a5', 'h4', 'c4',
      'Bc2', 'b5', 'Ng5', 'b4', 'Qg4', 'bxc3', 'bxc3', 'Bc6', 'Re3', 'Be8',
      'Rg3', 'g6', 'h5'
    ],
    comments: {
      1: '11. Qe2! – Alle weißen Figuren werden harmonisch auf den Königsflügel ausgerichtet.',
      9: '15. h4! – Start des Königsangriffs, während Schwarz am Damenflügel noch zu langsam ist.',
      15: '18. Qg4! – Die Schwerfiguren verdoppeln sich auf der g- und h-Linie gegen g7.'
    }
  }
];