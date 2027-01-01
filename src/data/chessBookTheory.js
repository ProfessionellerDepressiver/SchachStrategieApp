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
          moveNotes: ["Tb1! stellt den Turm hinter den b-Bauern, um b4-b5 vorzubereiten.", "Schwarz aktiviert den Turm auf der halboffenen e-Linie.", "b4! startet die Minderheits-Offensive am Damenflügel.", "Schwarz versucht mit ...a6 den Vorstoß b5 abzubremsen.", "a4! stützt b5 dauerhaft ab – Schwarz kann b5 nicht mehr verhindern.", "Schwarz sucht Gegenspiel im Zentrum.", "b5! sprengt die schwarze Bauernkette und erzeugt eine Dauerschwäche auf c6."],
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
    miniCheck: {"question": "Was ist der Hauptzweck des Karlsbader Minderheitsangriffs (Tb1, b4-b5)?", "options": [{"id": "a", "text": "Einen schnellen Mattangriff gegen den schwarzen König starten", "correct": false}, {"id": "b", "text": "Durch b4-b5 eine dauerhafte Bauernschwäche auf c6 oder d5 erzeugen", "correct": true}, {"id": "c", "text": "Alle Schwerfiguren sofort abtauschen", "correct": false}], "explanation": "Genau! 2 Bauern (a+b) greifen 3 Bauern (a+b+c) an, um eine permanente Endspiel-Schwäche (rückständiges c6 oder Isolani d5) zu schaffen."},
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
          moveNotes: ["dxc5! löst sofort den eigenen Isolani d4 auf!", "Schwarz muss zurückschlagen und bleibt auf einem schwachen c5-Bauern sitzen.", "Da4! greift sofort die neue Schwäche c5 und a7 an.", "Schwarz deckt c5 mit der Dame.", "Tfd1! übernimmt die offene d-Linie mit voller Figurenaktivität.", "Weiß hat die bessere Struktur und dauerhaften Druck auf c5."],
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
    miniCheck: {"question": "Wann ist ein Isolierter Damenbauer (IQP) ein Vorteil und wann eine Schwäche?", "options": [{"id": "a", "text": "Stark im Mittelspiel (Figurenaktivität & Angriff), schwach im Endspiel", "correct": true}, {"id": "b", "text": "Immer ein Nachteil in jeder Phase", "correct": false}, {"id": "c", "text": "Besonders stark im reinen Bauernendspiel", "correct": false}], "explanation": "Richtig! Der Besitzer des Isolanis sucht Angriff und behält Figuren; der Gegner blockiert d5 und tauscht ins Endspiel ab."},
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
          moveNotes: ["d4! öffnet sofort das Zentrum gegen den unrochierten schwarzen König.", "Schwarz nimmt an, öffnet aber damit die e-Linie.", "e5! vertreibt den wichtigsten Verteidiger auf f6 mit Tempo.", "Schwarz kontert im Zentrum, um nicht überrannt zu werden.", "Lb5! fesselt Sc6 und erhöht den Druck auf den König e8.", "Der schwarze Springer weicht ins Zentrum aus.", "Sxd4! gewinnt den Bauern mit voller Kontrolle und Initiative zurück."],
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
    miniCheck: {"question": "Dein Gegner hat noch nicht rochiert und sein König steht auf e8. Was verlangt Dorfmans Methode?", "options": [{"id": "a", "text": "Ruhig auf dem Flügel verbessern (a3, h3)", "correct": false}, {"id": "b", "text": "Sofort dynamisch das Zentrum öffnen (z. B. d4/e5), bevor der König flieht", "correct": true}, {"id": "c", "text": "Damen abtauschen, um sicher zu stehen", "correct": false}], "explanation": "Exakt! Entwicklungsvorsprung und unrochierter König sind flüchtige dynamische Faktoren – sie verlangen sofortige Öffnung von Linien!"},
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
          moveNotes: ["a4! erstickt den gegnerischen Damenflügel-Plan ...b5 sofort im Keim.", "Schwarz sucht Gegenspiel durch die Fesselung auf g4.", "h3! befragt den Läufer sofort und sichert ein Luftloch.", "Der Läufer weicht nach h5 zurück.", "d3 stabilisiert e4 dauerhaft.", "Schwarz stellt den Turm auf die e-Linie.", "Sbd2 leitet das klassische Springer-Manöver über f1 nach g3 ein."],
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
    miniCheck: {"question": "Welche Frage stellst du dir nach Dvoretsky VOR jedem eigenen Planzug?", "options": [{"id": "a", "text": "Was ist der stärkste Plan meines Gegners, wenn er jetzt zweimal ziehen dürfte?", "correct": true}, {"id": "b", "text": "Wie kann ich am schnellsten meine Dame entwickeln?", "correct": false}, {"id": "c", "text": "Kann ich sofort ein Bauernopfer bringen?", "correct": false}], "explanation": "Perfekt! Wer gegnerische Befreiungshebel (...b5, ...d5, ...f5) rechtzeitig stoppt, gewinnt strategische Partien fast mühelos."},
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
          moveNotes: ["Sf1! räumt die Diagonale für den Läufer c1 und startet das Manöver.", "Schwarz verstärkt das Zentrum.", "Sg3! Der Springer steht aktiv und schielt direkt auf das Traumfeld f5.", "Schwarz verhindert Lg5.", "h3! Prophylaxe gegen ...Lg4.", "Schwarz entwickelt den Damenläufer.", "Lf1 harmonisiert die letzten Figuren – maximale Koordination."],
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
    miniCheck: {"question": "Warum spielt man im Spanier oft das scheinbar langsame Manöver Sb1-d2-f1-g3?", "options": [{"id": "a", "text": "Weil man keinen anderen legalen Zug hat", "correct": false}, {"id": "b", "text": "Um die schlechteste Figur auf den Traum-Angriffsposten f5/g3 umzugruppieren", "correct": true}, {"id": "c", "text": "Um den eigenen König auf g1 einzumauern", "correct": false}], "explanation": "Genau! In geschlossenen Zentren zählt langfristige Figuren-Qualität mehr als 1–2 Tempi – Karpows Spezialität!"},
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
          fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPPN1PPP/R1BQ1RK1 w - - 0 9',
          moves: ['Bxh7+', 'Kxh7', 'Ng5+', 'Kg8', 'Qh5', 'Re8', 'Qxf7+', 'Kh8', 'Qh5+', 'Kg8', 'Qh7+'],
          moveNotes: ["Lxh7+!! Alle 3 Bedingungen erfüllt: e5 steht, kein Sf6, Sg5+ & Dh5 bereit!", "Schwarz nimmt das Opfer an.", "Sg5+! bringt den zweiten Angreifer mit Tempo ins Spiel.", "Der König muss zurück nach g8.", "Dh5! droht unaufhaltsames Matt auf h7.", "Schwarz schafft dem König ein Fluchtfeld auf f8.", "Dxf7+! räumt f7 mit Schach ab und zerstört jede Verteidigung.", "Der König muss in die Ecke.", "Dh5+ erzwingt die Wiederholung oder Mattnetz.", "Kg8 ist erzwungen.", "Dh7+! – der schwarze König ist hoffnungslos verloren."],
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
      fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPPN1PPP/R1BQ1RK1 w - - 0 9',
      moves: ['Qe2', 'Re8', 'c3', 'Bf8'],
      caption: "Verpasst Weiß das sofortige Lxh7+!, deckt Schwarz mit ...Te8 und ...Lf8 den Punkt h7 ab – die einmalige Chance ist vorbei."
    },
    practiceLinks: {
      quizCategory: "Manöver & Opfer",
      sparringGroup: "Mittelspiel-Verwertung",
      openingPackId: 'french-black',
      openingPackLabel: "Französisch (Angriff/Abwehr)"
    },
    miniCheck: {"question": "Welche 3 Bedingungen müssen für das klassische Greek Gift (Lxh7+) fast immer erfüllt sein?", "options": [{"id": "a", "text": "Bauer e5 verhindert ...Sf6, Springer kann nach g5+ und Dame kann nach h5", "correct": true}, {"id": "b", "text": "Alle Türme müssen bereits auf der h-Linie stehen", "correct": false}, {"id": "c", "text": "Die Damen müssen bereits abgetauscht sein", "correct": false}], "explanation": "Stimmt! Ohne Verteidiger auf f6 und mit Sg5+ & Dh5 im Anschlag bricht der schwarze König fast immer zusammen."},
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
          moveNotes: ["De8+! zwingt den schwarzen König auf die h-Linie.", "Kh7 ist erzwungen.", "De4+!! Erzwingt den Damentausch auf dem durch f3 gedeckten Feld e4.", "Schwarz muss die Damen tauschen.", "fxe4! Weiß hat jetzt einen Freibauern und Mehrbauern im Bauernendspiel.", "Schwarz rennt mit dem König zurück.", "Kf2! Sofort den eigenen König aktivieren.", "Kf7 versucht das Zentrum zu blockieren.", "Ke3! – Weiß gewinnt das Bauernendspiel mühelos."],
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
    miniCheck: {"question": "Was bedeutet Shereshevskys Prinzip „Nicht eilen“ (Do not hurry) im Endspiel?", "options": [{"id": "a", "text": "Langsam ziehen, um in Zeitnot zu kommen", "correct": false}, {"id": "b", "text": "Bei Gegner-Passivität erst alle eigenen Figuren (besonders den König) maximal verbessern, bevor man durchbricht", "correct": true}, {"id": "c", "text": "Niemals Bauern vorschieben", "correct": false}], "explanation": "Richtig! Durch geduldiges Verbessern und das Prinzip der zwei Schwächen überlastest du die gegnerische Verteidigung komplett."},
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
          moveNotes: ["Tc4! Der berühmte Brückenbau auf der 4. Reihe!", "Schwarz wartet auf der Grundreihe.", "Kd7! Der König beginnt herauszulaufen.", "Td1+ zwingt den König weiter.", "Ke6! Schrittweise aus der Deckung.", "Te1+ nächstes Schach von hinten.", "Kd6! Weiter im Zickzack.", "Td1+ wieder Schach.", "Ke5! Jetzt ist die 4. Reihe in Reichweite.", "Te1+ das letzte Schach von Schwarz.", "Te4! Die Brücke schließt sich – der Bauer verwandelt unaufhaltsam!"],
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
    miniCheck: {"question": "Was ist der entscheidende 1. Zug in der klassischen Lucena-Gewinnstellung?", "options": [{"id": "a", "text": "Sofort mit dem König herauslaufen (Kd7?)", "correct": false}, {"id": "b", "text": "Den eigenen Turm auf die 4. Reihe stellen (Tc4!), um die Brücke zu bauen", "correct": true}, {"id": "c", "text": "Den Turm auf die 1. Reihe zurückziehen", "correct": false}], "explanation": "Genau! 1. Tc4! baut die berühmte Lucena-Brücke, damit der Turm später auf e4 die Schachs von hinten abblocken kann."},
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
          moveNotes: ["6... e5! nimmt sofort Raum im Zentrum und vertreibt Sd4.", "Der weiße Springer muss nach b3 weichen.", "7... Le6! entwickelt harmonisch und kontrolliert d5.", "Weiß bereitet Dd2 und den Bauernsturm g4 vor.", "8... Le7 bereitet die kurze Rochade vor.", "Weiß verbindet die Türme für 0-0-0.", "9... 0-0 bringt den König rechtzeitig in Sicherheit.", "Weiß rochiert lang – jetzt beginnt das Wettrennen der Flügel!", "10... Sbd7 vollendet die Entwicklung für ...Tc8 und ...b5."],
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
          moveNotes: ["5. cxd5! legt die Karlsbader Bauernstruktur fest.", "Schwarz nimmt zurück und öffnet die halboffene c-Linie für Weiß.", "6. Lg5! entwickelt aktiv und fesselt Sf6.", "Schwarz löst die Fesselung.", "7. e3 öffnet die Diagonale für Lf1.", "Schwarz stützt d5 mit ...c6.", "8. Ld3 stellt den Läufer auf die Angriffsdiagonale b1-h7.", "Schwarz entwickelt den Damenspringer.", "9. Dc2 vollendet den Traumaufbau – ab hier rollt Tb1 & b4-b5!"],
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
    miniCheck: {"question": "Woran erkennst du am schnellsten deinen richtigen Plan direkt nach der Eröffnung?", "options": [{"id": "a", "text": "An der entstandenen Bauernstruktur und den daraus folgenden Bauernhebeln", "correct": true}, {"id": "b", "text": "Indem du die Eröffnungszüge einfach bis Zug 25 auswendig lernst", "correct": false}, {"id": "c", "text": "Indem du immer am Königsflügel angreifst", "correct": false}], "explanation": "Absolut richtig! Die Eröffnung baut die Bauernstruktur – und die Struktur diktiert den gesamten Mittelspiel-Plan."},
    checklist: [
      'Prüfe am Ende deiner Eröffnung immer zuerst: Welche offene Linie und welchen Bauernhebel habe ich?',
      'Nach jeder eigenen Partie im Reiter „Partien“ schauen, ab welchem Zug das Buch verlassen wurde.',
      'Spiele kritische Eröffnungsstellungen direkt im Sparring gegen Stockfish aus!'
    ]
  },
  {
    id: 'ch-10-rook-endgames',
    number: 10,
    area: 'Endspiel-Praxis',
    title: 'Turmendspiele in der Praxis: Aktivität schlägt Material',
    authors: 'Tarrasch • Dvoretsky • Rubinstein',
    readingTime: '6 Min.',
    coversTabs: ['Endspiel-Sparring', 'Plan-Quiz', 'Eigene Partien'],
    intro:
      'Über 50 % aller praktischen Endspiele sind Turmendspiele – und fast alle folgen einem obersten Gesetz: Ein aktiver Turm ist oft ein bis zwei Bauern wert. Wer seinen Turm passiv in die Verteidigung stellt, verliert fast immer.',
    sections: [
      {
        heading: '10.1 Die 7. Reihe & der abgeschnittene König',
        body: 'Sobald ein Turm auf die 7. Reihe eindringt, bindet er gegnerische Bauern und schneidet den feindlichen König ab. Verbinde die 7. Reihe immer sofort mit dem Vormarsch deines eigenen Königs – der Turm allein setzt selten matt, aber Turm + König + Freibauer sind unaufhaltsam.',
        keyTakeaway:
          'Dringe so früh wie möglich auf die 7. Reihe ein und marschiere direkt danach mit deinem König ins Zentrum!',
        diagram: {
          title: 'Muster-Diagramm: 7. Reihe + Königsmarsch (1. Tb7!)',
          fen: '3r2k1/p4ppp/8/8/8/2P2P2/P4P1P/1R4K1 w - - 0 26',
          moves: ['Rb7', 'Ra8', 'Kf1', 'Kf8', 'Ke2'],
          moveNotes: [
            '1. Tb7! besetzt sofort die 7. Reihe und fesselt Schwarz an den Bauern a7.',
            'Schwarz muss den Turm völlig passiv auf a8 parken.',
            'Kf1! aktiviert sofort den eigenen König – kein Zögern im Endspiel!',
            'Schwarz versucht gegenzuhalten.',
            'Ke2! – Weiß dominiert alle offenen Linien und verwertet den Mehrbauern sauber.'
          ],
          caption:
            'Der schwarze Turm wird auf a8 zur bloßen Deckungsfigur degradiert, während der weiße König frei marschiert.'
        }
      },
      {
        heading: '10.2 Tarraschs goldene Regel: Turm hinter den Freibauern!',
        body: 'Egal ob es dein eigener oder der gegnerische Freibauer ist: Der Turm gehört HINTER den Freibauern! Hinter einem eigenen Freibauern gewinnt der Turm mit jedem Schritt an Reichweite; hinter einem gegnerischen Freibauern bremst er ihn aus, während der eigene König herbeieilt.',
        keyTakeaway:
          'Turm vor dem Freibauern = eigene Beweglichkeit schrumpft. Turm hinter dem Freibauern = maximale Aktivität!',
        diagram: {
          title: 'Muster-Diagramm: Tarraschs Regel (1... Ta8!)',
          fen: '6k1/5ppp/8/1P6/8/5PP1/r6P/1R4K1 b - - 0 32',
          moves: ['Ra8', 'b6', 'Rb8', 'Kf2', 'Kf8'],
          moveNotes: [
            '1... Ta8! – Tarraschs Regel: Sofort hinter den feindlichen Freibauern, solange b6-b7 noch nicht da ist!',
            'Weiß schiebt den Bauern vor.',
            '2... Tb8! blockiert b7 von hinten, während der weiße Turm passiv vor b6 steht.',
            'Weiß aktiviert seinen König Richtung Zentrum.',
            'Jetzt eilt auch der schwarze König über f8-e7 zur Hilfe – die Aktivität rettet die Partie!'
          ],
          caption:
            'Mit ...Ta8-b8 stellt Schwarz den Turm optimal hinter den b-Bauern und neutralisiert den weißen Vorteil.'
        }
      }
    ],
    mistakeDiagram: {
      title: '1500er-Fehler: Zögern mit 1... Kf8? erlaubt dem Bauern freie Fahrt',
      fen: '6k1/5ppp/8/1P6/8/5PP1/r6P/1R4K1 b - - 0 32',
      moves: ['Kf8', 'b6', 'Ra8', 'b7', 'Rb8'],
      caption:
        'Durch das langsame 1... Kf8? erreicht Weiß sofort b6-b7 – jetzt ist der schwarze Turm auf b8 komplett gelähmt!'
    },
    practiceLinks: {
      quizCategory: 'Abtausch & Transformation',
      sparringGroup: 'Praxis-Verwertung',
      openingPackId: 'petrov-black',
      openingPackLabel: 'Petrow (Turmendspiel-Technik)'
    },
    miniCheck: {"question": "Wo gehört dein Turm nach Tarraschs goldener Regel im Turmendspiel fast immer hin?", "options": [{"id": "a", "text": "Passiv vor den eigenen Freibauern", "correct": false}, {"id": "b", "text": "HINTER den Freibauern (egal ob es der eigene oder der gegnerische ist)", "correct": true}, {"id": "c", "text": "Immer auf die Grundreihe neben den König", "correct": false}], "explanation": "Genau! Hinter dem Freibauern gewinnt dein Turm maximale Aktivität und Reichweite."},
    checklist: [
      'Prüfe im Turmendspiel zuerst: Kann mein Turm auf die 7. Reihe oder hinter den Freibauern?',
      'Opfere lieber einen Randbauern für Turmaktivität, statt deinen Turm passiv einzumauern.',
      'Im Turmendspiel ist dein König eine starke Angriffsfigur – bring ihn aktiv Richtung Zentrum!'
    ]
  },
  {
    id: 'ch-11-minor-pieces',
    number: 11,
    area: 'Leichtfiguren-Endspiele',
    title: 'Läufer vs. Springer & Farbkomplexe im Endspiel',
    authors: 'Karpow • Silman • Capablanca',
    readingTime: '6 Min.',
    coversTabs: ['Endspiel-Sparring', 'Plan-Quiz', 'Eröffnungen'],
    intro:
      'Läufer und Springer sind nominell gleich viel wert (3 Punkte) – doch im Endspiel trennen sie oft Welten! Wer die richtigen Bauern auf die passende Farbe stellt, verwandelt eine ausgeglichene Stellung in einen einseitigen Sieg.',
    sections: [
      {
        heading: '11.1 Guter Springer vs. schlechter Läufer (Bauern auf einer Farbe)',
        body: 'Stehen die gegnerischen Bauern auf derselben Farbe wie der gegnerische Läufer (z. B. dunkle Bauern bei einem dunkelfeldrigen Läufer), wird der Läufer zum „großen Bauern“. Dein Springer dominiert dann die freien Farbkomplexe und greift die unbeweglichen Bauern an.',
        keyTakeaway:
          'Stelle deine eigenen Bauern im Endspiel auf die GEGENFARBE deines Läufers – und fixiere die gegnerischen Bauern auf der Farbe des feindlichen Läufers!',
        diagram: {
          title: 'Muster-Diagramm: Stabilisieren gegen den Läufer (1. Sd1!)',
          fen: '8/pp3kp1/2p2p1p/3p4/3P4/2P1NP1P/PP3KP1/2b5 w - - 0 32',
          moves: ['Nd1', 'Ke6', 'Ke2', 'Kf5'],
          moveNotes: [
            '1. Sd1! deckt b2 elegant ab und hält alle eigenen Bauern sicher.',
            'Schwarz versucht seinen König zu aktivieren.',
            'Ke2! bringt den weißen König ins Zentrum, bevor irgendetwas anbrennt.',
            'Weiß kontrolliert das Zentrum und neutralisiert den Läufer c1 vollständig.'
          ],
          caption:
            'Mit Sd1 deckt Weiß b2 ohne Bauernschwächung und aktiviert sofort den König.'
        }
      },
      {
        heading: '11.2 Wann der Läufer den Springer deklassiert (Spiel auf beiden Flügeln)',
        body: 'Sobald Bauern auf BEIDEN Flügeln stehen und die Stellung offen ist, ist der Läufer dem Springer haushoch überlegen: Er kann in einem einzigen Zug vom Damenflügel an den Königsflügel wechseln, während der Springer 3–4 Züge braucht.',
        keyTakeaway:
          'Mit Läufer gegen Springer: Halte das Spiel auf beiden Flügeln offen und schaffe einen entfernten Freibauern!',
        diagram: {
          title: 'Muster-Diagramm: Randspringer bestrafen (1. Lxf1!)',
          fen: '8/pp2k1p1/7p/2p5/2B5/5P1P/PP3KP1/5n2 w - - 0 35',
          moves: ['Bxf1', 'Ke6', 'Ke3', 'Kd5'],
          moveNotes: [
            '1. Lxf1! nutzt sofort die taktische Schwäche des randständigen Springers aus.',
            'Schwarz rennt mit dem König ins Zentrum.',
            'Ke3! – mit voller Mehrfigur jetzt einfach den König aktivieren.',
            'Weiß hat eine komplette Mehrfigur und gewinnt völlig mühelos.'
          ],
          caption:
            'Randspringer im Endspiel sind extrem anfällig – prüfe immer, ob du den Springer abklemmen oder gewinnen kannst!'
        }
      }
    ],
    mistakeDiagram: {
      title: '1500er-Fehler: Aktivität aufgeben mit 1... Lc3?',
      fen: '6k1/pp3pp1/7p/4b3/2B1P3/1P1P2P1/P4P1P/6K1 b - - 0 30',
      moves: ['Bc3', 'Kf1', 'Kf8', 'Ke2'],
      caption:
        'Statt das Traum-Blockadefeld d4 zu besetzen (...Ld4!), wandert der Läufer mit ...Lc3? ins Abseits und überlässt Weiß das Zentrum.'
    },
    practiceLinks: {
      quizCategory: 'Abtausch & Transformation',
      sparringGroup: 'Remis-Rettung',
      openingPackId: 'nimzo-indian-black',
      openingPackLabel: 'Nimzo-Indisch (Leichtfiguren-Meisterschaft)'
    },
    miniCheck: {
      question: 'Auf welcher Felderfarbe sollten deine Bauern stehen, wenn du einen weißfeldrigen Läufer besitzt?',
      options: [
        { id: 'a', text: 'Möglichst auf weißen Feldern', correct: false },
        { id: 'b', text: 'Möglichst auf dunklen Feldern (damit dein Läufer frei atmen kann)', correct: true },
        { id: 'c', text: 'Die Felderfarbe spielt im Endspiel keine Rolle', correct: false }
      ],
      explanation: 'Perfekt! Bauern auf der Gegenfarbe halten deinem Läufer alle Diagonalen offen und decken gleichzeitig die andere Felderfarbe ab.'
    },
    checklist: [
      'Prüfe vor jedem Leichtfiguren-Abtausch: Bleibe ich mit dem guten oder dem schlechten Läufer zurück?',
      'Bei Bauern auf beiden Flügeln bevorzuge den Läufer; bei blockiertem Zentrum auf einem Flügel den Springer.',
      'Halte gegnerische Springer am Brettrand – dort verlieren sie 50 % ihrer Reichweite.'
    ]
  },
  {
    id: 'ch-12-defense-psychology',
    number: 12,
    area: 'Verteidigung & Turnier-Praxis',
    title: 'Aktive Verteidigung, Festungen & Zeitmanagement',
    authors: 'Dvoretsky • Petrosjan • Aagaard',
    readingTime: '6 Min.',
    coversTabs: ['Eigene Partien', 'Endspiel-Sparring', 'Drills'],
    intro:
      'Auf dem Weg von 1500 auf 2000 Elo gewinnst du nicht nur durch bessere Angriffe – sondern indem du 50 % deiner schlechteren Stellungen zäh rettest und keine Partien mehr in Zeitnot wegwirfst!',
    sections: [
      {
        heading: '12.1 Aktive Verteidigung & Festungsbau (Dvoretsky)',
        body: 'Der größte Fehler in schlechteren Stellungen ist Passivität: Wer einfach abwartet, wird langsam erdrückt. Suche stattdessen aktiv nach drei Rettungsankern: (1) Turm-Aktivität oder Gegenschach (Philidor), (2) Abtausch aller Bauern oder Übergang in ungleichfarbige Läufer, (3) eine undurchdringliche Blockade-Festung.',
        keyTakeaway:
          'Ein aktiver Verteidiger mit einem Bauern weniger rettet mehr Partien als ein passiver Verteidiger mit gleichem Material!',
        diagram: {
          title: 'Muster-Diagramm: Philidor-Verteidigung (1... Ta6!)',
          fen: '4k3/r7/8/4K3/4P3/8/7R/8 b - - 0 1',
          moves: ['Ra6', 'Rh8+', 'Kf7', 'Rh7+', 'Kf8'],
          moveNotes: [
            '1... Ta6! besetzt die 6. Reihe – der weiße König darf niemals nach d6 oder f6!',
            'Weiß gibt Schach, um den schwarzen König zu verdrängen.',
            'Kf7 bleibt eng beim Bauern und hält alles zusammen.',
            'Ein weiteres Schach bringt Weiß keinen Schritt weiter.',
            'Kf8! Erst wenn Weiß e5 zieht, geht der Turm für Dauerschach auf die 1. Reihe.'
          ],
          caption:
            'Die wichtigste Verteidigungstechnik im gesamten Schach – spart dir über dein Schachleben dutzende halbe Punkte!'
        }
      },
      {
        heading: '12.2 Zeitmanagement & Anti-Zeitnot-Regeln',
        body: 'Schau in deiner App unter „Partien“ auf deine Zeitnot-Diagnose ([%clk]): Über 50 % aller Patzer passieren bei unter 60 Sekunden Restzeit – oder weil ein kritischer Zug in unter 5 Sekunden verblitzt wurde! Investiere deine Bedenkzeit NUR in kritischen Momenten (Strukturwechsel, Opfer, Abtausch) und spiele klare Zwangs- und Eröffnungszüge zügig.',
        keyTakeaway:
          'Prüfe vor jedem schnellen Zug den 2-Sekunden-Blunder-Check: „Welche Schachs, Schlagzüge und ungedeckten Figuren hat mein Gegner danach?“',
        diagram: {
          title: 'Muster-Diagramm: Dunkelfeldrige Blockade-Festung (1... Ld4!)',
          fen: '6k1/pp3pp1/7p/4b3/2B1P3/1P1P2P1/P4P1P/6K1 b - - 0 30',
          moves: ['Bd4', 'Kf1', 'Kf8', 'Ke2', 'Ke7'],
          moveNotes: [
            '1... Ld4! errichtet sofort die unknackbare Blockade auf dunklen Feldern.',
            'Weiß versucht seinen König zu aktivieren.',
            'Kf8! – der schwarze König eilt auf das ideale dunkle Feld d6/e7.',
            'Weiß kommt nicht durch, weil alle Schlüsselpunkte dunkel sind.',
            'Ke7! – diese Festung hält selbst gegen einen Großmeister Remis!'
          ],
          caption:
            'Erkenne rechtzeitig, wann du in eine Festung abwickeln kannst – das spart enorm viel Zeit und Nerven.'
        }
      }
    ],
    mistakeDiagram: {
      title: '1500er-Fehler: Zu früh auf die 1. Reihe (1... Ta1?)',
      fen: '4k3/r7/8/4K3/4P3/8/7R/8 b - - 0 1',
      moves: ['Ra1', 'Kf6', 'Rf1+', 'Ke6'],
      caption:
        'Durch zu frühes 1... Ta1? dringt der weiße König sofort über f6 nach e6 ein! Erst NACH weißem e5 gehört der Turm auf die 1. Reihe.'
    },
    practiceLinks: {
      quizCategory: 'Prophylaxe & Dynamik',
      sparringGroup: 'Remis-Rettung',
      openingPackId: 'caro-kann-black',
      openingPackLabel: 'Caro-Kann (Zähe Verteidigung)'
    },
    miniCheck: {
      question: 'Was solltest du tun, wenn du eine etwas schlechtere Stellung auf dem Brett hast?',
      options: [
        { id: 'a', text: 'Alle Figuren passiv auf die Grundreihe stellen und abwarten', correct: false },
        { id: 'b', text: 'Aktiv nach Festungen, ungleichfarbigen Läufern oder Gegenspiel suchen', correct: true },
        { id: 'c', text: 'Sofort aufgeben, um Zeit zu sparen', correct: false }
      ],
      explanation: 'Genau! Gerade zwischen 1500 und 2000 Elo werden extrem viele gewonnene Stellungen nicht sauber verwertet, wenn der Verteidiger aktiv bleibt.'
    },
    checklist: [
      'Gib nie vorschnell auf: Suche immer zuerst nach Festungen, Patt-Ressourcen oder Gegenschachs.',
      'Nutze den 2-Sekunden-Check (Schachs, Schlagzüge, hängende Figuren) bevor du den Zug loslässt.',
      'Prüfe nach jeder Sitzung im Tab „Partien“ deine Zeitnot-Diagnose für die letzten 10 Spiele!'
    ]
  },
  {
    id: 'ch-13-exchange-sacrifices',
    number: 13,
    area: 'Meister-Konzepte',
    title: 'Qualitätsopfer & Positionelle Initiative',
    authors: 'Petrosjan • Kasparow • Gelfand',
    readingTime: '6 Min.',
    coversTabs: ['Plan-Quiz', 'Eröffnungen', 'Drills'],
    intro:
      'Auf dem Weg über 1800 Elo trennt eine Idee Amateure von echten Turnierspielern: Ein Turm ist NICHT immer mehr wert als ein Läufer oder Springer! Ein positionelles Qualitätsopfer für zerstörte Königsdeckung, ewige Vorposten oder einen unaufhaltsamen Freibauern kann eine Partie strategisch sofort entscheiden.',
    sections: [
      {
        heading: '13.1 Das klassische Sizilianische Qualitätsopfer (...Txc3!)',
        body: 'In Sizilianischen Stellungen mit langer weißer Rochade ist ...Txc3! das berühmteste positionelle Opfer der Schachgeschichte. Schwarz opfert 2 Materialpunkte, zertrümmert dafür den Bauernwall vor dem weißen König, eliminiert den wichtigsten Verteidiger c3 und übernimmt dauerhaft die dunklen Felder.',
        keyTakeaway:
          'Ein Qualitätsopfer funktioniert fast immer, wenn du (1) mindestens einen Bauern dazu gewinnst, (2) die gegnerische Königsstellung oder Struktur dauerhaft zerstörst und (3) keine offenen Linien für die gegnerischen Türme existieren!',
        diagram: {
          title: 'Muster-Diagramm: Das Drachen-Qualitätsopfer (1... Txc3!)',
          fen: '2rq1rk1/pp1nppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 12',
          moves: ['Rxc3', 'Qxc3', 'Ne5', 'Kb1'],
          moveNotes: [
            '1... Txc3! – Petrosjan- und Kasparow-Stil: Eliminiert den starken Springer c3 und zerreißt die weiße Koordination!',
            'Schlägt Weiß mit bxc3, bleiben c3/a2 ewige Ruinen; nach Dxc3 übernimmt Schwarz sofort die dunklen Felder.',
            'Se5! zentralisiert den Springer mit Tempo und bereitet ...d5 oder Druck auf c4 vor.',
            'Schwarz hat langfristige Kompensation, starken Läufer g7 und einfaches, druckvolles Spiel.'
          ],
          caption: 'Für nur eine Qualität übernimmt Schwarz die dauerhafte Initiative gegen den langen weißen König.'
        }
      },
      {
        heading: '13.2 Wann du die Qualität NICHT opfern darfst',
        body: 'Prüfe vor jedem Qualitätsopfer nüchtern: Bekommt der Gegner sofort offene Linien für seine beiden Türme? Wenn seine Türme ungehindert auf der 7. Reihe einbrechen können, verpufft deine Kompensation. Geschlossene Strukturen und blockierte Zentren sind hingegen das Paradies für Leichtfiguren.',
        keyTakeaway: 'Türme lieben offene Linien – opfere eine Qualität nur dann, wenn die gegnerischen Türme kaum Einbruchsfelder haben!'
      }
    ],
    mistakeDiagram: {
      title: '1500er-Fehler: Langsames 1... a6? erlaubt Weiß den freien Königssturm',
      fen: '2rq1rk1/pp1nppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 12',
      moves: ['a6', 'g4', 'Ne5', 'h4'],
      caption: 'Bei entgegengesetzten Rochaden zählt jedes Tempo: Passives ...a6? schenkt Weiß den entscheidenden Zug für g4-h4-h5!'
    },
    practiceLinks: { quizCategory: 'Manöver & Opfer', sparringGroup: 'Struktur-Sparring', openingPackId: 'sicilian-dragon-black', openingPackLabel: 'Sizilianischer Drache (...Txc3!)' },
    miniCheck: {
      question: 'Welche Bedingung macht ein positionelles Qualitätsopfer besonders stark?',
      options: [
        { id: 'a', text: 'Viele offene Linien, auf denen die gegnerischen Türme sofort eindringen können', correct: false },
        { id: 'b', text: 'Dauerhafte Kontrolle über einen Farbkomplex, zerstörte Struktur & fehlende Einbruchslinien für gegnerische Türme', correct: true },
        { id: 'c', text: 'Wenn alle eigenen Leichtfiguren bereits abgetauscht sind', correct: false }
      ],
      explanation: 'Genau! Ohne offene Einbruchslinien sind die gegnerischen Türme oft hilflos gegen einen dominanten Springer/Läufer + Bauern.'
    },
    checklist: [
      'Frage dich bei jedem Angriff gegen lange Rochade: Zerstört ...Txc3 die Verteidigung dauerhaft?',
      'Prüfe immer: Welche offenen Linien haben die gegnerischen Türme nach dem Opfer?',
      'Kombiniere Qualitätsopfer mit starken Vorposten und gedeckten Freibauern.'
    ]
  },
  {
    id: 'ch-14-endgame-transitions',
    number: 14,
    area: 'Strategische Entscheidungen',
    title: 'Übergang ins Endspiel: Wann abtauschen, wann nicht?',
    authors: 'Capablanca • Smyslow • Silman',
    readingTime: '6 Min.',
    coversTabs: ['Plan-Quiz', 'Endspiel-Sparring', 'Eigene Partien'],
    intro:
      'Die meisten Partien werden nicht durch ein spektakuläres Matt entschieden, sondern durch EINE einzige Entscheidung in Zug 20–35: „Soll ich jetzt die Damen (oder die letzte Leichtfigur) abtauschen?“ Wer den richtigen Übergang ins Endspiel beherrscht, gewinnt mühelos gegen stärkere Gegner.',
    sections: [
      {
        heading: '14.1 Die goldene Frage: Wer profitiert vom Damentausch?',
        body: 'Stell dir vor jedem Abtausch das Brett OHNE die abgetauschten Figuren vor! Tausche ab, wenn (1) du Material vorne bist, (2) dein Gegner eine permanente Bauernschwäche hat (z. B. Isolani d4 oder Doppelbauern), (3) dein König im Endspiel aktiver steht oder (4) dein Gegner gefährlichen Angriff hat.',
        keyTakeaway: 'Spiele gegen einen Isolani IMMER auf Abtausch – mit einem Isolani behalte möglichst viele Figuren für den Angriff!',
        diagram: {
          title: 'Muster-Diagramm: Gegen den Isolani Figuren abtauschen (1... Sb4!)',
          fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP2QPPP/R1BR2K1 b - - 2 11',
          moves: ['Nb4', 'Bb1', 'b6', 'a3', 'Nbd5'],
          moveNotes: [
            '1... Sb4! jagt sofort den gefährlichsten weißen Angreifer (Ld3) oder erzwingt seinen Rückzug.',
            'Weiß weicht nach b1 aus, um den Läufer zu behalten.',
            '...b6 bereitet ...Lb7 mit totaler Kontrolle über das Blockadefeld d5 vor.',
            'Weiß vertreibt den Springer – genau dorthin, wo Schwarz ihn haben will!',
            '5... Sbd5! – Traum-Blockade vor dem Isolani: Jetzt tauscht Schwarz systematisch ins gewonnene Endspiel ab.'
          ],
          caption: 'Jeder abgetauschte Angreifer macht den Isolani d4 schwächer und das schwarze Endspiel besser.'
        }
      },
      {
        heading: '14.2 Der forcierte Übergang ins gewonnene Bauernendspiel',
        body: 'Das sicherste Mittel, eine gewonnene Stellung ohne Gegenspiel zu beenden, ist die forcierte Vereinfachung in ein reines Bauernendspiel – aber NUR, nachdem du das Bauernendspiel konkret bis zum Ende durchgerechnet hast! Ein falsch berechnetes Bauernendspiel ist oft unwiderruflich verloren.',
        keyTakeaway: 'Rechne jeden Übergang in ein reines Bauernendspiel wie eine Taktik-Kombination komplett bis zur Umwandlung aus!',
        diagram: {
          title: 'Muster-Diagramm: Forcierter Damentausch (1. De8+!)',
          fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
          moves: ['Qe8+', 'Kh7', 'Qe4+', 'Qxe4', 'fxe4'],
          moveNotes: [
            '1. De8+! zwingt den schwarzen König auf die unglückliche Diagonale h7-b1.',
            'Kh7 ist der einzige Zug.',
            '2. De4+! – ein tödliches Zwischenschach, das den Damentausch erzwingt.',
            'Schwarz hat keine Wahl und muss tauschen.',
            '3. fxe4! – Weiß geht mit gesundem Mehrbauern und 2-gegen-1-Mehrheit am Damenflügel ins leicht gewonnene Bauernendspiel.'
          ],
          caption: 'Statt schwarz Dauerschach zu erlauben, beendet 1. De8+! + 2. De4+! jedes Gegenspiel sofort.'
        }
      }
    ],
    mistakeDiagram: {
      title: '1500er-Fehler: Passives 1. Kf2? lässt Gegenspiel zu',
      fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
      moves: ['Kf2', 'Qa2+', 'Kg3', 'Qd5'],
      caption: 'Ohne den forcierten Damentausch bleibt die schwarze Dame aktiv, gibt Schachs und raubt wertvolle Bauern!'
    },
    practiceLinks: { quizCategory: 'Abtausch & Transformation', sparringGroup: 'Praxis-Verwertung', openingPackId: 'queens-gambit-white', openingPackLabel: 'Damengambit (Endspiel-Übergänge)' },
    miniCheck: {
      question: 'Wann ist ein sofortiger Figuren-Abtausch strategisch fast immer ein FEHLER?',
      options: [
        { id: 'a', text: 'Wenn du einen klaren Materialvorteil verwerten willst', correct: false },
        { id: 'b', text: 'Wenn du Raumvorteil oder einen starken Königsangriff hast (der Gegner hat zu wenig Platz!)', correct: true },
        { id: 'c', text: 'Wenn der Gegner einen schwachen Isolani im Zentrum hat', correct: false }
      ],
      explanation: 'Genau! Wer Raumvorteil hat, will KEINE Figuren tauschen – jede abgetauschte Figur verschafft dem eingeengten Gegner wieder Luft zum Atmen!'
    },
    checklist: [
      'Stelle dir vor jedem Abtausch das verbleibende Endspiel konkret im Kopf vor.',
      'Bei Raumvorteil oder Angriff: Figuren behalten! Bei Materialvorteil oder gegnerischer Strukturschwäche: gezielt abtauschen!',
      'Prüfe bei Damenendspielen immer nach Schach-Tauschmotiven (De8+ / De4+), die jedes Gegenspiel beenden.'
    ]
  },
  {
    id: 'ch-15-zugzwang-fortresses',
    number: 15,
    area: 'Endspiel-Meisterschaft',
    title: 'Zugzwang, Triangulation & Fortgeschrittene Festungen',
    authors: 'Dvoretsky • Rubinstein • Carlsen',
    readingTime: '6 Min.',
    coversTabs: ['Endspiel-Sparring', 'Drills', 'Plan-Quiz'],
    intro:
      'Auf 1900–2200-Elo-Niveau trennen feinste Endspiel-Waffen Sieg, Remis und Niederlage: Mit Zugzwang und Triangulation knackst du scheinbar uneinnehmbare Stellungen – und mit Patt-Festungen rettest du aussichtslos wirkende Partien!',
    sections: [
      {
        heading: '15.1 Zugzwang & Triangulation: Ein Tempo verlieren, um zu gewinnen',
        body: 'In Bauernendspielen ist der Zugzwang allgegenwärtig: Manchmal willst du genau dieselbe Stellung noch einmal auf dem Brett haben – nur dass dein GEGNER am Zug ist! Genau das leistet die Triangulation (ein 3-zügiges Königsdreieck, während der gegnerische König nur zwischen zwei Feldern pendeln kann).',
        keyTakeaway: 'Wenn dein König ein Dreieck (3 Felder) hat und der gegnerische König nur 2 Felder, gewinnst du durch Triangulation immer das Zugrecht!',
        diagram: {
          title: 'Muster-Diagramm: Königsmarsch & Zugzwang im Bauernendspiel',
          fen: '8/1p1k4/p2p4/P2P4/1P6/4K3/8/8 w - - 0 40',
          moves: ['Kd4', 'Ke7', 'Ke4', 'Kf6', 'Kf4'],
          moveNotes: [
            '1. Kd4! besetzt das Zentrum und behält sowohl c4 als auch e4 im Blick.',
            'Schwarz versucht die Opposition zu halten.',
            'Ke4! – Weiß weicht präzise aus und bereitet das Eindringen vor.',
            'Der schwarze König muss reagieren.',
            'Kf4! – direkte Opposition gewonnen: Schwarz wird jetzt Feld für Feld zurückgedrängt!'
          ],
          caption: 'In reinen Bauernendspielen entscheidet oft ein einziges Tempo über Sieg oder Remis.'
        }
      },
      {
        heading: '15.2 Die berühmte Patt-Festung (c2-Bauer gegen Dame)',
        body: 'Steht dein c- oder f-Bauer (oder Randbauer a/h) auf der vorletzten Reihe und dein König daneben, ist das Endspiel gegen eine Dame überraschend REMIS! Der Trick: Weiche auf Schachs in die Ecke (a1/h1) aus – schlägt die Dame deinen Bauern, bist du sofort Patt!',
        keyTakeaway: 'Gegen eine Dame mit c2/f2-Bauern: Immer in die Ecke (...Ka1!) ausweichen, NIEMALS vor den eigenen Bauern (...Kc1??)!',
        diagram: {
          title: 'Muster-Diagramm: Die Patt-Festung (1... Kb2!)',
          fen: '8/8/8/8/2Q5/4K3/2p5/1k6 b - - 0 1',
          moves: ['Kb2', 'Qb4+', 'Ka1', 'Qc3+', 'Kb1'],
          moveNotes: [
            '1... Kb2! deckt c2 und bereitet das magische Eckfeld a1 vor.',
            'Weiß gibt Schach, um den schwarzen König zu verdrängen.',
            '2... Ka1!! – der brillante Patt-Trick! Nach Dxc2?? ist Schwarz sofort Patt!',
            'Weiß muss erneut Schach geben.',
            '3... Kb1! – Schwarz wiederholt ewig, der weiße König kommt niemals rechtzeitig näher. Remis!'
          ],
          caption: 'Dieses einzige Motiv rettet dir im Turnierschach verlorene Damenendspiele wie durch Zauberei!'
        }
      }
    ],
    mistakeDiagram: {
      title: '1500er-Fehler: 1... Kc1?? verschenkt das Remis sofort',
      fen: '8/8/8/8/2Q5/4K3/2p5/1k6 b - - 0 1',
      moves: ['Kc1', 'Kd3', 'Kb2', 'Qb4+', 'Ka1', 'Kxc2'],
      caption: 'Vor den eigenen Bauern zu treten (1... Kc1??) schenkt Weiß ein freies Tempo – der weiße König rückt nach d3 vor und erobert den c2-Bauern ohne Patt!'
    },
    practiceLinks: { quizCategory: 'Abtausch & Transformation', sparringGroup: 'Remis-Rettung', openingPackId: 'caro-kann-black', openingPackLabel: 'Caro-Kann (Endspiel-Meisterschaft)' },
    miniCheck: {
      question: 'Was ist das Ziel der „Triangulation“ in einem Bauernendspiel?',
      options: [
        { id: 'a', text: 'Einen Bauern am Damenflügel opfern', correct: false },
        { id: 'b', text: 'Mit einem 3-zügigen Königsdreieck ein Tempo verlieren, sodass der Gegner in Zugzwang gerät', correct: true },
        { id: 'c', text: 'Die Partie durch dreifache Stellungswiederholung Remis geben', correct: false }
      ],
      explanation: 'Genau! Du erreichst dieselbe Stellung noch einmal, aber dein Gegner ist am Zug und muss ein Schlüsselfeld räumen.'
    },
    checklist: [
      'Prüfe in blockierten Endspielen immer: Kann ich durch ein Königsdreieck (Triangulation) den Gegner in Zugzwang setzen?',
      'Merke dir für die Praxis: a/c/f/h-Bauer auf der 7./2. Reihe gegen Dame ist Remis durch Patt – b/d/e/g-Bauer verliert!',
      'Trainiere Quadratregel & Opposition im neuen „Bauern-Blitz (10s)“ unter Drills!'
    ]
  }
];
