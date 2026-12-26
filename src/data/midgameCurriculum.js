export const MIDGAME_CATEGORIES = [
  {
    id: 'midgame-plan',
    area: 'midgame',
    title: 'Midgame Plan',
    subtitle: 'Ungleichgewichte & Strategische Planfindung',
    badge: 'Silman / Grooten',
    description:
      'Erkenne die 7 Ungleichgewichte (Bauernstruktur, Raum, bessere Leichtfigur, offene Linien) und setze den richtigen langfristigen Plan um.',
    categoryGuide: {
      title: 'Konzept: Wie finde ich im Mittelspiel einen Plan?',
      summary:
        'Auf 1500 Elo spielen viele nach der Eröffnung ziellos („Hoffnungsschach“). Jeremy Silmans Methode löst das: Vergleiche zuerst die Ungleichgewichte (Bauernstruktur, offene Linien, Raum, gute vs. schlechte Leichtfigur) und spiele auf der Brettseite, auf der du stärker bist!',
      rules: [
        'Karlsbader Struktur: Mit der Bauern-Minderheit (b4-b5) die gegnerische Bauernkette auf c6 zertrümmern.',
        'Isolierter Damenbauer (IQP): Figurentausch vermeiden und die Vorposten e5/c5 für Königsangriff nutzen.',
        'Spiele immer dort, wohin deine Bauernkette zeigt!'
      ]
    }
  },
  {
    id: 'midgame-transposition',
    area: 'midgame',
    title: 'Midgame Transposition',
    subtitle: 'Strukturwechsel & Bauernhebel',
    badge: 'Flores Rios / Sokolov',
    description:
      'Überführe eine Bauernstruktur durch gezielten Abtausch oder Bauernvorstoß aktiv in einen vorteilhaften Strukturtyp.',
    categoryGuide: {
      title: 'Konzept: Bauernstrukturen aktiv verwandeln (Transposition)',
      summary:
        'Eine Bauernstruktur ist nicht in Stein gemeißelt! Durch einen gezielten Bauernhebel oder Abtausch (z. B. dxc5 oder ...f6!) verwandelst du eine für dich unangenehme Struktur in eine Stellung, in der deine Figuren plötzlich dominieren.',
      rules: [
        'Wenn dein Isolani schwach zu werden droht, löse ihn rechtzeitig durch d5! oder dxc5 auf.',
        'Gegen eine Bauernkette (z. B. Französisch) greife erst die Basis (d4 mit ...c5) und dann die Spitze (e5 mit ...f6) an.'
      ]
    }
  },
  {
    id: 'static-dynamic',
    area: 'midgame',
    title: 'Statik vs. Dynamik',
    subtitle: 'Kritische Momente & Dorfmans Methode',
    badge: 'Dorfman / Gelfand',
    description:
      'Unterscheide statische Vorteile (langsam im „Squeeze“ einschnüren) von dynamischen Momenten (sofort öffnen, bevor der Vorteil verpufft).',
    categoryGuide: {
      title: 'Konzept: Dorfmans Regel – Wann ruhig, wann scharf?',
      summary:
        'Iossif Dorfman teilt jede Stellung in Statik (langfristige Vorteile wie Raum, Struktur, sicherer König) und Dynamik (Entwicklungsvorsprung, Initiative). Stehst du statisch BESSER, spiele ruhig und verbessere deine Figuren. Stehst du statisch SCHLECHTER (oder hast Entwicklungsvorsprung gegen unrochierten König), musst du sofort dynamisch öffnen!',
      rules: [
        'Gegnerischer König noch in der Mitte? Sofort das Zentrum mit Bauernhebeln aufsprengen (d4! / e5!).',
        'Statischer Raumvorteil? Keine Eile – Figuren harmonisieren und den Gegner ersticken („The Squeeze“).'
      ]
    }
  },
  {
    id: 'prophylaxis',
    area: 'midgame',
    title: 'Prophylaxe & Ausschluss',
    subtitle: 'Gegnerpläne im Keim ersticken',
    badge: 'Dvoretsky / Karpow',
    description:
      'Frage vor jedem Zug: „Was will mein Gegner tun, wenn ich passe?“ Stoppe seinen Bauernhebel zuerst.',
    categoryGuide: {
      title: 'Konzept: Prophylaktisches Denken (Der 1800-Elo-Schlüssel)',
      summary:
        'Anfänger denken nur an ihre eigenen Pläne. Starke Spieler fragen vor jedem Zug: „Welchen Befreiungszug plant mein Gegner als Nächstes?“ Ein kleiner prophylaktischer Zug (wie a4! gegen ...b5 oder Kb1! nach langer Rochade) nimmt dem Gegner jedes Gegenspiel weg.',
      rules: [
        'Frage vor jedem Zug: „Was würde mein Gegner ziehen, wenn er zweimal dran wäre?“',
        'Nach langer Rochade (0-0-0) im Sizilianer ist Kb1! fast immer ein Pflicht-Prophylaxezug.'
      ]
    }
  },
  {
    id: 'piece-maneuvers',
    area: 'midgame',
    title: 'Figuren-Manöver & Felder',
    subtitle: 'Rerouting & Schwache Farbkomplexe',
    badge: 'Karpow / Nimzowitsch',
    description:
      'Identifiziere deine schlechteste Figur, gruppiere sie über 2–4 Züge auf ein dominantes Feld um und nutze guten Springer gegen schlechten Läufer.',
    categoryGuide: {
      title: 'Konzept: Die schlechteste Figur verbessern (Rerouting)',
      summary:
        'Wenn es keine direkte Taktik gibt, suche deine am schlechtesten stehende Figur und plane eine 2–3-zügige Route auf ein starkes Feld (z. B. Sb1-d2-f1-g3 im Spanier). Gleichzeitig tausche niemals deinen starken Springer gegen einen eingemauerten gegnerischen Läufer!',
      rules: [
        'Schlechteste Figur finden → Traumfeld bestimmen → Route planen.',
        'Vorposten: Ein Feld, das kein gegnerischer Bauer mehr angreifen kann, gehört deinem Springer!'
      ]
    }
  },
  {
    id: 'attack-defense',
    area: 'midgame',
    title: 'Angriff, Opfer & Verteidigung',
    subtitle: 'Qualitätsopfer, Greek Gift & Aktiver Konter',
    badge: 'Vuković / Aagaard',
    description:
      'Beherrsche koordinierte Königsangriffe (Lxh7+), positionelle Qualitätsopfer (...Txc3!) und aktive Verteidigung im Zentrum.',
    categoryGuide: {
      title: 'Konzept: Angriffsmuster & die goldene Verteidigungsregel',
      summary:
        'Erfolgreiche Angriffe entstehen nicht aus Zufall, sondern aus konkreten Mustern (z. B. fehlender Verteidiger auf f6 → Lxh7+!, oder zerstörte Rochadestellung durch ...Txc3!). Und wenn du selbst am Flügel angegriffen wirst, gilt die goldene Regel: Kontere im Zentrum!',
      rules: [
        'Greek Gift (Lxh7+): Funktioniert fast immer, wenn e5 steht und kein schwarzer Springer auf f6 ist.',
        'Flügelangriff abwehren: Niemals passiv h6/g6 schwächen – sprenge sofort das Zentrum (d5! / e5!)!'
      ]
    }
  }
];

export const MIDGAME_LESSONS = [
  // 1. MIDGAME PLAN
  {
    id: 'plan-carlsbad',
    categoryId: 'midgame-plan',
    title: 'Karlsbader Struktur: Der Minderheitsangriff (b4-b5)',
    rating: '1550–1850 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Strategischer Vorteil (+1.0)',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10',
    conceptGuide: {
      title: 'Lernkonzept: Der Karlsbader Minderheitsangriff',
      explanation:
        'In der Karlsbader Struktur hat Weiß am Damenflügel nur 2 Bauern (a2, b2) gegen 3 schwarze (a7, b7, c6). Mit Tb1 und b4-b5 greift Weiß diese Mehrheit an! Sobald Weiß auf c6 schlägt (bxc6 bxc6), bleibt Schwarz ein dauerhaft rückständiger Bauer auf der halboffenen c-Linie zurück – ein leichtes Ziel für deine Türme.',
      rules: [
        'Stelle den Turm hinter den b-Bauern (Tb1) und schiebe b4-b5 vor.',
        'Spiele niemals zu früh Se5? oder c5?, sonst schließt du die Linien und schenkst Schwarz Gegenspiel.'
      ]
    },
    diagnosis:
      'Klassische Karlsbader Struktur: Starte mit Tb1! und b4-b5 den Minderheitsangriff am Damenflügel.',
    planSteps: [
      '1. Turm mit Tb1 hinter den b-Bauern stellen.',
      '2. Mit b4 und a4 den Vorstoß b5 vorbereiten.',
      '3. Auf c6 eine dauerhafte Bauernschwäche erzeugen.'
    ],
    pawnStructure: 'Karlsbader Struktur (Weiß: a2,b2,d4,e3 vs. Schwarz: a7,b7,c6,e6).',
    mainLine: ['Rb1', 'Re8', 'b4', 'a6', 'a4', 'e5', 'b5'],
    acceptedFirstMoves: ['Rb1', 'Qc2'],
    mainLineComment:
      'Perfekte Ausführung des Minderheitsangriffs: Weiß zwingt Schwarz auf c6 zu einer dauerhaften Schwäche.',
    alternatives: [
      {
        move: 'Qc2',
        label: 'Botwinnik-Zentrumsplan (f3 + e4)',
        explanation:
          'Bereitet alternativ mit Dc2, f3 und e4 einen starken Zentrums- und Königsangriff vor.'
      }
    ],
    trap: {
      move: 'Ne5',
      title: '1500-Elo-Fehler: Verfrühter Sprung nach e5',
      explanation:
        'Nach Se5? Sxe5 dxe5 Lxe5 verliert Weiß ohne Not seinen starken Angriffs-Läufer auf d3 und nimmt sich selbst jede Initiative.',
      refutationLine: ['Ne5', 'Nxe5', 'dxe5', 'Bxe5']
    }
  },
  {
    id: 'plan-iqp',
    categoryId: 'midgame-plan',
    title: 'Isolierter Damenbauer (IQP): Figuren-Initiative & Vorposten e5',
    rating: '1500–1800 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Angriffs-Initiative (+1.2)',
    side: 'white',
    fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 11',
    conceptGuide: {
      title: 'Lernkonzept: Wie man mit einem Isolani (IQP) gewinnt',
      explanation:
        'Ein isolierter Bauer auf d4 wäre im Endspiel schwach, weil ihn kein Nachbarbauer deckt. Im Mittelspiel ist er aber ein Sprungbrett! Er kontrolliert e5 und c5 und öffnet die c- und e-Linie. Deshalb: Vermeide Figurentausch, fessle den Blockierer f6 mit Lg5! und greife am Königsflügel an!',
      rules: [
        'Mit dem Isolani: Figuren auf dem Brett lassen und aktiv angreifen (Lg5, De2, Tad1).',
        'Gegen den Isolani: Figuren abtauschen und das Feld d5 vor dem Bauern blockieren.'
      ]
    },
    diagnosis:
      'Aktiviere alle Figuren mit Lg5!, De2 und Tad1, bevor du im Zentrum mit d5! zuschlägst.',
    planSteps: [
      '1. Mit Lg5 den wichtigsten Verteidiger f6 fesseln.',
      '2. Dame nach e2 und Türme nach d1/e1 bringen.',
      '3. Im richtigen Moment mit d5! oder Se5 das Zentrum sprengen.'
    ],
    pawnStructure: 'IQP-Struktur (Isolani auf d4). Figurenaktivität hat höchste Priorität.',
    mainLine: ['Bg5', 'b6', 'Qe2', 'Bb7', 'Rad1', 'Nb4', 'Bb1'],
    acceptedFirstMoves: ['Bg5', 'Re1'],
    mainLineComment:
      'Weiß behält seinen wichtigen Angriffs-Läufer auf b1-h7 und steht bereit für Se5 oder d5!.',
    alternatives: [
      {
        move: 'Re1',
        label: 'Zentrale Turm-Aktivierung',
        explanation:
          'Stellt den Turm auf die halboffene e-Linie und bereitet ebenfalls Lg5 vor.'
      }
    ],
    trap: {
      move: 'd5',
      title: '1500-Elo-Fehler: Verfrühter Vorstoß d5?',
      explanation:
        'Ohne entwickelte Türme verpufft d5? nach exd5 vollkommen: Schwarz befreit seinen Läufer c8 und übernimmt das Zentrum.',
      refutationLine: ['d5', 'exd5', 'Nxd5', 'Nxd5']
    }
  },

  // 2. MIDGAME TRANSPOSITION
  {
    id: 'trans-iqp-to-hanging',
    categoryId: 'midgame-transposition',
    title: 'Strukturwechsel: Vom Isolani zum rückständigen c5-Bauern (dxc5!)',
    rating: '1600–1950 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Struktur-Vorteil (+1.2)',
    side: 'white',
    fen: 'r2q1rk1/1b2bppp/1pn1pn2/2p5/3P4/2N1BN2/PP3PPP/R1BQ1RK1 w - - 0 11',
    conceptGuide: {
      title: 'Lernkonzept: Die eigene Schwäche auf den Gegner übertragen',
      explanation:
        'Bisher hatte Weiß den Isolani auf d4. Doch Schwarz hat unvorsichtig ...b6 und ...c5 gezogen. Mit dxc5! löst Weiß sofort seinen eigenen Isolani auf und hinterlässt Schwarz nach ...bxc5 einen isolierten, rückständigen Bauern auf c5 – die strategische Lage dreht sich in einem einzigen Zug!',
      rules: [
        'Achte immer darauf, wann du deine eigene Bauernschwäche durch Abtausch loswerden kannst.',
        'Nach dxc5 bxc5 sofort mit Da4 und Tfd1 die neue Schwäche c5 unter Druck setzen.'
      ]
    },
    diagnosis:
      'Durch dxc5! transformierst du die Stellung schlagartig zu deinen Gunsten.',
    planSteps: [
      '1. Mit dxc5! den eigenen Isolani auflösen.',
      '2. Nach bxc5 entsteht für Schwarz ein schwacher c5-Bauer.',
      '3. Mit Da4 und Tfd1 sofort Druck auf c5 und die d-Linie aufbauen.'
    ],
    pawnStructure: 'Transformation: IQP → Rückständiger c5-Bauer bei Schwarz.',
    mainLine: ['dxc5', 'bxc5', 'Qa4', 'Qc7', 'Rfd1', 'Rfd8'],
    acceptedFirstMoves: ['dxc5', 'Qa4'],
    mainLineComment:
      'Die Struktur hat sich komplett gedreht: Weiß hat keine Schwäche mehr, während c5 dauerhaft verwundbar bleibt.',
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
        'Nach d5? exd5 Sxd5 Sxd5 Dxd5 tauscht Schwarz alle aktiven Figuren ab und behält eine gesunde Damenflügel-Mehrheit.',
      refutationLine: ['d5', 'exd5', 'Nxd5', 'Nxd5', 'Qxd5']
    }
  },
  {
    id: 'trans-french-chain',
    categoryId: 'midgame-transposition',
    title: 'Französische Bauernkette aufbrechen (Te1 + Lf1 + dxc5)',
    rating: '1600–1900 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Strategischer Vorteil (+1.0)',
    side: 'white',
    fen: 'r1bqk2r/pp1nbppp/2p1pn2/3pP3/3P4/2N2N2/PPP1BPPP/R1BQ1RK1 w kq - 2 8',
    conceptGuide: {
      title: 'Lernkonzept: Das Zentrum kontrolliert öffnen',
      explanation:
        'In der Französischen Bauernkette will Schwarz mit ...c5 die Basis d4 angreifen. Mit Te1! und Lf1! überdeckt Weiß seinen wichtigen Zentrumsbauern e5, sodass Weiß nach ...c5 gefahrlos auf c5 schlagen (dxc5) und das starke Blockadefeld d4 für seine Figuren erobern kann.',
      rules: [
        'Überdecke die Spitze deiner Bauernkette (e5), bevor du die Basis (d4) öffnest.',
        'Te1 + Lf1 ist ein klassisches Großmeister-Manöver zur Stabilisierung von e5.'
      ]
    },
    diagnosis:
      'Stabilisiere e5 mit Te1! und Lf1!, um danach die Struktur mit dxc5 zu öffnen.',
    planSteps: [
      '1. Te1 räumt f1 für den Läufer, damit e5 gedeckt bleibt.',
      '2. Nach ...c5 kann Weiß mit dxc5 die Struktur öffnen und das Feld d4 erobern.'
    ],
    pawnStructure: 'Französische Bauernkette → Offenes Zentrum mit starkem Feld d4.',
    mainLine: ['Re1', 'O-O', 'Bf1', 'c5', 'dxc5', 'Nxc5'],
    acceptedFirstMoves: ['Re1', 'Bf4'],
    mainLineComment:
      'Durch dxc5 hat Weiß die Diagonale für Lc1 geöffnet und das Schlüsselfeld d4 unter Kontrolle gebracht.',
    alternatives: [
      {
        move: 'Bf4',
        label: 'Stützung von e5',
        explanation:
          'Entwickelt den Läufer aktiv und überdeckt das Schlüsselfeld e5.'
      }
    ],
    trap: {
      move: 'Bd3',
      title: '1500-Elo-Fehler: Ungeschützter Läufer auf d3',
      explanation:
        'Auf d3 steht der Läufer nach ...c5 im Taktik-Fokus, und Schwarz gewinnt wertvolle Tempi gegen das weiße Zentrum.',
      refutationLine: ['Bd3', 'c5', 'dxc5', 'Nxc5']
    }
  },

  // 3. STATIK VS. DYNAMIK
  {
    id: 'stat-dyn-center-open',
    categoryId: 'static-dynamic',
    title: 'Dorfmans Regel: Entwicklungsvorsprung → Zentrum sofort öffnen (d4!)',
    rating: '1500–1850 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Dynamischer Angriff (+2.0)',
    side: 'white',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5',
    conceptGuide: {
      title: 'Lernkonzept: Dynamik – Wenn der gegnerische König noch in der Mitte steht',
      explanation:
        'Weiß hat bereits rochiert, der schwarze König steht noch auf e8. Nach Dorfmans Methode hast du hier einen DYNAMISCHEN Vorteil (Entwicklungsvorsprung), der sofort verpufft, wenn du langsam spielst (a3?). Du MUSST das Zentrum sofort mit d4! aufsprengen, um die e-Linie für deinen Turm zu öffnen!',
      rules: [
        'Bist du rochiert und der Gegner nicht? Öffne sofort das Zentrum!',
        'Spiele niemals langsame Randbauernzüge (a3/h3), wenn du einen Entwicklungsvorsprung hast.'
      ]
    },
    diagnosis:
      'Der schwarze König steht noch auf e8! Öffne sofort mit d4! das Zentrum.',
    planSteps: [
      '1. d4! greift sofort das Zentrum an.',
      '2. Nach ...exd4 e5! gerät der schwarze König unter schweren Beschuss.'
    ],
    pawnStructure: 'Dynamischer Entwicklungsvorsprung – Zentrumssprengung mit d4!.',
    mainLine: ['d4', 'exd4', 'e5', 'd5', 'Bb5', 'Ne4', 'Nxd4'],
    acceptedFirstMoves: ['d4', 'Re1', 'Ng5'],
    mainLineComment:
      'Weiß nutzt seinen Entwicklungsvorsprung sofort aus: e5! vertreibt den Verteidiger f6.',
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
      title: '1500-Elo-Fehler: Passives a3? schenkt Schwarz die Rochade!',
      explanation:
        'Jeder langsame Randbauernzug erlaubt Schwarz ...Le7 und ...0-0 – und der gesamte dynamische Vorteil ist weg!',
      refutationLine: ['a3', 'Be7', 'Nc3', 'O-O']
    }
  },
  {
    id: 'stat-dyn-squeeze',
    categoryId: 'static-dynamic',
    title: 'Gelfands „Squeeze“: Statischen Raumvorteil ohne Eile ausbauen',
    rating: '1600–1950 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Raum-Dominanz (+1.5)',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1pbp/3p1np1/2pPp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 2 10',
    conceptGuide: {
      title: 'Lernkonzept: Statischer Raumvorteil (Gelfands „The Squeeze“)',
      explanation:
        'Hier ist es genau umgekehrt: Das Zentrum ist geschlossen und Weiß hat massiven statischen Raumvorteil (c4, d5, e4). Schwarz kann kaum atmen. Ein überstürzter Vorstoß (b4?) würde Schwarz nur Gegenspiel schenken! Stattdessen verbessert Weiß ruhig seinen Springer über Se1-d3, um beide Flügel zu kontrollieren.',
      rules: [
        'Bei geschlossenem Zentrum und Raumvorteil: Nicht eilen! Erst die Figuren optimal umgruppieren.',
        'Der Springer auf d3 unterstützt sowohl b4 am Damenflügel als auch f4 am Königsflügel.'
      ]
    },
    diagnosis:
      'Ruhige Stellungsverbesserung: Gruppiere den Springer mit Se1-d3 um, bevor du am Damenflügel öffnest.',
    planSteps: [
      '1. Springer mit Se1-d3 auf das ideale Stützfeld umgruppieren.',
      '2. Mit Ld2 und f3 den Königsflügel absichern, bevor b4 rollt.'
    ],
    pawnStructure: 'Königsindische Blockadestruktur mit Raumvorteil für Weiß.',
    mainLine: ['Ne1', 'Ne8', 'Nd3', 'f5', 'Bd2', 'Ndf6', 'f3'],
    acceptedFirstMoves: ['Ne1', 'Bg5'],
    mainLineComment:
      'Meisterhafte Kontrolle: Weiß hat f3 stabilisiert und kann nun mit b4 am Damenflügel durchbrechen.',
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
      title: '1500-Elo-Fehler: Unvorbereitetes b4? schenkt c5!',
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
    goalType: 'advantage',
    goalLabel: 'Ziel: Gegnerplan stoppen (+0.8)',
    side: 'white',
    fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 2 8',
    conceptGuide: {
      title: 'Lernkonzept: Gegnerische Bauernhebel prophylaktisch stoppen',
      explanation:
        'Schwarz hat ...a6 gezogen und droht im nächsten Zug mit ...b5! Raum am Damenflügel zu gewinnen und seinen Läufer nach b7 zu entwickeln. Bevor du deinen eigenen Zentrumsplan startest, stoppst du seinen Plan mit a4! (weil nach ...b5 axb5 Weiß die a-Linie gewinnt).',
      rules: [
        'Wenn der Gegner ...a6 spielt und ...b5 droht, prüfe immer zuerst a4!.',
        'Erst das gegnerische Gegenspiel ersticken, dann den eigenen Angriff aufbauen.'
      ]
    },
    diagnosis:
      'Schwarz droht ...b5 mit Raumgewinn. Stoppe diesen Plan sofort mit a4!.',
    planSteps: [
      '1. Mit a4! den gegnerischen Plan ...b5 sofort verhindern.',
      '2. Danach mit h3 das Feld g4 kontrollieren und d3/Sbd2 spielen.'
    ],
    pawnStructure: 'Geschlossener Spanier – Kampf um die Initiative am Damenflügel.',
    mainLine: ['a4', 'Bg4', 'h3', 'Bh5', 'd3', 'Re8', 'Nbd2'],
    acceptedFirstMoves: ['a4', 'h3'],
    mainLineComment:
      'Durch a4! hat Weiß den gesamten Damenflügel eingefroren und kann in Ruhe sein Springer-Manöver starten.',
    alternatives: [
      {
        move: 'h3',
        label: 'Prophylaxe gegen ...Lg4',
        explanation:
          'Verhindert die Fesselung des Springers f3, erlaubt Schwarz aber ...b5.'
      }
    ],
    trap: {
      move: 'd4',
      title: '1500-Elo-Fehler: Unvorbereitetes d4?',
      explanation:
        'Ohne a4 und h3 wird das weiße Zentrum nach ...Lg4 sofort unter Druck gesetzt.',
      refutationLine: ['d4', 'Bg4', 'd5', 'Na5']
    }
  },
  {
    id: 'proph-kb1',
    categoryId: 'prophylaxis',
    title: 'Die goldene Regel bei langer Rochade: Kb1!',
    rating: '1550–1900 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Angriff absichern (+1.0)',
    side: 'white',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 2 10',
    conceptGuide: {
      title: 'Lernkonzept: Warum Großmeister nach 0-0-0 fast immer Kb1! ziehen',
      explanation:
        'Bei entgegengesetzten Rochaden im Sizilianer steht dein König auf c1 genau auf der halboffenen c-Linie des Gegners – außerdem hängt der Bauer a2 oft in Taktiken. Der ruhige Zug Kb1! bringt den König in Sicherheit, deckt a2 und macht deinen eigenen Sturm mit g4-h4 erst richtig gefährlich.',
      rules: [
        'Nach 0-0-0 immer Kb1! prüfen: Raus aus der c-Linie, a2 decken.',
        'Erst wenn dein eigener König sicher steht, startet der Bauernsturm g4-h4!'
      ]
    },
    diagnosis:
      'Sichere zuerst deinen König mit Kb1!, bevor du am Königsflügel mit g4 und h4 losstürmst.',
    planSteps: [
      '1. Prophylaktisch Kb1! ziehen.',
      '2. Erst danach g4, h4 und h5 spielen, um die h-Linie zu öffnen.'
    ],
    pawnStructure: 'Sizilianischer Drache / Englischer Angriff mit entgegengesetzten Rochaden.',
    mainLine: ['Kb1', 'Bd7', 'g4', 'Rc8', 'h4', 'Ne5', 'h5'],
    acceptedFirstMoves: ['Kb1', 'g4'],
    mainLineComment:
      'Dank Kb1! verpuffen alle schwarzen Taktiken auf der c-Linie, während der weiße Angriff auf der h-Linie durchschlägt.',
    alternatives: [
      {
        move: 'g4',
        label: 'Sofortiger Bauernsturm',
        explanation:
          'Schneller, aber riskanter gegen schwarze Taktiken auf der c-Linie.'
      }
    ],
    trap: {
      move: 'Bh6',
      title: '1500-Elo-Fehler: Verfrühter Läufertausch Lh6?',
      explanation:
        'Wenn Weiß Lh6 spielt, bevor der h-Bauer auf h5 steht, tauscht Schwarz auf h6 ab und nutzt die Zeit für eigenen Angriff.',
      refutationLine: ['Bh6', 'Bxh6', 'Qxh6', 'Nxd4']
    }
  },

  // 5. FIGUREN-MANÖVER & FARBKOMPLEXE
  {
    id: 'man-karpov-knight',
    categoryId: 'piece-maneuvers',
    title: 'Karpows Meister-Manöver: Sb1-d2-f1-g3',
    rating: '1550–1900 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Figuren-Harmonie (+0.8)',
    side: 'white',
    fen: 'r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/2PP1N2/PP1NBPPP/R1BQR1K1 w - - 2 9',
    conceptGuide: {
      title: 'Lernkonzept: Die schlechteste Figur umgruppieren (Rerouting)',
      explanation:
        'Der Springer auf d2 steht im Weg: Er blockiert den Läufer c1 und hat keine aktiven Felder. Im Spanier und Italiener gibt es dafür das berühmteste Manöver der Schachgeschichte: Sd2 → Sf1 → Sg3! Von g3 aus zielt der Springer auf das Traumfeld f5 direkt vor dem schwarzen König.',
      rules: [
        'Frage in ruhigen Stellungen: „Welche meiner Figuren tut gerade am wenigsten?“',
        'Führe sie über 2–3 Züge auf ein aktives Feld (Sd2-f1-g3).'
      ]
    },
    diagnosis:
      'Der Springer auf d2 blockiert Lc1. Starte mit Sf1! das klassische Manöver nach g3.',
    planSteps: [
      '1. Sf1! macht sofort die Diagonale für Lc1 frei.',
      '2. Sg3 stellt den Springer auf ein ideales Angriffs- und Kontrollfeld.'
    ],
    pawnStructure: 'Italienisch / Spanisch geschlossenes Zentrum (c3, d3, e4).',
    mainLine: ['Nf1', 'Re8', 'Ng3', 'h6', 'h3', 'Be6', 'Bf1'],
    acceptedFirstMoves: ['Nf1', 'b4'],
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
        'Auf b3 steht der Springer nach ...La7 komplett wirkungslos und blockiert die eigenen Damenflügelbauern.',
      refutationLine: ['Nb3', 'Ba7', 'Bg5', 'h6']
    }
  },
  {
    id: 'man-good-knight-bad-bishop',
    categoryId: 'piece-maneuvers',
    title: 'Guter Springer gegen schlechten Läufer (Vorposten e5)',
    rating: '1500–1850 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Strategische Dominanz (+1.5)',
    side: 'white',
    fen: 'r2q1rk1/1p1bbppp/2p1pn2/3p4/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 2 12',
    conceptGuide: {
      title: 'Lernkonzept: Vorposten besetzen & schlechte Figuren beim Gegner lassen',
      explanation:
        'Die schwarzen Bauern auf c6, d5 und e6 stehen auf weißen Feldern – dadurch ist der weißfeldrige Läufer d7 eingemauert („schlechter Läufer“). Gleichzeitig sind die dunklen Felder (besonders e5) extrem schwach. Verankere deinen Springer mit Se5! und f4 auf diesem Traumfeld!',
      rules: [
        'Bringe deinen Springer auf das Feld e5 und betoniere ihn mit f4 ein.',
        'Tausche NIEMALS deinen starken Springer gegen den eingemauerten gegnerischen Läufer!'
      ]
    },
    diagnosis:
      'Das Feld e5 gehört dir! Besetze es sofort mit Se5! und starte mit f4 + Tf3-h3 den Königsangriff.',
    planSteps: [
      '1. Den Springer auf dem Vorposten e5 verankern (Se5!).',
      '2. Mit f4 den Springer einbetonieren und Tf3-h3 vorbereiten.'
    ],
    pawnStructure: 'Slawische Struktur mit schwachen schwarzen Feldern für Schwarz.',
    mainLine: ['Ne5', 'Be8', 'f4', 'Nd7', 'Rf3', 'f5', 'Rh3'],
    acceptedFirstMoves: ['Ne5', 'e4'],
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
      move: 'b3',
      title: '1500-Elo-Fehler: Passives b3? lässt Schwarz sich mit ...c5! befreien',
      explanation:
        'Zögert Weiß mit Se5!, befreit Schwarz seinen eingemauerten Läufer sofort durch ...c5! und gleicht das Spiel komplett aus.',
      refutationLine: ['b3', 'c5', 'dxc5', 'Bxc5']
    }
  },

  // 6. ANGRIFF, OPFER & AKTIVE VERTEIDIGUNG
  {
    id: 'att-greek-gift-bxh7',
    categoryId: 'attack-defense',
    title: 'Das klassische Läuferopfer Lxh7+! (Greek Gift)',
    rating: '1500–1850 Elo',
    goalType: 'win',
    goalLabel: 'Ziel: Mattangriff (+4.5)',
    side: 'white',
    fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 9',
    conceptGuide: {
      title: 'Lernkonzept: Wann funktioniert das „Greek Gift“ (Lxh7+)?',
      explanation:
        'Das Läuferopfer auf h7 ist das berühmteste Angriffsmuster im Schach. Du musst es nicht raten – es funktioniert fast immer, wenn 3 Bedingungen erfüllt sind: 1. Dein Bauer auf e5 verhindert ...Sf6. 2. Dein Springer f3 kann nach g5 springen. 3. Deine Dame kann nach h5 kommen. Hier sind alle 3 erfüllt!',
      rules: [
        'Checkliste: e5-Bauer steht + kein schwarzer Verteidiger auf f6 + Ld3/Sf3/Dd1 bereit = Lxh7+!.',
        'Nach Kxh7 Sg5+ Kg8 folgt Dh5! mit unaufhaltsamer Mattdrohung auf h7.'
      ]
    },
    diagnosis:
      'Alle 3 Bedingungen für das Greek Gift sind erfüllt: Zünde sofort Lxh7+!.',
    planSteps: [
      '1. Lxh7+! Kxh7',
      '2. Sg5+! Kg8',
      '3. Dh5! droht Dh7# – Schwarz kann das Matt nur unter hohen Verlusten abwehren.'
    ],
    pawnStructure: 'Bauernkeil e5 + fehlender Verteidiger auf f6 = Lehrbuch-Lxh7+!.',
    mainLine: ['Bxh7+', 'Kxh7', 'Ng5+', 'Kg8', 'Qh5', 'Re8', 'Qxf7+', 'Kh8', 'Qh5+', 'Kg8', 'Qh7+'],
    acceptedFirstMoves: ['Bxh7+'],
    mainLineComment:
      'Unwiderstehlicher Mattangriff: Ohne einen Verteidiger auf f6 ist der schwarze König schutzlos!',
    alternatives: [],
    trap: {
      move: 'Qe2',
      title: '1500-Elo-Fehler: Zögert und erlaubt Schwarz ...Te8 + ...Sf8',
      explanation:
        'Wartet Weiß ab, spielt Schwarz ...Te8 und ...Sf8 und deckt h7 ab – die einmalige Gewinn-Chance ist vorbei!',
      refutationLine: ['Qe2', 'Re8', 'Bd2', 'Nf8']
    }
  },
  {
    id: 'atk-counter-center',
    categoryId: 'attack-defense',
    title: 'Aktive Verteidigung: Flügelangriff durch Zentrumskonter (...d5!)',
    rating: '1550–1900 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Konter-Initiative (-1.2)',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP1P1/2N1BP2/PPPQ3P/2KR1B1R b - - 0 11',
    conceptGuide: {
      title: 'Lernkonzept: Die goldene Regel gegen Flügelangriffe',
      explanation:
        'Weiß wirft mit g4 seine Bauern vor deinen König. Viele 1500-Elo-Spieler geraten in Panik und ziehen ...h6?, was dem Angreifer nur einen Haken für h4-h5 liefert! Die goldene Regel lautet: „Einen Flügelangriff beantwortet man durch einen sofortigen Gegenstoß im Zentrum!“',
      rules: [
        'Niemals passiv Bauern vor deinem eigenen König vorschieben (...h6?), wenn der Gegner dort angreift.',
        'Sprenge stattdessen mit ...d5! das Zentrum auf und nutze die offenen Linien gegen den gegnerischen König.'
      ]
    },
    diagnosis:
      'Weiß greift mit g4 am Flügel an. Schlage sofort mit ...d5! im Zentrum zurück!',
    planSteps: [
      '1. Mit ...d5! sofort das Zentrum sprengen.',
      '2. Nach exd5 Sxd5 die zentralen Linien für Dame und Türme öffnen.'
    ],
    pawnStructure: 'Offenes Zentrum gegen Flügelsturm.',
    mainLine: ['d5', 'exd5', 'Nxd5', 'Nxc6', 'bxc6', 'Bd4', 'e5'],
    acceptedFirstMoves: ['d5', 'Nxd4'],
    mainLineComment:
      'Schwarz hat das Zentrum übernommen und den weißen Flügelangriff komplett gestoppt.',
    alternatives: [
      {
        move: 'Nxd4',
        label: 'Entlastung durch Figurentausch',
        explanation:
          'Tauscht einen Angreifer ab und bereitet danach ebenfalls ...d5 vor.'
      }
    ],
    trap: {
      move: 'h6',
      title: '1500-Elo-Fehler: Passives ...h6? als Angriffshaken',
      explanation:
        'Züge wie ...h6? helfen dem Angreifer! Weiß spielt einfach h4-h5 und öffnet die h-Linie direkt auf deinen König.',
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
