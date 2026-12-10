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
    subtitle: 'Lucena, Philidor, Opposition & Schlüsselfelder',
    badge: 'De la Villa / Dvoretsky',
    description:
      'Die unverzichtbaren technischen Grundbausteine für 1500–2000+ Elo: Brückenbau, Philidor-Verteidigung, Opposition und Triangulation.'
  },
  {
    id: 'endgame-tactics',
    area: 'endgame',
    title: 'Endspiel-Taktik & Studien',
    subtitle: 'Bauern-Durchbrüche, Unterverwandlung & Patt',
    badge: 'Van Perlo / Saavedra',
    description:
      'Gewinne scheinbar ausgeglichene Endspiele durch versteckte Bauern-Durchbrüche (3 gegen 3), Unterverwandlungen und Zugzwang-Motive.'
  },
  {
    id: 'material-imbalances',
    area: 'endgame',
    title: 'Material-Ungleichgewichte',
    subtitle: 'Dame vs. 2 Türme & Ungleichfarbige Läufer',
    badge: 'Müller / Naroditsky',
    description:
      'Meistere asymmetrische Endspiele: Wann die Dame zwei Türme dominiert und wie ungleichfarbige Läufer als Festung oder Angriffswaffe funktionieren.'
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
  // 7. ENDGAME TRANSFORMATION
  {
    id: 'trans-queen-trade',
    categoryId: 'endgame-transformation',
    title: 'Abwicklung in ein gewonnenes Läuferendspiel (Damentausch erzwingen)',
    rating: '1550–1850 Elo',
    side: 'white',
    fen: '3rq1k1/pp3ppp/2p1b3/2p5/4P3/2P1B3/PP2QPPP/3R2K1 w - - 0 22',
    diagnosis:
      'Schwarz hat einen isolierten Doppelbauern auf c5, doch solange Damen auf dem Brett sind, hat Schwarz Gegenspiel. Weiß muss zuerst den Turm tauschen und dann den Damentausch erzwingen!',
    planSteps: [
      '1. Txd8! Dxd8 tauscht das Turmpaar.',
      '2. Dd2! erzwingt den Damentausch auf d2.',
      '3. Nach Dxd2 Lxd2 Kf8 Le3 ist der Bauer auf c5 unhaltbar verloren.'
    ],
    pawnStructure: 'Doppelbauer c6/c5 bei Schwarz – ideales Ziel nach Abtausch der Schwerfiguren.',
    mainLine: ['Rxd8', 'Qxd8', 'Qd2', 'Qxd2', 'Bxd2', 'Kf8', 'Be3'],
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

  // 8. ENDGAME POSITIONS: HOW TO WIN 'EM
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

  // 9. THEORETISCHE PFLICHT-ENDSPIELE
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

  // 10. ENDSPIEL-TAKTIK & STUDIEN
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

  // 11. MATERIAL-UNGLEICHGEWICHTE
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

  // 12. FESTUNGEN & REMIS-RETTUNG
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
  }
];

export const ENDGAME_MASTER_GAMES = [
  {
    id: 'gm-capablanca-tartakower',
    title: 'Capablanca vs. Tartakower (New York 1924)',
    subtitle: 'Das berühmteste Turmendspiel der Schachgeschichte (Königsmarsch)',
    categoryLabel: 'Endgame Wins & Königsmarsch',
    startFen: '5k2/p1p4R/1pr5/3p1pP1/P2P1P2/2P2K2/8/8 w - - 0 35',
    moves: [
      'Kg3', 'Rxc3+', 'Kh4', 'Rf3', 'g6', 'Rxf4+', 'Kg5', 'Re4', 'Kf6', 'Kg8',
      'Rg7+', 'Kh8', 'Rxc7', 'Re8', 'Kxf5', 'Re4', 'Kf6', 'Rf4+', 'Ke5', 'Rg4',
      'g7+', 'Kg8', 'Rxa7', 'Rg1', 'Kxd5', 'Rc1', 'Kd6', 'Rc2', 'd5', 'Rc1',
      'Rc7', 'Ra1', 'Kc6', 'Rxa4', 'd6'
    ],
    comments: {
      1: '35. Kg3! – Capablanca ignoriert den Bauern auf c3 komplett und startet seinen legendären Königsmarsch nach Kh4-Kg5-Kf6!',
      5: '37. g6! – Schafft die Mattdrohung Th8# und sichert dem König das Einbruchsfeld f6.',
      9: '39. Kf6! – Der König arbeitet jetzt direkt mit dem Turm zusammen; Schwarz kann gegen g7+ und Tc7 nichts mehr unternehmen.'
    }
  },
  {
    id: 'gm-reti-study-1921',
    title: 'Richard Réti – Die berühmteste Studie der Welt (1921)',
    subtitle: 'Geometrie auf dem Schachbrett: Zwei Ziele auf einmal verfolgen',
    categoryLabel: 'Endspiel-Taktik & Studien',
    startFen: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1',
    moves: [
      'Kg7', 'h4', 'Kf6', 'Kb6', 'Ke5', 'Kxc6', 'Kf4', 'h3', 'Kg3'
    ],
    comments: {
      1: '1. Kg7! – Scheinbar unmöglich: Der weiße König liegt zwei Tempi hinter dem schwarzen h-Bauern zurück, läuft aber diagonal auf BEIDE Flügel zu!',
      3: '2. Kf6! – Droht jetzt sowohl nach e6/d7 (um c6 zu decken) als auch nach g5/h4 zu laufen.',
      5: '3. Ke5! – Der Clou: Nach ...Kxc6 holt Weiß mit Kf4-Kg3 den h-Bauern ein; zieht Schwarz stattdessen ...h3, spielt Weiß Kd6 und c7 mit gleichzeitigem Damentausch!'
    }
  },
  {
    id: 'gm-vancura-defense',
    title: 'Die Vančura-Verteidigung (Turm gegen Randbauer a6)',
    subtitle: 'Warum Magnus Carlsen gegen Aronian (2014) nicht gewinnen konnte',
    categoryLabel: 'Festungen & Remis-Rettung',
    startFen: '8/6k1/P7/8/8/2r5/8/R5K1 b - - 0 1',
    moves: [
      'Rc6', 'a7', 'Rg6+', 'Kf2', 'Rf6+', 'Ke3', 'Re6+', 'Kd4', 'Rd6+', 'Kc5',
      'Rd8', 'Kc6', 'Ra8', 'Kb7', 'Rxa7+', 'Kxa7'
    ],
    comments: {
      1: '1... Rc6! – Der Vančura-Anker: Solange der schwarze König auf g7/h7 steht, greift der Turm den a-Bauern von der Seite an und erzwingt a7 (wodurch Weiß sein Schutzschild verliert)!',
      3: '2... Rg6+! – Jetzt hat der weiße König kein Versteck mehr vor den Schachs von der Seite und hinten – sicheres Remis!'
    }
  }
];