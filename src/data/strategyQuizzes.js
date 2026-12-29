/**
 * 16 AKTIVE STRATEGIE- & ABTAUSCH-QUIZZES (Active Recall + Spaced Repetition)
 * Ablauf jeder Aufgabe:
 *   Schritt 1: Wähle den richtigen strategischen Plan (A/B/C) – bei falscher Wahl
 *              sofortige Erklärung, warum das ein typischer 1500er-Fehler ist.
 *   Schritt 2: Führe den konkreten Schlüsselzug auf dem Brett aus!
 */

export const STRATEGY_QUIZZES = [
  // --- KATEGORIE 1: MITTELSPIEL-PLAN & STRUKTUR ---
  {
    id: 'q-carlsbad-plan',
    relatedOpeningPackId: 'queens-gambit-white',
    relatedOpeningLabel: "Damengambit (Weiß)",
    eloPack: '1500-1700',
    category: 'Plan & Struktur',
    title: 'Karlsbader Struktur: Welcher Plan knackt Schwarz?',
    rating: '1550–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10',
    question:
      'Weiß hat die halboffene c-Linie und 2 Bauern (a2, b2) gegen 3 schwarze (a7, b7, c6). Welcher langfristige Plan ist hier richtig?',
    options: [
      {
        id: 'a',
        squares: ['a1', 'b2', 'c6'],
        text: 'Minderheitsangriff am Damenflügel (Tb1, b4-b5), um auf c6 eine dauerhafte Schwäche zu erzeugen.',
        correct: true,
        feedback:
          'Exakt! Das ist der berühmte Karlsbader Minderheitsangriff. Spiele jetzt den vorbereitenden Zug auf dem Brett!'
      },
      {
        id: 'b',
        squares: ['f3', 'e5'],
        text: 'Sofort mit Se5 das Zentrum besetzen und Figuren abtauschen.',
        correct: false,
        feedback:
          'Typischer 1500er-Fehler: Nach Se5? Sxe5 dxe5 Lxe5 verlierst du deinen starken Angriffs-Läufer auf d3 und entlastest Schwarz!'
      },
      {
        id: 'c',
        squares: ['h2', 'g2'],
        text: 'Mit h3 und g4 sofort einen Bauernsturm am Königsflügel starten.',
        correct: false,
        feedback:
          'Zu riskant: Dein eigener König steht auf g1 und du hast am Königsflügel kein Übergewicht.'
      }
    ],
    acceptedMoves: ['Rb1', 'Qc2', 'a3'],
    bestMove: 'Rb1',
    afterMoveNote:
      'Stark! Mit Tb1 (oder Dc2) bereitest du b4-b5 vor und zwingst Schwarz in die Defensive auf c6.'
  },
  {
    id: 'q-iqp-plan',
    eloPack: '1500-1700',
    category: 'Plan & Struktur',
    title: 'Isolierter Damenbauer (IQP): Initiative oder Endspiel?',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 11',
    question:
      'Du hast einen isolierten Bauern auf d4. Wie musst du diese Stellung behandeln?',
    options: [
      {
        id: 'a',
        squares: ['d4', 'd5'],
        text: 'Sofort d5! ziehen, um den Isolani loszuwerden.',
        correct: false,
        feedback:
          'Zu früh! Ohne entwickelte Türme auf d1/e1 verpufft d5? nach ...exd5 und befreit nur die schwarzen Figuren.'
      },
      {
        id: 'b',
        squares: ['c1', 'g5', 'f6'],
        text: 'Figurentausch vermeiden, den Blockierer f6 fesseln (Lg5!) und alle Figuren für Angriff aktivieren.',
        correct: true,
        feedback:
          'Genau richtig! Mit einem Isolani brauchst du maximale Figurenaktivität. Spiele jetzt den stärksten Entwicklungszug!'
      },
      {
        id: 'c',
        squares: ['d1', 'd8', 'd4'],
        text: 'Möglichst schnell Damen und Türme tauschen, um ein ruhiges Endspiel zu erreichen.',
        correct: false,
        feedback:
          'Genau das Gegenteil! Im Endspiel wird dein isolierter Bauer d4 zu einer tödlichen Schwäche.'
      }
    ],
    acceptedMoves: ['Bg5', 'Re1', 'a3'],
    bestMove: 'Bg5',
    afterMoveNote:
      'Perfekt! Lg5! fesselt den wichtigen Verteidiger f6 und bereitet De2 + Tad1 vor.'
  },
  {
    id: 'q-iqp-transposition',
    eloPack: '1700-1900',
    category: 'Plan & Struktur',
    title: 'Struktur-Transposition: Schwäche an den Gegner abgeben',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: 'r2q1rk1/1b2bppp/1pn1pn2/2p5/3P4/2N1BN2/PP3PPP/R1BQ1RK1 w - - 0 11',
    question:
      'Schwarz hat ...b6 und ...c5 gezogen. Wie kannst du die Bauernstruktur schlagartig zu deinen Gunsten verwandeln?',
    options: [
      {
        id: 'a',
        squares: ['d4', 'c5'],
        text: 'Mit dxc5! den eigenen Isolani auflösen und Schwarz auf einem rückständigen c5-Bauern sitzen lassen.',
        correct: true,
        feedback:
          'Volltreffer! Nach dxc5 bxc5 hat Weiß keine Schwäche mehr, während c5 dauerhaft verwundbar ist. Spiele den Zug!'
      },
      {
        id: 'b',
        squares: ['d4', 'd5'],
        text: 'Mit d5? sofort im Zentrum durchbrechen.',
        correct: false,
        feedback:
          'Nach d5? exd5 Sxd5 Sxd5 Dxd5 tauscht Schwarz alle aktiven Figuren ab und steht am Damenflügel besser.'
      },
      {
        id: 'c',
        squares: ['d4', 'e3'],
        text: 'Passiv auf d4 decken und abwarten.',
        correct: false,
        feedback:
          'Wenn du abwartest, schlägt Schwarz selbst auf d4 und hat bequemes Spiel.'
      }
    ],
    acceptedMoves: ['dxc5', 'Qa4'],
    bestMove: 'dxc5',
    afterMoveNote:
      'Saubere Struktur-Transposition! Als Nächstes folgen Da4 und Tfd1 gegen c5.'
  },
  {
    id: 'q-french-chain',
    relatedOpeningPackId: 'french-black',
    relatedOpeningLabel: "Französisch (Schwarz)",
    eloPack: '1700-1900',
    category: 'Plan & Struktur',
    title: 'Französische Kette: Zentrum stabilisieren',
    rating: '1600–1900 Elo',
    side: 'white',
    fen: 'r1bqk2r/pp1nbppp/2p1pn2/3pP3/3P4/2N2N2/PPP1BPPP/R1BQ1RK1 w kq - 2 8',
    question:
      'Schwarz bereitet ...c5 vor, um deine Bauernkette anzugreifen. Wie überdeckst du dein Schlüsselfeld e5 am elegantesten?',
    options: [
      {
        id: 'a',
        squares: ['e2', 'd3', 'h7'],
        text: 'Ld3 ziehen, um auf h7 zu schielen.',
        correct: false,
        feedback:
          'Auf d3 steht der Läufer nach ...c5 im Taktik-Fokus und verliert Tempi.'
      },
      {
        id: 'b',
        squares: ['f1', 'e1', 'e5'],
        text: 'Te1! (und später Lf1), um e5 bombenfest zu überdecken und danach ...c5 mit dxc5 zu beantworten.',
        correct: true,
        feedback:
          'Großmeister-Konzept! Te1 + Lf1 ist ein klassisches Manöver in geschlossenen Zentren. Spiele den ersten Zug!'
      },
      {
        id: 'c',
        squares: ['e5', 'f6'],
        text: 'Sofort exf6 schlagen, um die Spannung aufzulösen.',
        correct: false,
        feedback:
          'exf6? gibt deinen gesamten Raumvorteil ohne Not auf und aktiviert die schwarzen Figuren.'
      }
    ],
    acceptedMoves: ['Re1', 'Bf4'],
    bestMove: 'Re1',
    afterMoveNote:
      'Stark! Nach Te1 (oder Lf4) steht dein Zentrum auf e5 felsenfest.'
  },

  // --- KATEGORIE 2: PROPHYLAXE & DYNAMIK ---
  {
    id: 'q-dorfman-open',
    relatedOpeningPackId: 'italian-white',
    relatedOpeningLabel: "Italienische Partie (Weiß)",
    eloPack: '1500-1700',
    category: 'Prophylaxe & Dynamik',
    title: 'Dorfmans Regel: Wann musst du sofort das Zentrum öffnen?',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5',
    question:
      'Du hast bereits rochiert, der schwarze König steht noch auf e8. Was ist jetzt dein einzig richtiger Plan?',
    options: [
      {
        id: 'a',
        squares: ['a2', 'd2'],
        text: 'Ruhig a3 und d3 spielen, um nichts zu riskieren.',
        correct: false,
        feedback:
          'Zu langsam! Damit schenkst du Schwarz 2 Tempi für ...Le7 und ...0-0 – dein dynamischer Vorteil ist weg.'
      },
      {
        id: 'b',
        squares: ['d2', 'd4', 'e8'],
        text: 'Sofort mit d4! das Zentrum aufsprengen, um die e-Linie gegen den unrochierten König zu öffnen!',
        correct: true,
        feedback:
          'Genau nach Dorfmans Gesetz: Entwicklungsvorsprung verlangt sofortige Öffnung! Spiele den Zug auf dem Brett!'
      },
      {
        id: 'c',
        squares: ['c4', 'b5', 'c6'],
        text: 'Mit Lb5 den Springer c6 abtauschen.',
        correct: false,
        feedback:
          'Ein zweiter Läuferzug ohne Not verliert dein Entwicklungstempo.'
      }
    ],
    acceptedMoves: ['d4', 'Re1', 'Ng5'],
    bestMove: 'd4',
    afterMoveNote:
      'Perfekt! Nach d4! exd4 e5! gerät der schwarze König in der Mitte sofort unter Druck.'
  },
  {
    id: 'q-gelfand-squeeze',
    relatedOpeningPackId: 'kings-indian-black',
    relatedOpeningLabel: "Königsindisch (Schwarz)",
    eloPack: '1700-1900',
    category: 'Prophylaxe & Dynamik',
    title: 'Gelfands „Squeeze“: Geduld bei Raumvorteil',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp1n1pbp/3p1np1/2pPp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 2 10',
    question:
      'Das Zentrum ist geschlossen und du hast massiven Raumvorteil. Was ist hier das richtige Vorgehen?',
    options: [
      {
        id: 'a',
        squares: ['b2', 'b4', 'c5'],
        text: 'Sofort b4! ziehen, um den Damenflügel aufzureißen.',
        correct: false,
        feedback:
          'Zu hastig! Nach b4? cxb4! bekommt der schwarze Springer das Traumfeld c5 geschenkt!'
      },
      {
        id: 'b',
        squares: ['f3', 'e1', 'd3'],
        text: 'Geduldig den Springer über Se1-d3 umgruppieren, um beide Flügel (b4 und f4) zu kontrollieren.',
        correct: true,
        feedback:
          'Richtig! Bei statischem Raumvorteil gilt „Nicht eilen“ – erst die Figuren perfektionieren. Spiele den ersten Zug!'
      },
      {
        id: 'c',
        squares: ['g2', 'g4'],
        text: 'Mit g4 sofort am Königsflügel angreifen.',
        correct: false,
        feedback:
          'Schwächt deinen eigenen König unnötig, während Schwarz am Königsflügel ohnehin mit ...f5 angreifen will.'
      }
    ],
    acceptedMoves: ['Ne1', 'Bg5'],
    bestMove: 'Ne1',
    afterMoveNote:
      'Meisterhafte Ruhe! Von d3 aus unterstützt der Springer später b4 und deckt gleichzeitig e5/f4.'
  },
  {
    id: 'q-proph-a4',
    relatedOpeningPackId: 'ruy-lopez-white',
    relatedOpeningLabel: "Spanische Partie (Weiß)",
    eloPack: '1500-1700',
    category: 'Prophylaxe & Dynamik',
    title: 'Prophylaxe im Spanier: Gegnerplan erkennen!',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 2 8',
    question:
      'Schwarz hat ...a6 gezogen und will im nächsten Zug mit ...b5 Raum am Damenflügel gewinnen. Wie reagierst du prophylaktisch?',
    options: [
      {
        id: 'a',
        squares: ['a2', 'a4', 'b5'],
        text: 'Mit a4! den Vorstoß ...b5 sofort und dauerhaft verhindern.',
        correct: true,
        feedback:
          'Exakt! Auf ...b5 folgt axb5 axb5 Txa8. Du erstickst das schwarze Gegenspiel im Keim. Spiele a4!'
      },
      {
        id: 'b',
        squares: ['d2', 'd4'],
        text: 'Sofort d4 spielen und den Damenflügel ignorieren.',
        correct: false,
        feedback:
          'Nach d4? Lg4 bekommt Schwarz sofort starkes Gegenspiel gegen dein Zentrum und kann ...b5 nachschieben.'
      },
      {
        id: 'c',
        squares: ['b1', 'a3'],
        text: 'Mit Sa3 den Springer am Rand entwickeln.',
        correct: false,
        feedback:
          'Auf a3 steht der Springer abseits vom Geschehen – im Spanier gehört er über d2-f1-g3!'
      }
    ],
    acceptedMoves: ['a4', 'h3'],
    bestMove: 'a4',
    afterMoveNote:
      'Perfekte Prophylaxe! Der schwarze Damenflügel ist eingefroren.'
  },
  {
    id: 'q-proph-kb1',
    relatedOpeningPackId: 'sicilian-open-white',
    relatedOpeningLabel: "Offenes Sizilianisch (Weiß)",
    eloPack: '1500-1700',
    category: 'Prophylaxe & Dynamik',
    title: 'Entgegengesetzte Rochaden: Der wichtigste Sicherheitszug',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 2 10',
    question:
      'Du hast lang rochiert (0-0-0) und willst am Königsflügel mit g4-h4 angreifen. Welcher Prophylaxe-Zug macht deinen Angriff erst richtig sicher?',
    options: [
      {
        id: 'a',
        squares: ['e3', 'h6', 'g7'],
        text: 'Sofort Lh6 ziehen, um den Läufer g7 abzutauschen.',
        correct: false,
        feedback:
          'Zu früh: Ohne h4-h5 tauscht Schwarz einfach auf h6 ab und übernimmt die Initiative auf der c-Linie.'
      },
      {
        id: 'b',
        squares: ['c1', 'b1', 'a2'],
        text: 'Kb1! – raus aus der halboffenen c-Linie und den Bauern a2 decken.',
        correct: true,
        feedback:
          'Goldene Regel im Sizilianer! Kb1! verhindert unzählige Taktiken auf c2/a2. Spiele Kb1!'
      },
      {
        id: 'c',
        squares: ['d4', 'c6'],
        text: 'Sxc6 bxc6 spielen, um die Struktur zu ändern.',
        correct: false,
        feedback:
          'Hilft nur Schwarz! Du öffnest ihm die halboffene b-Linie direkt auf deinen eigenen König!'
      }
    ],
    acceptedMoves: ['Kb1', 'g4'],
    bestMove: 'Kb1',
    afterMoveNote:
      'Sauber abgesichert! Jetzt können g4 und h4 ohne Gegenangriffs-Risiko rollen.'
  },

  // --- KATEGORIE 3: ABTAUSCH, MANÖVER & OPFER ---
  {
    id: 'q-karpov-reroute',
    relatedOpeningPackId: 'italian-white',
    relatedOpeningLabel: "Italienische Partie (Weiß)",
    eloPack: '1700-1900',
    category: 'Manöver & Opfer',
    title: 'Karpows Prinzip: Schlechteste Figur verbessern',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: 'r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/2PP1N2/PP1NBPPP/R1BQR1K1 w - - 2 9',
    question:
      'Deine schlechteste Figur ist der Springer auf d2 (er blockiert Lc1). Wohin gruppierst du ihn um?',
    options: [
      {
        id: 'a',
        squares: ['d2', 'b3', 'a5'],
        text: 'Über Sb3 nach a5 an den Damenflügel.',
        correct: false,
        feedback:
          'Auf b3 steht der Springer nach ...La7 komplett wirkungslos und blockiert deine eigenen Bauern.'
      },
      {
        id: 'b',
        squares: ['d2', 'f1', 'g3'],
        text: 'Über Sf1 nach g3 (mit Blick auf das Traumfeld f5) und gleichzeitig die Diagonale für Lc1 öffnen!',
        correct: true,
        feedback:
          'Das berühmteste Springer-Manöver im Schach (Sd2-f1-g3)! Spiele den ersten Zug auf dem Brett!'
      },
      {
        id: 'c',
        squares: ['a2', 'a3'],
        text: 'Auf d2 stehen lassen und einfach a3 spielen.',
        correct: false,
        feedback:
          'Verschenkt ein Tempo, ohne die blockierte Stellung deines Damenflügels zu lösen.'
      }
    ],
    acceptedMoves: ['Nf1', 'b4'],
    bestMove: 'Nf1',
    afterMoveNote:
      'Lehrbuch-Rerouting! Nach Sf1-g3 arbeiten alle deine Figuren harmonisch zusammen.'
  },
  {
    id: 'q-good-knight-outpost',
    relatedOpeningPackId: 'slav-black',
    relatedOpeningLabel: "Slawisch (Schwarz)",
    eloPack: '1500-1700',
    category: 'Manöver & Opfer',
    title: 'Vorposten e5 & guter Springer gegen schlechten Läufer',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r2q1rk1/1p1bbppp/2p1pn2/3p4/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 2 12',
    question:
      'Die schwarzen Bauern auf c6/d5/e6 sperren den eigenen Läufer d7 ein und schwächen e5. Wie nutzt du das sofort aus?',
    options: [
      {
        id: 'a',
        squares: ['f3', 'e5', 'd7'],
        text: 'Mit Se5! den Vorposten besetzen (später f4) – und niemals gegen den schlechten Läufer abtauschen!',
        correct: true,
        feedback:
          'Perfekt! Ein Springer auf e5 dominiert das ganze Brett, während der Läufer d7 eingemauert bleibt. Spiele Se5!'
      },
      {
        id: 'b',
        squares: ['b2', 'b3', 'c5'],
        text: 'Mit b3 ruhig aufbauen und abwarten.',
        correct: false,
        feedback:
          'Zu passiv! Schwarz befreit sich sofort mit ...c5! und aktiviert seinen schlechten Läufer.'
      },
      {
        id: 'c',
        squares: ['h2', 'h3'],
        text: 'Sofort h3 ziehen, um ...Lg4 zu verhindern.',
        correct: false,
        feedback:
          'Schwarz droht überhaupt kein ...Lg4 (der Läufer steht auf d7) – verschenktes Tempo!'
      }
    ],
    acceptedMoves: ['Ne5', 'e4'],
    bestMove: 'Ne5',
    afterMoveNote:
      'Dominant! Mit f4 und Tf3-h3 baust du jetzt einen mächtigen Königsangriff auf.'
  },
  {
    id: 'q-greek-gift',
    relatedOpeningPackId: 'french-black',
    relatedOpeningLabel: "Französische Struktur",
    eloPack: '1500-1700',
    category: 'Manöver & Opfer',
    title: 'Angriffs-Checkliste: Funktioniert das Greek Gift (Lxh7+)?',
    rating: '1500–1850 Elo',
    side: 'white',
    fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 9',
    question:
      'Dein Bauer auf e5 verhindert ...Sf6, dein Springer kann nach g5 und die Dame nach h5. Was spielst du?',
    options: [
      {
        id: 'a',
        squares: ['d1', 'e2'],
        text: 'Ruhig De2 ziehen, um zuerst die Türme zu verbinden.',
        correct: false,
        feedback:
          'Verpasst die einmalige Chance! Nach De2? Te8 und ...Sf8 deckt Schwarz h7 ab.'
      },
      {
        id: 'b',
        squares: ['d3', 'h7', 'f3', 'g5'],
        text: 'Sofort Lxh7+! Kxh7 Sg5+ Kg8 Dh5! – alle 3 Bedingungen für das Greek Gift sind erfüllt!',
        correct: true,
        feedback:
          'Boom! Ohne Verteidiger auf f6 ist das Läuferopfer auf h7 vernichtend. Zünde das Opfer auf dem Brett!'
      },
      {
        id: 'c',
        squares: ['a2', 'a3', 'b4'],
        text: 'Mit a3 den Läufer b4 befragen.',
        correct: false,
        feedback:
          'Viel zu langsam – du hast einen forcierten Mattangriff am Königsflügel!'
      }
    ],
    acceptedMoves: ['Bxh7+'],
    bestMove: 'Bxh7+',
    afterMoveNote:
      'Unwiderstehlich! Nach Kxh7 Sg5+ Kg8 Dh5! ist der schwarze König schutzlos.'
  },
  {
    id: 'q-counter-center',
    relatedOpeningPackId: 'sicilian-dragon-black',
    relatedOpeningLabel: "Sizilianischer Drache (Schwarz)",
    eloPack: '1700-1900',
    category: 'Manöver & Opfer',
    title: 'Aktive Verteidigung: Wie konterst du den Flügelangriff?',
    rating: '1550–1900 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP1P1/2N1BP2/PPPQ3P/2KR1B1R b - - 0 11',
    question:
      'Weiß stürmt mit g4 auf deinen König zu. Wie wehrst du einen Flügelangriff nach Großmeister-Regeln ab?',
    options: [
      {
        id: 'a',
        squares: ['h7', 'h6', 'g4'],
        text: 'Mit ...h6? den Bauern g4 aufhalten.',
        correct: false,
        feedback:
          'Typischer 1500er-Fehler! ...h6? gibt Weiß nur einen Haken für h4-h5 und öffnet die h-Linie gegen deinen König!'
      },
      {
        id: 'b',
        squares: ['d6', 'd5', 'e1'],
        text: 'Sofort mit ...d5! im Zentrum kontern, um Linien gegen den weißen König zu öffnen!',
        correct: true,
        feedback:
          'Goldene Verteidigungsregel: Flügelangriff = Gegenstoß im Zentrum! Spiele ...d5! auf dem Brett!'
      },
      {
        id: 'c',
        squares: ['g8', 'h8'],
        text: 'Mit ...Kh8 den König in die Ecke stellen.',
        correct: false,
        feedback:
          'Viel zu passiv – Weiß rollt ungestört mit h4-h5 und Lh6 weiter.'
      }
    ],
    acceptedMoves: ['d5', 'Nxd4'],
    bestMove: 'd5',
    afterMoveNote:
      'Stark gekontert! Der weiße Flügelangriff verpufft sofort.'
  },

  // --- KATEGORIE 4: ABTAUSCH & TRANSFORMATION ---
  {
    id: 'q-trade-queen-endgame',
    eloPack: '1500-1700',
    category: 'Abtausch & Transformation',
    title: 'Tauschen oder behalten? (Damenendspiel mit Mehrbauer)',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: '6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35',
    question:
      'Du hast einen Mehrbauern am Damenflügel, aber die schwarze Dame droht ...Da2+. Wie verwertest du den Vorteil am saubersten?',
    options: [
      {
        id: 'a',
        squares: ['g1', 'f2', 'a2'],
        text: 'Mit Kf2 zuerst den König aktivieren und die Damen auf dem Brett lassen.',
        correct: false,
        feedback:
          'Fehler! Nach Kf2? Da2+! Kg3 Dxa3 verlierst du deinen wichtigen Mehrbauern sofort wieder.'
      },
      {
        id: 'b',
        squares: ['e3', 'e8', 'e4'],
        text: 'Mit De8+! Kh7 De4+! den Damentausch erzwingen – das entstehende Bauernendspiel ist 100 % gewonnen!',
        correct: true,
        feedback:
          'Perfekte Abwicklung! Ohne Damen hat Schwarz null Gegenspiel. Spiele den ersten Schachzug!'
      },
      {
        id: 'c',
        squares: ['a3', 'a4'],
        text: 'Mit a4 sofort den Mehrbauern vorschieben.',
        correct: false,
        feedback:
          'Nach a4? bxa4 hat Schwarz einen eigenen Freibauern und die aktivere Dame.'
      }
    ],
    acceptedMoves: ['Qe8+'],
    bestMove: 'Qe8+',
    afterMoveNote:
      'Exakt! Auf Kh7 folgt De4+! Dxe4 fxe4 – und dein König marschiert zum Sieg.'
  },
  {
    id: 'q-trade-knight-trap',
    eloPack: '1700-1900',
    category: 'Abtausch & Transformation',
    title: 'Abtausch-Falle: Sxe6? oder König aktivieren?',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: '6k1/5pp1/4p2p/3nP3/3N1P2/6P1/6KP/8 w - - 0 35',
    question:
      'Du stehst dank Raumvorteil klar besser. Ist der Abtausch Sxe6? fxe6 ins reine Bauernendspiel gut oder schlecht?',
    options: [
      {
        id: 'a',
        squares: ['d4', 'e6'],
        text: 'Sehr gut – nach Sxe6 fxe6 hat Schwarz einen isolierten Doppelbauern.',
        correct: false,
        feedback:
          'Falle! Nach Sxe6? fxe6 stellt Schwarz seinen König auf f7/e6 und blockiert alles – totes Remis!'
      },
      {
        id: 'b',
        squares: ['g2', 'f3', 'e4'],
        text: 'Schlecht! Erst den König über Kf3-e4 aktivieren und dann mit f5 durchbrechen.',
        correct: true,
        feedback:
          'Stark gesehen! Im Endspiel erst den König aktivieren, nicht blind ins Remis-Bauernendspiel tauschen. Spiele Kf3!'
      },
      {
        id: 'c',
        squares: ['d4', 'c6'],
        text: 'Mit Sc6 den Springer an den Damenflügel bringen.',
        correct: false,
        feedback:
          'Am Damenflügel gibt es keine Bauern mehr – der Springer steht im Zentrum auf d4 viel besser.'
      }
    ],
    acceptedMoves: ['Kf3', 'Kg1'],
    bestMove: 'Kf3',
    afterMoveNote:
      'Genau richtig! Nach Kf3-e4 bricht f5 die schwarze Stellung auf.'
  },
  {
    id: 'q-trade-bishop-vs-knight',
    eloPack: '1500-1700',
    category: 'Abtausch & Transformation',
    title: 'Läufer gegen Springer: Welchen Abtausch musst du vermeiden?',
    rating: '1550–1900 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/7p/3n4/8/2B3P1/PP3P1P/6K1 w - - 0 28',
    question:
      'Mit Bauern auf beiden Flügeln ist dein Läufer dem Springer überlegen. Schwarz droht ...Sxc3 bxc3. Was ziehst du zuerst?',
    options: [
      {
        id: 'a',
        squares: ['g1', 'f1', 'c3'],
        text: 'Sofort Kf1 ziehen, um den König zu aktivieren.',
        correct: false,
        feedback:
          'Achtung: Nach Kf1? Sxc3! bxc3 verlierst du deinen starken Läufer und bekommst einen isolierten Doppelbauern!'
      },
      {
        id: 'b',
        squares: ['c3', 'd4', 'a7'],
        text: 'Mit Ld4! den Läufer zentralisieren, den Tausch vermeiden und gleichzeitig a7 angreifen!',
        correct: true,
        feedback:
          'Exakt! Der Läufer bleibt am Leben, bindet Schwarz an a7 und danach marschiert dein König nach c4. Spiele Ld4!'
      },
      {
        id: 'c',
        squares: ['c3', 'g7'],
        text: 'Mit Lxg7 Kxg7 sofort ins Bauernendspiel abwickeln.',
        correct: false,
        feedback:
          'Schenkt Schwarz ein ausgeglichenes Remis-Bauernendspiel – ohne Not!'
      }
    ],
    acceptedMoves: ['Bd4', 'Bd2'],
    bestMove: 'Bd4',
    afterMoveNote:
      'Perfekt! Auf d4 dominiert der Läufer beide Flügel.'
  },
  {
    id: 'q-trade-opp-bishops',
    eloPack: '1700-1900',
    category: 'Abtausch & Transformation',
    title: 'Läuferpaar im Endspiel: Tauschen oder behalten?',
    rating: '1600–1950 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/2n1b2p/8/8/2B1B1P1/PP3P1P/6K1 w - - 0 27',
    question:
      'Du hast das Läuferpaar gegen Läufer + Springer. Solltest du auf c6 schlagen, um Schwarz Doppelbauern zu geben?',
    options: [
      {
        id: 'a',
        squares: ['e3', 'c6'],
        text: 'Ja! Lxc6 bxc6 ruiniert die schwarze Bauernstruktur.',
        correct: false,
        feedback:
          'Großer Fehler! Nach Lxc6? bxc6 bleiben nur ungleichfarbige Läufer übrig – und Schwarz hält mühelos Remis!'
      },
      {
        id: 'b',
        squares: ['a2', 'a3', 'c3', 'e3'],
        text: 'Nein! Das Läuferpaar behalten, dem Springer mit a3! alle Felder nehmen und den König aktivieren.',
        correct: true,
        feedback:
          'Meisterhaftes Urteil! Niemals freiwillig in ein Remis-Endspiel mit ungleichfarbigen Läufern abwickeln. Spiele a3 oder Kf1!'
      },
      {
        id: 'c',
        squares: ['e3', 'a7'],
        text: 'Lxa7 schlagen, um sofort einen Bauern zu gewinnen.',
        correct: false,
        feedback:
          'Falle! Nach Lxa7?? Sxa7 verlierst du einfach eine ganze Figur!'
      }
    ],
    acceptedMoves: ['a3', 'Kf1'],
    bestMove: 'a3',
    afterMoveNote:
      'Sehr stark! Mit a3! hat der schwarze Springer keine Sprungfelder mehr.'
  }
,
  // --- NEUE AUFGABEN v4.0 (Schwerpunkt Schwarz-Perspektive & 1700–2100 Elo) ---
  {
    id: 'q-black-najdorf-e5',
    relatedOpeningPackId: 'sicilian-najdorf-black',
    relatedOpeningLabel: "Sizilianisch: Najdorf (Schwarz)",
    eloPack: '1500-1700',
    category: 'Plan & Struktur',
    title: 'Schwarz im Najdorf: Wie konterst du 6. Le3?',
    rating: '1550–1850 Elo',
    side: 'black',
    fen: 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6',
    question:
      'Weiß bereitet den Englischen Angriff (f3, Dd2, 0-0-0) vor. Wie nimmst du sofort Raum im Zentrum und vertreibst den Springer d4?',
    options: [
      {
        id: 'a',
        squares: ['e7', 'e5', 'd4'],
        text: 'Sofort 6... e5! ziehen, den starken Springer d4 nach b3 vertreiben und die Diagonale für Lc8 öffnen.',
        correct: true,
        feedback:
          'Exakt! 6... e5! ist der aktive Hauptzug im Najdorf. Spiele ihn jetzt auf dem Brett!'
      },
      {
        id: 'b',
        squares: ['f6', 'g4', 'e3'],
        text: 'Mit 6... Sg4 den Läufer e3 sofort jagen.',
        correct: false,
        feedback:
          'Verfrüht! Nach 6... Sg4? Lg5! verliert dein Springer nur wertvolle Entwicklungstempi.'
      },
      {
        id: 'c',
        squares: ['g7', 'g6'],
        text: 'Mit 6... g6 in den Drachen wechseln.',
        correct: false,
        feedback:
          'Ungünstig: Mit ...a6 und ...g6 mischst du zwei Systeme und gibst Weiß ein leichtes Angriffsziel am Königsflügel.'
      }
    ],
    acceptedMoves: ['e5', 'e6'],
    bestMove: 'e5',
    afterMoveNote:
      'Stark! Nach 6... e5! Sb3 Le6 entwickelt Schwarz harmonisch und kontert auf der c-Linie.'
  },
  {
    id: 'q-black-iqp-blockade',
    eloPack: '1500-1700',
    category: 'Plan & Struktur',
    title: 'Schwarz gegen den Isolani: Wie stoppst du d4-d5?',
    rating: '1500–1800 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP2QPPP/R1B2RK1 b - - 2 11',
    question:
      'Weiß hat einen isolierten Bauern auf d4 und droht mit d4-d5 anzugreifen. Wie bekämpfst du einen Isolani nach Lehrbuch?',
    options: [
      {
        id: 'a',
        squares: ['f6', 'd5', 'd4'],
        text: 'Das Feld d5 vor dem Bauern kontrollieren (z. B. ...Sb4 oder ...b6/...Lb7), Figuren abtauschen und d4 im Endspiel erobern.',
        correct: true,
        feedback:
          'Genau richtig! Blockiere d5 und tausche Figuren ab (z. B. ...Sb4 gegen den starken Läufer d3!). Spiele den Zug!'
      },
      {
        id: 'b',
        squares: ['e6', 'e5'],
        text: 'Sofort ...e5? ziehen, um das Zentrum zu öffnen.',
        correct: false,
        feedback:
          'Falle! Nach ...e5? dxe5 verliert Schwarz einfach einen Bauern oder bekommt eine zerrissene Struktur.'
      },
      {
        id: 'c',
        squares: ['h7', 'h6'],
        text: 'Passiv ...h6 ziehen und am Königsflügel abwarten.',
        correct: false,
        feedback:
          'Zu passiv – Weiß stellt seine Türme auf d1 und e1 und bricht mit d5 durch.'
      }
    ],
    acceptedMoves: ['Nb4', 'b6'],
    bestMove: 'Nb4',
    afterMoveNote:
      'Perfekt! ...Sb4! greift den gefährlichen Angriffs-Läufer d3 an und erobert das Blockadefeld d5.'
  },
  {
    id: 'q-black-french-c5',
    relatedOpeningPackId: 'french-black',
    relatedOpeningLabel: "Französisch (Schwarz)",
    eloPack: '1500-1700',
    category: 'Plan & Struktur',
    title: 'Schwarz im Franzosen: Die Basis der Bauernkette angreifen',
    rating: '1500–1750 Elo',
    side: 'black',
    fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
    question:
      'Weiß hat die Bauernkette d4-e5 errichtet. Welcher Zug ist die absolute Grundregel gegen jede Bauernkette?',
    options: [
      {
        id: 'a',
        squares: ['f7', 'f6', 'e5'],
        text: 'Sofort 3... f6? spielen, um die Spitze e5 anzugreifen.',
        correct: false,
        feedback:
          'Zu früh! 3... f6? schwächt deinen unrochierten König auf der Diagonale e8-h5 (Dh5+!).'
      },
      {
        id: 'b',
        squares: ['c7', 'c5', 'd4'],
        text: 'Sofort 3... c5! – greife IMMER zuerst die Basis (d4) der gegnerischen Bauernkette an!',
        correct: true,
        feedback:
          'Goldene Bauernketten-Regel (Nimzowitsch)! Erst die Basis d4 mit ...c5 angreifen. Spiele ...c5!'
      },
      {
        id: 'c',
        squares: ['b8', 'c6'],
        text: 'Erst 3... Sc6 ziehen und den c-Bauern blockieren.',
        correct: false,
        feedback:
          'Klassischer 1500er-Fehler im Franzosen: Niemals den eigenen c-Bauern mit ...Sc6 einsperren!'
      }
    ],
    acceptedMoves: ['c5'],
    bestMove: 'c5',
    afterMoveNote:
      'Lehrbuch! Nach 3... c5! c3 Sc6 setzt Schwarz das weiße Zentrum unter maximalen Druck.'
  },
  {
    id: 'q-black-exchange-sac-c3',
    relatedOpeningPackId: 'sicilian-dragon-black',
    relatedOpeningLabel: "Sizilianischer Drache (Schwarz)",
    eloPack: '1900-2100',
    category: 'Manöver & Opfer',
    title: 'Schwarz im Sizilianer: Das berühmte Qualitätsopfer ...Txc3!',
    rating: '1850–2100 Elo',
    side: 'black',
    fen: '1brq1rk1/1p2ppbp/p2p1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 12',
    question:
      'Weiß hat lang rochiert und will am Königsflügel mattsetzen. Wie zerstörst du die weiße Königsstellung mit einem positionellen Opfer?',
    options: [
      {
        id: 'a',
        squares: ['c8', 'c3', 'c1'],
        text: 'Sofort ...Txc3! bxc3 – zerstört den Schutz vor Kc1, eliminiert den Verteidiger c3 und sichert die dunklen Felder!',
        correct: true,
        feedback:
          'Großmeister-Opfer! Für nur eine Qualität hat Schwarz langfristigen Angriff auf den offenen weißen König. Spiele ...Txc3!'
      },
      {
        id: 'b',
        squares: ['b7', 'b5'],
        text: 'Langsam ...b5 spielen und erst später angreifen.',
        correct: false,
        feedback:
          'Zu langsam! Weiß spielt g4 und Lh6 und kommt am Königsflügel einen Zug früher zum Matt.'
      },
      {
        id: 'c',
        squares: ['f6', 'd7'],
        text: 'Mit ...Sd7 defensiv bleiben.',
        correct: false,
        feedback:
          'Passivität ist bei entgegengesetzten Rochaden tödlich!'
      }
    ],
    acceptedMoves: ['Rxc3', 'Qa5'],
    bestMove: 'Rxc3',
    afterMoveNote:
      'Genial! Nach ...Txc3! bxc3 Dc7 folgt ...Tc8 und der weiße König ist in permanenter Gefahr.'
  },
  {
    id: 'q-black-maroczy-b5',
    relatedOpeningPackId: 'sicilian-kan-black',
    relatedOpeningLabel: "Sizilianisch: Kan (Schwarz)",
    eloPack: '1700-1900',
    category: 'Prophylaxe & Dynamik',
    title: 'Schwarz gegen Maróczy-Bind: Dynamisches Gegenspiel erzwingen',
    rating: '1700–1950 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/2PNP3/2N1B3/PP2BPPP/R2Q1RK1 b - - 2 9',
    question:
      'Weiß schnürt dich mit c4 + e4 (Maróczy-Bind) statisch ein. Wie erzeugst du nach Dorfmans Methode dynamisches Gegenspiel?',
    options: [
      {
        id: 'a',
        squares: ['c6', 'd4', 'c4'],
        text: 'Mit ...Sxd4 Lxd4 Le6 Figuren abtauschen und danach mit ...Da5, ...Tfc8 und ...b5! den Damenflügel aufreißen.',
        correct: true,
        feedback:
          'Exakt! In beengten Stellungen hilft Abtausch (...Sxd4!) und der Bauernhebel ...b5! Spiele ...Sxd4!'
      },
      {
        id: 'b',
        squares: ['e7', 'e6'],
        text: 'Passiv ...e6 ziehen und abwarten.',
        correct: false,
        feedback:
          'Passives Abwarten gegen den Maróczy-Bind führt zu einer langsamen positionellen Niederlage ohne Gegenspiel.'
      },
      {
        id: 'c',
        squares: ['f6', 'e8'],
        text: 'Mit ...Se8 den Springer zurückziehen.',
        correct: false,
        feedback:
          'Völlig unnötiger Rückzug, der Weiß freie Hand im Zentrum gibt.'
      }
    ],
    acceptedMoves: ['Nxd4', 'Ng4'],
    bestMove: 'Nxd4',
    afterMoveNote:
      'Stark! Nach ...Sxd4 Lxd4 Le6 Da5 bereitet Schwarz problemlos ...b5! vor.'
  },
  {
    id: 'q-black-weak-squares',
    eloPack: '1900-2100',
    category: 'Manöver & Opfer',
    title: 'Schwarz: Den unsterblichen Vorposten d3 erobern',
    rating: '1850–2100 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp3ppp/3p1n2/2b1p3/1nP5/2N1P3/PP1QBPPP/R1B2RK1 b - - 2 11',
    question:
      'Weiß hat das Feld d3 geschwächt. Wie lähmst du die gesamte weiße Stellung mit einem einzigen Springerzug?',
    options: [
      {
        id: 'a',
        squares: ['b4', 'd3', 'e1'],
        text: 'Sofort ...Sd3! – der „Oktopus-Springer“ teilt das weiße Brett in zwei Hälften und verhindert die Entwicklung!',
        correct: true,
        feedback:
          'Karpow-Stil! Nach ...Sd3! Lxd3 verliert Weiß zudem sein Läuferpaar und bekommt schwache Felder. Spiele ...Sd3!'
      },
      {
        id: 'b',
        squares: ['b4', 'c6'],
        text: 'Mit ...Sc6 den Springer zurück in die Sicherheit ziehen.',
        correct: false,
        feedback:
          'Schenkt Weiß Zeit für a3 und b4 – deine Chance auf d3 ist vorbei!'
      },
      {
        id: 'c',
        squares: ['a7', 'a5'],
        text: 'Mit ...a5 Raum am Damenflügel sichern.',
        correct: false,
        feedback:
          'Erlaubt Weiß a3 und vertreibt deinen aktiven Springer b4!'
      }
    ],
    acceptedMoves: ['Nd3', 'Bf5'],
    bestMove: 'Nd3',
    afterMoveNote:
      'Meisterhaft! Ein Springer tief im gegnerischen Lager auf der 3. Reihe ist Gold wert.'
  },
  {
    id: 'q-black-rook-behind',
    eloPack: '1500-1700',
    category: 'Abtausch & Transformation',
    title: 'Tarraschs goldene Endspiel-Regel: Wohin gehört der Turm?',
    rating: '1500–1750 Elo',
    side: 'black',
    fen: '6k1/5ppp/8/1P6/8/5PP1/r6P/1R4K1 b - - 0 32',
    question:
      'Weiß hat einen gefährlichen Freibauern auf b5. Wo steht dein Turm im Turmendspiel am stärksten?',
    options: [
      {
        id: 'a',
        squares: ['a2', 'b2', 'b5'],
        text: 'Mit ...Tb2! den Bauern von hinten angreifen oder mit ...Ta8 hinter den Freibauern gehen – niemals passiv davor!',
        correct: true,
        feedback:
          'Tarraschs Regel: Türme gehören HINTER Freibauern (eigene wie gegnerische)! Spiele ...Tb2 oder ...Ta8!'
      },
      {
        id: 'b',
        squares: ['a2', 'a5', 'b5'],
        text: 'Mit ...Ta5 den Bauern von der Seite angreifen.',
        correct: false,
        feedback:
          'Auf a5 steht dein Turm nach b6! sofort abgeschnitten und passiv.'
      },
      {
        id: 'c',
        squares: ['g8', 'f8'],
        text: 'Zuerst ...Kf8 ziehen und den Turm auf a2 lassen.',
        correct: false,
        feedback:
          'Nach ...Kf8? b6! Ta8 b7 Tb8 ist dein Turm komplett eingemauert!'
      }
    ],
    acceptedMoves: ['Ra8', 'Rb2'],
    bestMove: 'Ra8',
    afterMoveNote:
      'Perfekt! Hinter dem Freibauern gewinnt dein Turm mit jedem Zug des Bauern an Bewegungsfreiheit.'
  },
  {
    id: 'q-white-7th-rank-pig',
    eloPack: '1700-1900',
    category: 'Manöver & Opfer',
    title: 'Doppelte Türme auf der 7. Reihe („Blind Pigs“)',
    rating: '1700–1950 Elo',
    side: 'white',
    fen: '2r3k1/1p3ppp/p3p3/8/8/4P3/PP3PPP/2R1R1K1 w - - 0 22',
    question:
      'Die c-Linie ist offen, aber Schwarz hat seinen Turm auf c8. Wie übernimmst du die Linie und die 7. Reihe?',
    options: [
      {
        id: 'a',
        squares: ['c1', 'c8', 'e1'],
        text: 'Txc8! Txc8 (wenn gedeckt) – hier hängt c8 sogar oder führt mit Tc1-c7 zum entscheidenden Einbruch!',
        correct: true,
        feedback:
          'Genau! Auf c8 steht der Turm sogar ungedeckt – immer zuerst hängende Figuren & Linienkontrolle prüfen! Spiele Txc8!'
      },
      {
        id: 'b',
        squares: ['e1', 'd1'],
        text: 'Mit Ted1 die d-Linie besetzen.',
        correct: false,
        feedback:
          'Übersieht den sofortigen Gewinn der c-Linie bzw. des Turms c8!'
      },
      {
        id: 'c',
        squares: ['g1', 'f1'],
        text: 'Ruhig Kf1 ziehen.',
        correct: false,
        feedback:
          'Schenkt Schwarz Zeit, sich zu konsolidieren.'
      }
    ],
    acceptedMoves: ['Rxc8+'],
    bestMove: 'Rxc8+',
    afterMoveNote:
      'Augen auf! Selbst in strategischen Stellungen immer zuerst taktische Schachs und Schlagzüge prüfen.'
  },
  {
    id: 'q-white-bad-bishop-endgame',
    eloPack: '1900-2100',
    category: 'Abtausch & Transformation',
    title: '1900-Elo-Technik: Fixiere die gegnerischen Bauern auf Läuferfarbe!',
    rating: '1850–2100 Elo',
    side: 'white',
    fen: '6k1/pp3pp1/2p1b2p/8/2P5/4N1P1/PP3P1P/6K1 w - - 0 28',
    question:
      'Schwarz hat einen weißfeldrigen Läufer auf e6. Wie machst du ihn dauerhaft zu einem „großen Bauern“?',
    options: [
      {
        id: 'a',
        squares: ['c4', 'c5', 'b7', 'c6'],
        text: 'Mit c5! fixierst du b7/c6 und öffnest das Feld d6 – oder mit f4-f5 drängst du den Läufer zurück!',
        correct: true,
        feedback:
          'Starkes strategisches Verständnis! c5! oder f4! engt den gegnerischen Läufer massiv ein. Spiele den Zug!'
      },
      {
        id: 'b',
        squares: ['e3', 'd5', 'e6'],
        text: 'Sofort Sd5? spielen und auf e6 tauschen.',
        correct: false,
        feedback:
          'Nach Sd5?? cxd5 verlierst du einfach deinen ganzen Springer!'
      },
      {
        id: 'c',
        squares: ['b2', 'b3'],
        text: 'Passiv b3 ziehen.',
        correct: false,
        feedback:
          'Erlaubt Schwarz ...b5! und sofortige Befreiung seines Läufers!'
      }
    ],
    acceptedMoves: ['c5', 'f4', 'Kf1'],
    bestMove: 'c5',
    afterMoveNote:
      'Perfekt! Mit c5! kontrollierst du d6 und nimmst Schwarz den Befreiungszug ...b5.'
  },
  {
    id: 'q-black-proph-h5',
    relatedOpeningPackId: 'sicilian-dragon-black',
    relatedOpeningLabel: "Sizilianischer Drache (Schwarz)",
    eloPack: '1900-2100',
    category: 'Prophylaxe & Dynamik',
    title: 'Schwarz-Prophylaxe: Stoppe den weißen g4-Bauernsturm!',
    rating: '1850–2100 Elo',
    side: 'black',
    fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 9',
    question:
      'Weiß droht im nächsten Zug mit g4 und h4-h5 deine Rochadestellung aufzureißen. Welcher aktive Prophylaxe-Zug bremst Weiß sofort?',
    options: [
      {
        id: 'a',
        squares: ['d6', 'd5', 'c6'],
        text: 'Mit ...d5! sofort im Zentrum kontern oder mit ...Sxd4 Lxd4 Le6 Gegenspiel auf der c-Linie aufbauen!',
        correct: true,
        feedback:
          'Stark! Im Sizilianer darf man nicht zuschauen – ...d5! oder ...Sxd4 greift sofort nach Initiative. Spiele den Zug!'
      },
      {
        id: 'b',
        squares: ['h7', 'h6'],
        text: 'Mit ...h6? g4 verhindern.',
        correct: false,
        feedback:
          '...h6? verhindert g4 überhaupt nicht und gibt Weiß nur ein sofortiges Opferziel (Lxh6)!'
      },
      {
        id: 'c',
        squares: ['g8', 'h8'],
        text: 'Mit ...Kh8 abwarten.',
        correct: false,
        feedback:
          'Zu langsam – Weiß stürmt ungestört mit g4-h4 weiter.'
      }
    ],
    acceptedMoves: ['d5', 'Nxd4'],
    bestMove: 'd5',
    afterMoveNote:
      'Exakt! Aktivität im Zentrum ist die beste Prophylaxe gegen Flügelstürme.'
  },
  {
    id: 'q-white-rook-lift',
    eloPack: '1900-2100',
    category: 'Manöver & Opfer',
    title: 'Turmschwenk (Rook Lift): Den Turm über die 3. Reihe in den Angriff bringen',
    rating: '1850–2100 Elo',
    side: 'white',
    fen: 'r2q1rk1/pp1nbppp/2p1pn2/3pN3/3P1P2/2NBP3/PPQ3PP/R4RK1 w - - 2 13',
    question:
      'Dein Springer auf e5 ist durch f4 einbetoniert (Stonewall-Angriff). Wie bringst du blitzschnell deinen Turm in den Mattangriff auf h7?',
    options: [
      {
        id: 'a',
        squares: ['f1', 'f3', 'h3'],
        text: 'Mit Tf3! (gefolgt von Th3!) den Turmschwenk auf die h-Linie einleiten!',
        correct: true,
        feedback:
          'Klassischer Stonewall-Angriff! Tf3-h3 erzeugt sofort unwiderstehliche Mattdrohungen auf h7. Spiele Tf3!'
      },
      {
        id: 'b',
        squares: ['e5', 'd7'],
        text: 'Mit Sxd7 Dxd7 den starken Springer abtauschen.',
        correct: false,
        feedback:
          'Niemals deinen Monster-Springer auf e5 gegen einen passiven Springer d7 abtauschen!'
      },
      {
        id: 'c',
        squares: ['a1', 'c1'],
        text: 'Mit Tac1 am Damenflügel spielen.',
        correct: false,
        feedback:
          'Du spielst am falschen Flügel – deine ganze Struktur zeigt auf den schwarzen König!'
      }
    ],
    acceptedMoves: ['Rf3', 'g4'],
    bestMove: 'Rf3',
    afterMoveNote:
      'Lehrbuch-Turmschwenk! Nach Tf3-h3 bricht der schwarze Königsflügel zusammen.'
  },
  {
    id: 'q-black-queen-trade-defense',
    eloPack: '1700-1900',
    category: 'Abtausch & Transformation',
    title: 'Schwarz-Verteidigung: Angriff durch Damentausch neutralisieren',
    rating: '1700–1900 Elo',
    side: 'black',
    fen: 'r4rk1/pp3ppp/2p1b3/4q3/4P3/2N2Q2/PP3PPP/R4RK1 b - - 0 18',
    question:
      'Weiß möchte am Königsflügel angreifen, aber deine Figuren stehen zentral. Wie übernimmst du mit einem gezielten Plan die Kontrolle?',
    options: [
      {
        id: 'a',
        squares: ['f8', 'd8', 'e5'],
        text: 'Mit ...Tfd8! die offene d-Linie besetzen oder mit ...Tad8 alle Schwerfiguren aktivieren.',
        correct: true,
        feedback:
          'Stark! Wer die einzige offene Linie (d-Linie) zuerst besetzt, übernimmt die Initiative. Spiele ...Tfd8 oder ...Tad8!'
      },
      {
        id: 'b',
        squares: ['f7', 'f6'],
        text: 'Defensiv ...f6 ziehen.',
        correct: false,
        feedback:
          'Schwächt die Diagonale a2-g8 und sperrt deinen eigenen Läufer e6 ein.'
      },
      {
        id: 'c',
        squares: ['b7', 'b5'],
        text: 'Mit ...b5 am Damenflügel Bauern vorschieben.',
        correct: false,
        feedback:
          'Schwächt deinen eigenen Bauern c6 unnötig, bevor die Türme im Spiel sind.'
      }
    ],
    acceptedMoves: ['Rfd8', 'Rad8'],
    bestMove: 'Rfd8',
    afterMoveNote:
      'Sauber! Die Kontrolle über die offene d-Linie gibt Schwarz das klar angenehmere Spiel.'
  },
  {
    id: 'q-white-passed-pawn-blockade',
    eloPack: '1900-2100',
    category: 'Prophylaxe & Dynamik',
    title: 'Freibauer stoppen: Welche Figur ist der beste Blockierer?',
    rating: '1850–2100 Elo',
    side: 'white',
    fen: '6k1/5ppp/8/8/3p4/5N2/5PPP/6K1 w - - 0 32',
    question:
      'Schwarz hat einen gefährlichen Freibauern auf d4. Welche Regel von Nimzowitsch gilt für die Blockade von Freibauern?',
    options: [
      {
        id: 'a',
        squares: ['f3', 'd4', 'f1'],
        text: 'Der Springer ist der beste Blockierer – und hier schlägt Sxd4! den ungedeckten Bauern sogar sofort!',
        correct: true,
        feedback:
          'Perfekt! Immer zuerst prüfen, ob der Freibauer direkt erobert werden kann (Sxd4!). Spiele Sxd4!'
      },
      {
        id: 'b',
        squares: ['g1', 'f1'],
        text: 'Erst Kf1 ziehen und den Bauern weiterlaufen lassen.',
        correct: false,
        feedback:
          'Warum warten, wenn Sxd4! den Bauern sofort gewinnt?'
      },
      {
        id: 'c',
        squares: ['g2', 'g4'],
        text: 'Mit g4 am Königsflügel vorstoßen.',
        correct: false,
        feedback:
          'Ignoriert den Freibauern komplett!'
      }
    ],
    acceptedMoves: ['Nxd4'],
    bestMove: 'Nxd4',
    afterMoveNote:
      'Sauber abgeräumt! Im Springerendspiel zählt jedes Tempo.'
  },
  {
    id: 'q-black-king-activity-endgame',
    eloPack: '1500-1700',
    category: 'Abtausch & Transformation',
    title: 'Schwarz im Endspiel: König aktivieren statt passiv decken',
    rating: '1500–1750 Elo',
    side: 'black',
    fen: '6k1/pp3ppp/2p5/8/8/2P2PP1/PP4KP/8 b - - 0 28',
    question:
      'Es ist ein reines Bauernendspiel entstanden. Was ist dein allerwichtigster erster Zug?',
    options: [
      {
        id: 'a',
        squares: ['g8', 'f8', 'e7'],
        text: 'Sofort ...Kf8! – den König so schnell wie möglich über f8-e7-d6 ins Zentrum bringen!',
        correct: true,
        feedback:
          'Absolutes Endspiel-Gesetz! Im Bauernendspiel entscheidet die Königsaktivität. Spiele ...Kf8!'
      },
      {
        id: 'b',
        squares: ['a7', 'a6'],
        text: 'Zuerst ...a6 ziehen, um den Damenflügel abzusichern.',
        correct: false,
        feedback:
          'Verliert ein entscheidendes Tempo im Wettlauf der Könige ins Zentrum!'
      },
      {
        id: 'c',
        squares: ['h7', 'h6'],
        text: 'Erst ...h6 ziehen.',
        correct: false,
        feedback:
          'Unnötiger Bauernzug – dein König muss sofort loslaufen!'
      }
    ],
    acceptedMoves: ['Kf8'],
    bestMove: 'Kf8',
    afterMoveNote:
      'Exakt! Dein König erreicht das Zentrum einen vollen Zug schneller.'
  }
];
