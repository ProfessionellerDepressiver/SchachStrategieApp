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
];
