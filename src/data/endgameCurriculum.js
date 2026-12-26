export const ENDGAME_CATEGORIES = [
  {
    id: 'endgame-transformation',
    area: 'endgame',
    title: 'Endgame Transformation',
    subtitle: 'Der perfekte Abtausch & Übergang ins Endspiel',
    badge: 'Shereshevsky / Hellsten',
    description:
      'Entscheide im kritischen Moment, ob du Damen oder Leichtfiguren abtauschst – und berechne vorher, ob das entstehende Endspiel gewonnen oder remis ist.',
    categoryGuide: {
      title: 'Konzept: Wann darf ich ins Endspiel abwickeln?',
      summary:
        'Auf 1500 Elo verlieren Spieler die meisten gewonnenen Partien durch unüberlegte Abtausche. Die goldene Regel: Tausche Figuren ab, wenn du Material mehr hast ODER der Gegner eine dauerhafte Bauernschwäche hat, die er ohne Gegenspiel nicht decken kann. Vermeide Abtausche, wenn dadurch ungleichfarbige Läufer oder ein blockiertes Remis-Bauernendspiel entstehen!',
      rules: [
        'Vor jedem Abtausch das entstehende Bauernendspiel bis zum Ende durchrechnen.',
        'Damen tauschen, sobald der Gegner eine statische Schwäche (z. B. isolierten Doppelbauern) hat.',
        'Niemals die letzte aktive Figur tauschen, wenn dein eigener König noch passiv am Rand steht.'
      ]
    }
  },
  {
    id: 'endgame-wins',
    area: 'endgame',
    title: 'Endgame Positions: How to Win',
    subtitle: 'Zwei Schwächen, Königsmarsch & „Nicht eilen“',
    badge: 'Shereshevsky / Carlsen',
    description:
      'Verwerte strategische Vorteile in komplexen Endspielen: Königszentralisierung, Prinzip der zwei Schwächen und geduldige Stellungsverbesserung.',
    categoryGuide: {
      title: 'Konzept: Das Prinzip der zwei Schwächen & „Nicht eilen“',
      summary:
        'Eine einzige Schwäche kann der Verteidiger im Endspiel fast immer halten. Um zu gewinnen, musst du zuerst deinen König aktivieren, dann den Gegner an eine Schwäche binden und schließlich am anderen Flügel eine ZWEITE Front öffnen. Weil der Verteidiger nicht an zwei Orten gleichzeitig sein kann, bricht seine Stellung zusammen.',
      rules: [
        'Erst den König ins Zentrum bringen – er ist im Endspiel eine starke Kampffigur (Wert ca. 4 Bauern).',
        '„Nicht eilen“ (Shereshevsky): Löse Bauernspannungen erst auf, wenn alle Figuren optimal stehen.',
        'Entfernter Freibauer: Lenke den gegnerischen König ab und räume dann den anderen Flügel ab.'
      ]
    }
  },
  {
    id: 'endgame-theory',
    area: 'endgame',
    title: 'Theoretische Pflicht-Endspiele',
    subtitle: 'Lucena, Philidor, Opposition & Schlüsselfelder',
    badge: 'De la Villa / Dvoretsky',
    description:
      'Die unverzichtbaren technischen Grundbausteine für 1500–2000+ Elo: Brückenbau, Philidor-Verteidigung, Opposition und Schlüsselfelder.',
    categoryGuide: {
      title: 'Konzept: Warum theoretische Endspiele Pflicht sind',
      summary:
        'Du musst nicht 1000 Endspiele auswendig lernen, aber 5 Grundstellungen (Lucena, Philidor, Opposition, Schlüsselfelder, falscher Randbauer) sind dein Kompass. Wenn du sie kennst, weißt du schon im 25. Zug, ob ein Abtausch gewinnt oder remis ist.',
      rules: [
        'Lucena (Gewinn): Turm auf die 4. Reihe stellen (Brückenbau), dann König rauslaufen.',
        'Philidor (Remis): Turm auf der 6. Reihe halten, bis der Bauer vorrückt – erst DANN nach hinten!',
        'Bauernendspiel: Der König muss immer VOR seinem eigenen Bauern stehen, um die Schlüsselfelder zu erobern.'
      ]
    }
  },
  {
    id: 'endgame-tactics',
    area: 'endgame',
    title: 'Endspiel-Taktik & Studien',
    subtitle: 'Bauern-Durchbrüche, Unterverwandlung & Zugzwang',
    badge: 'Van Perlo / Saavedra',
    description:
      'Gewinne scheinbar ausgeglichene Endspiele durch versteckte Bauern-Durchbrüche (3 gegen 3), Unterverwandlungen und Zugzwang-Motive.',
    categoryGuide: {
      title: 'Konzept: Taktik im Endspiel (Durchbruch & Zugzwang)',
      summary:
        'Auch mit wenigen Figuren steckt das Endspiel voller scharfer Taktik. Besonders wichtig sind Bauern-Durchbrüche (wo ein Opfer einen unaufhaltsamen Freibauern schafft), Unterverwandlungen gegen Patt-Fallen und das Dreiecksmanöver (Triangulation), um dem Gegner das Zugrecht zuzuschieben.',
      rules: [
        'Bei 3 gegen 3 gegenüberstehenden Bauern immer zuerst den mittleren Bauern opfern (b6!).',
        'Vor jeder Damenumwandlung prüfen: Hat der Gegner ein Turm-/Damenopfer für Patt?',
        'Zugzwang: Wer ziehen muss, verliert – mit einem Dreiecksmanöver gibst du das Zugrecht ab.'
      ]
    }
  },
  {
    id: 'material-imbalances',
    area: 'endgame',
    title: 'Material-Ungleichgewichte',
    subtitle: 'Dame vs. 2 Türme & Ungleichfarbige Läufer',
    badge: 'Müller / Naroditsky',
    description:
      'Meistere asymmetrische Endspiele: Wann die Dame zwei Türme dominiert und wie ungleichfarbige Läufer als Festung funktionieren.',
    categoryGuide: {
      title: 'Konzept: Asymmetrisches Material richtig bewerten',
      summary:
        'Im Endspiel zählen nicht nur die nackten Punkte (Dame = 9, zwei Türme = 10), sondern die Koordination! Zwei Türme dominieren bei sicherem König; eine Dame dominiert bei offenem König durch Doppelangriffe. Und bei ungleichfarbigen Läufern entscheidet die Blockade auf der gegnerischen Feld-Farbe.',
      rules: [
        'Dame gegen 2 Türme: Mit der Dame ständig Schachs geben und ungedeckte Bauern angreifen.',
        'Ungleichfarbige Läufer (Verteidigung): König und Läufer auf die Farbe stellen, die der Gegner NICHT angreifen kann.',
        'Mehrqualität: Offene Linien für den Turm schaffen und auf die 7. Reihe eindringen.'
      ]
    }
  },
  {
    id: 'endgame-fortress',
    area: 'endgame',
    title: 'Festungen & Remis-Rettung',
    subtitle: 'Verluststellungen durch Aktivität & Patt halten',
    badge: 'Dvoretsky / Capablanca',
    description:
      'Rette objektiv schwierige Endspiele durch unknackbare Festungen, Patt-Fallen auf der 7. Reihe und aktive Turmverteidigung.',
    categoryGuide: {
      title: 'Konzept: Niemals aufgeben – Festungen & aktive Verteidigung',
      summary:
        'In diesen Lektionen steht die Eval-Bar bewusst auf 0.0 – denn dein Ziel ist es, trotz Materialnachteil das exakte Remis zu retten! Ein einziger ungenauer Zug lässt die Bewertung sofort auf -5.0 oder Matt abstürzen.',
      rules: [
        'Dame gegen Läufer-/Turmbauer auf der 7. Reihe: König in die Ecke ziehen für das Patt-Motiv!',
        'Turmendspiel: Ein aktiver Turm (Schachs von der Seite/hinten) ist oft 1–2 Bauern wert.',
        'Falscher Randbauer + Läufer: Wenn dein König die Umwandlungsecke erreicht, ist es immer Remis.'
      ]
    }
  }
];

export const ENDGAME_LESSONS = [
  // 7. ENDGAME TRANSFORMATION
  {
    id: 'trans-queen-trade',
    categoryId: 'endgame-transformation',
    title: 'Forcierter Damentausch ins gewonnene Bauernendspiel (De8+! + De4+!)',
    rating: '1550–1900 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Gewinnführung (+5.5)',
    side: 'white',
    fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
    conceptGuide: {
      title: 'Lernkonzept: Wann du den Damentausch taktisch erzwingen musst',
      explanation:
        'Weiß hat einen gesunden Mehrbauern am Damenflügel (a3, b4 gegen b5), doch solange die Damen auf dem Brett sind, droht Schwarz ständig Dauerschach oder Gegenspiel gegen a3. Mit dem taktischen Motiv De8+! Kh7 De4+! zwingt Weiß den Damentausch auf dem gedeckten Feld e4 – das entstehende Bauernendspiel mit Freibauer e4 und Mehrbauer am Damenflügel ist zu 100 % gewonnen!',
      rules: [
        'Mit einem Mehrbauern sind Damenendspiele oft schwer zu gewinnen (Dauerschach-Gefahr) – suche immer nach einem forcierten Damentausch mit Schach!',
        'Nach De4+! Dxe4 fxe4 steht der schwarze König abgeschnitten auf h7, während Weiß sofort mit Kf2-e3-d4 ins Zentrum marschiert.'
      ]
    },
    diagnosis:
      'Weiß hat einen Mehrbauern, aber Schwarz droht Gegenspiel. Erzwinge mit De8+! und De4+! sofort das gewonnene Bauernendspiel!',
    planSteps: [
      '1. De8+! treibt den schwarzen König nach h7.',
      '2. De4+! erzwingt den Damentausch (e4 ist von f3 gedeckt!).',
      '3. Nach Dxe4 fxe4 Kf2-e3-d4 ist das Bauernendspiel elementar gewonnen.'
    ],
    pawnStructure: 'Mehrbauer am Damenflügel + gedeckter zentraler Freibauer e4 nach fxe4.',
    mainLine: ['Qe8+', 'Kh7', 'Qe4+', 'Qxe4', 'fxe4', 'Kg6', 'Kf2', 'Kf7', 'Ke3'],
    acceptedFirstMoves: ['Qe8+'],
    mainLineComment:
      'Perfekte Transformation: Durch den forcierten Damentausch hat Schwarz null Gegenspiel mehr, und der weiße König marschiert über e3-d4 zum leichten Sieg!',
    alternatives: [],
    trap: {
      move: 'Kf2',
      title: '1500-Elo-Fehler: Passives Kf2? lässt die schwarze Dame eindringen!',
      explanation:
        'Verpasst Weiß den forcierten Damentausch, dringt Schwarz mit ...Da2+! sofort in die weiße Stellung ein und schlägt den wichtigen Mehrbauern auf a3 zurück.',
      refutationLine: ['Kf2', 'Qa2+', 'Kg3', 'Qxa3']
    }
  },
  {
    id: 'trans-rook-to-pawn-win',
    categoryId: 'endgame-transformation',
    title: 'Gewonnenes Turmendspiel ins elementare Bauernendspiel abwickeln',
    rating: '1550–1900 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Gewinnführung (+3.0)',
    side: 'white',
    fen: '4r1k1/pp3ppp/8/2p1P3/8/2P2P2/PP2K1PP/4R3 w - - 0 28',
    conceptGuide: {
      title: 'Lernkonzept: Die richtige Transformation ins Bauernendspiel',
      explanation:
        'Turmendspiele sind berüchtigt dafür, dass der Verteidiger mit einem aktiven Turm oft noch Remis rettet. Wenn du aber einen gesunden zentralen Mehrbauern (e5) und den aktiveren König hast, ist der sauberste Gewinnweg, die Türme auf der offenen Linie abzutauschen. Das entstehende Bauernendspiel ist technisch 100 % gewonnen.',
      rules: [
        'Mit einem gesunden Mehrbauern im Zentrum sind Türme oft nur eine Störquelle – tausche sie ab!',
        'Besetze zuerst die offene d-Linie (Td1-d7), um den Tausch zu deinen Bedingungen zu erzwingen.'
      ]
    },
    diagnosis:
      'Weiß hat einen starken Mehrbauern auf e5. Mit Td1! übernimmt Weiß die offene d-Linie und erzwingt den Turmtausch ins gewonnene Bauernendspiel.',
    planSteps: [
      '1. Td1! übernimmt die offene d-Linie.',
      '2. Nach ...Kf8 Td7 Te7 Txe7 Kxe7 Ke3-e4 entscheidet der zentrale Freibauer e5.'
    ],
    pawnStructure: 'Gesunder Freibauer e5 – im reinen Bauernendspiel unaufhaltsam.',
    mainLine: ['Rd1', 'Kf8', 'Rd7', 'Re7', 'Rxe7', 'Kxe7', 'Ke3', 'Ke6', 'Ke4'],
    acceptedFirstMoves: ['Rd1', 'Kd3'],
    mainLineComment:
      'Lehrbuch-Transformation: Sobald der weiße König auf e4 steht, gewinnt Weiß das Bauernendspiel mühelos.',
    alternatives: [
      {
        move: 'Kd3',
        label: 'König zuerst aktivieren',
        explanation:
          'Ebenfalls stark – Weiß zentralisiert den König, bevor der Turm auf die d-Linie geht.'
      }
    ],
    trap: {
      move: 'f4',
      title: '1500-Elo-Fehler: Tempo-Verlust f4? überlässt Schwarz die d-Linie',
      explanation:
        'Mit f4? verliert Weiß ein wichtiges Tempo und erlaubt Schwarz, selbst mit ...Td8 die d-Linie zu besetzen.',
      refutationLine: ['f4', 'Rd8', 'Rd1', 'Rxd1']
    }
  },

  // 8. ENDGAME POSITIONS: HOW TO WIN 'EM
  {
    id: 'win-outside-passed-pawn',
    categoryId: 'endgame-wins',
    title: 'Der entfernte Freibauer: König ablenken & Königsflügel abräumen',
    rating: '1500–1850 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Gewinnführung (+5.0)',
    side: 'white',
    fen: '8/5ppk/7p/1P6/8/5PP1/6KP/8 w - - 0 36',
    conceptGuide: {
      title: 'Lernkonzept: Die Quadratregel & der entfernte Freibauer',
      explanation:
        'Im reinen Bauernendspiel ist ein entfernter Freibauer (hier b5) eine der tödlichsten Waffen. Entweder der gegnerische König kommt gar nicht mehr ins „Quadrat“ des Bauern (dann läuft er direkt zur Dame durch) – oder der gegnerische König muss weit nach links laufen, sodass dein eigener König am anderen Flügel alle Bauern einsammelt.',
      rules: [
        'Quadratregel: Zähle die Felder vom Bauern bis zur Grundreihe (b6-b8 = 2 Felder) und genauso viele zur Seite. Steht der gegnerische König außerhalb, läuft der Bauer durch!',
        'Verliere bei einem Freibauern niemals unnötige Tempi am falschen Flügel.'
      ]
    },
    diagnosis:
      'Der schwarze König auf h7 steht weit außerhalb des Quadrats von b6! Weiß zieht sofort b6! und verwandelt unaufhaltsam.',
    planSteps: [
      '1. b6! – der schwarze König kann den Bauern nicht mehr einholen.',
      '2. Einfach b7 und b8=D durchziehen.'
    ],
    pawnStructure: 'Reines Bauernendspiel mit entscheidendem entfernten Freibauern.',
    mainLine: ['b6', 'Kg6', 'b7', 'Kf5', 'b8=Q'],
    acceptedFirstMoves: ['b6'],
    mainLineComment:
      'Perfekt berechnet: Dank der Quadratregel wusstest du sofort, dass b6! direkt gewinnt!',
    alternatives: [],
    trap: {
      move: 'g4',
      title: '1500-Elo-Fehler: Unnötiger Zug g4? lässt Schwarz ins Quadrat!',
      explanation:
        'Jedes Zögern erlaubt dem schwarzen König, ins Quadrat des b-Bauern zu laufen (...Kg6-f6-e6) und die Partie unnötig schwer zu machen.',
      refutationLine: ['g4', 'Kg6', 'Kg3', 'Kf6', 'Kf4', 'Ke6']
    }
  },
  {
    id: 'win-two-weaknesses',
    categoryId: 'endgame-wins',
    title: 'Shereshevskys Regel: „Nicht eilen“ & Königszentralisierung',
    rating: '1500–1850 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Gewinnführung (+2.2)',
    side: 'white',
    fen: '2r3k1/pp3ppp/2p5/8/8/2P1P1P1/PP3P1P/2R3K1 w - - 0 25',
    conceptGuide: {
      title: 'Lernkonzept: Erst den König aktivieren, keine Bauern schwächen!',
      explanation:
        'Weiß hat einen gesunden Mehrbauern am Königsflügel (4 gegen 3). Der häufigste Fehler auf 1500 Elo ist es, sofort Bauern vorzuschieben (e4?), bevor der eigene König im Spiel ist. Großmeister befolgen Shereshevskys Regel: Zuerst marschiert der König ins Zentrum, dann besetzt der Turm die offene d-Linie.',
      rules: [
        'Bringe im Endspiel IMMER zuerst den König aus der Ecke ins Zentrum (Kf1-e2-d3).',
        'Schiebe Bauern erst vor, wenn dein König sie unterstützen kann – Bauern können nicht rückwärts ziehen!'
      ]
    },
    diagnosis:
      'Weiß hat einen gesunden Mehrbauern. Mit Kf1-e2 und Td1 übernimmt Weiß das gesamte Brett und wickelt sauber ab.',
    planSteps: [
      '1. Den König von g1 über f1-e2-d3 ins Zentrum führen.',
      '2. Die d-Linie mit Td1 besetzen und die Türme tauschen – das Bauernendspiel ist gewonnen.'
    ],
    pawnStructure: 'Gesunde 4-gegen-3-Mehrheit am Königsflügel für Weiß.',
    mainLine: ['Kf1', 'Kf8', 'Ke2', 'Ke7', 'Rd1', 'Rd8', 'Rxd8', 'Kxd8', 'Kd3'],
    acceptedFirstMoves: ['Kf1', 'Rd1'],
    mainLineComment:
      'Lehrbuch-Technik: Erst den König aktivieren, dann die Türme tauschen und die 4-gegen-3-Mehrheit verwerten.',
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
        'e4? nimmt dem eigenen König das Schlüsselfeld e4 weg und erlaubt Schwarz mit ...Td8 Gegenspiel auf der d-Linie!',
      refutationLine: ['e4', 'Rd8', 'Kf1', 'Kf8']
    }
  },

  // 9. THEORETISCHE PFLICHT-ENDSPIELE
  {
    id: 'theory-lucena',
    categoryId: 'endgame-theory',
    title: 'Die Lucena-Brücke (Pflicht-Gewinn im Turmendspiel)',
    rating: '1500–2000 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Gewinnführung (+5.0)',
    side: 'white',
    fen: '4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1',
    conceptGuide: {
      title: 'Lernkonzept: Der Lucena-Brückenbau (Die wichtigste Endspiel-Technik)',
      explanation:
        'Dein Bauer steht auf der 7. Reihe (e7), dein König blockiert ihn auf e8, und der gegnerische König ist auf der g-Linie abgeschnitten. Läufst du einfach mit dem König heraus, gibt der Gegner Dauerschach von hinten. Die Lösung ist die „Brücke“: Stelle deinen Turm auf die 4. Reihe (Tc4!), laufe mit dem König heraus und blockiere das letzte Schach mit Te4!.',
      rules: [
        '1. Turm auf die 4. Reihe stellen (Tc4!) – das ist die „Brücke“.',
        '2. König im Zickzack über d7-e6-d6-e5 herauslaufen.',
        '3. Auf das Schach von hinten mit Te4! das Schach abschneiden → Dame ist sicher!'
      ]
    },
    diagnosis:
      'Klassische Lucena-Gewinnstellung: Ohne Brückenbau (Tc4!) wird es nur Remis durch Dauerschach!',
    planSteps: [
      '1. Tc4! stellt den Turm auf die 4. Reihe (Brückenbau).',
      '2. Der König läuft über d7-e6-d6-e5 heraus.',
      '3. Auf das letzte Turmschach auf e1 blockiert Te4! das Schach.'
    ],
    pawnStructure: 'Freibauer auf e7 – Lucena-Grundstellung.',
    mainLine: ['Rc4', 'Ra1', 'Kd7', 'Rd1+', 'Ke6', 'Re1+', 'Kd6', 'Rd1+', 'Ke5', 'Re1+', 'Re4'],
    acceptedFirstMoves: ['Rc4', 'Rg1+'],
    mainLineComment:
      'Perfekter Brückenbau! Nach Te4 ist der Bauer auf e7 nicht mehr aufzuhalten.',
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
        'Läuft der König sofort heraus, gibt Schwarz von hinten Dauerschach (Td2+ Kc6 Te2 Kd6 Td2+) – der Sieg ist verschenkt!',
      refutationLine: ['Kd7', 'Rd2+', 'Kc6', 'Re2', 'Kd6', 'Rd2+']
    }
  },
  {
    id: 'theory-philidor',
    categoryId: 'endgame-theory',
    title: 'Die Philidor-Verteidigung (Turmendspiel sicher Remis halten)',
    rating: '1500–2000 Elo',
    goalType: 'draw',
    goalLabel: 'Ziel: Remis retten (0.0 halten)',
    side: 'black',
    fen: '4k3/R7/r7/4K3/4P3/8/8/8 b - - 0 1',
    conceptGuide: {
      title: 'Lernkonzept: Die Philidor-Methode (Warum hier 0.0 dein Ziel ist!)',
      explanation:
        'Du hast einen Bauern weniger im Turmendspiel. Die Eval-Bar zeigt 0.0, weil diese Stellung mit der Philidor-Technik exakt Remis ist – aber EIN falscher Zug verliert sofort! Halte deinen Turm auf der 6. Reihe (...Tb6!), damit der weiße König nicht vor den Bauern kommt. Erst wenn Weiß e5 zieht, gehst du nach hinten (...Tc1!) und gibst Dauerschach.',
      rules: [
        '1. Turm auf deine 3. Reihe (6. Reihe) stellen und warten, bis der gegnerische Bauer vorrückt.',
        '2. Sobald der Bauer auf die 6. Reihe (e5) zieht, sofort mit dem Turm auf die Grundreihe (1. Reihe) gehen.',
        '3. Jetzt hat der gegnerische König kein Schutzschild mehr → Schachs von hinten = sicheres Remis!'
      ]
    },
    diagnosis:
      'Du verteidigst mit einem Bauern weniger. Bleibe mit ...Tb6! auf der 6. Reihe und gehe erst nach e5 auf die Grundreihe.',
    planSteps: [
      '1. Mit ...Tb6! auf der 6. Reihe bleiben und dem weißen König d6/f6 versperren.',
      '2. Sobald Weiß e5 zieht, sofort mit ...Tc1! nach hinten gehen.',
      '3. Durch Schachs von hinten das Remis erzwingen.'
    ],
    pawnStructure: 'Turmendspiel mit zentralem Mehrbauern für Weiß.',
    mainLine: ['Rb6', 'Kf5', 'Rc6', 'e5', 'Rc1', 'Kf6', 'Rf1+', 'Ke6', 'Re1'],
    acceptedFirstMoves: ['Rb6', 'Rh6'],
    mainLineComment:
      'Lehrbuch-Philidor: Sobald e5 gezogen wurde, kann sich der weiße König nicht mehr verstecken – sicheres Remis!',
    alternatives: [
      {
        move: 'Rh6',
        label: 'Warten auf der 6. Reihe',
        explanation:
          'Erfüllt exakt denselben Zweck wie ...Tb6: Der Turm bleibt auf der 6. Reihe, bis e5 gespielt wird.'
      }
    ],
    trap: {
      move: 'Ra1',
      title: '1500-Elo-Fehler: Zu frühes ...Ta1? verliert sofort!',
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
    goalType: 'win',
    goalLabel: 'Ziel: Gewinnführung (+M)',
    side: 'white',
    fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
    conceptGuide: {
      title: 'Lernkonzept: Der 3-gegen-3 Bauern-Durchbruch',
      explanation:
        'Wenn sich drei Bauern auf der 5. und 7. Reihe direkt gegenüberstehen und die Könige weit weg sind, sieht es nach Blockade aus. Doch durch das doppelte Bauernopfer (zuerst der mittlere Bauer b6!, dann der jeweils andere Flügelbauer a6! oder c6!) bricht der dritte Bauer unaufhaltsam zur Dame durch.',
      rules: [
        'Immer zuerst den MITTLEREN Bauern opfern (b6!).',
        'Schlägt Schwarz mit cxb6 → ziehe a6! (räumt c6-c7-c8 frei).',
        'Schlägt Schwarz mit axb6 → ziehe c6! (räumt a6-a7-a8 frei).'
      ]
    },
    diagnosis:
      'Nur b6! gewinnt forciert – jeder andere Zug erlaubt Schwarz die komplette Blockade!',
    planSteps: [
      '1. b6! sprengt die schwarze Bauernkette in der Mitte.',
      '2. Nach cxb6 folgt a6! bxa6 c6! und der c-Bauer verwandelt unaufhaltsam.'
    ],
    pawnStructure: 'Symmetrische 3-gegen-3-Bauernkette am Damenflügel.',
    mainLine: ['b6', 'cxb6', 'a6', 'bxa6', 'c6', 'b5', 'c7', 'b4', 'c8=Q+'],
    acceptedFirstMoves: ['b6'],
    mainLineComment:
      'Eines der wichtigsten taktischen Endspiel-Motive überhaupt: Durch b6! und a6! entsteht ein unaufhaltsamer Freibauer.',
    alternatives: [],
    trap: {
      move: 'a6',
      title: '1500-Elo-Fehler: Falsche Reihenfolge mit a6? = Remis!',
      explanation:
        'Spielt Weiß zuerst a6?, antwortet Schwarz mit b6! und blockiert nach cxb6 cxb6 den gesamten Damenflügel – Remis!',
      refutationLine: ['a6', 'b6', 'cxb6', 'cxb6']
    }
  },
  {
    id: 'tact-saavedra',
    categoryId: 'endgame-tactics',
    title: 'Die echte Saavedra-Studie (1895): Zickzack + Unterverwandlung c8=T!',
    rating: '1700–2200 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Gewinnführung (+5.0)',
    side: 'white',
    fen: '8/8/1KP5/3r4/8/8/8/k7 w - - 0 1',
    conceptGuide: {
      title: 'Lernkonzept: Die originale Saavedra-Studie (1895)',
      explanation:
        'Dies ist die echte, berühmteste Endspiel-Studie der Schachgeschichte! Weiß zieht 1. c7 und läuft im Zickzack (Kb5-b4-b3-c2!) herunter. Auf 5... Td4! folgt der Clou: Verwandelt Weiß in eine Dame (6. c8=D??), opfert Schwarz mit 6... Tc4+! 7. Dxc4 und steht exakt PATT auf a1! Nur die Unterverwandlung 6. c8=T! droht Ta8# und gewinnt nach 6... Ta4 7. Kb3!',
      rules: [
        'Laufe gegen Turmschachs im Zickzack auf den Turm zu (Kb5-b4-b3-c2), um die Schachs abzuschütteln.',
        'Im 6. Zug UNBEDINGT im Umwandlungs-Menü den Turm (c8=T!) wählen – c8=D?? ist echtes Patt!'
      ]
    },
    diagnosis:
      'Original-Stellung von Fernando Saavedra (1895): Starte mit 1. c7!, laufe im Zickzack nach c2 und wähle im 6. Zug die Unterverwandlung c8=T!',
    planSteps: [
      '1. c7! Td6+ 2. Kb5 Td5+ 3. Kb4 Td4+ 4. Kb3 Td3+ 5. Kc2 Td4!',
      '2. 6. c8=T!! (c8=D?? wäre nach 6... Tc4+! 7. Dxc4 echtes Patt!).',
      '3. Auf 6... Ta4 folgt 7. Kb3! (droht Ta8# und greift Ta4 an).'
    ],
    pawnStructure: 'Original-Studie von Fernando Saavedra (1895).',
    mainLine: ['c7', 'Rd6+', 'Kb5', 'Rd5+', 'Kb4', 'Rd4+', 'Kb3', 'Rd3+', 'Kc2', 'Rd4', 'c8=R', 'Ra4', 'Kb3'],
    acceptedFirstMoves: ['c7'],
    mainLineComment:
      'Meisterwerk! Auf 7. Kb3! droht Weiß gleichzeitig Ta8# und greift den Turm auf a4 an – Schwarz ist chancenlos!',
    alternatives: [],
    trap: {
      move: 'Kc7',
      title: '1500-Elo-Fehler: Falscher Königszug Kc7? vor c7!',
      explanation:
        'Zieht Weiß zuerst Kc7?, schneidet Schwarz den Bauern mit ...Tc5! sofort ab und hält mühelos Remis. (Und im 6. Zug verliert c8=D?? den Sieg durch 6... Tc4+! 7. Dxc4 = Patt!)',
      refutationLine: ['Kc7', 'Rc5', 'Kd6', 'Rc1']
    }
  },

  // 11. MATERIAL-UNGLEICHGEWICHTE
  {
    id: 'mat-queen-vs-rooks',
    categoryId: 'material-imbalances',
    title: 'Dame gegen zwei Türme: Offenen König mit Schachs dominieren',
    rating: '1600–2000 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Vorteil ausbauen (+2.0)',
    side: 'white',
    fen: 'r4rk1/pp3p2/2pp4/8/3Q4/8/PP3PPP/6K1 w - - 0 30',
    conceptGuide: {
      title: 'Lernkonzept: Wann schlägt die Dame zwei Türme?',
      explanation:
        'Zwei Türme sind nominell stärker als eine Dame (10 vs. 9), ABER nur wenn der König sicher steht. Sobald dem Gegner die Bauern vor dem König fehlen, paralysiert die Dame beide Türme durch ständige Schachs und Doppelangriffe.',
      rules: [
        'Dränge den gegnerischen König mit Schachs in die Ecke und zentralisiere die Dame auf f6.',
        'Schlage niemals gierig einen Bauern (Dxd6?), wenn dadurch beide gegnerischen Türme auf offenen Linien aktiv werden!'
      ]
    },
    diagnosis:
      'Der schwarze König steht offen. Mit Dg4+ und Dh5+ treibst du ihn in die Ecke und übernimmst die volle Kontrolle.',
    planSteps: [
      '1. Mit Dg4+ und Dh5+ den schwarzen König in die Ecke treiben.',
      '2. Die Dame auf f6 zentralisieren, um f7 und d6 gleichzeitig zu binden.',
      '3. Danach mit h4 ein Luftloch schaffen und den h-Bauern starten.'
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
    goalType: 'draw',
    goalLabel: 'Ziel: Remis retten (0.0 halten)',
    side: 'black',
    fen: '6k1/pp3pp1/7p/4b3/2B1P3/3P2P1/PP3P1P/6K1 b - - 0 30',
    conceptGuide: {
      title: 'Lernkonzept: Die Farbkomplex-Festung bei ungleichfarbigen Läufern',
      explanation:
        'Du liegst mit zwei Bauern zurück, aber die Eval-Bar zeigt 0.0 – warum? Weil Weiß nur einen weißfeldrigen Läufer hat! Wenn du deinen schwarzfeldrigen Läufer auf d4 und deinen König auf d6 stellst, kann Weiß deine Blockade auf den dunklen Feldern NIEMALS angreifen.',
      rules: [
        'Stelle König und Läufer konsequent auf die Farbe, die der gegnerische Läufer nicht betreten kann.',
        'Gib diese zentrale Blockade niemals für einen gierigen Randbauern (Lxb2?) auf!'
      ]
    },
    diagnosis:
      'Weiß hat zwei Mehrbauern, aber mit ...Ld4! und ...Kf8-e7-d6 errichtest du eine unknackbare Festung.',
    planSteps: [
      '1. Den Läufer auf d4 stellen (kontrolliert alle zentralen dunklen Felder).',
      '2. Den König nach d6 führen und die Bauern auf dunkle Felder stellen.'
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
      title: '1500-Elo-Fehler: Gieriges Lxb2? verliert die Partie!',
      explanation:
        'Verlässt der Läufer die zentrale Diagonale für einen Randbauern, rollt Weiß mit d4! und e5! im Zentrum durch und gewinnt.',
      refutationLine: ['Bxb2', 'd4', 'Kf8', 'd5']
    }
  },

  // 12. FESTUNGEN & REMIS-RETTUNG
  {
    id: 'fort-queen-vs-pawn',
    categoryId: 'endgame-fortress',
    title: 'Patt-Festung: König + Bauer auf c2 gegen Dame (Kb2-Ka1)',
    rating: '1500–1900 Elo',
    goalType: 'draw',
    goalLabel: 'Ziel: Remis retten (0.0 halten)',
    side: 'black',
    fen: '8/8/8/8/Q7/4K3/2p5/1k6 b - - 0 1',
    conceptGuide: {
      title: 'Lernkonzept: Dame gegen Läuferbauer auf der 7. Reihe = Remis!',
      explanation:
        'Eine ganze Dame weniger – und trotzdem zeigt die Eval-Bar 0.0! Der Grund ist ein berühmtes Patt-Motiv: Bei einem c- oder f-Bauern (Läuferbauer) auf der 7. Reihe weicht dein König auf jedes Schach in die Ecke (Ka1!) aus. Schlägt die Dame den Bauern, bist du Patt! Deshalb hat der weiße König keine Zeit heranzulaufen.',
      rules: [
        'Bei c2/f2-Bauern auf der 7. Reihe immer in die ECKE (Ka1/Kh1) ausweichen – NIEMALS vor den Bauern (Kc1?)!',
        'Merke: Mittelbauern (d/e) und Springerbauern (b/g) verlieren gegen die Dame; Läuferbauern (c/f) und Turmbauern (a/h) halten Remis!'
      ]
    },
    diagnosis:
      'Rette das Remis trotz einer ganzen Dame weniger: Decke c2 mit ...Kb2! und weiche auf Schachs immer nach ...Ka1! aus.',
    planSteps: [
      '1. Mit ...Kb2! den Bauern c2 decken.',
      '2. Auf jedes Schach der Dame mit ...Ka1! in die Ecke ausweichen.',
      '3. Schlägt Weiß auf c2, endet die Partie sofort durch Patt.'
    ],
    pawnStructure: 'Dame gegen Läuferbauer auf der 7. Reihe – berühmte Patt-Rettung.',
    mainLine: ['Kb2', 'Qb4+', 'Ka1', 'Qc3+', 'Kb1', 'Qb3+', 'Ka1', 'Qxc2'],
    acceptedFirstMoves: ['Kb2'],
    mainLineComment:
      'Patt! Durch das Ausweichen nach Ka1! konnte Weiß den Bauern c2 niemals mit Schach schlagen.',
    alternatives: [],
    trap: {
      move: 'Kc1',
      title: '1500-Elo-Fehler: Ausweichen nach Kc1? verliert sofort!',
      explanation:
        'Geht Schwarz nach Kc1?, blockiert der eigene König den Bauern c2! Weiß gewinnt ein Tempo für Kd3! und gewinnt die Partie.',
      refutationLine: ['Kc1', 'Kd3', 'Kb2', 'Qb4+', 'Ka1', 'Qc3+']
    }
  },
  {
    id: 'fort-rook-active-defense',
    categoryId: 'endgame-fortress',
    title: 'Aktive Turmverteidigung gegen zwei verbundene Freibauern',
    rating: '1550–1950 Elo',
    goalType: 'draw',
    goalLabel: 'Ziel: Remis retten (0.0 halten)',
    side: 'black',
    fen: '8/6k1/r7/5PP1/6K1/8/8/5R2 b - - 0 1',
    conceptGuide: {
      title: 'Lernkonzept: Aktivität schlägt Material im Turmendspiel',
      explanation:
        'Du bist zwei verbundene Freibauern hinten, doch passives Verkriechen (...Kg8?) verliert sofort. Mit aktiven Turmschachs von der Seite (...Ta4+) und von hinten (...Ta2!) verhinderst du, dass der weiße König seine Bauern jemals sicher vorwärts begleiten kann.',
      rules: [
        'Im Turmendspiel gilt: Lieber einen Bauern opfern als den Turm passiv abzustellen.',
        'Stelle den Turm hinter die gegnerischen Freibauern und störe den gegnerischen König mit Schachs.'
      ]
    },
    diagnosis:
      'Weiß droht mit Kh5 und g6 zu gewinnen. Dränge den weißen König sofort mit ...Ta4+ ab!',
    planSteps: [
      '1. Mit ...Ta4+ den weißen König sofort von der Seite abdrängen.',
      '2. Mit ...Ta2 hinter die Bauern gehen und den weißen König durch Schachs von unten stören.'
    ],
    pawnStructure: 'Turmendspiel mit zwei verbundenen Freibauern auf f5/g5.',
    mainLine: ['Ra4+', 'Kh5', 'Ra2', 'f6+', 'Kf7', 'Kg4', 'Rg2+', 'Kf5', 'Rf2+'],
    acceptedFirstMoves: ['Ra4+', 'Rb6'],
    mainLineComment:
      'Aktive Verteidigung schlägt Passivität: Der weiße König findet keine Ruhe vor den Turmschachs.',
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
