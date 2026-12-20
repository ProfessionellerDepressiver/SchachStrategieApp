export const MIDGAME_CATEGORIES = [
  {
    id: 'midgame-plan',
    area: 'midgame',
    title: 'Midgame Plan',
    subtitle: 'Ungleichgewichte & Strategische Planfindung',
    badge: 'Silman / Grooten',
    description:
      'Erkenne die 7 Ungleichgewichte (Bauernstruktur, Raum, bessere Leichtfigur, offene Linien) und setze den richtigen langfristigen Plan um.'
  },
  {
    id: 'midgame-transposition',
    area: 'midgame',
    title: 'Midgame Transposition',
    subtitle: 'Strukturwechsel & Bauernhebel',
    badge: 'Flores Rios / Sokolov',
    description:
      'Überführe eine Bauernstruktur durch gezielten Abtausch oder Bauernvorstoß aktiv in einen vorteilhaften Strukturtyp – oder verhindere den gegnerischen Befreiungsschlag.'
  },
  {
    id: 'static-dynamic',
    area: 'midgame',
    title: 'Statik vs. Dynamik',
    subtitle: 'Kritische Momente & Dorfmans Methode',
    badge: 'Dorfman / Gelfand',
    description:
      'Unterscheide statische Vorteile (langsam den Gegner im „Squeeze“ einschnüren) von dynamischen Momenten (sofort zuschlagen, bevor der Vorteil verpufft).'
  },
  {
    id: 'prophylaxis',
    area: 'midgame',
    title: 'Prophylaxe & Ausschluss',
    subtitle: 'Gegnerpläne im Keim ersticken',
    badge: 'Dvoretsky / Karpow',
    description:
      'Frage vor jedem Zug: „Was will mein Gegner tun, wenn ich passe?“ Stoppe seinen Bauernhebel zuerst und nutze das Ausschlussverfahren.'
  },
  {
    id: 'piece-maneuvers',
    area: 'midgame',
    title: 'Figuren-Manöver & Felder',
    subtitle: 'Rerouting & Schwache Farbkomplexe',
    badge: 'Karpow / Nimzowitsch',
    description:
      'Identifiziere deine schlechteste Figur, gruppiere sie über 2–4 Züge auf ein dominantes Feld um und nutze guten Springer gegen schlechten Läufer.'
  },
  {
    id: 'attack-defense',
    area: 'midgame',
    title: 'Angriff, Opfer & Verteidigung',
    subtitle: 'Qualitätsopfer & Aktiver Konter',
    badge: 'Vuković / Aagaard',
    description:
      'Spiele positionelle Qualitätsopfer wie Txc3 zur Strukturzerstörung – und lerne, Flügelangriffe durch Gegenstöße im Zentrum abzuwehren.'
  }
];

export const MIDGAME_LESSONS = [
  // 1. MIDGAME PLAN
  {
    id: 'plan-carlsbad',
    categoryId: 'midgame-plan',
    title: 'Karlsbader Struktur: Der Minderheitsangriff',
    rating: '1550–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 10',
    diagnosis:
      'Halboffene c-Linie für Weiß, halboffene e-Linie für Schwarz. Da Schwarz am Königsflügel mit ...e5/f5 angreifen will, startet Weiß am Damenflügel den klassischen Minderheitsangriff (b2-b4-b5), um auf c6 eine dauerhafte Bauernschwäche zu erzeugen.',
    planSteps: [
      '1. Turm mit Tb1 hinter den b-Bauern stellen (vorbereitende Prophylaxe).',
      '2. Mit b4 und a4 den Vorstoß b5 vorbereiten, ohne dass Schwarz mit ...a5 blockieren kann.',
      '3. Nach bxc6 bxc6 den rückständigen Bauern c6 oder das Feld c5 unter Dauerfeuer nehmen.'
    ],
    pawnStructure: 'Karlsbader Struktur (Weiß: a2,b2,d4,e3 vs. Schwarz: a7,b7,c6,e6).',
    mainLine: ['Rb1', 'Re8', 'b4', 'a6', 'a4', 'e5', 'b5'],
    mainLineComment:
      'Perfekte Ausführung des Minderheitsangriffs: Weiß zwingt Schwarz auf c6 zu einer strukturellen Schwäche oder isoliert den d-Bauern.',
    alternatives: [
      {
        move: 'Qc2',
        label: 'Botwinnik-Zentrumsplan (f3 + e4)',
        explanation:
          'Statt am Damenflügel anzugreifen, bereitet Weiß mit Dc2, Tad1, f3 und e4 einen wuchtigen Zentrums- und Königsangriff vor.'
      }
    ],
    trap: {
      move: 'Ne5',
      title: '1500-Elo-Fehler: Verfrühter Sprung nach e5',
      explanation:
        'Nach Se5? Sxe5 dxe5 Lxe5 verliert Weiß ohne Not seinen starken Angriffs-Läufer auf d3 und nimmt sich selbst jede Initiative am Damenflügel.',
      refutationLine: ['Ne5', 'Nxe5', 'dxe5', 'Bxe5']
    }
  },
  {
    id: 'plan-iqp',
    categoryId: 'midgame-plan',
    title: 'Isolierter Damenbauer (IQP): Figuren-Initiative',
    rating: '1500–1800 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 11',
    diagnosis:
      'Weiß hat einen isolierten Bauern auf d4. Im Endspiel wäre d4 eine Schwäche – im Mittelspiel garantiert er jedoch Raumvorteil, die offenen c- und e-Linien sowie das starke Vorpostenfeld e5.',
    planSteps: [
      '1. Mit Lg5 den wichtigsten Verteidiger und Blockierer auf f6 fesseln.',
      '2. Dame nach e2 und Türme nach d1 und e1 bringen (maximale Figurenaktivität).',
      '3. Im richtigen Moment mit d5! das Zentrum sprengen oder am Königsflügel mattsetzen.'
    ],
    pawnStructure: 'IQP-Struktur (Isolani auf d4). Weiß muss Figurentausch vermeiden und angreifen.',
    mainLine: ['Bg5', 'b6', 'Qe2', 'Bb7', 'Rad1', 'Nb4', 'Bb1'],
    mainLineComment:
      'Weiß behält seinen wichtigen Angriffs-Läufer auf der Diagonale b1-h7 und steht bereit für Se5 oder d5!.',
    alternatives: [
      {
        move: 'Re1',
        label: 'Zentrale Turm-Aktivierung',
        explanation:
          'Stellt den Turm auf die halboffene e-Linie und bereitet ebenfalls Lg5 sowie den Hebel d5 vor.'
      }
    ],
    trap: {
      move: 'd5',
      title: '1500-Elo-Fehler: Verfrühter Vorstoß d5?',
      explanation:
        'Ohne entwickelte Türme verpufft d5? nach exd5 vollkommen: Schwarz befreit seinen Läufer c8, öffnet die e-Linie und gewinnt die Kontrolle über das Zentrum.',
      refutationLine: ['d5', 'exd5', 'Nxd5', 'Nxd5']
    }
  },

  // 2. MIDGAME TRANSPOSITION
  {
    id: 'trans-iqp-to-hanging',
    categoryId: 'midgame-transposition',
    title: 'Strukturwechsel: Vom Isolani zu Hängenden Bauern',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: 'r2q1rk1/1b2bppp/1pn1pn2/2p5/3P4/2N1BN2/PP3PPP/R1BQ1RK1 w - - 0 11',
    diagnosis:
      'Weiß hat einen Isolani auf d4, doch Schwarz hat durch ...b6 und ...c5 die Spannung im Zentrum erhöht. Durch dxc5 transformiert Weiß die Bauernstruktur schlagartig.',
    planSteps: [
      '1. Mit dxc5 den eigenen Isolani auflösen.',
      '2. Nach bxc5 entsteht für Schwarz ein rückständiger c-Bauer auf einer halboffenen Linie.',
      '3. Mit Da4 und Tfd1 sofort Druck auf c6, c5 und die d-Linie aufbauen.'
    ],
    pawnStructure: 'Transformation: IQP → Rückständiger c5-Bauer / Hängendes Bauernpaar.',
    mainLine: ['dxc5', 'bxc5', 'Qa4', 'Qc7', 'Rfd1', 'Rfd8'],
    mainLineComment:
      'Die Struktur hat sich komplett gedreht: Weiß hat keine Schwäche mehr, während der schwarze Bauer auf c5 langfristig verwundbar bleibt.',
    alternatives: [
      {
        move: 'Qa4',
        label: 'Spannung aufrechterhalten',
        explanation:
          'Aktiviert zuerst die Dame und zwingt Schwarz zu einer Entscheidung im Zentrum.'
      }
    ],
    trap: {
      move: 'd5',
      title: '1500-Elo-Fehler: Taktische Vereinfachung d5?',
      explanation:
        'Nach d5? exd5 Sxd5 Sxd5 Dxd5 tauscht Schwarz alle aktiven Figuren ab und behält im Endspiel eine gesunde Damenflügel-Mehrheit.',
      refutationLine: ['d5', 'exd5', 'Nxd5', 'Nxd5', 'Qxd5']
    }
  },
  {
    id: 'trans-french-chain',
    categoryId: 'midgame-transposition',
    title: 'Französische Bauernkette aufbrechen (Te1 + Lf1 + dxc5)',
    rating: '1600–1900 Elo',
    side: 'white',
    fen: 'r1bqk2r/pp1nbppp/2p1pn2/3pP3/3P4/2N2N2/PPP1BPPP/R1BQ1RK1 w kq - 2 8',
    diagnosis:
      'Blockiertes Zentrum (d4/e5 gegen d5/e6). Wenn Schwarz mit ...c5 den Stützpunkt d4 angreift, muss Weiß seine Figuren rechtzeitig umgruppieren, um das Zentrum kontrolliert zu öffnen.',
    planSteps: [
      '1. Te1 räumt f1 für den Läufer, damit e5 gedeckt bleibt.',
      '2. Nach ...c5 kann Weiß mit dxc5 die Struktur öffnen und das Feld d4 für seine Figuren gewinnen.'
    ],
    pawnStructure: 'Französische Bauernkette → Offenes Zentrum mit starkem Feld d4.',
    mainLine: ['Re1', 'O-O', 'Bf1', 'c5', 'dxc5', 'Nxc5'],
    mainLineComment:
      'Durch dxc5 hat Weiß die Diagonale für seinen Läufer c1 geöffnet und das Schlüsselfeld d4 unter Kontrolle gebracht.',
    alternatives: [
      {
        move: 'Bf4',
        label: 'Stützung von e5',
        explanation:
          'Entwickelt den Läufer aktiv und überdeckt das Schlüsselfeld e5 vor dem schwarzen Gegenstoß.'
      }
    ],
    trap: {
      move: 'Bd3',
      title: '1500-Elo-Fehler: Ungeschützter Läufer auf d3',
      explanation:
        'Auf d3 steht der Läufer nach ...c5 und ...cxd4 im Taktik-Fokus, und Schwarz gewinnt wertvolle Tempi gegen das weiße Zentrum.',
      refutationLine: ['Bd3', 'c5', 'dxc5', 'Nxc5']
    }
  },

  // 3. STATIK VS. DYNAMIK
  {
    id: 'stat-dyn-maroczy',
    categoryId: 'static-dynamic',
    title: 'Dorfmans kritischer Moment: Dynamik gegen den Maróczy-Bind',
    rating: '1650–2000 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/2PNP3/2N1B3/PP2BPPP/R2Q1RK1 b - - 2 9',
    diagnosis:
      'Statisch steht Weiß durch die Zange c4+e4 und das Läuferpaar besser. Nach Dorfmans Methode darf Schwarz nicht passiv warten, sondern muss durch gezielten Abtausch und den Hebel ...b5 dynamisches Gegenspiel erzeugen.',
    planSteps: [
      '1. Mit ...Sxd4 einen Angreifer abtauschen und den Läufer nach e6 bringen.',
      '2. Mit ...Da5, ...Tfc8 und ...a6 den dynamischen Vorstoß ...b5! vorbereiten.',
      '3. Den weißen Bauern auf c4 unter Druck setzen, bevor Weiß am Königsflügel angreift.'
    ],
    pawnStructure: 'Maróczy-Bind (Weiß: c4, e4 vs. Schwarz: d6, e7). Kampf um b5 und d5.',
    mainLine: ['Nxd4', 'Bxd4', 'Be6', 'Qd2', 'Qa5', 'Rfd1', 'Rfc8', 'b3', 'a6'],
    mainLineComment:
      'Schwarz steht kurz vor dem befreienden Hebel ...b5! und hat volles Gegenspiel am Damenflügel.',
    alternatives: [
      {
        move: 'Ng4',
        label: 'Sofortiger Abtausch des Läuferpaars',
        explanation:
          'Zwingt Weiß zur Aufgabe seines starken schwarzfeldrigen Läufers auf e3 (Lxg4 Lxg4) und vereinfacht die Verteidigung.'
      }
    ],
    trap: {
      move: 'e6',
      title: '1500-Elo-Fehler: Passives Abwarten mit ...e6?',
      explanation:
        'Ohne Gegenhebel auf b5 oder d5 schnürt Weiß Schwarz mit Dd2, Tad1, f3 und b3 komplett ein – eine klassische Niederlage ohne Gegenspiel.',
      refutationLine: ['e6', 'Qd2', 'Qe7', 'Rfd1']
    }
  },
  {
    id: 'stat-dyn-squeeze',
    categoryId: 'static-dynamic',
    title: 'Gelfands „Squeeze“: Statischen Raumvorteil ohne Eile ausbauen',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1pbp/3p1np1/2pPp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 2 10',
    diagnosis:
      'Weiß besitzt einen massiven statischen Raumvorteil im Zentrum (c4, d5, e4). Schwarz kann kaum atmen. Statt überstürzt anzugreifen, verbessert Weiß geduldig seine Figuren für beide Flügel.',
    planSteps: [
      '1. Springer mit Se1-d3 auf das ideale Blockade- und Stützfeld umgruppieren.',
      '2. Von d3 aus unterstützt der Springer sowohl b4 am Damenflügel als auch f4 am Königsflügel.',
      '3. Erst zuschlagen, wenn jede eigene Figur optimal steht.'
    ],
    pawnStructure: 'Königsindische Blockadestruktur mit Raumvorteil für Weiß.',
    mainLine: ['Ne1', 'Ne8', 'Nd3', 'f5', 'Bd2', 'Ndf6', 'f3'],
    mainLineComment:
      'Meisterhafte Kontrolle: Weiß hat f3 stabilisiert und kann nun mit b4 die schwarze Stellung am Damenflügel aufreißen.',
    alternatives: [
      {
        move: 'Bg5',
        label: 'Fesselung vor Umgruppierung',
        explanation:
          'Erschwert Schwarz den Befreiungszug ...f5, da der Springer auf f6 gefesselt ist.'
      }
    ],
    trap: {
      move: 'b4',
      title: '1500-Elo-Fehler: Unvorbereitetes b4?',
      explanation:
        'Nach b4? cxb4! räumt Schwarz das Schlüsselfeld c5 für seinen Springer d7 frei (...Sc5!) und übernimmt sofort die Initiative.',
      refutationLine: ['b4', 'cxb4', 'Na4', 'Nc5']
    }
  },

  // 4. PROPHYLAXE & AUSSCHLUSSVERFAHREN
  {
    id: 'proph-spanish-a4',
    categoryId: 'prophylaxis',
    title: 'Prophylaxe im Spanier: a4! erstickt ...b5 im Keim',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 2 8',
    diagnosis:
      'Typische Spanier-Stellung: Schwarz droht im nächsten Zug mit ...b5 und ...Lb7 Raum am Damenflügel zu gewinnen und den Druck auf e4 zu erhöhen. Prophylaxe hat Vorrang vor dem eigenen Zentrumsaufbau!',
    planSteps: [
      '1. Mit a4! den gegnerischen Plan ...b5 sofort verhindern (auf ...b5 folgt axb5 axb5 Txa8).',
      '2. Danach mit h3 das Feld g4 kontrollieren und erst dann d3/d4 spielen.'
    ],
    pawnStructure: 'Geschlossener Spanier – Kampf um die Initiative am Damenflügel.',
    mainLine: ['a4', 'Bg4', 'h3', 'Bh5', 'd3', 'Re8', 'Nbd2'],
    mainLineComment:
      'Durch a4! hat Weiß den gesamten Damenflügel eingefroren und kann in Ruhe sein Springer-Manöver Sb1-d2-f1-g3 starten.',
    alternatives: [
      {
        move: 'h3',
        label: 'Prophylaxe gegen ...Lg4',
        explanation:
          'Verhindert die Fesselung des Springers f3, erlaubt Schwarz aber sofort ...b5 mit Raumgewinn am Damenflügel.'
      }
    ],
    trap: {
      move: 'd4',
      title: '1500-Elo-Fehler: Unvorbereitetes d4?',
      explanation:
        'Ohne a4 und h3 wird das weiße Zentrum nach ...Lg4 sofort unter Druck gesetzt, und Schwarz bekommt bequemes Gegenspiel mit ...b5.',
      refutationLine: ['d4', 'Bg4', 'd5', 'Na5']
    }
  },
  {
    id: 'proph-kb1',
    categoryId: 'prophylaxis',
    title: 'Die goldene Regel bei langer Rochade: Kb1!',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 2 10',
    diagnosis:
      'Entgegengesetzte Rochaden im Englischen Angriff! Bevor Weiß seinen Bauernsturm mit g4-h4 startet, steht der König auf c1 gefährlich auf der halboffenen c-Linie, und a2 hängt oft in Taktiken.',
    planSteps: [
      '1. Prophylaktisch Kb1! ziehen: Sichert den König und deckt den Bauern a2.',
      '2. Erst danach g4, h4 und h5 spielen, um die h-Linie gegen den schwarzen König zu öffnen.'
    ],
    pawnStructure: 'Sizilianischer Drache / Englischer Angriff mit entgegengesetzten Rochaden.',
    mainLine: ['Kb1', 'Bd7', 'g4', 'Rc8', 'h4', 'Ne5', 'h5'],
    mainLineComment:
      'Dank Kb1! verpuffen alle schwarzen Taktiken auf der c-Linie und a2, während der weiße Angriff auf der h-Linie durchschlägt.',
    alternatives: [
      {
        move: 'g4',
        label: 'Sofortiger Bauernsturm',
        explanation:
          'Schneller, aber riskanter: Schwarz kann über ...Tc8 und ...Sa5-c4 gefährliche Gegendrohungen gegen c2/a2 aufbauen.'
      }
    ],
    trap: {
      move: 'Bh6',
      title: '1500-Elo-Fehler: Verfrühter Läufertausch Lh6?',
      explanation:
        'Wenn Weiß Lh6 spielt, bevor der h-Bauer auf h5 steht, tauscht Schwarz auf h6 ab und nutzt die Zeit für eigenen Angriff auf der c-Linie.',
      refutationLine: ['Bh6', 'Bxh6', 'Qxh6', 'Nxd4']
    }
  },

  // 5. FIGUREN-MANÖVER & FARBKOMPLEXE
  {
    id: 'man-karpov-knight',
    categoryId: 'piece-maneuvers',
    title: 'Karpows Meister-Manöver: Sb1-d2-f1-g3',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/2PP1N2/PP1NBPPP/R1BQR1K1 w - - 2 9',
    diagnosis:
      'Der Springer auf d2 steht ungeschickt: Er hat keine aktiven Felder und blockiert den eigenen Läufer c1. Nach Karpows Prinzip identifizieren wir die schlechteste Figur und führen sie nach g3 (mit Blick auf f5/h5).',
    planSteps: [
      '1. Sf1! macht sofort die Diagonale für den Läufer c1 frei.',
      '2. Sg3 stellt den Springer auf ein ideales Angriffs- und Kontrollfeld.',
      '3. Danach folgt h3 und Lf1/Le3 mit perfekter Harmonie aller Figuren.'
    ],
    pawnStructure: 'Italienisch / Spanisch geschlossenes Zentrum (c3, d3, e4).',
    mainLine: ['Nf1', 'Re8', 'Ng3', 'h6', 'h3', 'Be6', 'Bf1'],
    mainLineComment:
      'Jede weiße Figur arbeitet jetzt harmonisch zusammen – der Springer auf g3 droht jederzeit nach f5 zu springen.',
    alternatives: [
      {
        move: 'b4',
        label: 'Expansion am Damenflügel',
        explanation:
          'Gewinnt Raum am Damenflügel und vertreibt den aktiven Läufer c5 nach a7.'
      }
    ],
    trap: {
      move: 'Nb3',
      title: '1500-Elo-Fehler: Springer ins Abseits auf b3?',
      explanation:
        'Auf b3 steht der Springer nach ...La7 komplett wirkungslos und blockiert zudem die eigenen Damenflügelbauern.',
      refutationLine: ['Nb3', 'Ba7', 'Bg5', 'h6']
    }
  },
  {
    id: 'man-good-knight-bad-bishop',
    categoryId: 'piece-maneuvers',
    title: 'Guter Springer gegen schlechten Läufer (Vorposten e5)',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r2q1rk1/1p1bbppp/2p1pn2/3p4/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 2 12',
    diagnosis:
      'Die schwarzen Bauern stehen auf hellen Feldern (c6, d5, e6) und sperren den eigenen weißfeldrigen Läufer d7 ein. Im Gegenzug sind die schwarzen Felder – insbesondere e5 – extrem schwach.',
    planSteps: [
      '1. Den Springer auf dem unvertreibbaren Vorposten e5 verankern (Se5!).',
      '2. Mit f4 den Springer einbetonieren und einen Königsflügel-Angriff mit Tf3-h3 starten.',
      '3. Niemals den eigenen starken Springer gegen den schlechten Läufer d7 abtauschen!'
    ],
    pawnStructure: 'Slawische / Halbslawische Struktur mit schwachen schwarzen Feldern für Schwarz.',
    mainLine: ['Ne5', 'Be8', 'f4', 'Nd7', 'Rf3', 'f5', 'Rh3'],
    mainLineComment:
      'Der Springer auf e5 dominiert das gesamte Brett, während der Läufer e8 wie ein großer Bauer eingemauert ist.',
    alternatives: [
      {
        move: 'e4',
        label: 'Zentrums-Durchbruch',
        explanation:
          'Nutzt den Entwicklungsvorsprung sofort zur Öffnung des Zentrums.'
      }
    ],
    trap: {
      move: 'Nxd7',
      title: '1500-Elo-Fehler: Tausch des besten Springers (Sxd7?)',
      explanation:
        'Mit Sxd7? Dxd7 erlöst Weiß Schwarz von seinem größten Problem (dem schlechten Läufer) und verliert seinen gesamten strategischen Vorteil!',
      refutationLine: ['Ne5', 'Be8', 'Nxd7', 'Qxd7']
    }
  },

  // 6. ANGRIFF, OPFER & AKTIVE VERTEIDIGUNG
  {
    id: 'atk-exchange-sac',
    categoryId: 'attack-defense',
    title: 'Positionelles Qualitätsopfer im Sizilianer (...Txc3!)',
    rating: '1650–2050 Elo',
    side: 'black',
    fen: '1brq1rk1/1p2ppbp/p2p1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 12',
    diagnosis:
      'Ein Klassiker der Schachstrategie: Für nur eine Qualität (Turm gegen Springer) zerstört Schwarz die weiße Königsstellung (Doppelbauern c2/c3), eliminiert den Verteidiger c3 und übernimmt die dunklen Felder.',
    planSteps: [
      '1. Mit ...Txc3! bxc3 die Bauernstruktur vor Kc1 zertrümmern.',
      '2. Mit ...Dc7 und ...Tc8 den geschwächten Bauern c3 belagern.',
      '3. Über ...Da5 und ...Sd7-b6-c4 unaufhaltsamen Angriff auf den König aufbauen.'
    ],
    pawnStructure: 'Sizilianischer Drache – zersplitterte Damenflügel-Bauern bei Weiß.',
    mainLine: ['Rxc3', 'bxc3', 'Qc7', 'Kb1', 'Rc8', 'Ne2', 'Nd7'],
    mainLineComment:
      'Schwarz hat langfristig totale Kompensation: Der weiße König ist unsicher, die c-Bauern sind schwach und die schwarzen Figuren schwärmen aus.',
    alternatives: [
      {
        move: 'Qa5',
        label: 'Druck ohne sofortiges Opfer',
        explanation:
          'Erhöht erst den Druck auf a2 und c3, bevor ...Txc3 gespielt wird.'
      }
    ],
    trap: {
      move: 'b5',
      title: '1500-Elo-Fehler: Zu langsames ...b5?',
      explanation:
        'Ohne das sofortige Opfer auf c3 hat Weiß Zeit für g4 und Lh6 und kommt am Königsflügel einen Zug früher zum Matt.',
      refutationLine: ['b5', 'g4', 'b4', 'Nd5']
    }
  },
  {
    id: 'atk-counter-center',
    categoryId: 'attack-defense',
    title: 'Aktive Verteidigung: Flügelangriff durch Zentrumskonter (...d5!)',
    rating: '1550–1900 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP1P1/2N1BP2/PPPQ3P/2KR1B1R b - - 0 11',
    diagnosis:
      'Weiß greift am Königsflügel mit g4 an. Die wichtigste Verteidigungsregel der Schachgeschichte lautet: „Ein Flügelangriff wird am besten durch einen Gegenstoß im Zentrum beantwortet!“',
    planSteps: [
      '1. Mit ...d5! sofort das Zentrum sprengen, solange der weiße König noch auf c1 steht.',
      '2. Nach exd5 Sxd5 die zentralen Linien für Dame und Türme öffnen.',
      '3. Der weiße Flügelangriff verliert sofort seine Durchschlagskraft.'
    ],
    pawnStructure: 'Offenes Zentrum gegen Flügelsturm.',
    mainLine: ['d5', 'exd5', 'Nxd5', 'Nxc6', 'bxc6', 'Bd4', 'e5'],
    mainLineComment:
      'Schwarz hat das Zentrum übernommen, die Diagonale für Lc8 geöffnet und den weißen Flügelangriff komplett gestoppt.',
    alternatives: [
      {
        move: 'Nxd4',
        label: 'Entlastung durch Figurentausch',
        explanation:
          'Tauscht einen Angreifer ab und bereitet danach ebenfalls ...d5 oder ...Da5 vor.'
      }
    ],
    trap: {
      move: 'h6',
      title: '1500-Elo-Fehler: Passives ...h6? als Angriffshaken',
      explanation:
        'Züge wie ...h6? helfen dem Angreifer! Weiß spielt einfach h4-h5 und öffnet die h-Linie direkt auf den schwarzen König.',
      refutationLine: ['h6', 'h4', 'h5', 'gxh5']
    }
  }
];

export const MIDGAME_MASTER_GAMES = [
  {
    id: 'gm-rubinstein-salwe',
    title: 'Rubinstein vs. Salwe (Lodz 1908)',
    subtitle: 'Beherrschung schwacher Felder & der c-Linie',
    categoryLabel: 'Midgame Plan & Felder',
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    moves: [
      'd4', 'd5', 'Nf3', 'c5', 'c4', 'e6', 'cxd5', 'exd5', 'Nc3', 'Nf6',
      'g3', 'Nc6', 'Bg2', 'cxd4', 'Nxd4', 'Qb6', 'Nxc6', 'bxc6', 'O-O', 'Be7',
      'Na4', 'Qb5', 'Be3', 'O-O', 'Rc1', 'Bg4', 'f3', 'Be6', 'Bc5', 'Rfe8',
      'Rf2', 'Nd7', 'Bxe7', 'Rxe7', 'Qd4', 'Ree8', 'Bf1', 'Rec8', 'e3', 'Qb7',
      'Nc5', 'Nxc5', 'Rxc5'
    ],
    comments: {
      21: '11. Na4! – Rubinstein visiert sofort das schwache Feld c5 an, das durch den hängenden c6-Bauern entstanden ist.',
      29: '15. Bc5! – Der Schlüsselzug: Weiß tauscht den einzigen Verteidiger der schwarzen Felder ab.',
      41: '21. Nc5! – Der Springer besetzt den Außenposten c5 und blockiert den gesamten Damenflügel.',
      43: '22. Rxc5! – Lehrbuch-Beispiel für totale strategische Dominanz: Weiß kontrolliert c5, d4 und die c-Linie.'
    }
  },
  {
    id: 'gm-kasparov-karpov',
    title: 'Kasparow vs. Karpow (WM 1985, Partie 16)',
    subtitle: 'Der unsterbliche Springer-Vorposten auf d3',
    categoryLabel: 'Figuren-Manöver & Dynamik',
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    moves: [
      'e4', 'c5', 'Nf3', 'e6', 'd4', 'cxd4', 'Nxd4', 'Nc6', 'Nb5', 'd6',
      'c4', 'Nf6', 'N1c3', 'a6', 'Na3', 'd5', 'cxd5', 'exd5', 'exd5', 'Nb4',
      'Be2', 'Bc5', 'O-O', 'O-O', 'Bf3', 'Bf5', 'Bg5', 'Re8', 'Qd2', 'b5',
      'Rad1', 'Nd3', 'Nab1', 'h6', 'Bh4', 'b4', 'Na4', 'Bd6', 'Bg3', 'Rc8',
      'b3', 'g5', 'Bxd6', 'Qxd6', 'g3', 'Nd7', 'Bg2', 'Qf6', 'a3', 'a5',
      'axb4', 'axb4', 'Qa2', 'Bg6', 'd6', 'g4', 'Qd2', 'Kg7', 'f3', 'Qxd6',
      'fxg4', 'Qd4+', 'Kh1', 'Nf6', 'Rf4', 'Ne4', 'Qxd3', 'Nf2+', 'Rxf2', 'Bxd3',
      'Rfd2', 'Qe3', 'Rxd3', 'Rc1', 'Nb2', 'Qf2', 'Nd2', 'Rxd1+', 'Nxd1', 'Re1+'
    ],
    comments: {
      32: '16... Nd3! – Karpow pflanzt seinen Springer tief ins weiße Lager; er lähmt die gesamte weiße Koordination.',
      42: '21... g5! – Dynamische Einschnürung am Königsflügel, während der Oktopus-Springer auf d3 alle Linien blockiert.',
      68: '34... Nf2+! – Taktischer Abschluss einer strategischen Meisterleistung.'
    }
  },
  {
    id: 'gm-botwinnik-capablanca',
    title: 'Botwinnik vs. Capablanca (AVRO 1938)',
    subtitle: 'Struktur-Transformation & unaufhaltsamer Freibauer',
    categoryLabel: 'Midgame Transposition',
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    moves: [
      'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'e3', 'd5', 'a3', 'Bxc3+',
      'bxc3', 'c5', 'cxd5', 'exd5', 'Bd3', 'O-O', 'Ne2', 'b6', 'O-O', 'Ba6',
      'Bxa6', 'Nxa6', 'Bb2', 'Qd7', 'a4', 'Rfe8', 'Qd3', 'c4', 'Qc2', 'Nb8',
      'Rae1', 'Nc6', 'Ng3', 'Na5', 'f3', 'Nb3', 'e4', 'Qxa4', 'e5', 'Nd7',
      'Qf2', 'g6', 'f4', 'f5', 'exf6', 'Nxf6', 'f5', 'Rxe1', 'Rxe1', 'Re8',
      'Re6', 'Rxe6', 'fxe6', 'Kg7', 'Qf4', 'Qe8', 'Qe5', 'Qe7', 'Ba3', 'Qxa3',
      'Nh5+', 'gxh5', 'Qg5+', 'Kf8', 'Qxf6+', 'Kg8', 'e7', 'Qc1+', 'Kf2', 'Qc2+',
      'Kg3', 'Qd3+', 'Kh4', 'Qe4+', 'Kxh5', 'Qe2+', 'Kh4', 'Qe4+', 'g4', 'Qe1+',
      'Kh5'
    ],
    comments: {
      37: '19. e4! – Botwinnik opfert den Randbauern a4, um das Zentrum mit e4-e5 und f4-f5 aufzusprengen.',
      59: '30. Ba3!! – Ein historisches Läuferopfer, um die Ablenkung der Dame und den Durchmarsch e6-e7 zu erzwingen.',
      61: '31. Nh5+! – Räumt die g-Linie für die Dame, damit der Freibauer e7 nicht mehr aufzuhalten ist.'
    }
  }
];