/**
 * INTERAKTIVES SCHACH-LEHRBUCH (Forward-Chess-Stil)
 * Deckt alle 12 Spezial-Reiter + tiefgehende Theorie-Grundlagen (1500 -> 2100+ Elo) ab.
 * Jedes Kapitel enthält strukturierte Buch-Abschnitte, Merksätze und interaktive
 * Diagramme mit klickbaren Zugfolgen, die das Brett und Stockfish direkt synchronisieren.
 */

export const CHESS_BOOK_CHAPTERS = [
  {
    id: 'ch-1-imbalances',
    number: 1,
    area: 'Mittelspiel-Fundament',
    title: 'Die 7 Ungleichgewichte & Planfindung',
    authors: 'Jeremy Silman • Herman Grooten',
    readingTime: '6 Min.',
    coversTabs: ['Midgame Plan'],
    intro:
      'Warum spielen 1500-Elo-Spieler nach der Eröffnung oft „Hoffnungsschach“? Weil sie nach dem nächsten guten Einzelzug suchen, statt die Stellung zuerst wie ein Arzt zu diagnostizieren. Ein Plan entsteht niemals aus dem Bauchgefühl – er ergibt sich zwingend aus den Ungleichgewichten auf dem Brett.',
    sections: [
      {
        heading: '1.1 Die 7 Ungleichgewichte (Silmans Checkliste)',
        body: 'Vergleiche in jeder kritischen Stellung systematisch diese 7 Faktoren zwischen Weiß und Schwarz: (1) Überlegene Leichtfigur (guter Springer vs. schlechter Läufer, Läuferpaar), (2) Bauernstruktur (Isolani, Doppelbauern, rückständige Bauern, Freibauern), (3) Raumvorteil, (4) Material, (5) Kontrolle über offene Linien und Schlüsselfelder, (6) Entwicklungsvorsprung & Initiative, (7) Königssicherheit.',
        keyTakeaway:
          'Spiele IMMER auf dem Flügel, auf dem du ein Ungleichgewicht zu deinen Gunsten hast – und schließe die Seite, auf der dein Gegner stärker ist!'
      },
      {
        heading: '1.2 Praxisbeispiel: Der Karlsbader Minderheitsangriff',
        body: 'In der klassischen Karlsbader Struktur hat Weiß am Damenflügel nur 2 Bauern (a2, b2) gegen 3 schwarze (a7, b7, c6), aber die halboffene c-Linie. Der Plan ergibt sich direkt aus diesem Ungleichgewicht: Weiß schiebt b2-b4-b5 vor, tauscht auf c6 und schafft Schwarz einen dauerhaft rückständigen Bauern auf der c-Linie.',
        diagram: {
          title: 'Muster-Diagramm: Karlsbader Minderheitsangriff',
          fen: 'r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10',
          moves: ['Rb1', 'Re8', 'b4', 'a6', 'a4', 'e5', 'b5'],
          caption:
            'Klicke auf einen Zug im Text, um die Stellung direkt auf dem Brett zu sehen: Tb1 bereitet b4-b5 vor, ohne dass Schwarz den Damenflügel blockieren kann.'
        }
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Verfrühtes Se5? statt Minderheitsangriff",
      fen: 'r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10',
      moves: ['Ne5', 'Nxe5', 'dxe5', 'Bxe5'],
      caption: "Nach 1. Se5? Sxe5 2. dxe5 Lxe5 verschenkt Weiß seinen starken Angriffs-Läufer auf d3 und entlastet Schwarz komplett."
    },
    practiceLinks: {
      quizCategory: "Plan & Struktur",
      sparringGroup: "Mittelspiel-Verwertung",
      openingPackId: 'queens-gambit-white',
      openingPackLabel: "Damengambit (Weiß) üben"
    },
    checklist: [
      'Identifiziere zuerst die 2 wichtigsten Ungleichgewichte der Stellung.',
      'Wohin zeigt deine Bauernkette? Greife auf dieser Brettseite an.',
      'Vermeide ziellose Züge – jeder Zug muss eine Figur verbessern oder einen Bauernhebel vorbereiten.'
    ]
  },
  {
    id: 'ch-2-pawn-structures',
    number: 2,
    area: 'Bauernstrukturen',
    title: 'Bauernstrukturen & Struktur-Transposition',
    authors: 'Mauricio Flores Rios • Hans Kmoch',
    readingTime: '7 Min.',
    coversTabs: ['Midgame Transposition', 'Eröffnungen'],
    intro:
      'Philidor sagte schon 1749: „Die Bauern sind die Seele des Schachspiels.“ Wer die 5 wichtigsten Standard-Bauernstrukturen kennt (Karlsbad, Isolani/IQP, Hängende Bauern, Französische Kette, Maróczy-Bind), weiß in 80 % seiner Partien sofort, wohin seine Figuren gehören – und wann er die Struktur aktiv verwandeln muss.',
    sections: [
      {
        heading: '2.1 Der Isolierte Damenbauer (IQP) – Freund oder Feind?',
        body: 'Ein isolierter Bauer auf d4 hat keinen Nachbarbauern auf der c- oder e-Linie. Im Endspiel ist er schwach, weil ihn Figuren decken müssen. Im Mittelspiel ist er aber ein Kraftwerk: Er sichert Raumvorteil, die offenen c- und e-Linien und das starke Vorpostenfeld e5. Wer MIT dem Isolani spielt, vermeidet Abtausche und greift an. Wer GEGEN ihn spielt, blockiert d5 und tauscht Figuren ab.',
        keyTakeaway:
          'Wenn dein Isolani droht, im Endspiel schwach zu werden, löse ihn rechtzeitig durch d4-d5! oder dxc5! in eine neue Struktur auf (Transposition).'
      },
      {
        heading: '2.2 Praxisbeispiel: Vom Isolani zum gegnerischen schwachen c5-Bauern',
        body: 'Sobald der Gegner unvorsichtig ...b6 und ...c5 zieht, kann Weiß mit dxc5! die gesamte Struktur drehen: Der eigene Isolani verschwindet, und Schwarz bleibt auf einem isolierten, rückständigen Bauern auf c5 sitzen.',
        diagram: {
          title: 'Muster-Diagramm: Struktur-Transformation dxc5!',
          fen: 'r2q1rk1/1b2bppp/1pn1pn2/2p5/3P4/2N1BN2/PP3PPP/R1BQ1RK1 w - - 0 11',
          moves: ['dxc5', 'bxc5', 'Qa4', 'Qc7', 'Rfd1', 'Rfd8'],
          caption:
            'Durch 1. dxc5! bxc5 hat Weiß seine einzige Schwäche aufgelöst und belagert nun mit Da4 und Tfd1 den neuen schwachen c5-Bauern.'
        }
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Unvorbereitetes d5? verpufft",
      fen: 'r2q1rk1/1b2bppp/1pn1pn2/2p5/3P4/2N1BN2/PP3PPP/R1BQ1RK1 w - - 0 11',
      moves: ['d5', 'exd5', 'Nxd5', 'Nxd5'],
      caption: "Statt dxc5! löst 1. d5? alle Spannung falsch auf: Schwarz tauscht aktive Figuren ab und übernimmt das Spiel."
    },
    practiceLinks: {
      quizCategory: "Plan & Struktur",
      sparringGroup: "Praxis-Verwertung",
      openingPackId: 'french-black',
      openingPackLabel: "Französische Struktur üben"
    },
    checklist: [
      'Bauern können nicht rückwärts ziehen – prüfe vor jedem Bauernzug, welche Felder du dauerhaft schwächst.',
      'Gegen eine Bauernkette greife erst die Basis (z. B. d4 mit ...c5) und dann die Spitze (e5 mit ...f6) an.',
      'Nutze Bauernhebel gezielt, um Linien für deine Türme zu öffnen.'
    ]
  },
  {
    id: 'ch-3-static-dynamic',
    number: 3,
    area: 'Entscheidungslehre',
    title: 'Statik vs. Dynamik & Dorfmans Methode',
    authors: 'Iossif Dorfman • Boris Gelfand',
    readingTime: '6 Min.',
    coversTabs: ['Statik vs. Dynamik'],
    intro:
      'Die häufigste Ursache für strategische Fehler auf 1500–1900 Elo ist das falsche Tempo: Entweder man greift überstürzt an, obwohl man ruhig aufbauen sollte – oder man spielt ruhig, während der gegnerische König noch unrochiert in der Mitte steht und der Vorteil verpufft.',
    sections: [
      {
        heading: '3.1 Dorfmans 4-stufige Skala (Kritischer Moment)',
        body: 'Iossif Dorfman (Sekundant von Kasparow) bewertet die Statik in exakt dieser Reihenfolge: (1) Königsstellung, (2) Materialverhältnis, (3) Wer steht nach einem Damentausch besser?, (4) Bauernstruktur. Das Gesetz lautet: Stehst du statisch BESSER, spiele ruhig und schnüre den Gegner ein (Gelfands „The Squeeze“). Stehst du statisch SCHLECHTER – oder hast du einen flüchtigen Entwicklungsvorsprung –, MUSST du sofort dynamisch öffnen!',
        keyTakeaway:
          'Dynamische Vorteile (Entwicklung, Initiative) haben ein Verfallsdatum! Nutze sie sofort, sonst sind sie in 2 Zügen weg.'
      },
      {
        heading: '3.2 Praxisbeispiel: Entwicklungsvorsprung sofort mit d4! nutzen',
        body: 'Weiß hat bereits rochiert, der schwarze König steht noch auf e8. Ein langsamer Zug wie a3? wäre ein schwerer strategischer Fehler. Mit d4! reißt Weiß sofort die e-Linie gegen den unrochierten König auf.',
        diagram: {
          title: 'Muster-Diagramm: Zentrumssprengung gegen unrochierten König',
          fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5',
          moves: ['d4', 'exd4', 'e5', 'd5', 'Bb5', 'Ne4', 'Nxd4'],
          caption:
            'Sofortige Dynamik: 1. d4! exd4 2. e5! verhindert die schwarze Konsolidierung und eröffnet den direkten Angriff.'
        }
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Langsames a3? schenkt Schwarz die Rochade",
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5',
      moves: ['a3', 'Be7', 'Nc3', 'O-O'],
      caption: "Durch passives 1. a3? verpufft der gesamte Entwicklungsvorsprung – Schwarz rochiert sicher und steht völlig ausgeglichen."
    },
    practiceLinks: {
      quizCategory: "Prophylaxe & Dynamik",
      sparringGroup: "Mittelspiel-Verwertung",
      openingPackId: 'italian-white',
      openingPackLabel: "Italienisch (Weiß) üben"
    },
    checklist: [
      'Gegnerischer König noch in der Mitte? Sofort Bauernhebel zur Linienöffnung suchen!',
      'Geschlossenes Zentrum + Raumvorteil? Keine Eile – erst alle Figuren perfekt umgruppieren („The Squeeze“).',
      'Frage in jedem kritischen Moment: „Wem hilft die Zeit?“'
    ]
  },
  {
    id: 'ch-4-prophylaxis-calc',
    number: 4,
    area: 'Denktechnik',
    title: 'Prophylaxe & Variantenberechnung',
    authors: 'Mark Dvoretsky • Alexander Kotow • Jacob Aagaard',
    readingTime: '6 Min.',
    coversTabs: ['Prophylaxe & Ausschluss'],
    intro:
      'Der größte Unterschied zwischen 1500 Elo und 1900 Elo ist nicht, dass stärkere Spieler 10 Züge tiefer rechnen – sondern dass sie vor jedem Zug fragen: „Was plant mein Gegner?“ und ihre Berechnung sauber über Kandidatenzüge strukturieren.',
    sections: [
      {
        heading: '4.1 Dvoretskys Prophylaxe-Frage',
        body: 'Bevor du deinen eigenen Plan ausführst, stelle dir vor, dein Gegner wäre noch einmal am Zug. Welchen Befreiungsschlag (z. B. ...b5, ...d5, ...f5) oder Figuren-Einbruch würde er spielen? Oft reicht ein einziger prophylaktischer Zug (wie a4! im Spanier oder Kb1! nach langer Rochade), um den gegnerischen Plan komplett zu ersticken.',
        keyTakeaway:
          'Erst die gegnerische Idee zerstören, DANN den eigenen Plan ausführen!'
      },
      {
        heading: '4.2 Kotows Kandidatenzüge & Forcierte Züge zuerst',
        body: 'Statt wild zwischen Varianten hin- und herzuspringen (Tunnelblick), liste im Kopf zuerst 2–3 Kandidatenzüge auf. Prüfe dabei IMMER zuerst die forcierten Züge: (1) Schachs, (2) Schlagzüge, (3) direkte Drohungen. Berechne jede Variante nur einmal sauber bis zu einer ruhigen Stellung.',
        diagram: {
          title: 'Muster-Diagramm: Prophylaktisches a4! im Spanier',
          fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 2 8',
          moves: ['a4', 'Bg4', 'h3', 'Bh5', 'd3', 'Re8', 'Nbd2'],
          caption:
            'Mit 1. a4! verhindert Weiß das schwarze Gegenspiel ...b5 dauerhaft, bevor der eigene Aufbau mit h3, d3 und Sbd2 startet.'
        }
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Sofortiges d4? ohne Prophylaxe a4/h3",
      fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 2 8',
      moves: ['d4', 'Bg4', 'd5', 'Na5'],
      caption: "Ohne 1. a4! und h3 fesselt ...Lg4 sofort das weiße Zentrum, und ...Sa5 erobert den wertvollen Spanischen Läufer."
    },
    practiceLinks: {
      quizCategory: "Prophylaxe & Dynamik",
      sparringGroup: "Praxis-Verwertung",
      openingPackId: 'ruy-lopez-white',
      openingPackLabel: "Spanische Partie (Weiß) üben"
    },
    checklist: [
      'Vor jedem Zug: „Was will mein Gegner ziehen, wenn ich passe?“',
      'Immer zuerst Schachs, Schlagzüge und Drohungen für BEIDE Seiten prüfen.',
      'Ausschlussverfahren: Wenn 2 von 3 Kandidatenzügen taktisch scheitern, spiele den 3. mit Vertrauen.'
    ]
  },
  {
    id: 'ch-5-piece-maneuvers',
    number: 5,
    area: 'Figurenspiel',
    title: 'Figuren-Harmonie, Rerouting & Farbkomplexe',
    authors: 'Anatoli Karpow • Aaron Nimzowitsch',
    readingTime: '6 Min.',
    coversTabs: ['Figuren-Manöver & Felder'],
    intro:
      'In ruhigen Stellungen ohne direkte Taktik gewinnt der Spieler, der seine schlechteste Figur am schnellsten auf ein dominantes Feld bringt. Karpow wurde Weltmeister, indem er Figuren wie auf Schienen über 3–4 Züge umgruppierte.',
    sections: [
      {
        heading: '5.1 Die 3-Schritte-Regel für Figuren-Manöver',
        body: '1. Finde deine am schlechtesten stehende Figur (z. B. einen Springer auf b1/d2, der den eigenen Läufer blockiert). 2. Suche das Traumfeld (z. B. einen Vorposten wie e5, d5 oder g3/f5). 3. Plane die 2–3-zügige Route dorthin. Im Spanier und Italiener ist Sb1-d2-f1-g3 das berühmteste Beispiel.',
        keyTakeaway:
          'Ein Springer auf einem unvertreibbaren Vorposten auf der 5. oder 6. Reihe ist oft so stark wie ein Turm!'
      },
      {
        heading: '5.2 Guter Springer gegen schlechten Läufer',
        body: 'Stehen die Bauern des Gegners alle auf der Farbe seines eigenen Läufers (z. B. weiße Felder c6, d5, e6 → weißfeldriger Läufer d7 ist eingemauert), hast du einen gigantischen Vorteil auf der anderen Farbe. Tausche deinen starken Springer niemals gegen diesen „großen Bauern“ ab!',
        diagram: {
          title: 'Muster-Diagramm: Karpows Spanier-Manöver Sf1-g3!',
          fen: 'r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/2PP1N2/PP1NBPPP/R1BQR1K1 w - - 2 9',
          moves: ['Nf1', 'Re8', 'Ng3', 'h6', 'h3', 'Be6', 'Bf1'],
          caption:
            'Der passive Springer d2 wandert über f1 nach g3, öffnet die Diagonale für Lc1 und zielt sofort auf f5!'
        }
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Springer ins Abseits auf b3?",
      fen: 'r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/2PP1N2/PP1NBPPP/R1BQR1K1 w - - 2 9',
      moves: ['Nb3', 'Ba7', 'Bg5', 'h6'],
      caption: "Auf b3 steht der Springer abseits und blockiert die eigenen Damenflügelbauern, während Sf1-g3 das ganze Brett beherrscht."
    },
    practiceLinks: {
      quizCategory: "Manöver & Opfer",
      sparringGroup: "Mittelspiel-Verwertung",
      openingPackId: 'italian-white',
      openingPackLabel: "Italienisch: Manöver üben"
    },
    checklist: [
      'Frage in ruhigen Stellungen: „Welche meiner Figuren arbeitet gerade nicht mit?“',
      'Vorposten sichern: Betoniere deinen Springer auf e5/d5 mit Bauern ab.',
      'Behalte deinen starken Springer und lass dem Gegner seinen eingemauerten Läufer!'
    ]
  },
  {
    id: 'ch-6-attack-defense',
    number: 6,
    area: 'Angriff & Verteidigung',
    title: 'Königsangriff, Opfer & Aktive Verteidigung',
    authors: 'Vladimir Vuković • Garri Kasparow • Jacob Aagaard',
    readingTime: '6 Min.',
    coversTabs: ['Angriff, Opfer & Verteidigung'],
    intro:
      'Ein erfolgreicher Königsangriff ist kein Glücksspiel, sondern Mathematik: Du brauchst mehr Angreifer am Königsflügel als der Gegner Verteidiger hat – plus einen konkreten Angriffspunkt (wie h7, f7 oder geschwächte Fianchetto-Felder).',
    sections: [
      {
        heading: '6.1 Das klassische Läuferopfer Lxh7+ (Greek Gift)',
        body: 'Dieses Muster entscheidet unzählige Partien bis über 2000 Elo. Prüfe einfach 3 Bedingungen: (1) Dein Bauer auf e5 verhindert ...Sf6, (2) dein Springer kann nach g5 springen, (3) deine Dame kann nach h5 ziehen. Sind alle 3 erfüllt, schlägt Lxh7+! fast immer vernichtend ein.',
        diagram: {
          title: 'Muster-Diagramm: Das Greek Gift Lxh7+!',
          fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 9',
          moves: ['Bxh7+', 'Kxh7', 'Ng5+', 'Kg8', 'Qh5', 'Re8', 'Qxf7+', 'Kh8', 'Qh5+', 'Kg8', 'Qh7+'],
          caption:
            'Ohne Verteidiger auf f6 bricht die schwarze Königsstellung nach 1. Lxh7+! Kxh7 2. Sg5+ Kg8 3. Dh5! sofort zusammen.'
        }
      },
      {
        heading: '6.2 Die goldene Verteidigungsregel',
        body: 'Wenn der Gegner dich am Flügel angreift, ziehe NIEMALS panisch Bauern vor deinem eigenen König vor (...h6? / ...g6?), denn das gibt dem Angreifer nur Angriffshaken! Die beste Verteidigung gegen einen Flügelangriff ist fast immer ein sofortiger Gegenstoß im Zentrum (...d5! oder ...e5!).',
        keyTakeaway:
          'Flügelangriff abwehren = Im Zentrum kontern oder die wichtigste Angriffsfigur abtauschen!'
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Zögern mit De2? lässt Schwarz entkommen",
      fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 9',
      moves: ['Qe2', 'Re8', 'Bd2', 'Nf8'],
      caption: "Verpasst Weiß das sofortige Lxh7+!, deckt Schwarz mit ...Te8 und ...Sf8 den Punkt h7 ab – die einmalige Chance ist vorbei."
    },
    practiceLinks: {
      quizCategory: "Manöver & Opfer",
      sparringGroup: "Mittelspiel-Verwertung",
      openingPackId: 'french-black',
      openingPackLabel: "Französisch (Angriff/Abwehr)"
    },
    checklist: [
      'Vor einem Angriff sicherstellen: Ist das Zentrum geschlossen oder unter meiner Kontrolle?',
      'Bei Greek-Gift-Stellungen: Fehlt der schwarze Springer auf f6? Dann Lxh7+! rechnen!',
      'In der Verteidigung aktiv bleiben: Zentrum öffnen statt passiv warten.'
    ]
  },
  {
    id: 'ch-7-endgame-strategy',
    number: 7,
    area: 'Endspiel-Strategie',
    title: 'Endspiel-Strategie, Transformation & Zwei Schwächen',
    authors: 'Mikhail Shereshevsky • Johan Hellsten • Magnus Carlsen',
    readingTime: '7 Min.',
    coversTabs: ['Endgame Transformation', 'Endgame Positions: How to Win'],
    intro:
      'Im Endspiel gelten völlig andere Gesetze als im Mittelspiel. Der König wird von einer schutzbedürftigen Figur zu einer mächtigen Kampffigur (Wert ca. 4 Bauern), und ein einziger unüberlegter Abtausch kann einen sicheren Sieg in ein totes Remis verwandeln.',
    sections: [
      {
        heading: '7.1 Shereshevskys 3 Goldene Endspiel-Regeln',
        body: '(1) König aktivieren: Bringe deinen König sofort ins Zentrum, bevor du Bauern vorschiebst. (2) „Nicht eilen“: Löse Spannungen erst auf, wenn jede deiner Figuren optimal steht. (3) Prinzip der zwei Schwächen: Eine einzelne Schwäche kann der Verteidiger halten – binde ihn dort und öffne am anderen Flügel eine zweite Front!',
        keyTakeaway:
          'Im Endspiel gewinnt fast immer der aktivere König und der aktivere Turm – nicht der hastige Bauernvorstoß!'
      },
      {
        heading: '7.2 Transformation: Wann Damen abtauschen?',
        body: 'Wenn du einen Mehrbauern hast, sind Damenendspiele oft tückisch wegen Dauerschach. Sobald du den Damentausch mit Schach erzwingen kannst und das entstehende Bauernendspiel gewonnen ist, wickle sofort ab!',
        diagram: {
          title: 'Muster-Diagramm: Forcierter Damentausch De8+! + De4+!',
          fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
          moves: ['Qe8+', 'Kh7', 'Qe4+', 'Qxe4', 'fxe4', 'Kg6', 'Kf2', 'Kf7', 'Ke3'],
          caption:
            'Mit 1. De8+! Kh7 2. De4+! erzwingt Weiß den Damentausch ins elementar gewonnene Bauernendspiel.'
        }
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Passives Kf2? erlaubt Gegenspiel ...Da2+!",
      fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
      moves: ['Kf2', 'Qa2+', 'Kg3', 'Qxa3'],
      caption: "Ohne den forcierten Damentausch De8+! + De4+! dringt die schwarze Dame ein und sammelt den Mehrbauern a3 sofort wieder ein."
    },
    practiceLinks: {
      quizCategory: "Abtausch & Transformation",
      sparringGroup: "Praxis-Verwertung",
      openingPackId: 'catalan-white',
      openingPackLabel: "Katalanisch (Endspiel-Druck)"
    },
    checklist: [
      'Vor jedem Abtausch das entstehende Bauernendspiel genau durchrechnen.',
      'Den König sofort ins Zentrum (d3/e3/e4 bzw. d6/e6/e5) bringen.',
      'Eine Schwäche allein reicht selten – schaffe eine zweite Schwäche am anderen Flügel!'
    ]
  },
  {
    id: 'ch-8-endgame-theory',
    number: 8,
    area: 'Endspiel-Technik',
    title: 'Pflicht-Endspiele, Taktik & Festungen',
    authors: 'Jesús de la Villa • Mark Dvoretsky',
    readingTime: '7 Min.',
    coversTabs: ['Theoretische Pflicht-Endspiele', 'Endspiel-Taktik & Studien', 'Festungen & Remis-Rettung', 'Material-Ungleichgewichte'],
    intro:
      'Die theoretischen Grundendspiele sind das Einmaleins des Schachs. Wenn du Lucena, Philidor, Opposition, Quadratregel und die wichtigsten Patt-Festungen beherrschst, rettest du Dutzende halbe Punkte und verwertest deine Mehrbauern eiskalt.',
    sections: [
      {
        heading: '8.1 Die 5 Pflicht-Konzepte, die jeder 1500+ Spieler kennen muss',
        body: '1. Quadratregel: Zähle die Felder vom Freibauern bis zur Umwandlung und zur Seite – ist der gegnerische König außerhalb, läuft der Bauer durch. 2. Opposition & Schlüsselfelder: Im Bauernendspiel muss dein König immer VOR deinem Bauern stehen. 3. Lucena (Gewinn): Turm auf die 4. Reihe (Brückenbau), dann König rauslaufen. 4. Philidor (Remis): Turm auf der 6. Reihe halten, bis der Bauer vorrückt – erst dann nach hinten für Dauerschach! 5. Dame gegen Läuferbauer (c/f) oder Turmbauer (a/h) auf der 7. Reihe: König in die Ecke ziehen = Patt-Remis!',
        keyTakeaway:
          'Aktive Turmverteidigung (Schachs von der Seite/hinten) ist im Turmendspiel oft 1–2 Bauern wert!'
      },
      {
        heading: '8.2 Muster-Diagramm: Der Lucena-Brückenbau',
        body: 'Der weiße Bauer steht auf e7, der eigene König auf e8. Sofortiges Kd7? würde nach Td2+ Dauerschach zulassen. Nur 1. Tc4! (Brücke auf der 4. Reihe) sichert nach dem Herauslaufen den Blockadezug Te4!.',
        diagram: {
          title: 'Muster-Diagramm: Lucena-Brücke (1. Tc4!)',
          fen: '4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1',
          moves: ['Rc4', 'Ra1', 'Kd7', 'Rd1+', 'Ke6', 'Re1+', 'Kd6', 'Rd1+', 'Ke5', 'Re1+', 'Re4'],
          caption:
            'Klicke dich Zug für Zug durch den Brückenbau: Nach 6. Te4! sind alle Schachs vorbei und e8=D gewinnt.'
        }
      }
    ],
    mistakeDiagram: {
      title: "1500er-Fehler: Sofortiges Kd7? ohne Lucena-Brücke",
      fen: '4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1',
      moves: ['Kd7', 'Rd2+', 'Kc6', 'Re2', 'Kd6', 'Rd2+'],
      caption: "Ohne 1. Tc4! (Brückenbau auf der 4. Reihe) gibt der schwarze Turm von hinten Dauerschach – der sichere Gewinn ist verschenkt!"
    },
    practiceLinks: {
      quizCategory: "Abtausch & Transformation",
      sparringGroup: "Pflicht-Gewinne",
      openingPackId: 'petrov-black',
      openingPackLabel: "Petrow (Endspiel-Festung)"
    },
    checklist: [
      'Turmendspiel mit Mehrbauer auf der 7. Reihe → Lucena-Brücke (4. Reihe)!',
      'Turmendspiel mit Bauer weniger → Philidor (6. Reihe bis der Bauer zieht, dann Grundreihe)!',
      'Gegen Dame mit c2/f2/a2/h2-Bauer → König in die Ecke für die Patt-Falle!'
    ]
  },
  {
    id: 'ch-9-opening-bridge',
    number: 9,
    area: 'Eröffnung → Mittelspiel',
    title: 'Brücke: Aus der Eröffnung direkt in den Plan',
    authors: 'SchachMaster Synthese • Silman • Kasparow',
    readingTime: '6 Min.',
    coversTabs: ['Eröffnungen', 'Midgame Plan', 'Eigene Partien'],
    intro:
      'Eröffnungszüge auswendig zu lernen bringt auf 1500–1900 Elo nur die halbe Miete, wenn im 10. Zug das Buch endet und kein Plan da ist. Dieses Brücken-Kapitel verbindet deine 32 Eröffnungs-Repertoires direkt mit den strategischen Plänen im Mittelspiel.',
    sections: [
      {
        heading: '9.1 1. e4 c5 (Najdorf): Von 6. Le3 e5! zum Gegenspiel auf der c-Linie',
        body: 'Nach 6. Le3 droht Weiß mit f3, Dd2 und 0-0-0 einen schnellen Königsflügel-Sturm. Mit 6... e5! vertreibt Schwarz sofort den starken Springer von d4 nach b3 und öffnet dem Läufer c8 die Diagonale. Das scheinbare Loch auf d5 ist kein Problem, solange Schwarz aktiv mit ...Le6, ...Sbd7, ...Tc8 und dem Hebel ...b5 / ...d5 kontert.',
        keyTakeaway:
          'Im Sizilianer gilt: Jeder ruhige Entwicklungszug bereitet Gegenspiel auf der halboffenen c-Linie und den Befreiungshebel ...d5 oder ...b5 vor!',
        diagram: {
          title: 'Brücken-Diagramm 1: Najdorf Englischer Angriff (6... e5!)',
          fen: 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6',
          moves: ['e5', 'Nb3', 'Be6', 'f3', 'Be7', 'Qd2', 'O-O', 'O-O-O', 'Nbd7'],
          caption:
            'Exakter Übergang aus dem Eröffnungs-Repertoire in das typische Najdorf-Mittelspiel mit entgegengesetzten Rochaden.'
        }
      },
      {
        heading: '9.2 1. d4 d5 2. c4: Mit 5. cxd5! die Karlsbader Struktur festlegen',
        body: 'In geschlossenen Spielen bestimmt oft ein einziger Abtausch den Plan für die nächsten 25 Züge. Mit 5. cxd5 exd5 legt Weiß die Karlsbader Struktur aus Kapitel 1 fest: Die halboffene c-Linie öffnet sich, der Läufer zieht aktiv nach g5, und ab Zug 10 rollt der berühmte Minderheitsangriff b2-b4-b5 gegen c6.',
        keyTakeaway:
          'Wähle deine Eröffnungs-Varianten nach der Mittelspiel-Struktur, die du darin am besten verstehst – nicht nach der längsten Auswendig-Kette!',
        diagram: {
          title: 'Brücken-Diagramm 2: Damengambit → Karlsbader Struktur',
          fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5',
          moves: ['cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'c6', 'Bd3', 'Nbd7', 'Qc2'],
          caption:
            'Mit 5. cxd5! exd5 6. Lg5 und Dc2 gelangst du exakt in die Karlsbader Traumstruktur aus Kapitel 1.'
        }
      }
    ],
    mistakeDiagram: {
      title: '1500er-Fehler: Verfrühtes 5. c5? schließt das Zentrum ohne Vorteil',
      fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5',
      moves: ['c5', 'b6', 'b4', 'a5'],
      caption:
        'Mit 5. c5? nimmt Weiß alle Spannung aus dem Zentrum und schenkt Schwarz sofort bequemes Gegenspiel mit ...b6 und ...a5!'
    },
    practiceLinks: {
      quizCategory: 'Plan & Struktur',
      sparringGroup: 'Mittelspiel-Verwertung',
      openingPackId: 'sicilian-najdorf-black',
      openingPackLabel: 'Najdorf-Repertoire abfragen'
    },
    checklist: [
      'Prüfe am Ende deiner Eröffnung immer zuerst: Welche offene Linie und welchen Bauernhebel habe ich?',
      'Nach jeder eigenen Partie im Reiter „Partien“ schauen, ab welchem Zug das Buch verlassen wurde.',
      'Spiele kritische Eröffnungsstellungen direkt im Sparring gegen Stockfish aus!'
    ]
  }
];
