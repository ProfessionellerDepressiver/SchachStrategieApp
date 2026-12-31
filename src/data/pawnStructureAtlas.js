export const PAWN_STRUCTURES = [
  {
    "id": "ps-carlsbad",
    "name": "Karlsbader Struktur",
    "source": "Damengambit Abtauschvariante (1. d4 d5 2. c4 e6 3. Sc3 Sf6 4. cxd5 exd5)",
    "fen": "r1bq1rk1/pp1n1ppp/2pbpn2/8/3P4/2NBPN2/PP1B1PPP/R2Q1RK1 w - - 0 10",
    "moves": [
      "Rb1",
      "Re8",
      "b4",
      "a6",
      "a4"
    ],
    "whitePlan": "Minderheitsangriff am Damenflügel (Tb1, b4-b5) gegen c6, oder zentraler Durchbruch mit f3 + e4.",
    "blackPlan": "Königsangriff über e4 (Se4, f5), oder den Vorstoß b5 mit ...b5 blockieren und c4 als Vorposten nutzen.",
    "keyBreaks": "Weiß: b4-b5 / e3-e4 • Schwarz: ...c6-c5 / ...f7-f5",
    "endgameNote": "Im Endspiel ist der rückständige c6-Bauer (oder isolierte d5-Bauer) ein ideales Angriffsziel für weiße Türme.",
    "openingPackId": "queens-gambit-white",
    "quizCategory": "Plan & Struktur"
  },
  {
    "id": "ps-iqp",
    "name": "Isolierter Damenbauer (IQP)",
    "source": "Tarrasch, Panov-Caro-Kann, Alapin-Sizilianisch, Damengambit",
    "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP2QPPP/R1BR2K1 w - - 2 11",
    "moves": [
      "Bg5",
      "b6",
      "Rac1",
      "Bb7"
    ],
    "whitePlan": "Figuren behalten! Starke Vorposten e5/c5 nutzen, Königsangriff (Lg5, Te1, Lc2+Dd3) oder den Befreiungsstoß d4-d5 vorbereiten.",
    "blackPlan": "Das Feld d5 fest blockieren (Springer/Läufer), Figuren abtauschen und den schwachen d4-Bauern im Endspiel erobern.",
    "keyBreaks": "Weiß: d4-d5! • Schwarz: ...e6-e5 (nur wenn sicher) / Blockade auf d5",
    "endgameNote": "Je weniger Figuren auf dem Brett stehen, desto stärker leidet der Besitzer des Isolanis.",
    "openingPackId": "sicilian-alapin-white",
    "quizCategory": "Plan & Struktur"
  },
  {
    "id": "ps-hanging",
    "name": "Hängende Bauern (c4 + d4)",
    "source": "Damengambit, Nimzo-Indisch, Damenindisch",
    "fen": "r2q1rk1/pb1nbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 0 10",
    "moves": [
      "b3",
      "Ne4",
      "Bb2",
      "Ndf6"
    ],
    "whitePlan": "Zentrumskontrolle und Raumvorteil nutzen, um im richtigen Moment mit d4-d5! oder c4-c5 einen Freibauern oder Angriff zu erzeugen.",
    "blackPlan": "Druck auf c4 und d4 ausüben (...Tc8, ...La6), bis ein Bauer ziehen muss – dann entstehen sofort permanente Lochfelder (z. B. c4/d5).",
    "keyBreaks": "Weiß: d4-d5! / c4-c5! • Schwarz: ...e6-e5 / ...b6-b5",
    "endgameNote": "Blockierte hängende Bauern sind im Endspiel schwach; bewegliche hängende Bauern können die Partie direkt entscheiden.",
    "openingPackId": "nimzo-indian-black",
    "quizCategory": "Plan & Struktur"
  },
  {
    "id": "ps-french",
    "name": "Französische Bauernkette (d4-e5 vs. e6-d5)",
    "source": "Französische Verteidigung (Vorstoß-, Winawer- & Klassische Variante)",
    "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq - 0 4",
    "moves": [
      "Nf3",
      "Nc6",
      "Bd3",
      "Qb6"
    ],
    "whitePlan": "Die Basis d4 verteidigen (c3, Sf3) und am Königsflügel angreifen, wo der e5-Bauer Raum und das Feld f6 raubt.",
    "blackPlan": "Die Kette an der Basis d4 mit ...c5, ...Sc6, ...Db6 attackieren und später mit ...f6 die Spitze e5 sprengen!",
    "keyBreaks": "Weiß: f2-f4-f5 / c3-c4 • Schwarz: ...c7-c5! / ...f7-f6!",
    "endgameNote": "Der weißfeldrige Läufer c8 ist oft der „schlechte Franzose“ – Schwarz will ihn über a6 oder d7-e8-h5 abtauschen.",
    "openingPackId": "french-black",
    "quizCategory": "Plan & Struktur"
  },
  {
    "id": "ps-najdorf",
    "name": "Boleslawski / Najdorf-Struktur (d6 + e5)",
    "source": "Sizilianisch: Najdorf (6... e5!), Sveshnikov, Kalaschnikow",
    "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq - 1 7",
    "moves": [
      "Be6",
      "f3",
      "Be7",
      "Qd2",
      "O-O"
    ],
    "whitePlan": "Das ewige Loch d5 kontrollieren (Lg5, Sd5, f3+g4 am Königsflügel) und Druck auf den rückständigen d6-Bauern ausüben.",
    "blackPlan": "Aktives Figurenspiel auf der halboffenen c-Linie (...Tc8), Gegenspiel mit ...b5 und der Befreiungshebel ...d6-d5! oder ...f7-f5.",
    "keyBreaks": "Weiß: f2-f4 / g2-g4-g5 • Schwarz: ...d6-d5! / ...b7-b5-b4",
    "endgameNote": "Wenn Weiß alle Springer behält und einen auf d5 verankert, steht Schwarz strategisch schlecht; schafft Schwarz ...d5!, übernimmt Schwarz.",
    "openingPackId": "sicilian-najdorf-black",
    "quizCategory": "Plan & Struktur"
  },
  {
    "id": "ps-maroczy",
    "name": "Maróczy-Bind (c4 + e4 gegen Sizilianisch)",
    "source": "Beschleunigter Drache, Kan, Taimanov, Englisch",
    "fen": "r1bq1rk1/pp1nppbp/3p1np1/8/2P1P3/2N1B3/PP2BPPP/R2Q1RK1 b - - 2 9",
    "moves": [
      "a6",
      "Qd2",
      "b6",
      "f3",
      "Bb7"
    ],
    "whitePlan": "Raumvorteil genießen, alle schwarzen Befreiungshebel (...d5 und ...b5) prophylaktisch unterbinden (f3, Dd2, Tad1, b3) und langsam einschnüren.",
    "blackPlan": "Geduldig die Hebel ...b5 oder ...f5 vorbereiten (mit ...a6, ...Tb8 oder ...Se8/...f5), niemals passiv ersticken.",
    "keyBreaks": "Weiß: f2-f4 / c4-c5 • Schwarz: ...b7-b5! / ...d6-d5! / ...f7-f5",
    "endgameNote": "Bei ruhigem Figurenspiel behält Weiß durch seinen Raumvorteil im Endspiel fast immer die angenehmere Seite.",
    "openingPackId": "sicilian-kan-black",
    "quizCategory": "Prophylaxe & Dynamik"
  },
  {
    "id": "ps-kid",
    "name": "Königsindische Kette (d5-e4 vs. d6-e5)",
    "source": "Königsindische Verteidigung (Mar del Plata / Klassisch)",
    "fen": "r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9",
    "moves": [
      "Ne1",
      "Nd7",
      "Nd3",
      "f5",
      "f3"
    ],
    "whitePlan": "Am Damenflügel mit c4-c5! durchbrechen (b4, c5, Tc1), während f3 und Se1-d3 den Königsflügel absichern.",
    "blackPlan": "Gnadenloser Königsflügel-Bauernsturm mit ...f5-f4, ...g5-g4, ...Tf6-g6/h6 gegen den weißen König!",
    "keyBreaks": "Weiß: c4-c5! • Schwarz: ...f7-f5-f4 & ...g6-g5-g4!",
    "endgameNote": "Gewinnt Weiß den Wettlauf am Damenflügel und tauscht Damen ab, zerfällt die schwarze Stellung am Damenflügel.",
    "openingPackId": "kings-indian-black",
    "quizCategory": "Prophylaxe & Dynamik"
  },
  {
    "id": "ps-slav",
    "name": "Slawische Struktur (c6 + d5)",
    "source": "Slawisch, Semi-Slawisch, Caro-Kann (gespiegelt)",
    "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 3 4",
    "moves": [
      "dxc4",
      "a4",
      "Bf5",
      "e3",
      "e6"
    ],
    "whitePlan": "Zentrales Übergewicht mit e2-e4 aufbauen oder im Abtausch-Slawisch den leichten Entwicklungsvorsprung nutzen.",
    "blackPlan": "Den weißfeldrigen Läufer VOR ...e6 aktiv nach f5 oder g4 entwickeln, danach solide mit ...e6, ...Lb4 und ...c5 ausgleichen.",
    "keyBreaks": "Weiß: e2-e4! • Schwarz: ...c6-c5! / ...e6-e5",
    "endgameNote": "Extrem solide Bauernstruktur für Schwarz ohne echte Schwächen – hervorragend für Endspiel-Spezialisten.",
    "openingPackId": "slav-black",
    "quizCategory": "Manöver & Opfer"
  }
];
