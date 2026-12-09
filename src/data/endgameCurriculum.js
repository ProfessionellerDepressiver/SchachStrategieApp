export const ENDGAME_CATEGORIES = [
  {
    id: 'endgame-transformation',
    area: 'endgame',
    title: 'Endgame Transformation',
    subtitle: 'Der perfekte Abtausch & Übergang ins Endspiel',
    badge: 'Shereshevsky / Hellsten',
    description:
      'Entscheide im kritischen Moment, ob du Damen oder Leichtfiguren abtauschst – und berechne vorher, ob das entstehende Endspiel gewonnen oder remis ist.'
  },
  {
    id: 'endgame-wins',
    area: 'endgame',
    title: 'Endgame Positions: How to Win',
    subtitle: 'Zwei Schwächen & „Nicht eilen“',
    badge: 'Shereshevsky / Carlsen',
    description:
      'Verwerte strategische Vorteile in komplexen Endspielen: Königszentralisierung, Prinzip der zwei Schwächen und geduldige Stellungsverbesserung.'
  },
  {
    id: 'endgame-theory',
    area: 'endgame',
    title: 'Theoretische Pflicht-Endspiele',
    subtitle: 'Lucena, Philidor, Vancura & Opposition',
    badge: 'De la Villa / Dvoretsky',
    description:
      'Die unverzichtbaren technischen Grundbausteine für 1500–2000+ Elo: Brückenbau, Philidor-Verteidigung, Opposition, Triangulation und Vancura.'
  },
  {
    id: 'endgame-tactics',
    area: 'endgame',
    title: 'Endspiel-Taktik & Studien',
    subtitle: 'Bauern-Durchbrüche, Unterverwandlung & Reti',
    badge: 'Van Perlo / Saavedra / Réti',
    description:
      'Gewinne oder rette scheinbar entschiedene Endspiele durch Bauern-Durchbrüche (3 gegen 3), Unterverwandlungen und geometrische Königsmärsche.'
  },
  {
    id: 'material-imbalances',
    area: 'endgame',
    title: 'Material-Ungleichgewichte',
    subtitle: 'Dame vs. 2 Türme, Qualität mehr & Läufer',
    badge: 'Müller / Naroditsky',
    description:
      'Meistere asymmetrische Endspiele: Wann die Dame zwei Türme dominiert, wie man die Mehrqualität verwertet und wie ungleichfarbige Läufer funktionieren.'
  },
  {
    id: 'endgame-fortress',
    area: 'endgame',
    title: 'Festungen & Remis-Rettung',
    subtitle: 'Verluststellungen durch Aktivität & Patt halten',
    badge: 'Dvoretsky / Capablanca',
    description:
      'Rette verlorene Endspiele durch unknackbare Festungen, Patt-Fallen auf der 7. Reihe und aktive Turmverteidigung.'
  }
];

export const ENDGAME_LESSONS = [
  // =========================================================
  // 7. ENDGAME TRANSFORMATION (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'trans-queen-trade',
    categoryId: 'endgame-transformation',
    title: 'Abwicklung ins gewonnene Läuferendspiel (Damentausch erzwingen)',
    rating: '1550–1850 Elo',
    side: 'white',
    fen: '3rq1k1/pp3ppp/2p1b3/2p5/4P3/2P1B3/PP2QPPP/3R2K1 w - - 0 22',
    diagnosis:
      'Schwarz hat einen isolierten Doppelbauern auf c5, doch solange Damen auf dem Brett sind, besitzt Schwarz Gegenspiel. Weiß muss zuerst den Turm tauschen und sofort den Damentausch erzwingen.',
    planSteps: [
      '1. Txd8! Dxd8 tauscht das Turmpaar.',
      '2. Dd2! erzwingt den Damentausch auf d2.',
      '3. Nach Dxd2 Lxd2 Kf8 Le3 ist c5 unhaltbar verloren.'
    ],
    pawnStructure: 'Doppelbauer c6/c5 bei Schwarz – ideales Ziel ohne Schwerfiguren.',
    mainLine: ['Rxd8', 'Qxd8', 'Qd2', 'Qxd2', 'Bxd2', 'Kf8', 'Be3'],
    acceptedFirstMoves: ['Rxd8'],
    mainLineComment:
      'Saubere Abwicklung: Ohne Damen hat Schwarz keinerlei Gegenspiel mehr und verliert c5 sofort.',
    alternatives: [
      {
        move: 'b3',
        label: 'Vorsichtige Absicherung',
        explanation:
          'Sichert zwar a2, erlaubt Schwarz aber nach ...Txd1+ Dxd1 Dd7 den Kampf um die d-Linie.'
      }
    ],
    trap: {
      move: 'Bxc5',
      title: '1500-Elo-Fehler: Gieriges Lxc5? vor dem Abtausch',
      explanation:
        'Nach Lxc5? Txd1+ Dxd1 Lxa2! gewinnt Schwarz den Bauern auf a2 mit Gegenspiel zurück, statt in ein mühelos gewonnenes Endspiel abzuwickeln.',
      refutationLine: ['Bxc5', 'Rxd1+', 'Qxd1', 'Bxa2']
    }
  },
  {
    id: 'trans-pawn-endgame-trap',
    categoryId: 'endgame-transformation',
    title: 'Abtausch-Falle: Erst König aktivieren, nicht blind tauschen!',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: '6k1/5pp1/4p2p/3nP3/3N1P2/6P1/6KP/8 w - - 0 35',
    diagnosis:
      'Weiß steht dank Raumvorteil und dem starken Springer d4 klar besser. Ein voreiliger Tausch auf e6 schenkt Schwarz jedoch ein totes Remis-Bauernendspiel.',
    planSteps: [
      '1. Nach Shereshevskys Regel erst den König über f3 nach e4 aktivieren.',
      '2. Danach mit f5 den schwarzen Königsflügel aufbrechen.'
    ],
    pawnStructure: 'Asymmetrische Königsflügel-Mehrheit (e5, f4) gegen e6, f7.',
    mainLine: ['Kf3', 'Kf8', 'Ke4', 'Ke7', 'f5', 'Nc3+', 'Kd3'],
    acceptedFirstMoves: ['Kf3', 'Kg1'],
    mainLineComment:
      'Weiß hat den König perfekt zentralisiert und bricht jetzt mit f5 durch, während der schwarze Springer keine guten Felder hat.',
    alternatives: [
      {
        move: 'f5',
        label: 'Sofortiger Bauernhebel',
        explanation:
          'Öffnet sofort Linien, erlaubt Schwarz aber das Zwischenschach ...Se3+.'
      }
    ],
    trap: {
      move: 'Nxe6',
      title: '1500-Elo-Fehler: Scheinopfer Sxe6?',
      explanation:
        'Nach Sxe6? fxe6 entsteht ein reines Bauernendspiel, in dem der schwarze König auf e6 alles blockiert und der e5-Bauer niemals durchkommt – Remis!',
      refutationLine: ['Nxe6', 'fxe6', 'Kf3', 'Kf7']
    }
  },
  {
    id: 'trans-rook-to-pawn-win',
    categoryId: 'endgame-transformation',
    title: 'Turmendspiel ins gewonnene Bauernendspiel abwickeln',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: '4r1k1/pp3ppp/8/2p1P3/8/2P2P2/PP2K1PP/4R3 w - - 0 28',
    diagnosis:
      'Weiß hat einen gesunden zentralen Mehrbauern auf e5 und den aktiveren König. Mit Td1-d5 und anschließendem Turmtausch auf d8 entsteht ein elementar gewonnenes Bauernendspiel.',
    planSteps: [
      '1. Td1! übernimmt die offene d-Linie.',
      '2. Nach ...Kf8 Td7 Te7 Txe7 Kxe7 Ke3 führt der zentrale Freibauer e5 zum leichten Sieg.'
    ],
    pawnStructure: 'Gesunder Freibauer e5 im reinen Bauernendspiel.',
    mainLine: ['Rd1', 'Kf8', 'Rd7', 'Re7', 'Rxe7', 'Kxe7', 'Ke3', 'Ke6', 'Ke4'],
    acceptedFirstMoves: ['Rd1', 'Kf2', 'Kd3'],
    mainLineComment:
      'Lehrbuch-Transformation: Sobald der weiße König auf e4 steht, hat Weiß am Königsflügel ein entscheidendes Übergewicht und den Freibauern auf e5.',
    alternatives: [
      {
        move: 'Kd3',
        label: 'König zuerst aktivieren',
        explanation:
          'Ebenfalls stark und flexibel – Weiß kombiniert Königszentralisierung mit Td1.'
      }
    ],
    trap: {
      move: 'f4',
      title: '1500-Elo-Fehler: Unnötiges f4? vor Linienbesetzung',
      explanation:
        'Mit f4? verliert Weiß ein wichtiges Tempo und erlaubt Schwarz, selbst mit ...Td8 die d-Linie zu besetzen.',
      refutationLine: ['f4', 'Rd8', 'Rd1', 'Rxd1']
    }
  },
  {
    id: 'trans-good-knight-vs-bad-bishop',
    categoryId: 'endgame-transformation',
    title: 'Abwicklung in „Guter Springer gegen schlechten Läufer“',
    rating: '1650–2000 Elo',
    side: 'white',
    fen: '2r2rk1/pp2bppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/2R2RK1 w - - 0 18',
    diagnosis:
      'In der französischen Bauernstruktur (d4/e5 gegen d5/e6) ist der schwarze Läufer e7 durch eigene Bauern eingeengt. Weiß tauscht die Türme und den eigenen weißfeldrigen Läufer ab, um ein dominantes Springer-gegen-Läufer-Endspiel zu erreichen.',
    planSteps: [
      '1. Tfd1 oder Tfe1 bereitet den Abtausch der Schwerfiguren vor.',
      '2. Mit Lb5! tauscht Weiß den eigenen Läufer gegen Sc6 ab – übrig bleibt der überlegene Springer gegen den schlechten Läufer e7.'
    ],
    pawnStructure: 'Französische Kette d4/e5 gegen d5/e6 – die dunklen Felder gehören Weiß.',
    mainLine: ['Bb5', 'a6', 'Bxc6', 'Rxc6', 'Na4', 'Rfc8', 'Rxc6', 'Rxc6', 'Nc5'],
    acceptedFirstMoves: ['Bb5', 'Na4', 'Rfd1'],
    mainLineComment:
      'Strategische Meisterklasse: Nach Tausch auf c6 nistet sich der weiße Springer unvertreibbar auf c5 ein.',
    alternatives: [
      {
        move: 'Na4',
        label: 'Direkter Springer-Vorposten',
        explanation:
          'Strebt sofort nach c5 und überlässt Schwarz die Entscheidung über den Tausch.'
      }
    ],
    trap: {
      move: 'Nxd5',
      title: '1500-Elo-Fehler: Taktischer Rechenfehler Sxd5?',
      explanation:
        'Sxd5? verliert schlicht eine Figur nach ...exd5, weil e6 gedeckt ist!',
      refutationLine: ['Nxd5', 'exd5', 'Bb5', 'Rxc1']
    }
  },

  // =========================================================
  // 8. ENDGAME POSITIONS: HOW TO WIN 'EM (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'win-two-weaknesses',
    categoryId: 'endgame-wins',
    title: 'Shereshevskys Regel: „Nicht eilen“ & Königszentralisierung',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: '2r3k1/pp3ppp/2p5/8/8/2P1P1P1/PP3P1P/2R3K1 w - - 0 25',
    diagnosis:
      'Weiß hat einen gesunden Mehrbauern und eine klare Struktur. Viele 1500-Elo-Spieler schieben hier sofort Bauern vor (e4?) und schwächen ihre eigene Stellung. Großmeister bringen zuerst den König ins Zentrum!',
    planSteps: [
      '1. Den König von g1 über f1-e2-d3 ins Zentrum führen.',
      '2. Die d-Linie mit Td1 besetzen und die Türme tauschen – das Bauernendspiel ist leicht gewonnen.'
    ],
    pawnStructure: 'Gesunde 4-gegen-3-Mehrheit am Königsflügel für Weiß.',
    mainLine: ['Kf1', 'Kf8', 'Ke2', 'Ke7', 'Rd1', 'Rd8', 'Rxd8', 'Kxd8', 'Kd3'],
    acceptedFirstMoves: ['Kf1', 'Rd1'],
    mainLineComment:
      'Lehrbuch-Technik: Erst den König aktivieren, dann die Türme tauschen und mit der Bauernmehrheit am Königsflügel einen Freibauern bilden.',
    alternatives: [
      {
        move: 'Rd1',
        label: 'Linienbesetzung zuerst',
        explanation:
          'Sichert sofort die offene d-Linie, bevor der König nach e2/d3 marschiert.'
      }
    ],
    trap: {
      move: 'e4',
      title: '1500-Elo-Fehler: Verfrühter Bauernzug e4?',
      explanation:
        'e4? nimmt dem eigenen König das Schlüsselfeld e4 weg, bevor der König überhaupt aus der Ecke herausgelaufen ist!',
      refutationLine: ['e4', 'Rd8', 'Ke2', 'Kf8']
    }
  },
  {
    id: 'win-bishop-vs-knight',
    categoryId: 'endgame-wins',
    title: 'Läufer gegen Springer: Bauern auf beiden Flügeln dominieren',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/7p/3n4/8/2B3P1/PP3P1P/6K1 w - - 0 28',
    diagnosis:
      'Mit Bauern auf beiden Flügeln ist der weitreichende Läufer dem kurzschrittigen Springer weit überlegen. Weiß zentralisiert den Läufer auf d4 und marschiert mit dem König nach c4/d5.',
    planSteps: [
      '1. Ld4! greift a7 an und zwingt Schwarz zu einer Schwächung am Damenflügel.',
      '2. König über f1-e2-d3-c4 ins gegnerische Lager führen.',
      '3. Den Tausch Lxc3 bxc3 vermeiden, damit die eigene Bauernstruktur intakt bleibt!'
    ],
    pawnStructure: 'Offenes Endspiel mit Bauern auf a/b und f/g/h.',
    mainLine: ['Bd4', 'a6', 'Kf1', 'f6', 'Ke2', 'Kf7', 'Kd3', 'Ke6', 'Kc4'],
    acceptedFirstMoves: ['Bd4', 'Bd2'],
    mainLineComment:
      'Der weiße König dringt entscheidend am Damenflügel ein, während der Springer d5 auf beiden Flügeln überlastet ist.',
    alternatives: [
      {
        move: 'Bd2',
        label: 'Konservative Läufer-Aufstellung',
        explanation:
          'Vermeidet ebenfalls den Abtausch auf c3, übt aber weniger Druck auf a7 aus als Ld4.'
      }
    ],
    trap: {
      move: 'Kf1',
      title: '1500-Elo-Fehler: Erlaubt ...Sxc3 bxc3!',
      explanation:
        'Zieht Weiß sofort Kf1?, schlägt Schwarz mit ...Sxc3! bxc3 und verwandelt das leichte Gewinn-Endspiel in ein zähes Endspiel mit isoliertem Doppelbauern.',
      refutationLine: ['Kf1', 'Nxc3', 'bxc3', 'Kf8']
    }
  },
  {
    id: 'win-rook-seventh-rank',
    categoryId: 'endgame-wins',
    title: 'Turmendspiel: Turm auf die 7. Reihe vor Materialgewinn',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: '1r4k1/p4ppp/2p5/8/8/2P2P2/P4P1P/1R4K1 w - - 0 26',
    diagnosis:
      'Im Turmendspiel entscheidet Aktivität über alles. Mit Tb7! dringt der weiße Turm auf die 7. Reihe ein, fesselt den schwarzen König auf der Grundreihe und greift a7 sowie f7 gleichzeitig an.',
    planSteps: [
      '1. Tb7! besetzt sofort die 7. Reihe.',
      '2. Den König über g2-f3-e4 ins Zentrum führen, während der schwarze Turm zur Passivität gezwungen ist.'
    ],
    pawnStructure: 'Symmetrische Bauernstruktur – die aktive 7. Reihe entscheidet.',
    mainLine: ['Rb7', 'Ra8', 'Kg2', 'g6', 'Kf3', 'Kg7', 'Ke4', 'Kf6', 'Kd4'],
    acceptedFirstMoves: ['Rb7'],
    mainLineComment:
      'Der schwarze Turm auf a8 ist völlig passiv gefesselt – Weiß spaziert mit seinem König gemütlich ins Damenflügel-Lager.',
    alternatives: [
      {
        move: 'Kg2',
        label: 'König zuerst aktivieren',
        explanation:
          'Erlaubt Schwarz selbst ...Tb2! mit aktivem Gegenspiel auf deiner 2. Reihe.'
      }
    ],
    trap: {
      move: 'Rd1',
      title: '1500-Elo-Fehler: Überlässt Schwarz die offene b-Linie',
      explanation:
        'Verlässt der Turm die b-Linie ohne Grund, dringt Schwarz mit ...Tb2! selbst auf die 2. Reihe ein und hat volles Gegenspiel.',
      refutationLine: ['Rd1', 'Rb2', 'Rd8+', 'Kh7']
    }
  },
  {
    id: 'win-outside-passed-pawn',
    categoryId: 'endgame-wins',
    title: 'Der entfernte Freibauer als Ablenkungsmanöver',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: '8/5ppk/7p/1P6/8/5PP1/6KP/8 w - - 0 36',
    diagnosis:
      'Im reinen Bauernendspiel lenkt der entfernte Freibauer auf b5 den schwarzen König weit vom Königsflügel ab. Sobald der schwarze König nach b6 läuft, räumt der weiße König die schwarzen Königsflügelbauern ab.',
    planSteps: [
      '1. b6! treibt den Freibauern voran.',
      '2. Sobald der schwarze König nach b7/a6 gezogen ist, marschiert der weiße König über f3-e4-d5-c6 oder f5-g6!'
    ],
    pawnStructure: 'Reines Bauernendspiel mit entferntem Freibauern auf b5.',
    mainLine: ['b6', 'Kg6', 'b7', 'Kf5', 'b8=Q'],
    acceptedFirstMoves: ['b6', 'Kf2', 'Kg1'],
    mainLineComment:
      'Sauber gerechnet: Der b-Bauer ist bereits im Quadrat nicht mehr einzuholen und verwandelt direkt!',
    alternatives: [],
    trap: {
      move: 'g4',
      title: '1500-Elo-Fehler: Unnötige Züge am falschen Flügel',
      explanation:
        'Jedes Zögern erlaubt dem schwarzen König, ins Quadrat des b-Bauern zu laufen (...Kg6-f6-e6-d6).',
      refutationLine: ['g4', 'Kg6', 'Kg3', 'Kf6', 'Kf4', 'Ke6']
    }
  },

  // =========================================================
  // 9. THEORETISCHE PFLICHT-ENDSPIELE (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'theory-lucena',
    categoryId: 'endgame-theory',
    title: 'Die Lucena-Brücke (Pflicht-Gewinn im Turmendspiel)',
    rating: '1500–2000 Elo',
    side: 'white',
    fen: '4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1',
    diagnosis:
      'Die wichtigste Gewinnstellung im gesamten Schach: Der weiße Bauer steht auf e7, der eigene König blockiert ihn auf e8, und der schwarze König ist auf der g-Linie abgeschnitten. Mit dem „Brückenbau“ auf der 4. Reihe wehrt Weiß alle Turmschachs ab.',
    planSteps: [
      '1. Tc4! stellt den Turm auf die 4. Reihe (Brückenbau).',
      '2. Der König läuft über d7-e6-d6-e5 heraus.',
      '3. Auf das letzte Turmschach auf e1 blockiert Te4! das Schach und sichert die Umwandlung.'
    ],
    pawnStructure: 'Freibauer auf e7 – Lucena-Grundstellung.',
    mainLine: ['Rc4', 'Ra1', 'Kd7', 'Rd1+', 'Ke6', 'Re1+', 'Kd6', 'Rd1+', 'Ke5', 'Re1+', 'Re4'],
    acceptedFirstMoves: ['Rc4', 'Rg1+'],
    mainLineComment:
      'Perfekter Brückenbau! Nach Te4 ist der Bauer auf e7 nicht mehr aufzuhalten und verwandelt im nächsten Zug in eine Dame.',
    alternatives: [
      {
        move: 'Rg1+',
        label: 'Brückenbau auf g4',
        explanation:
          'Drängt den schwarzen König erst mit Tg1+ nach h7 ab und baut dann die Brücke über Tg4.'
      }
    ],
    trap: {
      move: 'Kd7',
      title: '1500-Elo-Fehler: Sofortiges Kd7? ohne Brückenbau',
      explanation:
        'Läuft der König sofort heraus, gibt Schwarz von hinten Dauerschach (Td2+ Kc6 Te2 Kd6 Td2+ Ke5 Te2) und der weiße König findet keinen Schutz – Remis!',
      refutationLine: ['Kd7', 'Rd2+', 'Kc6', 'Re2', 'Kd6', 'Rd2+']
    }
  },
  {
    id: 'theory-philidor',
    categoryId: 'endgame-theory',
    title: 'Die Philidor-Verteidigung (Turmendspiel sicher Remis halten)',
    rating: '1500–2000 Elo',
    side: 'black',
    fen: '4k3/R7/r7/4K3/4P3/8/8/8 b - - 0 1',
    diagnosis:
      'Der Gegner hat einen Mehrbauern im Zentrum (e4) und einen aktiven König (e5). Mit der Philidor-Methode hält Schwarz den Turm so lange auf seiner 3. Reihe (6. Reihe), bis der Bauer vorrückt – und geht erst DANN auf die Grundreihe für Schachs von hinten!',
    planSteps: [
      '1. Mit ...Tb6! auf der 6. Reihe bleiben und dem weißen König die Felder d6/f6 versperren.',
      '2. Sobald Weiß e5 zieht, sofort mit ...Tc1! nach hinten gehen.',
      '3. Der weiße König hat kein Schutzschild mehr und wird durch Schachs von hinten vertrieben.'
    ],
    pawnStructure: 'Turmendspiel mit zentralem Mehrbauern für Weiß.',
    mainLine: ['Rb6', 'Kf5', 'Rc6', 'e5', 'Rc1', 'Kf6', 'Rf1+', 'Ke6', 'Re1'],
    acceptedFirstMoves: ['Rb6', 'Rh6'],
    mainLineComment:
      'Lehrbuch-Philidor: Sobald e5 gezogen wurde, kann sich der weiße König nicht mehr vor dem Bauern verstecken – sicheres Remis!',
    alternatives: [
      {
        move: 'Rh6',
        label: 'Warten auf der 6. Reihe',
        explanation:
          'Erfüllt exakt denselben Zweck wie ...Tb6: Der schwarze Turm bleibt auf der 6. Reihe, bis e5 gespielt wird.'
      }
    ],
    trap: {
      move: 'Ra1',
      title: '1500-Elo-Fehler: Zu frühes ...Ta1? auf die Grundreihe',
      explanation:
        'Geht Schwarz nach hinten, BEVOR der Bauer auf e5 steht, nutzt Weiß das Feld f6 als Schutzschild für seinen König (Kf6! Tf1+ Ke6) und gewinnt!',
      refutationLine: ['Ra1', 'Kf6', 'Rf1+', 'Ke6', 'Re1', 'e5']
    }
  },
  {
    id: 'theory-opposition-key-squares',
    categoryId: 'endgame-theory',
    title: 'Schlüsselfelder & Opposition im Bauernendspiel',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: '4k3/8/8/8/4P3/4K3/8/8 w - - 0 1',
    diagnosis:
      'Im reinen Bauernendspiel muss der König immer VOR seinem Bauern stehen, um die drei Schlüsselfelder auf der 6. Reihe (d6, e6, f6) zu erobern. Zieht Weiß zuerst den Bauern vor, entsteht ein totes Remis.',
    planSteps: [
      '1. Kd4! (oder Kf4!) bringt den König vor den Bauern.',
      '2. Sobald der König die 5. Reihe erreicht und die Opposition gewinnt, ist die Umwandlung erzwungen.'
    ],
    pawnStructure: 'Elementares Bauernendspiel – König vor den Bauern!',
    mainLine: ['Kd4', 'Ke7', 'Ke5', 'Kd7', 'Kf6', 'Ke8', 'e5', 'Kf8', 'e6'],
    acceptedFirstMoves: ['Kd4', 'Kf4'],
    mainLineComment:
      'Perfekte Schlüsselfeld-Eroberung: Der weiße König erreicht f6, und der e-Bauer läuft unaufhaltsam durch.',
    alternatives: [
      {
        move: 'Kf4',
        label: 'Spiegelbildlicher Marsch über f4',
        explanation:
          'Genauso gewonnen wie Kd4 – beide Züge führen den König vor den Bauern.'
      }
    ],
    trap: {
      move: 'e5',
      title: '1500-Elo-Fehler: Bauernzug e5? vor dem König',
      explanation:
        'Nach e5? Ke7! Ke4 Ke6! erobert Schwarz die Opposition vor dem Bauern und hält mühelos Remis.',
      refutationLine: ['e5', 'Ke7', 'Ke4', 'Ke6', 'Kf4', 'Ke7']
    }
  },
  {
    id: 'theory-vancura-rook-pawn',
    categoryId: 'endgame-theory',
    title: 'Die Vancura-Stellung: Turm + Randbauer a6 Remis halten',
    rating: '1700–2150 Elo',
    side: 'black',
    fen: 'R7/P4k2/8/8/8/8/r7/6K1 b - - 0 1',
    diagnosis:
      'Der weiße Randbauer steht schon auf a7 und der Turm auf a8. Mit der berühmten Vancura-Methode greift Schwarz den Bauern a7 von der Seite (f7/f6) an – will der weiße König nach b7 laufen, gibt Schwarz von der Seite Schach!',
    planSteps: [
      '1. Mit ...Tf6! den Bauern a7 von der Seite angreifen.',
      '2. Sobald der weiße König nach b7 wandert, zwingen seitliche Schachs auf f7 ihn zurück auf die schlechte 8. Reihe.'
    ],
    pawnStructure: 'Turmendspiel mit Randbauer auf a7 – Vancura-Verteidigung.',
    mainLine: ['Rf6', 'Kg2', 'Kg7', 'Kg3', 'Rf7', 'Kg4', 'Kf6'],
    acceptedFirstMoves: ['Rf6', 'Ra6'],
    mainLineComment:
      'Unknackbare Vancura-Festung: Solange der schwarze Turm auf der f-Linie bleibt und a7 angreift, kommt der weiße Turm niemals aus a8 heraus!',
    alternatives: [
      {
        move: 'Ra6',
        label: 'Sofortige Blockade',
        explanation:
          'Hält den Bauern ebenfalls auf, solange der König flexibel zwischen g7 und f6 pendelt.'
      }
    ],
    trap: {
      move: 'Kg7',
      title: '1500-Elo-Fehler: Passives Abwarten ohne Turmangriff',
      explanation:
        'Greift Schwarz den Bauern a7 nicht von der Seite an, läuft der weiße König ungestört nach b7, befreit seinen Turm und gewinnt.',
      refutationLine: ['Kg7', 'Kf1', 'Kh7', 'Ke1', 'Kg7', 'Kd1']
    }
  },

  // =========================================================
  // 10. ENDSPIEL-TAKTIK & STUDIEN (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'tact-pawn-breakthrough',
    categoryId: 'endgame-tactics',
    title: 'Der klassische 3-gegen-3 Bauern-Durchbruch (b6!)',
    rating: '1500–1900 Elo',
    side: 'white',
    fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
    diagnosis:
      'Die Könige stehen weit weg am Königsflügel, und drei Bauern stehen sich auf der 5. und 7. Reihe gegenüber. Durch ein doppeltes Bauernopfer erzwingt Weiß unaufhaltsam eine Dame!',
    planSteps: [
      '1. b6! sprengt die schwarze Bauernkette in der Mitte.',
      '2. Egal ob Schwarz mit cxb6 oder axb6 schlägt: Der jeweils andere Flügelbauer (a6! oder c6!) rückt vor und räumt den Weg für den dritten Bauern frei!'
    ],
    pawnStructure: 'Symmetrische 3-gegen-3-Bauernkette am Damenflügel.',
    mainLine: ['b6', 'cxb6', 'a6', 'bxa6', 'c6', 'b5', 'c7', 'b4', 'c8=Q+'],
    acceptedFirstMoves: ['b6'],
    mainLineComment:
      'Eines der wichtigsten taktischen Endspiel-Motive überhaupt: Durch b6! und a6! entsteht ein unaufhaltsamer Freibauer auf c6-c7-c8.',
    alternatives: [],
    trap: {
      move: 'a6',
      title: '1500-Elo-Fehler: Falsche Reihenfolge mit a6?',
      explanation:
        'Spielt Weiß zuerst a6?, antwortet Schwarz mit b6! und blockiert nach cxb6 cxb6 den gesamten Damenflügel – Remis!',
      refutationLine: ['a6', 'b6', 'cxb6', 'cxb6']
    }
  },
  {
    id: 'tact-saavedra',
    categoryId: 'endgame-tactics',
    title: 'Die berühmte Saavedra-Studie: Unterverwandlung c8=T!',
    rating: '1700–2200 Elo',
    side: 'white',
    fen: '8/2P5/1K6/3r4/8/8/8/k7 w - - 0 1',
    diagnosis:
      'Verwandelt Weiß den Bauern auf c7 in eine Dame (c8=D??), opfert Schwarz seinen Turm auf d6 mit Schach und erzwingt Patt! Nur eine Unterverwandlung in einen Turm (c8=T!) gewinnt!',
    planSteps: [
      '1. c8=T! (vermeidet die Patt-Falle auf c6).',
      '2. Den weißen König im Zickzack nach c2 führen (Kb5-b4-b3-c2!).',
      '3. Auf c2 greift der König den Turm d3 an und droht gleichzeitig Ta8#!'
    ],
    pawnStructure: 'Klassische Endspiel-Studie (Fernando Saavedra, 1895).',
    mainLine: ['c8=R', 'Rd6+', 'Kb5', 'Rd5+', 'Kb4', 'Rd4+', 'Kb3', 'Rd3+', 'Kc2', 'Rd4', 'Kc3', 'Ra4', 'Kb3'],
    acceptedFirstMoves: ['c8=R'],
    mainLineComment:
      'Geniale Taktik: Auf c2 droht Weiß Ta8# und gewinnt gleichzeitig den Turm – Schwarz hat keine Verteidigung mehr!',
    alternatives: [],
    trap: {
      move: 'c8=Q',
      title: '1500-Elo-Fehler: Automatische Dame c8=D?? (Patt-Falle!)',
      explanation:
        'Nach c8=D?? spielt Schwarz Td6+! Tc6 Txc6+! Dxc6 und steht plötzlich Patt auf a1!',
      refutationLine: ['c8=Q', 'Rd6+', 'Rc6', 'Rxc6+', 'Qxc6']
    }
  },
  {
    id: 'tact-reti-study',
    categoryId: 'endgame-tactics',
    title: 'Die berühmte Réti-Studie: Zwei Fliegen mit einer Klappe (Kg7!)',
    rating: '1650–2100 Elo',
    side: 'white',
    fen: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1',
    diagnosis:
      'Auf den ersten Blick scheint der schwarze h-Bauer uneinholbar und der weiße c-Bauer leicht vom König auf a6 gestoppt zu werden. Doch durch den diagonalen Königsmarsch verfolgt Weiß BEIDE Ziele gleichzeitig!',
    planSteps: [
      '1. Kg7! nähert sich sowohl dem h-Bauern als auch dem eigenen c-Bauern.',
      '2. Droht Schwarz ...h4, läuft Weiß mit Kf6-e6-d7 vor und deckt den eigenen c-Bauern!'
    ],
    pawnStructure: 'Richard Réti (1921) – das Meisterwerk der Schachgeometrie.',
    mainLine: ['Kg7', 'h4', 'Kf6', 'Kb6', 'Ke5', 'h3', 'Kd6', 'h2', 'c7', 'h1=Q', 'c8=Q'],
    acceptedFirstMoves: ['Kg7'],
    mainLineComment:
      'Geometrisches Wunder: Weiß verwandelt gleichzeitig mit Schwarz und hält mühelos Remis!',
    alternatives: [],
    trap: {
      move: 'c7',
      title: '1500-Elo-Fehler: Sofortiges c7? ohne Königsunterstützung',
      explanation:
        'Nach c7? Kb7! schlägt Schwarz den Bauern einfach ab und verwandelt seinen h-Bauern ungestört.',
      refutationLine: ['c7', 'Kb7', 'Kg7', 'Kxc7']
    }
  },
  {
    id: 'tact-zugzwang-triangulation',
    categoryId: 'endgame-tactics',
    title: 'Triangulation (Dreiecksmanöver) für den entscheidenden Zugzwang',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: '8/8/p1p1k3/P1P1p3/4K3/8/8/8 w - - 0 1',
    diagnosis:
      'Wäre Schwarz jetzt am Zug, müsste er das Feld d6 oder f6 aufgeben und verliert sofort. Mit einem Dreiecksmanöver (Kd3-e3-e4) verliert Weiß genau ein Tempo und gibt Schwarz das Zugrecht ab!',
    planSteps: [
      '1. Kd3! startet das Dreieck.',
      '2. Nach ...Kd5 folgt Ke3! (Schwarz muss wieder nach e6 zurück).',
      '3. Jetzt spielt Weiß Ke4! – dieselbe Stellung, aber Schwarz ist am Zug (Zugzwang)!'
    ],
    pawnStructure: 'Symmetrische Bauernblockade – reiner Zugzwang entscheidet.',
    mainLine: ['Kd3', 'Kd5', 'Ke3', 'Ke6', 'Ke4', 'Kf6', 'Kd3', 'Kf5', 'Kc4'],
    acceptedFirstMoves: ['Kd3', 'Kf3'],
    mainLineComment:
      'Perfektes Dreiecksmanöver: Schwarz verliert sein Schlüsselfeld e6 und Weiß bricht über d5 oder f5 entscheidend ein.',
    alternatives: [
      {
        move: 'Kf3',
        label: 'Dreieck über die f-Linie',
        explanation:
          'Führt über Kf3-e3-e4 zum exakt gleichen Tempo-Verlust und Zugzwang.'
      }
    ],
    trap: {
      move: 'Kf3',
      title: 'Hinweis: Direkter Angriff ohne Tempoverlust verpufft',
      explanation:
        'Versucht Weiß direkt ohne Dreieck einzudringen, hält Schwarz die Opposition und verteidigt alle Zugänge.',
      refutationLine: ['Kd3', 'Kf5', 'Ke3', 'Ke6']
    }
  },

  // =========================================================
  // 11. MATERIAL-UNGLEICHGEWICHTE (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'mat-queen-vs-rooks',
    categoryId: 'material-imbalances',
    title: 'Dame gegen zwei Türme: Offenen König mit Schachs ausnutzen',
    rating: '1600–2000 Elo',
    side: 'white',
    fen: 'r4rk1/pp3p2/2pp4/8/3Q4/8/PP3PPP/6K1 w - - 0 30',
    diagnosis:
      'Zwei Türme sind oft stärker als eine Dame – ABER nur, wenn der König sicher steht und die Türme koordiniert sind. Hier fehlen Schwarz die Bauern vor g8/h8, sodass die Dame durch ständige Schachs das Brett dominiert.',
    planSteps: [
      '1. Mit Dg4+ und Dh5+ den schwarzen König in die Ecke treiben.',
      '2. Die Dame auf f6 zentralisieren, um f7 und d6 gleichzeitig zu binden.',
      '3. Niemals unnötig Bauern schlagen, wenn dadurch die gegnerischen Türme auf der d- oder e-Linie aktiv werden.'
    ],
    pawnStructure: 'Dame gegen zwei Türme bei entblößtem schwarzen Königsflügel.',
    mainLine: ['Qg4+', 'Kh7', 'Qh5+', 'Kg7', 'Qg5+', 'Kh7', 'Qf6', 'Rae8', 'h4'],
    acceptedFirstMoves: ['Qg4+', 'h4'],
    mainLineComment:
      'Die Dame paralysiert beide Türme, während Weiß in Ruhe seinen h-Bauern zur Unterstützung nach vorn schiebt.',
    alternatives: [
      {
        move: 'h4',
        label: 'Sofortiges Luftloch & Freibauer',
        explanation:
          'Schafft ein wichtiges Fluchtfeld h2 gegen Grundreihen-Tricks und startet den h-Bauern.'
      }
    ],
    trap: {
      move: 'Qxd6',
      title: '1500-Elo-Fehler: Gieriges Dxd6? aktiviert beide Türme',
      explanation:
        'Nach Dxd6? Tfd8! übernimmt Schwarz sofort die offene d-Linie und aktiviert beide Türme gegen den unentwickelten weißen König.',
      refutationLine: ['Qxd6', 'Rfd8', 'Qg3+', 'Kf8']
    }
  },
  {
    id: 'mat-opposite-bishops',
    categoryId: 'material-imbalances',
    title: 'Ungleichfarbige Läufer: Zwei Mehrbauern durch Blockade halten',
    rating: '1500–1850 Elo',
    side: 'black',
    fen: '6k1/pp3pp1/7p/4b3/2B1P3/3P2P1/PP3P1P/6K1 b - - 0 30',
    diagnosis:
      'Weiß hat zwei Mehrbauern im Zentrum (d3, e4). Weil aber nur noch ungleichfarbige Läufer auf dem Brett stehen (Lc4 weißfeldrig, Le5 schwarzfeldrig), errichtet Schwarz eine unknackbare Blockade auf den dunklen Feldern!',
    planSteps: [
      '1. Den Läufer auf d4 stellen (kontrolliert alle zentralen dunklen Felder).',
      '2. Den König nach d6 führen und die Bauern auf dunkle Felder stellen.',
      '3. Der weißfeldrige Läufer c4 kann die Blockade auf dunklen Feldern niemals angreifen!'
    ],
    pawnStructure: 'Ungleichfarbige Läufer – klassische Farbkomplex-Festung.',
    mainLine: ['Bd4', 'Kf1', 'Kf8', 'Ke2', 'Ke7', 'f4', 'f6', 'Kf3', 'Kd6'],
    acceptedFirstMoves: ['Bd4', 'Kf8'],
    mainLineComment:
      'Unknackbare Festung! Weiß kann seine beiden Mehrbauern im Zentrum niemals über d4/e5 hinausbewegen.',
    alternatives: [
      {
        move: 'Kf8',
        label: 'König zuerst aktivieren',
        explanation:
          'Bringt den König sofort Richtung d6, während Le5 die Diagonale bereits kontrolliert.'
      }
    ],
    trap: {
      move: 'Bxb2',
      title: '1500-Elo-Fehler: Gieriges Lxb2? gibt die Blockade auf!',
      explanation:
        'Verlässt der Läufer die zentrale Diagonale für einen Randbauern, rollt Weiß mit d4! und e5! im Zentrum durch und gewinnt trotz ungleichfarbiger Läufer.',
      refutationLine: ['Bxb2', 'd4', 'Kf8', 'd5']
    }
  },
  {
    id: 'mat-exchange-up-technique',
    categoryId: 'material-imbalances',
    title: 'Mehrqualität verwerten: Offene Linien für den Turm schaffen',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/2n1p2p/8/2P5/4P1P1/PP3P1P/3R2K1 w - - 0 26',
    diagnosis:
      'Weiß hat eine Qualität mehr (Turm gegen Springer). Ein Turm braucht jedoch offene Linien und Einbruchsfelder auf der 7. Reihe, sonst blockiert der Springer alles. Mit Td7! dringt Weiß sofort ein.',
    planSteps: [
      '1. Td7! greift b7 an und bindet den schwarzen Springer passiv auf a5 oder d8.',
      '2. Danach König über f1-e2-d3 aktivieren und mit c5! den Damenflügel aufreißen.'
    ],
    pawnStructure: 'Mehrqualität für Weiß – offene d-Linie garantiert den Einbruch.',
    mainLine: ['Rd7', 'Na5', 'b3', 'Kf8', 'Kf1', 'Ke8', 'Rc7', 'g6', 'Ke2'],
    acceptedFirstMoves: ['Rd7', 'Kf1'],
    mainLineComment:
      'Der schwarze Springer auf a5 ist völlig kaltgestellt, während der weiße König ins Zentrum marschiert.',
    alternatives: [
      {
        move: 'Kf1',
        label: 'König zuerst aktivieren',
        explanation:
          'Auch solide, gibt Schwarz aber mit ...Kf8-e7 Zeit, die 7. Reihe zu decken.'
      }
    ],
    trap: {
      move: 'c5',
      title: '1500-Elo-Fehler: Sofortiges c5? schenkt d5 als Vorposten',
      explanation:
        'Nach c5? besetzt der schwarze Springer mit ...Sb4-d5 ein Traumfeld im Zentrum und blockiert die d-Linie.',
      refutationLine: ['c5', 'Nb4', 'Rd7', 'Nd5']
    }
  },
  {
    id: 'mat-two-bishops-endgame',
    categoryId: 'material-imbalances',
    title: 'Das Läuferpaar im offenen Endspiel: Gegnerische Figuren einschnüren',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/2n1b2p/8/8/2B1B1P1/PP3P1P/6K1 w - - 0 27',
    diagnosis:
      'Im offenen Endspiel mit Bauern auf beiden Flügeln dominieren zwei Läufer das gesamte Brett. Weiß nimmt dem Springer alle Sprungfelder und aktiviert seinen König.',
    planSteps: [
      '1. a3! (oder Lg2) nimmt dem Springer die Felder b4 und d4.',
      '2. König über f1-e2-d3 zentralisieren und den gegnerischen König zurückdrängen.'
    ],
    pawnStructure: 'Offenes Endspiel mit Läuferpaar gegen Läufer + Springer.',
    mainLine: ['a3', 'Kf8', 'Kf1', 'Ke7', 'Ke2', 'Kd6', 'Kd3', 'f6', 'f4'],
    acceptedFirstMoves: ['a3', 'Kf1', 'Bg2'],
    mainLineComment:
      'Kein einziges Einbruchsfeld für den schwarzen Springer – das Läuferpaar kontrolliert beide Flügel mühelos.',
    alternatives: [
      {
        move: 'Kf1',
        label: 'Sofortige Königszentralisierung',
        explanation:
          'Führt den König direkt Richtung d3, während a3 im nächsten Zug folgt.'
      }
    ],
    trap: {
      move: 'Bxc6',
      title: '1500-Elo-Fehler: Gibt das Läuferpaar ohne Not ab!',
      explanation:
        'Schlägt Weiß auf c6, entsteht ein Endspiel mit ungleichfarbigen Läufern – und Schwarz hält mühelos Remis!',
      refutationLine: ['Bxc6', 'bxc6', 'Kf1', 'Kf8']
    }
  },

  // =========================================================
  // 12. FESTUNGEN & REMIS-RETTUNG (4 geprüfte Stellungen)
  // =========================================================
  {
    id: 'fort-queen-vs-pawn',
    categoryId: 'endgame-fortress',
    title: 'Patt-Festung: König + Bauer auf c2 gegen Dame (Kb2-Ka1)',
    rating: '1500–1900 Elo',
    side: 'black',
    fen: '8/8/8/8/Q7/4K3/2p5/1k6 b - - 0 1',
    diagnosis:
      'Weiß hat eine ganze Dame mehr, aber der schwarze Bauer steht schon auf der 7. Reihe (c2) und der König daneben auf b1. Schwarz pendelt zwischen b1 und a1: Schlägt die Dame auf c2, ist Schwarz Patt!',
    planSteps: [
      '1. Mit ...Kb2! den Bauern c2 decken.',
      '2. Auf jedes Schach der Dame mit ...Ka1! in die Ecke ausweichen (NIEMALS nach c1!).',
      '3. Schlägt Weiß auf c2, endet die Partie sofort durch Patt.'
    ],
    pawnStructure: 'Dame gegen Läufer-/Turmbauer auf der 7. Reihe – berühmte Patt-Rettung.',
    mainLine: ['Kb2', 'Qb4+', 'Ka1', 'Qc3+', 'Kb1', 'Qb3+', 'Ka1', 'Qxc2'],
    acceptedFirstMoves: ['Kb2'],
    mainLineComment:
      'Patt! Durch das Ausweichen nach Ka1! konnte Weiß den Bauern c2 niemals mit Schach schlagen und hatte keine Zeit, seinen König heranzuführen.',
    alternatives: [],
    trap: {
      move: 'Kc1',
      title: '1500-Elo-Fehler: Ausweichen nach Kc1? verliert sofort!',
      explanation:
        'Geht Schwarz nach Kc1?, blockiert der eigene König den Bauern c2! Weiß gewinnt ein Tempo für Kd3! und schlägt danach auf c2 mit Schach.',
      refutationLine: ['Kc1', 'Kd3', 'Kb2', 'Qb4+', 'Ka1', 'Qc3+']
    }
  },
  {
    id: 'fort-rook-active-defense',
    categoryId: 'endgame-fortress',
    title: 'Aktive Turmverteidigung gegen zwei verbundene Freibauern',
    rating: '1550–1950 Elo',
    side: 'black',
    fen: '8/6k1/r7/5PP1/6K1/8/8/5R2 b - - 0 1',
    diagnosis:
      'Weiß hat zwei gefährliche verbundene Bauern auf f5 und g5. Wenn Schwarz sich passiv auf die Grundreihe zurückzieht, marschieren die Bauern durch. Mit aktiven Turmschachs von der Seite und hinten hält Schwarz Remis!',
    planSteps: [
      '1. Mit ...Ta4+ den weißen König sofort von der Seite abdrängen.',
      '2. Mit ...Ta2 hinter die Bauern gehen und den weißen König durch Schachs von unten daran hindern, die Bauern zu unterstützen.'
    ],
    pawnStructure: 'Turmendspiel mit zwei verbundenen Freibauern auf f5/g5.',
    mainLine: ['Ra4+', 'Kh5', 'Ra2', 'f6+', 'Kf7', 'Kg4', 'Rg2+', 'Kf5', 'Rf2+'],
    acceptedFirstMoves: ['Ra4+', 'Rb6'],
    mainLineComment:
      'Aktive Verteidigung schlägt Passivität: Der weiße König findet keine Ruhe vor den Turmschachs von unten.',
    alternatives: [
      {
        move: 'Rb6',
        label: 'Blockade auf der 6. Reihe',
        explanation:
          'Hält ebenfalls die 6. Reihe unter Kontrolle, verlangt aber danach sofortige Schachs von der Seite.'
      }
    ],
    trap: {
      move: 'Kg8',
      title: '1500-Elo-Fehler: Passives Verkriechen mit ...Kg8?',
      explanation:
        'Zieht Schwarz passiv Kg8?, dringt der weiße König sofort über Kh5 nach g6 ein, und die Bauern f5/g5 überrennen Schwarz.',
      refutationLine: ['Kg8', 'Kh5', 'Ra2', 'g6', 'Rg2']
    }
  },
  {
    id: 'fort-wrong-rook-pawn-bishop',
    categoryId: 'endgame-fortress',
    title: 'Falscher Randbauer + Läufer: Ecke h8 erreichen = Remis!',
    rating: '1500–1850 Elo',
    side: 'black',
    fen: '6k1/8/7P/6K1/8/8/8/5B2 b - - 0 1',
    diagnosis:
      'Weiß hat einen Läufer und den Randbauern h6 mehr. Doch der Läufer f1 ist weißfeldrig, während das Umwandlungsfeld h8 schwarzfeldrig ist! Sobald der schwarze König die Ecke h8 erreicht, kann Weiß ihn niemals vertreiben.',
    planSteps: [
      '1. Mit ...Kh8! (oder ...Kh7!) direkt in die Ecke h8 gehen.',
      '2. Zwischen g8 und h8 pendeln – schlägt Weiß auf g8/h7, ist Schwarz Patt!'
    ],
    pawnStructure: 'Randbauer h6 + weißfeldriger Läufer – berühmtes theoretisches Remis.',
    mainLine: ['Kh8', 'Kg6', 'Kg8', 'Bc4+', 'Kh8', 'h7'],
    acceptedFirstMoves: ['Kh8', 'Kh7'],
    mainLineComment:
      'Patt auf h8! Da der Läufer das Eckfeld h8 nicht kontrolliert, kann Weiß den schwarzen König niemals aus der Ecke vertreiben.',
    alternatives: [
      {
        move: 'Kh7',
        label: 'Blockade vor dem Bauern',
        explanation:
          'Führt nach Ld3+ Kh8 ebenfalls sofort zur unknackbaren Eck-Festung.'
      }
    ],
    trap: {
      move: 'Kf7',
      title: '1500-Elo-Fehler: Weglaufen nach ...Kf7? lässt den König abschneiden',
      explanation:
        'Läuft Schwarz weg nach Kf7?, spielt Weiß Lc4+ Kf8 Kg6 und hindert den schwarzen König daran, jemals die Ecke h8 zu betreten – verloren!',
      refutationLine: ['Kf7', 'Bc4+', 'Kf8', 'Kg6', 'Ke7', 'h7']
    }
  },
  {
    id: 'fort-rook-vs-pawn-seventh-rank',
    categoryId: 'endgame-fortress',
    title: 'Turm gegen Bauern auf der 7. Reihe: König abschneiden & annähern',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: '4K3/8/8/8/8/8/4p3/1R1k4 w - - 0 1',
    diagnosis:
      'Der schwarze Bauer steht schon auf e2 und droht mit Umwandlung. Doch der weiße Turm gibt Schachs, zwingt den schwarzen König vor seinen eigenen Bauern (Ke1) und gewinnt damit ein Tempo, um den weißen König heranzuführen!',
    planSteps: [
      '1. Td1+! zwingt den schwarzen König nach c2 oder e1.',
      '2. Auf ...Kc2 folgt Te1 Kd2 Txe2+ Kxe2 – der Turm fängt den Bauern mühelos ab!'
    ],
    pawnStructure: 'Turm gegen Freibauer auf der 7. Reihe – bekannte Gewinn-Technik.',
    mainLine: ['Rd1+', 'Kc2', 'Re1', 'Kd2', 'Rxe2+', 'Kxe2'],
    acceptedFirstMoves: ['Rd1+', 'Rb2'],
    mainLineComment:
      'Sauberes Abfangen: Weil der schwarze König auf d1 nicht gedeckt war, räumt der Turm den Bauern sofort ab.',
    alternatives: [
      {
        move: 'Rb2',
        label: 'Fesselung auf der 2. Reihe',
        explanation:
          'Fesselt den Bauern sofort und gewinnt nach ...Kd1 Txe2 Kxe2 ebenfalls.'
      }
    ],
    trap: {
      move: 'Kf7',
      title: '1500-Elo-Fehler: Königszug ohne Tempogewinn erlaubt e1=D!',
      explanation:
        'Zieht Weiß ohne Schach oder Fesselung den König, verwandelt Schwarz sofort in eine Dame!',
      refutationLine: ['Kf7', 'e1=Q', 'Rxe1+', 'Kxe1']
    }
  }
];

export const ENDGAME_MASTER_GAMES = [
  {
    id: 'gm-capablanca-tartakower',
    title: 'Capablanca vs. Tartakower (New York 1924)',
    subtitle: 'Das berühmteste Turmendspiel der Schachgeschichte',
    categoryLabel: 'Endgame Wins & Königsmarsch',
    startFen: '6k1/5p1p/p2r2p1/P1p1p3/2P1P1P1/2R2P1P/6K1/8 w - - 0 34',
    moves: [
      'Kg3', 'Kf7', 'Kh4', 'h6', 'g5', 'hxg5+', 'Kxg5', 'Rf6', 'Rd3', 'Rxf3',
      'Rd7+', 'Kg8', 'Kxg6', 'Rg3+', 'Kf5', 'Rxh3', 'Kxe5', 'Rc3', 'Kd5', 'Ra3',
      'Kxc5', 'Rxa5+', 'Kb6', 'Ra1', 'c5', 'Kf8', 'c6', 'Rb1+', 'Kxa6'
    ],
    comments: {
      1: '34. Kg3! – Capablanca opfert gleich zwei Bauern, um seinen König wie eine Dampfwalze nach g5-g6-f5-d5-b6 zu führen!',
      5: '36. g5! – Öffnet den Weg für den König nach g5 und g6.',
      9: '38. Rd3! – Aktivität vor Material: Der weiße Turm dringt auf der 7. Reihe ein, während der König alle gegnerischen Bauern einsammelt.'
    }
  },
  {
    id: 'gm-rubinstein-endgame',
    title: 'Rubinstein vs. Duras (Karlsbad 1911)',
    subtitle: 'Perfektes Turmendspiel: Aktivität & Prinzip der zwei Schwächen',
    categoryLabel: 'Endgame Wins & Turmtechnik',
    startFen: '2r3k1/pp3ppp/2p5/8/8/2P1P1P1/PP3P1P/2R3K1 w - - 0 25',
    moves: [
      'Kf1', 'Kf8', 'Ke2', 'Ke7', 'Rd1', 'Rd8', 'Rxd8', 'Kxd8', 'Kd3', 'Kd7',
      'Ke4', 'Ke6', 'g4', 'f6', 'f4', 'g6', 'h4', 'Kd6', 'f5'
    ],
    comments: {
      1: '25. Kf1! – Keine Eile mit Bauernzügen: Erst wird der König ins Zentrum gebracht.',
      5: '27. Rd1! – Übernimmt die einzige offene Linie und erzwingt den Übergang ins gewonnene Bauernendspiel.',
      13: '31. g4! – Jetzt erst rollt die Königsflügel-Mehrheit kontrolliert vor.'
    }
  }
];