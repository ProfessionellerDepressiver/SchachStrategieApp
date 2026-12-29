import { Chess } from 'chess.js';
import { getPositionKey } from '../utils/audioAndFen';

export const CORE_ENCYCLOPEDIA = {
  // Startstellung
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1": {
    name: "Ausgangsstellung",
    explanation: "Die Partie beginnt. Beide Seiten kämpfen um die Kontrolle des Zentrums (e4, d4, e5, d5), schnelle Entwicklung der Leichtfiguren (Springer & Läufer) und die Sicherheit des Königs durch die Rochade.",
    strategicGoals: [
      "Kontrolle der vier Zentrums-Felder.",
      "Leichtfiguren (Springer vor Läufern) ins Spiel bringen.",
      "Frühzeitig rochieren, um den König in Sicherheit zu bringen."
    ],
    tacticalMotifs: ["Zentrumskontrolle", "Entwicklungsvorsprung"],
    pawnStructure: "Symmetrische Grundstruktur; keine Schwächen.",
    famousGames: [],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "e4": "Königsbauerneröffnung – führt zu offenen, taktischen Partien und dem großen Sizilianisch-Komplex.",
      "d4": "Damenbauerneröffnung – führt zu strategischen, positionellen Strukturen.",
      "c4": "Englische Eröffnung – hypermoderne Kontrolle von d5 von der Flanke.",
      "Nf3": "Réti-Eröffnung / Königsindischer Angriff – hochflexibel ohne frühe Bauernfestlegung.",
      "f4": "Bird-Eröffnung – umgekehrtes Holländisch mit Kontrolle über e5.",
      "b3": "Larsen-Eröffnung – Fianchetto auf b2 mit Druck auf e5.",
      "b4": "Sokolsky / Orang-Utan (Fragwürdig) – überlässt Schwarz das Zentrum.",
      "g4": "Grob-Angriff (Stark fragwürdig / Widerlegt) – schwächt den eigenen Königsflügel sofort."
    }
  },

  // 1. e4
  "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1": {
    name: "1. e4 - Königsbauerneröffnung",
    explanation: "Bobby Fischers Lieblingszug ('Best by test'). Weiß besetzt sofort das Zentrum, kontrolliert d5 und f5 und öffnet Diagonalen für die Dame und den weißfeldrigen Läufer.",
    strategicGoals: [
      "Schnelle Besetzung des Zentrums mit d4 vorbereiten.",
      "Königsflügel für schnelle kurze Rochade entwickeln."
    ],
    tacticalMotifs: ["Schnelle Entwicklung", "Angriff auf f7 vorbereiten"],
    pawnStructure: "Weißer e4-Bauer vs. diverse schwarze Strukturen.",
    famousGames: [],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "c5": "Sizilianische Verteidigung – asymmetrisch und kampfbetont (höchste Gewinnquote für Schwarz).",
      "e5": "Offene Partie (Spanisch, Italienisch, Schottisch, Petrow).",
      "e6": "Französische Verteidigung – solide Bauernkette d5/e6.",
      "c6": "Caro-Kann Verteidigung – ultrafeste Struktur mit aktivem Läufer f5.",
      "d5": "Skandinavische Verteidigung – löst die Zentrumsspannung sofort auf.",
      "d6": "Pirc-Verteidigung – hypermodernes Fianchetto auf g7.",
      "g6": "Moderne Verteidigung – maximale Flexibilität ohne sofortiges Sf6.",
      "Nf6": "Aljechin-Verteidigung – lockt die weißen Zentrumsbauern vor.",
      "b6": "Owens Verteidigung (Fragwürdig) – gibt Weiß mühelos das volle Zentrum."
    }
  },

  // 1. e4 c5 (Sizilianisch)
  "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2": {
    name: "Sizilianische Verteidigung (1... c5)",
    explanation: "Die schärfste und kämpferischste Antwort auf 1. e4. Schwarz bekämpft das Zentrum asymmetrisch von der Flanke (Kontrolle über d4) und tauscht nach 2. Nf3 ... 3. d4 cxd4 einen Flügelbauern gegen einen weißen Zentrumsbauern.",
    strategicGoals: [
      "Schwarz: Halboffene c-Linie nutzen, am Damenflügel expandieren (...a6, ...b5) und im Zentrum mit ...d5 oder ...e5 kontern.",
      "Weiß: Raumvorteil im Zentrum nutzen, Figuren schnell entwickeln und oft einen Königsangriff starten."
    ],
    tacticalMotifs: ["Asymmetrischer Kampf", "Gegenspiel auf der c-Linie", "Zentrumshebel ...d5"],
    pawnStructure: "Asymmetrisch: Schwarz hat nach ...cxd4 eine Bauernmehrheit im Zentrum (d- & e-Bauer).",
    famousGames: ["Fischer vs. Najdorf, Varna 1962", "Kasparov vs. Topalov, Wijk aan Zee 1999"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "Nf3": "Offenes Sizilianisch (Hauptzug) – bereitet 3. d4 vor.",
      "Nc3": "Geschlossenes Sizilianisch / Grand-Prix-Angriff – positionell oder Königsangriff ohne frühes d4.",
      "c3": "Alapin-Variante – bereitet ein direktes d4-Zentrum vor und umgeht alle offenen Theorien.",
      "d4": "Smith-Morra-Gambit (2. d4 cxd4 3. c3) – scharfes Bauernopfer für schnelles Figurenspiel.",
      "b4": "Flügelgambit / Wing Gambit (Fragwürdig) – wird durch 2... cxb4 3. a3 d5! widerlegt.",
      "Bc4": "Bowdler-Angriff (Fragwürdig) – beißt nach 2... e6 auf Granit.",
      "b3": "Snyder-Variante (Offbeat) – Fianchetto auf b2.",
      "a3": "Mengarini-Variante (Fragwürdig) – Tempoverlust im 2. Zug.",
      "c4": "Staunton-Cochrane (Fragwürdig) – schwächt das Schlüsselfeld d4 dauerhaft.",
      "f4": "McDonnell-Angriff (Fragwürdig) – erlaubt sofort 2... d5!.",
      "Ne2": "Keres-System (Offbeat) – blockiert vorübergehend den Läufer f1."
    }
  },

  // 1. e4 c5 2. Nf3
  "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2": {
    name: "Offenes Sizilianisch: 2. Sf3",
    explanation: "Weiß entwickelt den Königsspringer und bereitet den zentralen Vorstoß 3. d4 vor. Schwarz entscheidet sich nun für eines der großen Sizilianisch-Systeme (2... d6, 2... Nc6, 2... e6) oder eine der vielen Nebenvarianten.",
    strategicGoals: [
      "Weiß: Mit 3. d4 das Zentrum öffnen und Entwicklungsvorsprung erzielen.",
      "Schwarz: Das System wählen (Najdorf/Drache mit 2... d6, Sveshnikov/Kalashnikov mit 2... Nc6, Kan/Taimanov mit 2... e6)."
    ],
    tacticalMotifs: ["Zentrumsöffnung d4", "Kontrolle über d5"],
    pawnStructure: "Offene oder halboffene Struktur je nach 3. Zug.",
    famousGames: ["Kasparov vs. Karpov WM-Kämpfe"],
    engineEvaluation: +0.25,
    sidelineNotes: {
      "d6": "Führt zu Najdorf, Drache, Scheveningen, Richter-Rauzer oder Moskauer Variante (3. Bb5+).",
      "Nc6": "Führt zu Sveshnikov, Kalashnikov, Beschleunigtem Drachen oder Rossolimo (3. Bb5).",
      "e6": "Führt zu Taimanov, Kan (Paulsen) oder Vierspringer-Sizilianisch.",
      "Nf6": "Nimzowitsch-Sizilianisch (Fragwürdig) – führt nach 3. e5 Nd5 4. Nc3 e6 5. Nxd5 exd5 zu einem isolierten d5-Bauern.",
      "a6": "O'Kelly-Variante (Offbeat) – wird durch 3. c4! oder 3. c3! entschärft.",
      "g6": "Hyper-Beschleunigter Drache (Fragwürdig) – erlaubt Weiß sofort 3. d4 cxd4 4. Qxd4!.",
      "b6": "Katalimov-Variante (Fragwürdig) – gibt Weiß mühelos Raum und Entwicklung.",
      "e5": "Jalalabad-Variante (Stark fragwürdig) – wird durch 3. Nxe5! sofort bestraft."
    }
  },

  // 1. e4 c5 2. Nc3 (Geschlossenes Sizilianisch)
  "rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 2": {
    name: "Geschlossenes Sizilianisch (2. Sc3)",
    explanation: "Weiß verzichtet auf ein frühes d4, umgeht alle Najdorf-, Drachen- und Sveshnikov-Bücher und baut stattdessen mit g3, Lg2, d3, f4 und Sf3 einen planmäßigen Königsangriff auf.",
    strategicGoals: [
      "Weiß: Fianchetto Lg2, f4-f5 Königsflügel-Sturm oder flexibler d4-Hebel (Chameleon).",
      "Schwarz: Am Damenflügel mit ...Nc6, ...g6, ...Bg7, ...Rb8 und ...b5-b4 Gegenspiel starten."
    ],
    tacticalMotifs: ["Königsflügel-Sturm f4-f5", "Damenflügel-Minoritätsangriff ...b5-b4"],
    pawnStructure: "Geschlossenes Zentrum; entgegengesetzte Flügelangriffe.",
    famousGames: ["Spassky vs. Geller, Kandidatenmatch 1968", "Short Meisterpartien"],
    engineEvaluation: +0.15,
    sidelineNotes: {
      "Nc6": "Hauptzug – entwickelt den Springer und kontrolliert d4.",
      "e6": "Flexibler Aufbau – Schwarz hält sich ...d5 in einem Zug offen.",
      "d6": "Solideste Struktur gegen den Grand-Prix-Angriff."
    }
  },

  // 1. d4
  "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1": {
    name: "1. d4 - Damenbauerneröffnung",
    explanation: "Der zweitbeliebteste Eröffnungszug. Im Gegensatz zu 1. e4 ist der Bauer auf d4 sofort durch die Dame gedeckt. Dies führt oft zu strategischeren und geschlosseneren Stellungen.",
    strategicGoals: [
      "Kontrolle über e5 und c5.",
      "Vorbereitung des Vorstoßes c2-c4 (Damengambit)."
    ],
    tacticalMotifs: ["Zentrumskontrolle", "Raumvorteil am Damenflügel"],
    pawnStructure: "Weiß kontrolliert das Zentrum mit dem d-Bauern.",
    famousGames: [],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "d5": "Geschlossene Spiele (Die klassische Antwort).",
      "Nf6": "Indische Verteidigungen (Flexibel, verhindert sofortiges e4).",
      "e5": "Englund-Gambit (Fragwürdig) – spekulatives Bauernopfer im 1. Zug.",
      "f5": "Holländische Verteidigung – asymmetrischer Kampf um e4."
    }
  },

  // 1. d4 d5
  "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2": {
    name: "Geschlossene Spiele (1... d5)",
    explanation: "Schwarz stellt sich symmetrisch im Zentrum auf. Weiß versucht nun in der Regel mit 2. c4 (Damengambit) den schwarzen d5-Bauern aus dem Zentrum wegzulocken.",
    strategicGoals: [
      "Weiß: Das Zentrum mit c2-c4 angreifen.",
      "Schwarz: Den d5-Bauern verteidigen (z.B. mit e6 oder c6)."
    ],
    tacticalMotifs: ["Spannung im Zentrum halten"],
    pawnStructure: "Symmetrisches Damenbauern-Zentrum.",
    famousGames: [],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "c4": "Damengambit (Der mit Abstand wichtigste Zug).",
      "Nf3": "Ruhiger Aufbau (kann in Londoner System oder Colle übergehen).",
      "Nc3": "Jobava-London / Veresov-Aufbau (Offbeat) – blockiert den eigenen c-Bauern.",
      "e4": "Blackmar-Diemer-Gambit (Fragwürdig) – spekulatives Bauernopfer."
    }
  },

  // 1. d4 d5 2. c4
  "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2": {
    name: "Damengambit (2. c4)",
    explanation: "Das Damengambit. Weiß 'opfert' scheinbar den c-Bauern, um nach ...dxc4 das Zentrum mit e4 zu dominieren. Schwarz lehnt das Gambit meist mit 2... e6 (Damengambit abgelehnt) oder 2... c6 (Slawisch) ab.",
    strategicGoals: [
      "Weiß: Die Kontrolle über d5 erzwingen oder e4 durchdrücken.",
      "Schwarz: Das Zentrum stabil halten und die Figuren entwickeln."
    ],
    tacticalMotifs: ["Isolierter Damenbauer (IQP) Stellungen", "Minderheitsangriff am Damenflügel"],
    pawnStructure: "Spannung zwischen c4 und d5.",
    famousGames: ["Fischer vs. Spassky, Partie 6 (1972)", "Capablanca Meisterpartien"],
    engineEvaluation: +0.25,
    sidelineNotes: {
      "e6": "Abgelehntes Damengambit (QGD) - extrem solide.",
      "c6": "Slawische Verteidigung - hält die Diagonale c8-h3 für den Läufer offen.",
      "dxc4": "Angenommenes Damengambit (Schwarz gibt das Zentrum auf, gewinnt aber ein Tempo).",
      "e5": "Albin-Gegengambit (Fragwürdig) – scharfer Blitz-Bluff mit der Lasker-Falle.",
      "Nf6": "Marshall-Verteidigung (Fragwürdig) – erlaubt Weiß nach 3. cxd5 Nxd5 4. e4 ein riesiges Zentrum.",
      "Nc6": "Chigorin-Verteidigung (Offbeat) – blockiert den eigenen c-Bauern.",
      "Bf5": "Baltische Verteidigung (Fragwürdig) – lässt b7 ungedeckt gegen 3. cxd5 Bxb1 4. Qa4+!"
    }
  },

  // 1. d4 Nf6
  "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2": {
    name: "Indische Verteidigungen (1... Sf6)",
    explanation: "Hypermoderner Ansatz: Schwarz entwickelt sofort den Springer, verhindert 2. e4 und hält sich alle Bauernstrukturen (Nimzo-Indisch, Königsindisch, Grünfeld, Katalanisch, Benoni) offen.",
    strategicGoals: [
      "Weiß: Mit 2. c4 Raum am Damenflügel besetzen oder mit 2. Nf3 / 2. Bg5 ruhig aufbauen.",
      "Schwarz: Zentrum aus der Ferne mit Figuren und Fianchetto kontrollieren."
    ],
    tacticalMotifs: ["Verhinderung des direkten e4-Zentrums"],
    pawnStructure: "Flexibel, oft fianchettiert Schwarz einen Läufer (g6 oder b6).",
    famousGames: [],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "c4": "Der konsequenteste Zug, greift nach mehr Raum und bereitet Nc3 vor.",
      "Nf3": "Solider Aufbau (z.B. London System oder Torre-Angriff).",
      "Bg5": "Trompowsky-Angriff – umgeht sämtliche Indischen Hauptvarianten."
    }
  },

  // 1. d4 Nf6 2. c4
  "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2": {
    name: "Indische Systeme: 2. c4",
    explanation: "Weiß besetzt mit c4 Raum am Damenflügel und bereitet Nc3 + e4 vor. Schwarz entscheidet sich jetzt zwischen dem strategischen 2... e6 (Nimzo-/Damenindisch/Katalanisch), dem dynamischen 2... g6 (Königsindisch/Grünfeld) oder riskanten Gambits wie 2... e5 (Budapester Gambit).",
    strategicGoals: [
      "Weiß: Zentrum mit Sc3 und e4 ausbauen.",
      "Schwarz: Mit 2... e6 oder 2... g6 hypermoderne Kontrolle über das Zentrum ausüben."
    ],
    tacticalMotifs: ["Kampf um e4 und d5"],
    pawnStructure: "Asymmetrische Indische Grundstruktur.",
    famousGames: [],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "e6": "Führt zur hochangesehenen Nimzo-Indischen, Damenindischen oder Katalanischen Verteidigung.",
      "g6": "Führt zur Königsindischen oder Grünfeld-Indischen Verteidigung.",
      "e5": "Budapester Gambit (Offbeat / Riskant) – Bauernopfer für schnelles Figurenspiel.",
      "c5": "Benoni- oder Benko-Gambit-Struktur."
    }
  },

  // 1. c4 (Englisch)
  "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq c3 0 1": {
    name: "1. c4 - Englische Eröffnung",
    explanation: "Hypermoderne Flankeneröffnung: Weiß kontrolliert d5 von der Seite und spielt nach 1... e5 eine Sizilianische Verteidigung mit einem vollen Mehrtempo.",
    strategicGoals: [
      "Kontrolle über das Schlüsselfeld d5 (oft kombiniert mit g3 und Lg2).",
      "Flexible Zugumstellungen in Damengambit oder Réti."
    ],
    tacticalMotifs: ["Druck auf der langen Diagonale h1-a8"],
    pawnStructure: "Asymmetrische Flankenstruktur.",
    famousGames: ["Botwinnik Meisterpartien", "Carlsen Meisterpartien"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "e5": "Umgekehrtes Sizilianisch – der dynamischste Gegenschlag im Zentrum."
    }
  },

  // 1. Nf3 (Réti / KIA)
  "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 1 1": {
    name: "1. Sf3 - Réti- & Königsindischer Angriff",
    explanation: "Ein hochflexibler hypermoderner Eröffnungszug. Weiß entwickelt sofort den Königsspringer, kontrolliert e5 und d4 und hält sich alle Bauernstrukturen (c4, d4 oder g3/Lg2) offen.",
    strategicGoals: [
      "Kontrolle über e5 und d4 ohne frühe Festlegung der eigenen Bauern.",
      "Übergang in Réti (2. c4), Königsindischen Angriff (2. g3) oder Damengambit."
    ],
    tacticalMotifs: ["Zugumstellungen nutzen", "Fianchetto-Druck auf der langen Diagonale"],
    pawnStructure: "Flexibel; wird erst im 2. oder 3. Zug definiert.",
    famousGames: ["Réti vs. Capablanca, New York 1924", "Fischer Meisterpartien im KIA"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "d5": "Klassische Antwort – führt zu Réti (2. c4) oder Königsindischem Angriff (2. g3).",
      "Nf6": "Symmetrische Entwicklung – führt oft zu Katalanisch, Englisch oder Indisch."
    }
  },

  // 1. f4 (Bird)
  "rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR b KQkq f3 0 1": {
    name: "1. f4 - Bird-Eröffnung",
    explanation: "Ein umgekehrtes Holländisch mit einem Mehrtempo für Weiß. Weiß kontrolliert e5 von der Flanke, schwächt aber die Diagonale e1-h4.",
    strategicGoals: [
      "Kontrolle über das Schlüsselfeld e5 (oft mit b3 + Lb2).",
      "Aufbau eines Königsangriffs mit Sf3, e3, Le2 und 0-0."
    ],
    tacticalMotifs: ["Kontrolle über e5", "Diagonalenschwäche e1-h4 beachten"],
    pawnStructure: "Asymmetrische Flankenstruktur mit f4.",
    famousGames: ["Larsen Meisterpartien"],
    engineEvaluation: 0.0,
    sidelineNotes: {
      "d5": "Die solideste Antwort – Schwarz besetzt sofort das Zentrum.",
      "e5": "Froms Gambit (Zweifelhaft / Taktische Falle) – opfert einen Bauern für schnellen Angriff auf die geschwächte Königsdiagonale."
    }
  },

  // 1. e4 e5
  "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2": {
    name: "Offene Spiele (1... e5)",
    explanation: "Die klassischste Antwort auf 1. e4. Schwarz bekämpft das Zentrum direkt und symmetrisch. Beide Seiten streben nach schneller Figurenentwicklung und Kontrolle.",
    strategicGoals: [
      "Schwarz: Kontrolle über d4 und f4 behalten.",
      "Weiß: Druck auf e5 aufbauen, typischerweise mit 2. Sf3."
    ],
    tacticalMotifs: ["Zentrumsbehauptung", "Schnelle Rochade vorbereiten"],
    pawnStructure: "Symmetrisches Zentrum (e4 vs e5).",
    famousGames: [],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "Nf3": "Der logischste Zug. Greift e5 an und bereitet die Rochade vor.",
      "f4": "Königsgambit (Offbeat / Riskant) – opfert den f-Bauern, schwächt aber die eigene Königsstellung.",
      "Nc3": "Wiener Partie – bereitet f4 oder Lc4 vor.",
      "d4": "Mittelgambit / Nordisches Gambit (3. c3)."
    }
  },

  // 1. e4 e5 2. Nf3
  "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2": {
    name: "Königsspringerspiel (2. Sf3)",
    explanation: "Der natürlichste und beste zweite Zug für Weiß. Der Springer entwickelt sich, greift sofort den Bauern auf e5 an und bereitet die kurze Rochade vor.",
    strategicGoals: [
      "Weiß: Druck auf e5 und d4-Vorstoß vorbereiten.",
      "Schwarz: Den Bauern e5 verteidigen oder selbst einen Gegenangriff starten."
    ],
    tacticalMotifs: ["Zentrumsangriff"],
    pawnStructure: "e4 vs e5",
    famousGames: [],
    engineEvaluation: +0.25,
    sidelineNotes: {
      "Nc6": "Die klassische und beste Verteidigung. Schützt e5 und entwickelt eine Figur.",
      "Nf6": "Russische Verteidigung (Petrow). Schwarz ignoriert die Drohung und greift e4 an.",
      "d6": "Philidor-Verteidigung (Hanham-System oder Gegengambit 3... f5?!).",
      "f6": "Damiano-Verteidigung (Widerlegt) – wird durch 3. Nxe5! sofort bestraft.",
      "f5": "Lettisches Gambit (Fragwürdig) – reißt die schwarze Königsstellung auf.",
      "d5": "Elefantengambit (Widerlegt) – verliert nach 3. exd5 e4 4. Qe2! einen Bauern."
    }
  },

  // 1. e4 e5 2. Nf3 Nc6
  "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3": {
    name: "Offenes Spiel: 2... Sc6",
    explanation: "Schwarz verteidigt e5 natürlich mit dem Springer und kontrolliert d4. Weiß wählt nun zwischen Spanisch (3. Lb5), Italienisch (3. Lc4), Schottisch (3. d4) oder dem Vierspringerspiel (3. Sc3).",
    strategicGoals: [
      "Weiß: Druck auf e5/c6 aufbauen oder das Zentrum mit d4 öffnen.",
      "Schwarz: Harmonisch entwickeln und das Zentrum behaupten."
    ],
    tacticalMotifs: ["Druck auf e5", "Zentrumsöffnung"],
    pawnStructure: "Symmetrisch (e4/e5).",
    famousGames: [],
    engineEvaluation: +0.25,
    sidelineNotes: {
      "Bb5": "Spanische Partie (Ruy Lopez) – der strategische Königsweg.",
      "Bc4": "Italienische Partie – zielt direkt auf f7.",
      "d4": "Schottische Partie – öffnet sofort das Zentrum.",
      "Nc3": "Vierspringerspiel – solide Entwicklung (oder Halloween-Gambit 4. Nxe5?!)."
    }
  },

  // 1. e4 e5 2. Nf3 Nc6 3. Bb5
  "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3": {
    name: "Spanische Partie / Ruy Lopez (3. Lb5)",
    explanation: "Die Königin aller offenen Eröffnungen. Weiß entwickelt den Läufer, bereitet die kurze Rochade vor und übt indirekten Druck auf den schwarzen Zentrumsbauern e5 aus.",
    strategicGoals: [
      "Weiß: Mit c3 und d4 ein starkes Zentrum errichten.",
      "Schwarz: Mit 3... a6 (Morphy) oder 3... Sf6 (Berliner Mauer) Gegenspiel aufbauen."
    ],
    tacticalMotifs: ["Spanischer Läufer auf der Diagonale a2-g8", "Zentrumsspannung"],
    pawnStructure: "Klassisches e4/e5 Zentrum.",
    famousGames: ["Kasparov vs. Karpov, 1990", "Carlsen Meisterpartien"],
    engineEvaluation: +0.25,
    sidelineNotes: {
      "a6": "Morphy-Verteidigung (Hauptvariante. Zwingt den Läufer zu einer Entscheidung).",
      "Nf6": "Berliner Verteidigung (Extrem solide, führt oft zum Endspiel).",
      "f5": "Schliemann-/Jaenisch-Gambit (Zweifelhaft) – scharfer Flankenstoß, der den Königsflügel schwächt.",
      "Nd4": "Bird-Verteidigung (Fragwürdig) – verliert Zeit und schafft einen schwachen Bauern auf d4.",
      "Nge7": "Cozio-Verteidigung (Fragwürdig) – blockiert den Königsläufer auf f8.",
      "d6": "Steinitz-Verteidigung (Passiv) – beengt die schwarzen Figuren dauerhaft."
    }
  },

  // 1. e4 e5 2. Nf3 Nc6 3. Bc4
  "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3": {
    name: "Italienische Partie (3. Lc4)",
    explanation: "Eine der ältesten Eröffnungen der Schachgeschichte. Der Läufer auf c4 zielt direkt auf das schwächste Feld im schwarzen Lager: f7.",
    strategicGoals: [
      "Weiß: Schnelle Rochade, danach c3 und d4.",
      "Schwarz: Mit 3... Lc5 (Giuoco Piano) oder 3... Sf6 (Zweispringerspiel) aktiv kontern."
    ],
    tacticalMotifs: ["Angriff auf f7", "Zentrumsvorstoß c3 und d4"],
    pawnStructure: "Offenes Zentrum, e4 vs e5.",
    famousGames: ["Steinitz vs. von Bardeleben, 1895"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "Bc5": "Giuoco Piano (Ruhiges, strategisches Spiel oder Evans-Gambit 4. b4).",
      "Nf6": "Zweispringerspiel (Lädt Weiß zum scharfen Angriff mit 4. Sg5 ein).",
      "Be7": "Ungarische Verteidigung (Passiv) – verzichtet auf Gegendruck gegen e4.",
      "f5": "Rousseau-Gambit (Fragwürdig) – öffnet den eigenen König gegen 4. d4!."
    }
  },

  // 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6
  "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4": {
    name: "Zweispringerspiel im Nachzuge (3... Sf6)",
    explanation: "Schwarz verzichtet auf ...Lc5 und greift stattdessen sofort den weißen e4-Bauern an. Damit lädt Schwarz Weiß zum scharfen Sprung 4. Sg5 gegen f7 ein.",
    strategicGoals: [
      "Weiß: Mit 4. Sg5 direkt f7 attackieren oder mit 4. d3 ruhig aufbauen.",
      "Schwarz: Nach 4. Sg5 mit 4... d5! das Zentrum sprengen (nie 5... Sxd5?! wegen Leberwurst-Angriff)."
    ],
    tacticalMotifs: ["Angriff auf f7", "Gegenstoß ...d5"],
    pawnStructure: "Offenes Zentrum; nach 4. Sg5 d5 5. exd5 Sa5 opfert Schwarz einen Bauern für Initiative.",
    famousGames: ["Morphy Meisterpartien", "Tal Meisterpartien"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "Ng5": "Scharfer Hauptangriff auf f7 – führt zur Polerio-Verteidigung (5... Sa5) oder zum Fried Liver Attack.",
      "d3": "Moderner ruhiger Aufbau – weicht den scharfen Gambit-Varianten aus."
    }
  },

  // 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5
  "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4": {
    name: "Italienisch: Giuoco Piano (3... Bc5)",
    explanation: "Das 'Ruhige Spiel'. Schwarz kopiert die weiße Läuferentwicklung. Beide Seiten haben ihre Figuren harmonisch entwickelt. Weiß strebt nun meist nach c3 und d4.",
    strategicGoals: [
      "Weiß: Das Zentrum mit c3 und d4 übernehmen (oder ruhig mit d3 spielen - Giuoco Pianissimo).",
      "Schwarz: Das Zentrum behaupten und den Druck auf f2/e4 koordinieren."
    ],
    tacticalMotifs: ["Zentrumsdurchbruch d4", "Fesselung mit Bg5"],
    pawnStructure: "Symmetrisch. Nach c3/d4 kann es zu isolierten oder hängenden Bauern kommen.",
    famousGames: ["Giri vs. Carlsen, 2018"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "c3": "Der klassische Versuch, ein starkes d4-Zentrum zu errichten.",
      "b4": "Evans-Gambit – opfert den b-Bauern für blitzschnelle Entwicklung und Zentrumsdominanz."
    }
  },

  // 1. e4 e6 (Französisch)
  "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2": {
    name: "Französische Verteidigung (1... e6)",
    explanation: "Schwarz bereitet den Gegenstoß 2... d5 vor, stützt d5 mit e6 und akzeptiert dafür, dass der eigene Damenläufer auf c8 zunächst eingesperrt bleibt.",
    strategicGoals: [
      "Weiß: Mit 2. d4 das volle Zentrum besetzen und Raumvorteil sichern.",
      "Schwarz: Mit ...d5 und ...c5 die weiße Bauernkette an der Basis angreifen."
    ],
    tacticalMotifs: ["Angriff auf die Bauernketten-Basis d4 mit ...c5 und ...Db6"],
    pawnStructure: "Charakteristische blockierte Bauernketten (e5/d4 vs e6/d5).",
    famousGames: ["Botwinnik Meisterpartien", "Korchnoi Meisterpartien"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "d4": "Hauptzug – besetzt das volle Zentrum vor 2... d5.",
      "Nf3": "Zweispringer- / Flügelgambit-Zugfolge.",
      "Qe2": "Chigorin-Aufbau (Offbeat) – blockiert vorübergehend den eigenen Läufer f1."
    }
  },

  // 1. e4 c6 (Caro-Kann)
  "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2": {
    name: "Caro-Kann Verteidigung (1... c6)",
    explanation: "Wie im Französischen bereitet Schwarz 2... d5 vor – jedoch mit c6 statt e6, sodass der weißfeldrige Läufer auf c8 frei nach f5 oder g4 entwickelt werden kann.",
    strategicGoals: [
      "Weiß: Mit 2. d4 das Zentrum besetzen und Raumvorteil anstreben.",
      "Schwarz: Nach ...d5 und ...dxe4 den Läufer nach f5 entwickeln."
    ],
    tacticalMotifs: ["Solides Bauernzentrum", "Hebel d5 gegen e4"],
    pawnStructure: "Kompakte schwarze Bauernkette c6/d5.",
    famousGames: ["Karpov vs. Kasparov, 1987", "Anand vs. Karpov, 1998"],
    engineEvaluation: +0.2,
    sidelineNotes: {
      "d4": "Klassische Besetzung des Zentrums durch Weiß.",
      "Bc4": "Hillbilly-Angriff (Fragwürdig) – verliert nach 2... d5! 3. exd5 cxd5 sofort Zeit."
    }
  },

  // 1. e4 d5 (Skandinavisch)
  "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 2": {
    name: "Skandinavische Verteidigung (1... d5)",
    explanation: "Schwarz fordert den weißen e4-Bauern sofort im 1. Zug heraus und klärt die Zentrumsstruktur ohne Umwege.",
    strategicGoals: [
      "Weiß: Nach 2. exd5 Dxd5 mit 3. Sc3 ein Entwicklungstempo gegen die Dame gewinnen.",
      "Schwarz: Die Dame sicher nach a5 oder d6 stellen und eine solide c6/e6-Kette errichten."
    ],
    tacticalMotifs: ["Tempogewinn gegen die frühe Dame", "Solide Caro-Kann-Struktur"],
    pawnStructure: "Halboffene d-Linie für Schwarz, halboffene e-Linie für Weiß.",
    famousGames: ["Larsen Meisterpartien", "Carlsen Meisterpartien"],
    engineEvaluation: +0.35,
    sidelineNotes: {
      "exd5": "Der konsequenteste Zug – öffnet das Zentrum."
    }
  }
};

export const ATLAS_CATEGORIES = [
  'Alle',
  'Sizilianisch',
  'Sizilianisch Sidelines',
  '1. e4 Klassisch',
  '1. d4 & Flanke',
  'Unkonventionelle Züge'
];

const CAT_LIST = ["Sizilianisch", "Sizilianisch Sidelines", "1. e4 Klassisch", "1. d4 & Flanke", "Unkonventionelle Züge"];

// Kompaktes Format: [id, catIdx, eco, name, reputation, badge, summary, movesStr, treeAnnotations?]
const RAW_OPENING_CATALOG = [["sicilian-najdorf",0,"B90","Sizilianisch: Najdorf-Variante (5... a6)","Anerkannte Hauptwaffe","Königsklasse • Fischer & Kasparov","Maximale Flexibilität: 5... a6 verhindert Lb5/Sb5 und bereitet ...e5 oder ...b5 vor.","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O",{"9":{"title":"5... a6 (Najdorf-Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Miguel Najdorfs Meisterzug: Kontrolliert b5 gegen Lb5/Sb5, bereitet ...b5 am Damenflügel und ...e5 im Zentrum vor.","drawbacks":["Schwarz verzichtet vorübergehend auf Figurenentwicklung für einen Bauernzug am Flügel – Weiß muss sofort scharf spielen."]},"10":{"title":"6. Lg5 (Najdorf Hauptvariante)","reputation":"Anerkannte Hauptwaffe","explanation":"Die klassische und schärfste Fortsetzung gegen Najdorf: Weiß fesselt Sf6 und droht e4-e5."}}],["sicilian-najdorf-english",0,"B90","Najdorf: Englischer Angriff (6. Le3)","Anerkannte Hauptwaffe","Modernste Waffe • f3, Dd2, g4","Weiß baut eine Festung auf e3/f3/d2 auf, rochiert lang und startet einen Bauernsturm mit g4-g5.","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O",{"10":{"title":"6. Le3 (Englischer Angriff)","reputation":"Anerkannte Hauptwaffe","explanation":"Moderne Großmeisterwaffe: Weiß stützt d4, zieht nach 6... e5 den Springer nach b3 und startet mit f3, Dd2, 0-0-0 und g4 einen Bauernsturm."}}],["sicilian-dragon",0,"B77","Sizilianischer Drache (Jugoslawischer Angriff)","Anerkannte Hauptwaffe","Kompromissloser Schlagabtausch","Entgegengesetzte Rochaden: Weiß stürmt mit h4-h5 gegen g7, Schwarz opfert auf c3 für Mattangriff.","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4",{"9":{"title":"5... g6 (Sizilianischer Drache)","reputation":"Anerkannte Hauptwaffe","explanation":"Der Läufer auf g7 beherrscht die lange Diagonale h8-a1 wie ein Feuer speiender Drache.","drawbacks":["Der vorgeschobene g6-Bauer bietet Weiß im Jugoslawischen Angriff mit f3, Le3, Dd2, 0-0-0 und h4-h5 ein klares Angriffsziel."]}}],["sicilian-accelerated-dragon",0,"B36","Beschleunigter Drache (Maroczy-Aufbau)","Anerkannte Hauptwaffe","Spart ...d6 • Schnelles ...d5","Schwarz spielt ...g6 ohne vorheriges ...d6, um ...d5 in einem Zug durchzusetzen; Weiß antwortet mit c4.","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3",{"7":{"title":"4... g6 (Beschleunigter Drache)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz spart sich ...d6, um später ...d5 in einem einzigen Tempo durchzusetzen.","drawbacks":["Erlaubt Weiß 5. c4! (Maroczy-Bindung), wodurch Weiß das Feld d5 dauerhaft im Griff behält."]}}],["sicilian-sveshnikov",0,"B33","Sizilianisch: Sveshnikov-Variante (5... e5)","Anerkannte Hauptwaffe","Carlsens WM-Waffe","Schwarz akzeptiert ein Loch auf d5 und einen rückständigen d6-Bauern, entfesselt dafür aber enorme Figurenaktivität.","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5",{"9":{"title":"5... e5 (Sveshnikov-Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Dynamisches Meisterwerk: Schwarz akzeptiert bewusst ein schwaches Feld auf d5 und einen rückständigen d6-Bauern, gewinnt aber Tempo und Raum.","drawbacks":["Das Loch auf d5 und der rückständige d6-Bauer erfordern präzises, aktives Figurenspiel, sonst dominiert Weiß die weißen Felder."]}}],["sicilian-taimanov",0,"B48","Sizilianisch: Taimanov-Variante (4... Sc6)","Anerkannte Hauptwaffe","Elastisches Zentrum","Schwarz entwickelt Sc6 und Dc7, verzichtet zunächst auf ...d6 und hält den Läufer f8 für ...Lb4 aktiv.","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O",{"7":{"title":"4... Sc6 (Taimanov-Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz entwickelt Sc6 und Dc7, verzichtet zunächst auf ...d6 und behält die Option ...Lb4."}}],["sicilian-kan",0,"B42","Sizilianisch: Kan- / Paulsen-Variante (4... a6)","Anerkannte Hauptwaffe","Igel-System & Flexibilität","Schwarz verzichtet auf frühes ...Sc6, kontrolliert b5 mit ...a6 und baut eine hochflexible Igel-Struktur auf.","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Bc5 Nb3 Ba7 O-O Nc6",{"7":{"title":"4... a6 (Kan- / Paulsen-Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Elastisches Igel-System: Schwarz verhindert Sb5/Lb5 und hält alle Bauern- und Figurenformationen flexibel."}}],["sicilian-scheveningen",0,"B81","Sizilianisch: Scheveninger (Keres-Angriff 6. g4)","Anerkannte Hauptwaffe","Kleines Zentrum e6 + d6","Schwarz baut das kompakte kleine Zentrum e6/d6 auf; Weiß startet sofort mit 6. g4 den Keres-Angriff.","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 g4 h6 h4 Nc6",{"9":{"title":"5... e6 (Scheveninger Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Das 'kleine Zentrum' e6+d6 kontrolliert alle zentralen Einbruchsfelder.","drawbacks":["Erlaubt Weiß im 6. Zug sofort den scharfen Keres-Angriff 6. g4! am Königsflügel."]}}],["sicilian-richter-rauzer",0,"B66","Sizilianisch: Richter-Rauzer-Angriff (6. Lg5)","Anerkannte Hauptwaffe","Anerkannt • Lange Rochade & Druck auf d6","Weiß fesselt Sf6 mit 6. Lg5, droht Doppelbauern auf f6 und stürmt nach langer Rochade am Königsflügel.","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd2 a6 O-O-O",{"10":{"title":"6. Lg5 (Richter-Rauzer-Angriff)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß entwickelt den Läufer aktiv nach g5, droht Lxf6 mit Doppelbauern und rochiert lang.","drawbacks":["Nach 0-0-0 bietet der weiße König auf c1 dem schwarzen Gegenspiel über die c-Linie eine direkte Angriffsfläche."]}}],["sicilian-four-knights",0,"B45","Vierspringer-Sizilianisch (5... Sc6)","Anerkannte Hauptwaffe","Anerkannt • Dynamischer Gegenstoß ...d5","Schwarz lockt den weißen Springer nach b5 und sprengt das Zentrum rechtzeitig mit ...Lb4 und ...d5.","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Ndb5 Bb4 a3 Bxc3+ Nxc3 d5",{"9":{"title":"5... Sc6 (Vierspringer-Sizilianisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz provoziert Sdb5, fesselt Sc3 mit ...Lb4 und schlägt rechtzeitig mit ...d5 im Zentrum zurück.","drawbacks":["Schwarz gibt meist sein Läuferpaar auf c3 ab, um das Zentrum mit ...d5 zu befreien."]}}],["sicilian-closed",0,"B25","Geschlossenes Sizilianisch (2. Sc3 & 3. g3)","Anerkannte Hauptwaffe","Pflichtprogramm • Fianchetto & f4","Weiß umgeht das offene Zentrum, fianchettiert auf g2 und bereitet mit d3, f4 und Sf3 einen Königsangriff vor.","e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e6 Nf3 Nge7 O-O O-O",{"4":{"title":"3. g3 (Geschlossenes Sizilianisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß fianchettiert den Königsläufer, hält das Zentrum geschlossen und bereitet einen Königsangriff mit d3, f4 und Sf3 vor."}}],["sicilian-closed-chameleon",0,"B23","Geschlossenes Sizilianisch: Chameleon (3. Sge2)","Anerkannte Sideline","Versteckter d4-Hebel","Weiß entwickelt den Springer nach e2 statt f3, um jederzeit überraschend mit d4 ins offene Sizilianisch zu wechseln.","e4 c5 Nc3 Nc6 Nge2 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O",{"4":{"title":"3. Sge2 (Chameleon-System)","reputation":"Anerkannte Sideline","explanation":"Weiß hält sich die Option offen, jederzeit überraschend mit d4 ins offene Sizilianisch zu wechseln."}}],["sicilian-grand-prix",0,"B23","Grand-Prix-Angriff (2. Sc3 & 3. f4)","Anerkannte scharfe Sideline","Direkter Mattangriff auf g7/h7","Aggressiver Flügelangriff gegen Sizilianisch: Weiß entwickelt Lb5/Lc4, De1-h4 und stürmt am Königsflügel.","e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O a6",{"4":{"title":"3. f4 (Grand-Prix-Angriff)","reputation":"Anerkannte scharfe Sideline","explanation":"Direkter Königsflügel-Angriff mit f4, Sf3, Lb5/Lc4 und De1-h4.","drawbacks":["Schwächt die Königsdiagonale e1-h4; wenn Schwarz mit ...e6, ...Sge7 und ...d5 im Zentrum kontert, verpufft der Flügelsturm."]}}],["sicilian-alapin",0,"B22","Sizilianisch: Alapin-Variante (2. c3)","Anerkannte Hauptwaffe","Anti-Sizilianisch #1","Weiß bereitet sofort d4 vor, um einen starken Bauern auf d4 zu behalten und alle Hauptvarianten zu vermeiden.","e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6",{"2":{"title":"2. c3 (Alapin-Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß bereitet d4 vor, um einen starken Zentrumsbauern auf d4 zu behaupten.","drawbacks":["Nimmt dem eigenen Damenspringer das beste Feld c3 und erlaubt Schwarz mit 2... Sf6 oder 2... d5 schnelles Gegenspiel."]}}],["sicilian-smith-morra",0,"B21","Smith-Morra-Gambit (2. d4 cxd4 3. c3)","Anerkannte scharfe Sideline","Scharfes Gambit • Offene c- & d-Linie","Weiß opfert einen Bauern für blitzschnelle Entwicklung, offene Linien und Druck auf f7.","e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O",{"4":{"title":"3. c3 (Smith-Morra-Gambit)","reputation":"Anerkannte scharfe Sideline","explanation":"Weiß opfert einen Bauern für offene c- und d-Linien und blitzschnelle Figurenentwicklung.","drawbacks":["Bei genauer Verteidigung (z.B. ...a6, ...Sge7, ...Sg6, ...Le7) behält Schwarz seinen Mehrbauern bis ins Endspiel."]}}],["sicilian-rossolimo",0,"B30","Rossolimo-Variante (2. Sf3 Sc6 3. Lb5)","Anerkannte Hauptwaffe","Caruana & Carlsen Favorit","Positionelle Anti-Sizilianisch-Waffe: Weiß droht Lxc6 mit Doppelbauern und kämpft um die Kontrolle über e5.","e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 Nf6 c3 O-O",{"4":{"title":"3. Lb5 (Rossolimo-Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß vermeidet das offene Sizilianisch, droht Lxc6 mit Doppelbauern und kontrolliert e5.","drawbacks":["Weiß gibt oft früh sein Läuferpaar ab, um die schwarze Bauernstruktur zu beschädigen."]}}],["sicilian-moscow",1,"B52","Moskauer Variante (2. Sf3 d6 3. Lb5+)","Anerkannte Sideline","Anerkannt • Anti-Najdorf","Vermeidet das offene Sizilianisch nach 2... d6 durch frühes Schach auf b5, oft gefolgt von c3 und d4.","e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6",{"4":{"title":"3. Lb5+ (Moskauer Variante)","reputation":"Anerkannte Sideline","explanation":"Anti-Najdorf-System: Weiß gibt früh Schach, tauscht die weißfeldrigen Läufer und baut mit c3 + d4 ein starkes Zentrum auf.","drawbacks":["Nach dem Läufertausch auf d7 hat Schwarz keine Probleme mehr mit seinem sonst oft passiven Damenläufer."]}}],["sicilian-delayed-alapin",1,"B30","Verzögertes Alapin (2. Sf3 Sc6 3. c3)","Anerkannte Sideline","Anerkannt • Flexibles d4-Zentrum","Weiß entwickelt erst Sf3 und bereitet dann mit 3. c3 ein starkes d4-Zentrum vor, ohne sofort 2... d5 zuzulassen.","e4 c5 Nf3 Nc6 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6",{"4":{"title":"3. c3 (Verzögertes Alapin)","reputation":"Anerkannte Sideline","explanation":"Weiß spart sich 2. c3 auf und erzwingt nach 2... Sc6 ein volles Bauernzentrum mit d4.","drawbacks":["Nach 3... Sf6 4. e5 Sd5 kann Schwarz den e5-Bauern mit ...d6 und ...Lg4 unter Druck setzen."]}}],["sicilian-kalashnikov",1,"B32","Kalashnikov-Variante (4... e5 5. Sb5 d6)","Anerkannte Sideline","Anerkannt • Scharfer Sveshnikov-Cousin","Schwarz stößt schon im 4. Zug ...e5 vor (ohne ...Sf6) und vertreibt den Springer mit ...a6 und ...b5.","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 N1c3 a6 Na3 b5",{"7":{"title":"4... e5 (Kalashnikov-Variante)","reputation":"Anerkannte Sideline","explanation":"Scharfer Verwandter des Sveshnikov: Schwarz vertreibt Sd4 sofort im 4. Zug und expandiert mit ...a6 und ...b5.","drawbacks":["Hinterlässt genau wie im Sveshnikov das schwache Feld d5 und den rückständigen d6-Bauern."]}}],["sicilian-chekhover",1,"B53","Chekhover-Variante (3. d4 cxd4 4. Dxd4)","Anerkannte Sideline","Anerkannt • Maroczy-Bindung","Weiß schlägt mit der Dame auf d4 zurück, provoziert ...Sc6 und baut nach Lb5 eine Maroczy-Struktur mit c4 auf.","e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7 Bxc6 Bxc6",{"6":{"title":"4. Dxd4 (Chekhover-Variante)","reputation":"Anerkannte Sideline","explanation":"Weiß nimmt mit der Dame zurück und errichtet nach 4... Sc6 5. Lb5 Ld7 6. Lxc6 Lxc6 eine Maroczy-Struktur mit c4.","drawbacks":["Weiß verliert ein Tempo durch den frühen Damenzug und gibt früh das Läuferpaar auf c6 ab."]}}],["sicilian-prins",1,"B54","Prins-Variante (5. f3)","Anerkannte Sideline","Anerkannt • Verhindert ...Sg4","Weiß deckt e4 mit 5. f3 ab, verhindert ...Sg4 und bereitet einen Maroczy-Aufbau mit c4 vor.","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Nb3 Be6",{"8":{"title":"5. f3 (Prins-Variante)","reputation":"Anerkannte Sideline","explanation":"Weiß deckt e4 prophylaktisch und bereitet c4 vor.","drawbacks":["5. f3 nimmt dem Springer das Feld f3 und schwächt die Diagonale e1-h4 etwas."]}}],["sicilian-kupreichik",1,"B56","Kupreichik-Variante (5... Ld7)","Offbeat / Überraschungswaffe","Offbeat • Flexible Läuferentwicklung","Schwarz entwickelt den Läufer sofort nach d7, um die c-Linie früh für den Turm freizumachen.","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Bd7 Be2 Nc6",{"9":{"title":"5... Ld7 (Kupreichik-Variante)","reputation":"Offbeat / Überraschungswaffe","explanation":"Überraschungswaffe, die die c-Linie sofort räumt und f6 gegen Lg5 deckt.","drawbacks":["Der Läufer auf d7 steht zunächst etwas passiv und nimmt dem Springer das Rückzugsfeld d7."]}}],["sicilian-wing-gambit",1,"B20","Flügelgambit / Wing Gambit (2. b4?!)","Fragwürdig / Widerlegt","Fragwürdig • Objektiv nachteilig","Weiß opfert den b-Bauern, um c5 abzulenken. Schwarz nimmt an und kontert sofort mit ...d5!","e4 c5 b4 cxb4 a3 d5 exd5 Qxd5 Nf3 e5 axb4 Bxb4",{"2":{"title":"2. b4?! (Flügelgambit / Wing Gambit)","reputation":"Fragwürdig / Widerlegt","explanation":"Weiß opfert den b-Bauern, um den schwarzen c5-Bauern aus der Mitte wegzulenken.","drawbacks":["Wird durch 2... cxb4 3. a3 d5! sofort widerlegt: Schwarz befreit sein Zentrum mit Tempo und behält einen gesunden Mehrbauern."],"eval":-0.75}}],["sicilian-bowdler",1,"B20","Bowdler-Angriff (2. Lc4?!)","Fragwürdig / Tempoverlust","Fragwürdig • Häufiger Clubspieler-Fehler","Der Läufer auf c4 beißt nach ...e6 und ...d5 auf Granit und verliert ein wichtiges Tempo.","e4 c5 Bc4 e6 Nc3 a6 a4 Nc6 Nf3 Nge7 d4 cxd4 Nxd4",{"2":{"title":"2. Lc4?! (Bowdler-Angriff)","reputation":"Fragwürdig / Tempoverlust","explanation":"Einer der häufigsten Clubspieler-Züge gegen Sizilianisch – der Läufer zielt auf f7.","drawbacks":["Nach 2... e6! beißt der Läufer auf Granit. Schwarz spielt ...a6, ...Sc6, ...Sge7 und ...d5 und gewinnt ein volles Tempo gegen Lc4."],"eval":-0.35}}],["sicilian-snyder",1,"B20","Snyder-Variante (2. b3?!)","Offbeat / Passiv","Offbeat • Wenig Zentrums-Druck","Fianchetto des Damenläufers nach b2, um e5 zu kontrollieren – Schwarz gleicht mit ...Sc6 und ...e5 mühelos aus.","e4 c5 b3 Nc6 Bb2 e5 Bb5 d6 Ne2 Nf6",{"2":{"title":"2. b3?! (Snyder-Variante)","reputation":"Offbeat / Passiv","explanation":"Weiß fianchettiert sofort auf b2, um e5 unter Kontrolle zu nehmen.","drawbacks":["Übt keinerlei Druck auf das Zentrum aus – nach 2... Sc6 und ...e5 prallt der Läufer auf b2 an einer festen Bauernkette ab."],"eval":-0.2}}],["sicilian-mengarini",1,"B20","Mengarini-Variante (2. a3?!)","Fragwürdig / Tempoverlust","Fragwürdig • Zu langsam","Weiß bereitet b4 vor, verliert aber wertvolle Entwicklungszeit im Zentrum.","e4 c5 a3 Nc6 b4 cxb4 axb4 Nxb4 c3 Nc6 d4 d5",{"2":{"title":"2. a3?! (Mengarini-Variante)","reputation":"Fragwürdig / Tempoverlust","explanation":"Weiß bereitet b2-b4 vor, ohne dabei eine Figur zu entwickeln.","drawbacks":["Kostet wertvolle Zeit im Zentrum – Schwarz entwickelt sich mit ...Sc6 und ...d5 mühelos und übernimmt die Initiative."],"eval":-0.45}}],["sicilian-staunton-cochrane",1,"B20","Staunton-Cochrane-Variante (2. c4?!)","Fragwürdig / Schwaches d4","Fragwürdig • Loch auf d4","Weiß verhindert ...d5, schwächt aber das eigene Zentrumsfeld d4 unheilbar.","e4 c5 c4 Nc6 Nc3 g6 g3 Bg7 Bg2 d6 Nge2 e6",{"2":{"title":"2. c4?! (Staunton-Cochrane-Variante)","reputation":"Fragwürdig / Schwaches d4","explanation":"Weiß verhindert ...d5, errichtet aber eine symmetrische Bauernstruktur mit c4 und e4.","drawbacks":["Schwächt das zentrale Schlüsselfeld d4 irreversibel – kein weißer Bauer kann d4 je wieder verteidigen."],"eval":-0.4}}],["sicilian-mcdonnell",1,"B21","McDonnell-Angriff (2. f4?!)","Fragwürdig / Gegenschlag ...d5!","Fragwürdig • Sofortiges ...d5","Ohne 2. Sc3 hat Weiß zu wenig Kontrolle über d5 – Schwarz sprengt das Zentrum sofort mit 2... d5!","e4 c5 f4 d5 exd5 Nf6 Bb5+ Bd7 Bxd7+ Qxd7 c4 e6",{"2":{"title":"2. f4?! (McDonnell-Angriff)","reputation":"Fragwürdig / Gegenschlag ...d5!","explanation":"Weiß will sofort einen Grand-Prix-Angriff starten, ohne vorher 2. Sc3 zu spielen.","drawbacks":["Ohne den Springer auf c3 kontrolliert Weiß d5 nicht – Schwarz kontert sofort mit 2... d5! und steht klar bequemer."],"eval":-0.5}}],["sicilian-keres-ne2",1,"B20","Keres-System (2. Se2?!)","Offbeat / Passiv","Offbeat • Blockiert Läufer f1","Weiß will c3 und d4 spielen, sperrt aber vorübergehend den Königsläufer auf f1 ein.","e4 c5 Ne2 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6",{"2":{"title":"2. Se2?! (Keres-System)","reputation":"Offbeat / Passiv","explanation":"Weiß will c3 und d4 spielen, ohne den Springer nach f3 zu stellen.","drawbacks":["Blockiert den eigenen Läufer auf f1 und gibt Schwarz freie Hand bei der Entwicklung."],"eval":-0.15}}],["sicilian-nimzowitsch",1,"B29","Nimzowitsch-Sizilianisch (2. Sf3 Sf6?!)","Fragwürdig / Isolierter d5-Bauer","Fragwürdig • Struktureller Nachteil","Schwarz lockt e5 heraus wie im Aljechin, bleibt aber nach 4. Sc3 e6 5. Sxd5 exd5 auf einem isolierten d5-Bauern sitzen.","e4 c5 Nf3 Nf6 e5 Nd5 Nc3 e6 Nxd5 exd5 d4 Nc6",{"3":{"title":"2... Sf6?! (Nimzowitsch-Sizilianisch)","reputation":"Fragwürdig / Isolierter d5-Bauer","explanation":"Schwarz lockt den weißen Bauern nach e5 wie in der Aljechin-Verteidigung.","drawbacks":["Nach 3. e5 Nd5 4. Nc3 e6 5. Nxd5 exd5 6. d4 entsteht ein isolierter Doppelbauer auf d5/d6, den Weiß leicht blockiert."],"eval":0.65}}],["sicilian-okelly",1,"B28","O'Kelly-Variante (2. Sf3 a6?!)","Offbeat / Tricksystem","Offbeat • Widerlegt durch 3. c4 / 3. c3","Spekuliert auf 3. d4 cxd4 4. Sxd4 Sf6 5. Sc3 e5!, wird aber durch 3. c4! oder 3. c3! entschärft.","e4 c5 Nf3 a6 c4 Nc6 d4 cxd4 Nxd4 e5 Nb3 Nf6",{"3":{"title":"2... a6?! (O'Kelly-Variante)","reputation":"Offbeat / Tricksystem","explanation":"Spekuliert auf 3. d4 cxd4 4. Sxd4 Sf6 5. Sc3 e5!, was Schwarz ein verbessertes Sveshnikov ohne ...Sc6 gäbe.","drawbacks":["Weiß umgeht die Falle mit 3. c4! (Maroczy-Bindung) oder 3. c3! und bestraft den frühen Flügelzug 2... a6."],"eval":0.45}}],["sicilian-hyper-dragon",1,"B27","Hyper-Beschleunigter Drache (2. Sf3 g6?!)","Fragwürdig / Frühes Dxd4","Fragwürdig • Dame zentralisiert","Da Schwarz ...Sc6 ausgelassen hat, schlägt Weiß nach 3. d4 cxd4 einfach mit der Dame auf d4 zurück.","e4 c5 Nf3 g6 d4 cxd4 Qxd4 Nf6 e5 Nc6 Qa4 Nd5",{"3":{"title":"2... g6?! (Hyper-Beschleunigter Drache)","reputation":"Fragwürdig / Frühes Dxd4","explanation":"Schwarz will sofort ...Lg7 spielen, ohne vorher ...d6 oder ...Sc6 einzuschalten.","drawbacks":["Da kein Springer auf c6 steht, schlägt Weiß nach 3. d4 cxd4 mit 4. Qxd4! zurück und greift sofort den Turm auf h8 an."],"eval":0.6}}],["sicilian-loewenthal",1,"B32","Löwenthal-Variante (4... e5 5. Sb5 a6?!)","Fragwürdig / Verlust des Läuferpaars","Fragwürdig • Dunkle Felder schwach","Ähnlich wie Kalashnikov, doch nach 5... a6 6. Sd6+ Lxd6 7. Dxd6 hat Weiß das Läuferpaar und dauerhafte Kontrolle.","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 a6 Nd6+ Bxd6 Qxd6",{"9":{"title":"5... a6?! (Löwenthal-Variante)","reputation":"Fragwürdig / Verlust des Läuferpaars","explanation":"Schwarz vertreibt den Springer sofort mit ...a6 statt ...d6 wie im Kalashnikov.","drawbacks":["Nach 6. Nd6+ Bxd6 7. Qxd6 verliert Schwarz seinen wichtigsten Läufer und bleibt auf dauerhaft schwachen schwarzen Feldern sitzen."],"eval":0.85}}],["sicilian-katalimov",1,"B27","Katalimov-Variante (2. Sf3 b6?!)","Fragwürdig / Raumverlust","Fragwürdig • Überlässt Weiß Zentrum","Schwarz fianchettiert sofort nach b7, überlässt Weiß aber mühelos das volle Zentrum.","e4 c5 Nf3 b6 d4 cxd4 Nxd4 Bb7 Nc3 a6 Bd3 e6",{"3":{"title":"2... b6?! (Katalimov-Variante)","reputation":"Fragwürdig / Raumverlust","explanation":"Schwarz fianchettiert den Damenläufer sofort nach b7.","drawbacks":["Überlässt Weiß mühelos das Zentrum und entwickelt am Königsflügel zu langsam."],"eval":0.7}}],["sicilian-jalalabad",1,"B27","Jalalabad-Variante (2. Sf3 e5?!)","Stark fragwürdig / Bauernverlust","Widerlegt • 3. Sxe5!","Ein berüchtigter Blitz-Bluff: e5 hängt sofort – nach 3. Sxe5 De7 4. d4 d6 5. Sf3 Dxe4+ 6. Le2 steht Weiß klar besser.","e4 c5 Nf3 e5 Nxe5 Qe7 d4 d6 Nf3 Qxe4+ Be2 cxd4",{"3":{"title":"2... e5?! (Jalalabad-Variante)","reputation":"Stark fragwürdig / Bauernverlust","explanation":"Ein berüchtigter Online-Trick: Schwarz opfert e5, um nach 3. Sxe5 De7 4. d4 d6 den Bauern auf e4 zurückzuholen.","drawbacks":["Nach 5. Nf3 Qxe4+ 6. Be2! hat Weiß einen riesigen Entwicklungsvorsprung und jagt die exponierte schwarze Dame."],"eval":1.25}}],["sicilian-pin-variation",1,"B40","Fesselungs-Variante (2... e6 & 5... Lb4?!)","Fragwürdig / Königsfeld-Schwäche","Fragwürdig • 6. e5! & 7. Dg4!","Schwarz fesselt Sc3 früh mit 5... Lb4, erlaubt Weiß aber nach 6. e5! Sd5 7. Dg4! sofort scharfen Druck auf g7.","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 e5 Nd5 Qg4",{"9":{"title":"5... Lb4?! (Fesselungs-Variante)","reputation":"Fragwürdig / Königsfeld-Schwäche","explanation":"Schwarz fesselt Sc3 früh nach 2... e6, anstatt ruhiger mit ...Sc6 oder ...a6 zu entwickeln.","drawbacks":["Nach 6. e5! Nd5 7. Qg4! greift Weiß sofort den ungeschützten Punkt g7 und den Königsflügel an."],"eval":0.75}}],["ruy-lopez-breyer",2,"C95","Spanische Partie (Breyer-System)","Anerkannte Hauptwaffe","Königin der Eröffnungen","Tiefe strategische Manöver: Weiß bereitet d4 vor, Schwarz gruppiert seinen Springer über b8 nach d7 um.","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8",{"5":{"title":"3... a6 (Morphy-Verteidigung)","explanation":"Die Hauptvariante der Spanischen Partie. Schwarz befragt den Läufer sofort und gewinnt die Option ...b5."},"17":{"title":"9... Sb8! (Das Breyer-System)","explanation":"Der Springer zieht nach d7, um den c5-Vorstoß vorzubereiten und Platz für die Läufer zu schaffen."}}],["ruy-lopez-berlin",2,"C67","Spanisch: Berliner Verteidigung","Anerkannte Hauptwaffe","Die Berliner Mauer","Kramniks berühmte Waffe: Früher Damentausch, bei dem Schwarz sein Läuferpaar gegen die weiße Bauernstruktur einsetzt.","e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8",{"5":{"title":"3... Sf6 (Berliner Verteidigung)","reputation":"Anerkannte Hauptwaffe","explanation":"Die 'Berliner Mauer': Schwarz greift e4 an und strebt ein extrem zähes Endspiel mit Läuferpaar an.","drawbacks":["Schwarz verzichtet auf das Rochaderecht (König landet auf d8) und nimmt Doppelbauern auf c6/c7 in Kauf."]}}],["ruy-lopez-marshall",2,"C89","Spanisch: Marshall-Angriff (8... d5!)","Anerkannte Hauptwaffe","Anerkannt • Dynamisches Gambit","Schwarz opfert mit 8... d5! seinen e5-Bauern für einen brandgefährlichen Königsangriff gegen den weißen Monarchen.","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6",{"15":{"title":"8... d5! (Marshall-Angriff)","reputation":"Anerkannte Hauptwaffe","explanation":"Frank Marshalls berühmtes Bauernopfer! Schwarz öffnet die e-Linie und entfesselt alle Figuren auf den weißen König.","drawbacks":["Schwarz ist dauerhaft einen Bauern im Rückstand – wenn Weiß alle Angriffswellen abwehrt, entscheidet der Mehrbauer."]}}],["ruy-lopez-open",2,"C80","Spanisch: Offene Verteidigung (5... Sxe4)","Anerkannte Hauptwaffe","Anerkannt • Aktives Figurenspiel","Schwarz nimmt sofort auf e4, entwickelt den Läufer nach e6 und kämpft mit aktivem Figurenspiel gegen das weiße Zentrum.","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6",{"9":{"title":"5... Sxe4 (Offene Spanische Verteidigung)","reputation":"Anerkannte Hauptwaffe","explanation":"Statt 5... Le7 zu spielen, greift Schwarz sofort im Zentrum zu und aktiviert alle Figuren mit ...b5, ...d5 und ...Le6.","drawbacks":["Die schwarzen Bauern am Damenflügel (a6/b5/c5) werden oft vorgerückt und können im Endspiel anfällig werden."]}}],["ruy-lopez-exchange",2,"C69","Spanisch: Abtauschvariante (4. Lxc6)","Anerkannte Sideline","Anerkannt • Strukturkampf","Weiß tauscht früh auf c6, erzeugt Doppelbauern bei Schwarz und strebt ein gewonnenes Bauernendspiel an.","e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 h5",{"6":{"title":"4. Lxc6 (Spanische Abtauschvariante)","reputation":"Anerkannte Sideline","explanation":"Bobby Fischers Spezialwaffe! Weiß ruiniert die schwarze Bauernstruktur und zielt auf ein gewonnenes Bauernendspiel.","drawbacks":["Weiß gibt das Läuferpaar sehr früh ab – Schwarz erhält dafür freies Figurenspiel."]}}],["ruy-lopez-schliemann",2,"C63","Spanisch: Schliemann-Gambit (3... f5?!)","Zweifelhaft / Riskant","Zweifelhaft • Königsflügel offen","Schwarz greift e4 sofort mit 3... f5 an, schwächt aber die Diagonale a2-g8 und den eigenen König dauerhaft.","e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5",{"5":{"title":"3... f5?! (Schliemann- / Jaenisch-Gambit)","reputation":"Zweifelhaft / Riskant","explanation":"Ein scharfes Gegen-Gambit im 3. Zug, das die Stellung explosiv öffnet.","drawbacks":["Schwächt die Königsdiagonale e8-h5 massiv – gegen 4. Sc3! hat Schwarz erhebliche Verteidigungssorgen."],"eval":0.75}}],["ruy-lopez-bird",2,"C61","Spanisch: Bird-Verteidigung (3... Sd4?!)","Fragwürdig / Tempoverlust","Fragwürdig • Schwacher d4-Bauer","Schwarz zieht denselben Springer zweimal und bleibt nach 4. Nxd4 exd4 auf einem leicht angreifbaren d4-Bauern sitzen.","e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 exd4 O-O Bc5 d3 c6 Ba4 Ne7",{"5":{"title":"3... Sd4?! (Bird-Verteidigung)","reputation":"Fragwürdig / Tempoverlust","explanation":"Schwarz greift den Läufer sofort mit seinem Springer an und erzwingt den Abtausch auf d4.","drawbacks":["Zieht denselben Springer zweimal in der Eröffnung und hinterlässt einen isolierten, schwachen Bauern auf d4."],"eval":0.65}}],["ruy-lopez-cozio",2,"C60","Spanisch: Cozio-Verteidigung (3... Sge7?!)","Fragwürdig / Passiv","Fragwürdig • Läufer eingesperrt","Deckt Sc6, sperrt aber den eigenen Königsläufer f8 ein und überlässt Weiß ein müheloses Zentrum.","e4 e5 Nf3 Nc6 Bb5 Nge7 Nc3 g6 d4 exd4 Nxd4 Bg7",{"5":{"title":"3... Sge7?! (Cozio-Verteidigung)","reputation":"Fragwürdig / Passiv","explanation":"Schwarz vermeidet Doppelbauern auf c6 durch die Deckung des Springers mit Sge7.","drawbacks":["Der Springer auf e7 sperrt den eigenen Königsläufer auf f8 ein und kostet wertvolle Zeit."],"eval":0.55}}],["ruy-lopez-steinitz",2,"C62","Spanisch: Steinitz-Verteidigung (3... d6?!)","Fragwürdig / Passiv","Passiv • Beengte Stellung","Stützt e5 solide mit d6, sperrt aber den eigenen Läufer f8 ein und überlässt Weiß dauerhaften Raumvorteil.","e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7",{"5":{"title":"3... d6?! (Steinitz-Verteidigung)","reputation":"Fragwürdig / Passiv","explanation":"Ultrafeste Deckung von e5 durch den d-Bauern.","drawbacks":["Sperrt den eigenen Königsläufer f8 ein und überlässt Weiß dauerhaften Raumvorteil und Druck."],"eval":0.5}}],["italian-giuoco-piano",2,"C54","Italienische Partie (Giuoco Piano)","Anerkannte Hauptwaffe","Harmonisches Zentrum","Klassischer Aufbau mit c3 und d3/d4, Manövern des Springers über d2-f1-g3 und Druck auf f7.","e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6",{"6":{"title":"4. c3 (Giuoco Piano)","explanation":"Bereitet d4 vor und schafft dem Läufer auf c4 ein Rückzugsfeld (c2/b3)."}}],["italian-evans-gambit",2,"C51","Italienisch: Evans-Gambit (4. b4!)","Anerkannte scharfe Sideline","Anerkannt • Romantischer Angriff","Weiß opfert den b-Bauern mit Tempo gegen Lc5, baut sofort c3 + d4 auf und überrennt das Zentrum.","e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O",{"6":{"title":"4. b4! (Evans-Gambit)","reputation":"Anerkannte scharfe Sideline","explanation":"Weiß opfert den b-Bauern mit Tempo gegen den Läufer c5, um sofort c3 + d4 durchzudrücken und f7 anzugreifen.","drawbacks":["Bei präzisem Rückzug (...La5 oder ...Le7) und rechtzeitiger Rückgabe des Bauern kann Schwarz ausgleichen."]}}],["italian-two-knights-polerio",2,"C58","Zweispringerspiel: Polerio-Verteidigung (5... Sa5)","Anerkannte Hauptwaffe","Anerkannt • Initiative für Bauern","Die korrekte Antwort auf 4. Sg5: Schwarz opfert einen Bauern mit 5... Sa5, vertreibt den Lc4 und übernimmt die Initiative.","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6",{"6":{"title":"4. Sg5 (Angriff auf f7)","reputation":"Anerkannte Hauptwaffe","explanation":"Der direkteste Angriff auf den schwachen Punkt f7 – zwingt Schwarz zum Bauernopfer 4... d5 5. exd5 Sa5!."},"9":{"title":"5... Sa5! (Polerio-Verteidigung)","reputation":"Anerkannte Hauptwaffe","explanation":"Die einzig wirklich gute Antwort auf 4. Sg5! Schwarz jagt Lc4 weg und gewinnt nach ...c6 und ...h6 enorme Figurenaktivität."}}],["italian-fried-liver",2,"C57","Fried Liver / Leberwurst-Angriff (5... Sxd5?! 6. Sxf7!)","Stark fragwürdig / Taktische Falle","Fehler für Schwarz • König wird gejagt","Schlägt Schwarz auf d5 zurück statt 5... Sa5 zu spielen, opfert Weiß auf f7 und jagt den schwarzen König ins Zentrum.","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7",{"9":{"title":"5... Sxd5?! (Fried Liver / Leberwurst-Angriff)","reputation":"Stark fragwürdig / Taktische Falle","explanation":"Schwarz nimmt auf d5 zurück, anstatt 5... Sa5! zu spielen – ein fataler Fehler!","drawbacks":["Nach 6. Nxf7! Kxf7 7. Qf3+ Ke6 8. Nc3! wird der schwarze König in der Brettmitte gnadenlos gejagt."],"eval":1.9}}],["italian-traxler",2,"C57","Traxler-Gegenangriff (4. Sg5 Lc5?!)","Zweifelhaft / Taktische Falle","Zweifelhaft • Widerlegt durch 5. Lxf7+","Wildes Opfer auf f2, das bei ruhigem 5. Bxf7+! Ke7 6. Bd5! objektiv für Schwarz verloren geht.","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5 Rf8 O-O",{"7":{"title":"4... Lc5?! (Traxler-Gegenangriff)","reputation":"Zweifelhaft / Taktische Falle","explanation":"Berüchtigtes Blitz-Opfer: Schwarz ignoriert den Angriff auf f7 und droht ...Lxf2+!","drawbacks":["Wenn Weiß ruhig 5. Bxf7+! (statt 5. Nxf7?!) Ke7 6. Bd5! spielt, hat Weiß einen gesunden Mehrbauern und sicheren König."],"eval":1.35}}],["italian-hungarian",2,"C50","Ungarische Verteidigung (3... Le7?!)","Fragwürdig / Passiv","Passiv • Kein Gegendruck","Vermeidet alle taktischen Fallen des Italieners, gibt Weiß aber ohne Kampf die volle Zentrumsdominanz.","e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 dxe5 dxe5 Qxd8+ Bxd8",{"5":{"title":"3... Le7?! (Ungarische Verteidigung)","reputation":"Fragwürdig / Passiv","explanation":"Ultrarustikale Verteidigung, um dem Zweispringerspiel und Giuoco Piano auszuweichen.","drawbacks":["Extrem passiv – Weiß gewinnt mit 4. d4 mühelos Raum und Initiative."],"eval":0.65}}],["italian-rousseau",2,"C50","Rousseau-Gambit (3... f5?!)","Fragwürdig / Königsflügel offen","Fragwürdig • 4. d4! stark","Schwarz greift e4 sofort mit dem f-Bauern an, öffnet aber die Diagonale h5-e8 für die weiße Dame.","e4 e5 Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5 d5 Bb5 Bd7",{"5":{"title":"3... f5?! (Rousseau-Gambit)","reputation":"Fragwürdig / Königsflügel offen","explanation":"Ein scharfes Flanken-Gambit gegen den italienischen Läufer.","drawbacks":["4. d4! sprengt das Zentrum sofort auf, während der schwarze König noch ungeschützt in der Mitte steht."],"eval":1.4}}],["damiano-defense",2,"C40","Damiano-Verteidigung (2... f6?!)","Stark fragwürdig / Widerlegt","Widerlegt • 3. Sxe5! gewinnt","Der berühmteste Eröffnungsfehler: 2... f6 entblößt den König und verliert nach 3. Nxe5! fxe5 4. Qh5+ sofort.","e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7 Qxe5+ Kf7 Bc4+ d5 Bxd5+",{"3":{"title":"2... f6?! (Damiano-Verteidigung)","reputation":"Stark fragwürdig / Widerlegt","explanation":"Der berühmteste Eröffnungsfehler der Schachgeschichte!","drawbacks":["Nach 3. Nxe5! fxe5 4. Qh5+ verliert Schwarz entweder den Turm auf h8 (nach ...g6) oder wird in wenigen Zügen Matt gesetzt."],"eval":4.5}}],["latvian-gambit",2,"C40","Lettisches Gambit (2... f5?!)","Fragwürdig / Widerlegt","Fragwürdig • Königsstellung offen","Ein umgekehrtes Königsgambit mit einem Minder-Tempo – Weiß übernimmt mit 3. Nxe5! die volle Kontrolle.","e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6",{"3":{"title":"2... f5?! (Lettisches Gambit)","reputation":"Fragwürdig / Widerlegt","explanation":"Ein umgekehrtes Königsgambit mit einem vollen Tempo Rückstand für Schwarz.","drawbacks":["Weiß reißt mit 3. Nxe5! sofort die tödliche Diagonale e8-h5 auf und erobert klaren Vorteil."],"eval":1.75}}],["elephant-gambit",2,"C40","Elefantengambit (2... d5?!)","Stark fragwürdig / Widerlegt","Widerlegt • Bauernverlust ohne Angriff","Schwarz greift e4 im 2. Zug mit d5 an, bleibt aber nach 3. exd5 e4 4. De2 Sf6 5. Sc3! ohne Kompensation einen Bauern zurück.","e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6 Nc3 Be7 Nxe4 O-O",{"3":{"title":"2... d5?! (Elefantengambit)","reputation":"Stark fragwürdig / Widerlegt","explanation":"Schwarz greift e4 im 2. Zug direkt mit seinem d-Bauern an.","drawbacks":["Nach 3. exd5 e4 4. Qe2! ist der Bauer e4 gefesselt und Schwarz verliert ersatzlos Material."],"eval":1.65}}],["kings-gambit",2,"C33","Königsgambit (2. f4)","Offbeat / Riskant","Riskant • Schwacher Königsflügel","Weiß opfert den f-Bauern für offene Linien, schwächt aber seinen eigenen König dauerhaft.","e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5",{"2":{"title":"2. f4 (Königsgambit)","reputation":"Offbeat / Riskant","explanation":"Das Symbol des romantischen Schachs: Weiß opfert den f-Bauern für offene Linien gegen f7.","drawbacks":["Schwächt den eigenen Königsflügel und die Diagonale e1-h4 erheblich – bei korrekter Verteidigung steht Schwarz oft komfortabler."],"eval":-0.45}}],["petrov-defense",2,"C42","Russische Verteidigung / Petrow (2... Sf6)","Anerkannte Hauptwaffe","Anerkannt • Ultrafest","Symmetrischer Gegenschlag gegen e4 – eine der solidesten Verteidigungen auf Weltmeisterschaftsniveau.","e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6",{"3":{"title":"2... Sf6 (Russische Verteidigung / Petrow)","explanation":"Symmetrischer Gegenschlag gegen e4. Führt oft zu sehr soliden Stellungen."}}],["scotch-game",2,"C45","Schottische Partie (3. d4)","Anerkannte Hauptwaffe","Sofortige Zentrumsöffnung","Weiß sprengt das Zentrum schon im 3. Zug, gewinnt Raum und zwingt Schwarz zu aktivem Figurenspiel.","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7",{"4":{"title":"3. d4 (Schottische Partie)","explanation":"Sofortige Zentrumsöffnung! Weiß gewinnt Raum und vermeidet langwierige spanische Manöver."}}],["philidor-hanham",2,"C41","Philidor-Verteidigung: Hanham-System (3... Sd7)","Anerkannte Sideline","Anerkannt • Zähe Festung","Schwarz hält das Zentrum mit d6 und e5 geschlossen, entwickelt Sd7 und bereitet Gegenspiel mit ...c6 und ...b5 vor.","e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 O-O Be7 a4 Ngf6",{"3":{"title":"2... d6 (Philidor-Verteidigung)","reputation":"Anerkannte Sideline","explanation":"Solide Verteidigung, die e5 mit dem d-Bauern stützt.","drawbacks":["Beengt den Königsläufer f8 – Weiß genießt dauerhaften Raumvorteil."]}}],["philidor-countergambit",2,"C41","Philidor-Gegengambit (3... f5?!)","Fragwürdig / Riskant","Fragwürdig • Königsdiagonale offen","Ein überambitionierter Gegenstoß am Königsflügel, den Weiß mit 4. dxe5 fxe4 5. Sg5 d5 6. e6! widerlegt.","e4 e5 Nf3 d6 d4 f5 dxe5 fxe4 Ng5 d5 e6 Nh6",{"5":{"title":"3... f5?! (Philidor-Gegengambit)","reputation":"Fragwürdig / Riskant","explanation":"Schwarz greift e4 aggressiv mit ...f5 an statt ...Sd7 zu spielen.","drawbacks":["Entblößt den König massiv – nach 4. dxe5 fxe4 5. Ng5 d5 6. e6! bricht die Stellung zusammen."],"eval":1.5}}],["vienna-frankenstein-dracula",2,"C27","Wiener Partie: Frankenstein-Dracula (3... Sxe4!)","Anerkannte scharfe Sideline","Scharf • Taktisches Feuerwerk","Nach 2. Sc3 Sf6 3. Lc4 schlägt Schwarz frech auf e4, lässt Dh5 zu und kontert mit wildem Figurenspiel.","e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5",{"5":{"title":"3... Sxe4! (Frankenstein-Dracula)","reputation":"Anerkannte scharfe Sideline","explanation":"Eines der wildesten Abspiele der gesamten Schachtheorie: Schwarz lässt Dh5 gegen f7 zu und verteidigt sich mit taktischem Feuerwerk."}}],["four-knights-spanish",2,"C48","Vierspringerspiel: Spanische Variante (4. Lb5)","Anerkannte Sideline","Anerkannt • Harmonisch & solide","Beide Seiten entwickeln zuerst alle Springer, bevor Weiß mit Lb5 Druck auf das Zentrum ausübt.","e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6",{"6":{"title":"4. Lb5 (Spanisches Vierspringerspiel)","explanation":"Solide, symmetrische Entwicklung beider Seiten."}}],["four-knights-halloween",2,"C47","Halloween-Gambit (4. Sxe5?!)","Stark fragwürdig / Widerlegt","Widerlegt • Opfer ganzer Springer","Weiß opfert im 4. Zug einen ganzen Springer für einen Bauern, um die schwarzen Springer zu vertreiben – objektiv klar verloren.","e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Ng6 e5 Ng8",{"6":{"title":"4. Sxe5?! (Halloween-Gambit)","reputation":"Stark fragwürdig / Widerlegt","explanation":"Weiß opfert im 4. Zug einen kompletten Springer für einen Bauern, um die schwarzen Springer zurückzujagen.","drawbacks":["Reiner Online-Bluff: Nach 4... Nxe5 5. d4 Ng6 6. e5 Ng8 (oder ...Bb4) steht Schwarz objektiv auf Gewinn."],"eval":-2.0}}],["danish-gambit",2,"C21","Nordisches Gambit (3. c3 dxc3 4. Lc4 cxb2 5. Lxb2)","Offbeat / Riskant","Riskant • Zwei Bauern für Läuferpaar","Weiß opfert zwei Bauern, um beide Läufer auf den langen Diagonalen gegen den schwarzen Königsflügel zu entfesseln.","e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5 Bxd5 Nf6",{"4":{"title":"3. c3 (Nordisches Gambit)","reputation":"Offbeat / Riskant","explanation":"Weiß opfert zwei Bauern, um beide Läufer auf den langen Diagonalen gegen den schwarzen König aufzuspannen.","drawbacks":["Nach dem Gegenopfer 5... d5! 6. Bxd5 Nf6 gibt Schwarz einen Bauern zurück und gleicht problemlos aus."],"eval":-0.2}}],["french-advance",2,"C02","Französische Verteidigung (Vorstoßvariante)","Anerkannte Hauptwaffe","Bauernketten-Kampf","Weiß gewinnt Raum mit e5, Schwarz attackiert die Kettenbasis d4 mit ...c5, ...Sc6 und ...Db6.","e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4",{"4":{"title":"3. e5 (Französische Vorstoßvariante)","explanation":"Weiß fixiert das Zentrum und gewinnt Raum. Schwarz greift sofort die Kettenbasis d4 an."}}],["french-winawer",2,"C18","Französisch: Winawer-Variante (3... Bb4)","Anerkannte Hauptwaffe","Scharfe Asymmetrie","Schwarz tauscht auf c3, zertrümmert die weiße Struktur und greift g2 an, während Weiß am Königsflügel stürmt.","e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4",{"5":{"title":"3... Lb4 (Winawer-Variante)","explanation":"Die schärfste Antwort im Französischen! Schwarz fesselt Sc3 und zerstört die weiße Bauernstruktur."}}],["french-tarrasch",2,"C05","Französisch: Tarrasch-Variante (3. Sd2)","Anerkannte Hauptwaffe","Anerkannt • Vermeidet Fesselung","Weiß deckt e4 mit Sd2 statt Sc3, verhindert ...Lb4 und kann d4 jederzeit mit c3 stützen.","e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6",{"4":{"title":"3. Sd2 (Tarrasch-Variante)","explanation":"Verhindert die Fesselung ...Lb4 und bereitet bei ...c5 eine stabile Deckung durch c3 vor."}}],["french-classical",2,"C14","Französisch: Klassische Variante (4. Lg5 Le7)","Anerkannte Hauptwaffe","Anerkannt • Kampf um e5","Schwarz bricht die Fesselung mit ...Le7, treibt den Springer nach d7 und untergräbt das weiße Zentrum mit ...c5 und ...f6.","e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O",{"6":{"title":"4. Lg5 (Klassisches Französisch)","explanation":"Weiß übt Druck auf f6 und e5 aus; Schwarz bricht die Fesselung mit ...Le7 und kontert später mit ...c5 und ...f6."}}],["french-rubinstein",2,"C10","Französisch: Rubinstein-Variante (3... dxe4)","Anerkannte Sideline","Anerkannt • Solide Struktur","Schwarz gibt die Zentrumsspannung früh auf, entwickelt harmonisch ...Sd7, ...Sgf6 und ...Le7 und spielt ohne Schwächen.","e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6",{"5":{"title":"3... dxe4 (Rubinstein-Variante)","reputation":"Anerkannte Sideline","explanation":"Schwarz klärt das Zentrum früh und erzielt eine extrem solide, fehlerfreie Stellung.","drawbacks":["Weiß behält leichten, risikolosen Raumvorteil und ein etwas freieres Figurenspiel."]}}],["french-wing-gambit",2,"C00","Französisches Flügelgambit (4. b4?!)","Fragwürdig / Bauernverlust","Fragwürdig • Ohne Kompensation","Weiß opfert den b-Bauern am Damenflügel, Schwarz nimmt ruhig an und behauptet seinen Mehrbauern.","e4 e6 Nf3 d5 e5 c5 b4 cxb4 a3 Nc6 axb4 Bxb4",{"6":{"title":"4. b4?! (Französisches Flügelgambit)","reputation":"Fragwürdig / Bauernverlust","explanation":"Weiß versucht die schwarze Bauernkette mit einem Bauernopfer am Damenflügel aufzubrechen.","drawbacks":["Schwarz nimmt ruhig an und behauptet ohne große Mühe einen gesunden Mehrbauern."],"eval":-0.7}}],["french-chigorin",2,"C00","Französisch: Chigorin-Aufbau (2. De2?!)","Offbeat / Passiv","Offbeat • Blockiert Lf1","Weiß verhindert 2... d5 vorübergehend, sperrt aber seinen eigenen Königsläufer auf f1 ein.","e4 e6 Qe2 c5 Nf3 Nc6 g3 g6 Bg2 Bg7 O-O Nge7",{"2":{"title":"2. De2?! (Chigorin-Aufbau)","reputation":"Offbeat / Passiv","explanation":"Verhindert 2... d5 wegen der Fesselung auf der e-Linie.","drawbacks":["Blockiert den eigenen Läufer auf f1 und erzwingt das langsamere Fianchetto g3/Lg2."],"eval":-0.15}}],["caro-kann-classical",2,"B18","Caro-Kann: Klassische Variante (4... Lf5)","Anerkannte Hauptwaffe","Ultrafeste Struktur","Schwarz entwickelt den weißfeldrigen Läufer außerhalb der Bauernkette nach f5 und erhält eine makellose Struktur.","e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6",{"7":{"title":"4... Lf5 (Caro-Kann Klassisch)","explanation":"Der Läufer verlässt die Bauernkette, bevor ...e6 gespielt wird – die Hauptidee von Caro-Kann."}}],["caro-kann-advance",2,"B12","Caro-Kann: Vorstoßvariante (3. e5)","Anerkannte Hauptwaffe","Anerkannt • Raumvorteil","Weiß gewinnt Raum im Zentrum, Schwarz befreit zuerst seinen Läufer nach f5 und kontert mit ...c5.","e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4",{"4":{"title":"3. e5 (Caro-Kann Vorstoßvariante)","explanation":"Weiß sichert Raumvorteil im Zentrum, Schwarz aktiviert seinen Läufer sofort nach f5 und spielt ...c5."}}],["caro-kann-panov",2,"B14","Caro-Kann: Panov-Angriff (4. c4)","Anerkannte Sideline","Anerkannt • Isolani-Druck","Weiß tauscht auf d5 und greift sofort mit c4 an – dynamisches Figurenspiel mit isoliertem Damenbauern.","e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4",{"6":{"title":"4. c4 (Panov-Angriff)","explanation":"Dynamischer Angriff gegen Caro-Kann: Offene Linien und Kampf um den isolierten Damenbauern d4."}}],["caro-kann-fantasy",2,"B12","Caro-Kann: Fantasy-Variante (3. f3)","Anerkannte scharfe Sideline","Scharf • Offene f-Linie","Weiß deckt e4 mit dem f-Bauern, um nach ...dxe4 fxe4 die f-Linie für seinen Turm zu öffnen.","e4 c6 d4 d5 f3 dxe4 fxe4 e5 Nf3 Bg4 Bc4 Nd7",{"4":{"title":"3. f3 (Caro-Kann Fantasy-Variante)","reputation":"Anerkannte scharfe Sideline","explanation":"Weiß errichtet ein starkes Zentrum e4+d4 und öffnet nach ...dxe4 fxe4 die f-Linie.","drawbacks":["Schwächt die Königsdiagonale e1-h4; Schwarz kontert scharf mit 4... e5!."]}}],["caro-kann-hillbilly",2,"B10","Caro-Kann: Hillbilly-Angriff (2. Lc4?!)","Fragwürdig / Tempoverlust","Fragwürdig • 2... d5! gewinnt Tempo","Weiß zieht den Läufer nach c4, doch Schwarz stößt sofort 2... d5! vor und gewinnt das Zentrum mit Tempo.","e4 c6 Bc4 d5 exd5 cxd5 Bb3 Nc6 Nf3 Nf6 d4 Bg4",{"2":{"title":"2. Lc4?! (Hillbilly-Angriff)","reputation":"Fragwürdig / Tempoverlust","explanation":"Clubspieler-Versuch, schnell gegen f7 zu entwickeln.","drawbacks":["Schwarz stößt sofort 2... d5! vor und erobert mit Tempo ein starkes Zentrum."],"eval":-0.6}}],["scandinavian-main",2,"B01","Skandinavische Verteidigung (3... Da5)","Anerkannte Sideline","Sofortige Klärung","Schwarz löst die Zentrumsspannung im 1. Zug auf und baut eine solide Caro-Kann-ähnliche Kette mit c6 und e6.","e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5",{"5":{"title":"3... Da5 (Skandinavische Hauptvariante)","explanation":"Die Dame weicht sicher nach a5 aus, während Weiß Entwicklungsvorsprung sammelt."}}],["scandinavian-modern",2,"B01","Skandinavisch: Moderne Variante (2... Sf6)","Anerkannte Sideline","Anerkannt • Vermeidet frühe Damenzüge","Statt sofort mit der Dame zu schlagen, entwickelt Schwarz Sf6 und nimmt den Bauern auf d5 mit dem Springer zurück.","e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Be7",{"3":{"title":"2... Sf6 (Modernes Skandinavisch)","explanation":"Schwarz vermeidet den frühen Damenzug und holt den d5-Bauern mit dem Springer zurück."}}],["scandinavian-qe5",2,"B01","Skandinavisch: Patzer-Schach (3... De5+?!)","Fragwürdig / Tempoverlust","Fragwürdig • Dame wird gejagt","Das frühe Damenschach auf e5 kostet Schwarz nach 4. Be2 und Nf3 wertvolle Entwicklungszeit.","e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2 Bg4 d4 Bxe2 Ngxe2 Qa5",{"5":{"title":"3... De5+?! (Skandinavisches Patzer-Schach)","reputation":"Fragwürdig / Tempoverlust","explanation":"Schwarz gibt ein scheinbar aktives Schach auf e5.","drawbacks":["Nach 4. Be2 und d4/Nf3 wird die Dame sofort wiederholt mit Tempo gejagt."],"eval":0.95}}],["pirc-austrian-attack",2,"B09","Pirc-Verteidigung: Österreichischer Angriff (4. f4)","Anerkannte Hauptwaffe","Anerkannt • Maximaler Zentrumsangriff","Weiß baut ein mächtiges Dreierzentrum (d4, e4, f4) auf, während Schwarz mit ...Lg7, ...0-0 und ...c5/e5 zum Gegenschlag ausholt.","e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Na6",{"6":{"title":"4. f4 (Österreichischer Angriff gegen Pirc)","explanation":"Weiß baut eine massive Bauernfront (d4/e4/f4) auf und drückt auf e5."}}],["modern-defense",2,"B06","Moderne Verteidigung / Robatsch (1... g6)","Anerkannte Sideline","Anerkannt • Hypermoderne Flexibilität","Schwarz fianchettiert sofort Lg7, verzichtet zunächst auf Sf6 und attackiert das weiße Zentrum mit ...d6, ...a6 und ...b5.","e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3 Nd7",{"1":{"title":"1... g6 (Moderne Verteidigung)","explanation":"Hypermoderne Antwort ohne frühes Sf6 – maximale Flexibilität für Schwarz."}}],["alekhine-four-pawns",2,"B03","Aljechin-Verteidigung: Vierbauernangriff (5. f4)","Anerkannte Hauptwaffe","Anerkannt • Überdehntes Zentrum","Weiß treibt den Springer mit c4, d4, e5 und f4 über das Brett; Schwarz kontert sofort mit ...dxe5 und ...Sc6.","e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5",{"8":{"title":"5. f4 (Aljechin Vierbauernangriff)","explanation":"Maximaler Raumgewinn durch Weiß – aber auch Gefahr der Überdehnung nach ...dxe5 und ...Sc6."}}],["alekhine-two-pawns-sideline",2,"B02","Aljechin: Verzicht auf e5 (2. Sc3?! d5!)","Fragwürdig / Tempoverlust","Fragwürdig • Schwarz übernimmt Zentrum","Deckt Weiß e4 mit 2. Sc3 statt 2. e5 vorzustoßen, sprengt Schwarz mit 2... d5! das Zentrum und steht sofort bequem.","e4 Nf6 Nc3 d5 exd5 Nxd5 Bc4 Nb6 Bb3 Nc6 Nf3 Bf5",{"2":{"title":"2. Sc3?! gegen Aljechin","reputation":"Fragwürdig / Tempoverlust","explanation":"Weiß verzichtet auf das aktive 2. e5 und deckt e4 passiv.","drawbacks":["Erlaubt Schwarz sofort 2... d5! mit bequemem Ausgleich und aktivem Figurenspiel."],"eval":-0.2}}],["owens-defense",2,"B00","Owens Verteidigung (1... b6?!)","Fragwürdig / Zentrumsverlust","Fragwürdig • Überlässt Weiß d4+e4","Schwarz fianchettiert sofort nach b7, erlaubt Weiß aber ein ideales Bauernzentrum (d4 + e4 + Ld3) ohne Gegendruck.","e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 Qe2 Be7",{"1":{"title":"1... b6?! (Owens Verteidigung)","reputation":"Fragwürdig / Zentrumsverlust","explanation":"Hypermoderner Flankenstoß gegen e4.","drawbacks":["Erlaubt Weiß ein müheloses Idealzentrum (d4 + e4 + Ld3) ohne wirklichen Gegendruck."],"eval":0.75}}],["qgd-tartakower",3,"D58","Damengambit Abgelehnt (Tartakower)","Anerkannte Hauptwaffe","Strategischer Klassiker","Schwarz löst das Problem des eingesperrten Lc8 durch ...h6, ...b6 und Fianchetto auf b7.","d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6",{"13":{"title":"7... b6 (Tartakower-Variante)","explanation":"Schwarzes Erfolgsrezept im QGD: Befreit den Damenläufer über b7 und entlastet das Zentrum."}}],["slav-defense",3,"D17","Slawische Verteidigung (2... c6)","Anerkannte Hauptwaffe","Solides Zentrum + aktiver Lc8","Schwarz stützt d5 mit c6, hält die Diagonale für Lf5 offen und schlägt auf c4 im richtigen Moment.","d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6",{"3":{"title":"2... c6 (Slawische Verteidigung)","explanation":"Stützt d5 ohne den eigenen Läufer c8 einzusperren."}}],["semi-slav-meran",3,"D47","Semi-Slawisch: Meraner Variante","Anerkannte Hauptwaffe","Anerkannt • Dynamischer Damenflügel","Schwarz vereint Slawisch (...c6) und QGD (...e6), schlägt auf c4 und stürmt mit ...b5 und ...Lb7 am Damenflügel.","d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7",{"13":{"title":"7... b5 (Meraner Variante)","explanation":"Das Herz des Semi-Slawischen: Schwarz gewinnt Raum am Damenflügel und bereitet ...c5 oder ...a6 vor."}}],["qga-main",3,"D27","Angenommenes Damengambit (2... dxc4)","Anerkannte Hauptwaffe","Anerkannt • Freies Figurenspiel","Schwarz gibt das Zentrum auf, entwickelt seine Figuren frei und kontert mit ...c5 gegen den weißen d4-Bauern.","d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6",{"3":{"title":"2... dxc4 (Angenommenes Damengambit)","explanation":"Schwarz gibt d5 auf, entwickelt sich frei und attackiert später den weißen d4-Bauern mit ...c5."}}],["tarrasch-defense",3,"D34","Tarrasch-Verteidigung (3... c5)","Anerkannte Sideline","Anerkannt • Aktives Figurenspiel mit Isolani","Kasparovs Waffe: Schwarz akzeptiert freiwillig einen isolierten Damenbauern auf d5, erhält dafür aber freie Linien für alle Figuren.","d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7",{"5":{"title":"3... c5 (Tarrasch-Verteidigung)","reputation":"Anerkannte Sideline","explanation":"Aktives Figurenspiel als Gegenwert für den isolierten Damenbauern auf d5.","drawbacks":["Gegen 6. g3 / Lg2 entsteht langfristiger Druck gegen den isolierten d5-Bauern."]}}],["qgd-albin",3,"D08","Albin-Gegengambit (2... e5?!)","Fragwürdig / Blitz-Falle","Fragwürdig • Lasker-Falle","Schwarz opfert einen Bauern für den Keil d4; mit 3. dxe5 d4 4. Nf3 Nc6 5. g3! widerlegt Weiß das Gambit sauber.","d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Bg4 Bg2 Qd7",{"3":{"title":"2... e5?! (Albin-Gegengambit)","reputation":"Fragwürdig / Blitz-Falle","explanation":"Spekulatives Gegengambit gegen das Damengambit – bekannt für die Lasker-Falle.","drawbacks":["Nach 3. dxe5 d4 4. Nf3 Nc6 5. g3! ignoriert Weiß den Keil d4, fianchettiert auf g2 und sammelt ihn einfach ein."],"eval":1.15}}],["qgd-marshall-defense",3,"D06","Marshall-Verteidigung im DG (2... Sf6?!)","Fragwürdig / Zentrumsverlust","Fragwürdig • Überlässt Weiß e4","Deckt d5 mit dem Springer statt mit einem Bauern – Weiß erhält nach 3. cxd5 Nxd5 4. Nf3 / e4 volles Zentrum.","d4 d5 c4 Nf6 cxd5 Nxd5 Nf3 Bf5 Nbd2 Nf6 Qb3 Qc8",{"3":{"title":"2... Sf6?! (Marshall-Verteidigung)","reputation":"Fragwürdig / Zentrumsverlust","explanation":"Verteidigt d5 mit dem Springer statt mit e6 oder c6.","drawbacks":["Nach 3. cxd5 Nxd5 4. e4 (oder 4. Nf3) erhält Weiß mühelos ein dominierendes Zentrum."],"eval":0.9}}],["qgd-chigorin",3,"D07","Chigorin-Verteidigung (2... Sc6?!)","Offbeat / Zweifelhaft","Zweifelhaft • Blockiert c-Bauern","Schwarz entwickelt Sc6 vor c7-c6, gibt Weiß aber langfristig das Läuferpaar und die bessere Bauernstruktur.","d4 d5 c4 Nc6 Nc3 Nf6 cxd5 Nxd5 Nf3 Bg4 e4 Bxf3 gxf3",{"3":{"title":"2... Sc6?! (Chigorin-Verteidigung)","reputation":"Offbeat / Zweifelhaft","explanation":"Entwickelt den Springer auf c6 und blockiert den eigenen c-Bauern.","drawbacks":["Ohne ...c6 kann Schwarz d5 kaum nachhaltig sichern und gibt häufig das Läuferpaar ab."],"eval":0.55}}],["qgd-baltic",3,"D06","Baltische Verteidigung (2... Lf5?!)","Fragwürdig / Schwaches b7","Fragwürdig • 3. cxd5 Lxb1 4. Da4+!","Der frühe Läuferausflug lässt den Damenflügel ungedeckt und kostet nach 4. Qa4+ das Läuferpaar.","d4 d5 c4 Bf5 cxd5 Bxb1 Qa4+ Qd7 Qxd7+ Nxd7 Rxb1",{"3":{"title":"2... Lf5?! (Baltische Verteidigung)","reputation":"Fragwürdig / Schwaches b7","explanation":"Schwarz zieht seinen Damenläufer sofort heraus, ohne vorher ...c6 zu spielen.","drawbacks":["Lässt b7 ungeschützt: Nach 3. cxd5 Bxb1 4. Qa4+! erobert Weiß das Läuferpaar und kontrolliert das Zentrum."],"eval":0.95}}],["catalan-open",3,"E04","Katalanische Eröffnung (3. g3 d5 4. Lg2)","Anerkannte Hauptwaffe","Anerkannt • Großmeister-Liebling","Kombiniert das Damengambit mit dem Königsfianchetto Lg2, der die lange Diagonale h1-a8 gnadenlos dominiert.","d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 a6",{"4":{"title":"3. g3 (Katalanische Eröffnung)","explanation":"Die ultimative positionelle Großmeisterwaffe: Druck auf b7/c6 entlang der langen Diagonale h1-a8."}}],["nimzo-indian",3,"E46","Nimzo-Indische Verteidigung (3... Lb4)","Anerkannte Hauptwaffe","Fesselung & e4-Kontrolle","Schwarz kontrolliert e4 durch die Fesselung auf c3 und setzt auf harmonische Entwicklung.","d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5",{"5":{"title":"3... Lb4 (Nimzo-Indisch)","explanation":"Die höchste Kunst der Strategie: Schwarz bekämpft e4 ohne Bauern ins Zentrum zu schieben."}}],["queens-indian",3,"E15","Damenindische Verteidigung (3. Sf3 b6)","Anerkannte Hauptwaffe","Anerkannt • Kontrolle über e4","Verhindert Weiß den Vorstoß e2-e4 durch das Fianchetto ...b6 und ...Lb7 / ...La6.","d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7",{"5":{"title":"3... b6 (Damenindische Verteidigung)","explanation":"Solide Kontrolle des Schlüsselfeldes e4 durch das Fianchetto ...b6 und ...Lb7 / ...La6."}}],["kings-indian",3,"E97","Königsindische Verteidigung (Mar del Plata)","Anerkannte Hauptwaffe","Kompromissloser Königsangriff","Weiß stürmt am Damenflügel (c5/b4), während Schwarz mit ...e5 und ...f5-f4 den weißen König attackiert.","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6",{"11":{"title":"6... e5 (Königsindische Hauptvariante)","explanation":"Schwarz stößt im Zentrum vor und bereitet anschließend den legendären Königsangriff mit ...f5-f4 vor."}}],["kings-indian-four-pawns",3,"E76","Königsindisch: Vierbauernangriff (5. f4)","Anerkannte scharfe Sideline","Anerkannt • Maximaler Raum","Weiß besetzt c4, d4, e4 und f4 – gewaltige Raumdominanz, aber anfällig für den Gegenschlag ...c5!","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6",{"8":{"title":"5. f4 (Vierbauernangriff)","explanation":"Maximaler Raumvorteil gegen Königsindisch – Schwarz greift sofort mit ...c5! und ...e6 an."}}],["grunfeld-indian",3,"D85","Grünfeld-Indische Verteidigung (3... d5)","Anerkannte Hauptwaffe","Hypermoderne Zentrums-Sprengung","Schwarz überlässt Weiß ein breites Bauernzentrum, um es anschließend mit Lg7, c5 und Nc6 unter Beschuss zu nehmen.","d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5",{"5":{"title":"3... d5 (Grünfeld-Indisch)","explanation":"Ein modernes Meisterwerk: Schwarz lädt Weiß zum Zentrum auf und reißt es dann sofort wieder ein."}}],["modern-benoni",3,"A70","Moderne Benoni-Verteidigung (3. d5 e6)","Anerkannte Hauptwaffe","Anerkannt • Asymmetrische Bauernmehrheiten","Schwarz schafft eine Damenflügel-Mehrheit (a7/b7/c5) und nutzt den starken Läufer auf g7 auf der langen Diagonale.","d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7",{"5":{"title":"3... e6 (Moderne Benoni-Verteidigung)","explanation":"Asymmetrische Struktur mit explosiver Spannung zwischen weißer Zentrumsmehrheit und schwarzem Damenflügel."}}],["benko-gambit",3,"A58","Benko- / Wolga-Gambit (3. d5 b5)","Anerkannte Sideline","Anerkannt • Positionelles Bauernopfer","Schwarz opfert einen Bauern auf b5/a6 für dauerhaften Druck entlang der halboffenen a- und b-Linie bis ins Endspiel.","d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6",{"5":{"title":"3... b5! (Benko- / Wolga-Gambit)","explanation":"Dauerhaftes positionelles Bauernopfer für Druck auf der a- und b-Linie bis tief ins Endspiel."}}],["budapest-gambit",3,"A52","Budapester Gambit (2... e5?!)","Offbeat / Riskant","Riskant • Bauernopfer","Schwarz opfert e5 für schnelle Figurenaktivität; Weiß gibt den Bauern kontrolliert zurück und behält Strukturvorteil.","d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3",{"3":{"title":"2... e5?! (Budapester Gambit)","reputation":"Offbeat / Riskant","explanation":"Schwarz opfert e5 für schnelle Entwicklung gegen das weiße Zentrum.","drawbacks":["Gegen präzises Spiel (e3, Le2, 0-0) behält Weiß Strukturvorteil."],"eval":0.65}}],["englund-gambit",3,"A40","Englund-Gambit (1. d4 e5?!)","Stark fragwürdig / Widerlegt","Widerlegt • Online-Trick","Spekuliert auf eine bekannte Damen-Falle auf b2, verliert aber gegen 6. Nc3! einen Bauern und jede Entwicklung.","d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5",{"1":{"title":"1... e5?! (Englund-Gambit)","reputation":"Stark fragwürdig / Widerlegt","explanation":"Reiner Blitz-Bluff mit Falle auf b2.","drawbacks":["Nach 6. Nc3! Bb4 7. Rb1 Qa3 8. Nd5! steht Schwarz sofort klar auf Verlust."],"eval":2.3}}],["dutch-leningrad",3,"A87","Holländisch: Leningrader System (1. d4 f5)","Anerkannte Hauptwaffe","Anerkannt • Königsindisch mit ...f5","Schwarz kombiniert ...f5 mit dem Fianchetto ...g6/...Lg7 und bereitet den zentralen Vorstoß ...e5 vor.","d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Nc6",{"1":{"title":"1... f5 (Holländische Verteidigung)","explanation":"Asymmetrischer Kampf um das Schlüsselfeld e4 – kombiniert als Leningrader System mit ...g6 und ...Lg7."}}],["dutch-stonewall",3,"A90","Holländisch: Stonewall-Aufbau (...d5/...e6/...f5)","Anerkannte Sideline","Anerkannt • Felsenfeste Kontrolle über e4","Schwarz errichtet eine unüberwindbare Bauernmauer auf c6-d5-e6-f5 und plant einen Königsangriff über Se4 und Tf6-h6.","d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 b3 Qe7",{"7":{"title":"4... d5 (Holländischer Stonewall)","reputation":"Anerkannte Sideline","explanation":"Felsenfeste Bauernmauer gegen e4, dafür bleibt das Feld e5 dauerhaft in weißer Hand."}}],["dutch-staunton-gambit",3,"A83","Staunton-Gambit gegen Holländisch (2. e4?!)","Fragwürdig / Zweifelhaft","Fragwürdig • Bauernopfer","Weiß opfert e4 gegen 1... f5, doch Schwarz behauptet den Bauern mit 2... fxe4 3. Nc3 Nf6 4. Bg5 Nc6! mühelos.","d4 f5 e4 fxe4 Nc3 Nf6 Bg5 Nc6 d5 Ne5 Qd4 Nf7",{"2":{"title":"2. e4?! (Staunton-Gambit)","reputation":"Fragwürdig / Zweifelhaft","explanation":"Weiß opfert sofort e4 gegen 1... f5.","drawbacks":["Bei korrekter Entwicklung (...Sc6) verpufft der Angriff und Schwarz behält Vorteil."],"eval":-0.25}}],["london-system",3,"D02","Londoner System (3. Lf4)","Anerkannte Hauptwaffe","Solide Pyramide & e5-Kontrolle","Universeller, verlässlicher Aufbau mit c3-d4-e3, Lf4 und starkem Angriffspotenzial auf dem Königsflügel.","d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 e6 Nbd2 Bd6",{"4":{"title":"3. Lf4 (Londoner System)","explanation":"Die solide Pyramide: Weiß baut c3-d4-e3 auf und kontrolliert e5."}}],["jobava-london",3,"D00","Jobava-London (2. Sc3 & 3. Lf4)","Offbeat / Zweischneidig","Offbeat • Blockiert c-Bauern","Aggressiver Aufbau mit Nb5-Drohungen, verzichtet aber auf den stabilisierenden Stützbauern c3.","d4 d5 Nc3 Nf6 Bf4 c5 e3 cxd4 exd4 a6 Nf3 Nc6",{"2":{"title":"2. Sc3 (Jobava-London)","reputation":"Offbeat / Zweischneidig","explanation":"Scharfer Aufbau mit Nb5-Drohungen gegen c7.","drawbacks":["Der Springer blockiert den eigenen c-Bauern – das stützende c2-c3 fällt komplett weg."],"eval":0.0}}],["trompowsky-attack",3,"A45","Trompowsky-Angriff (1. d4 Sf6 2. Lg5)","Anerkannte Sideline","Anerkannt • Umgeht alle Indischen Theorien","Weiß entwickelt sofort Lg5, droht Lxf6 mit Doppelbauern und zwingt Schwarz direkt im 2. Zug zu konkreten Entscheidungen.","d4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 d5 Qb6",{"2":{"title":"2. Lg5 (Trompowsky-Angriff)","explanation":"Umgeht alle Indischen Theorien und erzwingt ab Zug 2 konkretes Rechnen."}}],["colle-system",3,"D05","Colle-System (3. e3 & 4. Ld3)","Anerkannte Sideline","Anerkannt • Ruhiger Aufbau für e3-e4","Solideste Pyramiden-Eröffnung: Weiß entwickelt harmonisch und sprengt im Mittelspiel das Zentrum mit e3-e4.","d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O",{"4":{"title":"3. e3 (Colle-System)","explanation":"Ruhiger, felsenfester Aufbau mit dem Ziel, später mit e3-e4 durchzubrechen."}}],["blackmar-diemer-gambit",3,"D00","Blackmar-Diemer-Gambit (2. e4?! dxe4 3. Sc3)","Fragwürdig / Taktisches Gambit","Fragwürdig • Offene f-Linie für Bauern","Weiß opfert den e4-Bauern und schlägt mit f3 zurück, um blitzschnell anzugreifen – bei genauer Verteidigung bleibt Schwarz einen Bauern vorn.","d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 c6",{"2":{"title":"2. e4?! (Blackmar-Diemer-Gambit)","reputation":"Fragwürdig / Taktisches Gambit","explanation":"Weiß opfert den e4-Bauern für eine offene f-Linie.","drawbacks":["Gegen ruhige Verteidigung (...c6, ...e6) bleibt Schwarz einfach einen Bauern vorn."],"eval":-0.7}}],["english-opening",3,"A28","Englische Eröffnung (Umgekehrtes Sizilianisch)","Anerkannte Hauptwaffe","Flankenkontrolle & Fianchetto","Weiß spielt ein Sizilianisch mit einem vollen Mehrtempo und dominiert die lange Diagonale mit Lg2.","c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6",{"8":{"title":"5. g3 (Englische Eröffnung)","explanation":"Das klassische Fianchetto in der Englischen Eröffnung – Druck auf d5 und c6."}}],["reti-opening",3,"A09","Réti-Eröffnung (1. Sf3 d5 2. c4)","Anerkannte Hauptwaffe","Anerkannt • Hypermoderne Flankenkontrolle","Weiß greift das schwarze Zentrum von der Flanke aus an und setzt Schwarz am Damenflügel mit b4 und Lb2 unter Druck.","Nf3 d5 c4 d4 b4 f6 e3 e5 c5 a5 Qa4+ Bd7",{"2":{"title":"2. c4 (Réti-Eröffnung)","explanation":"Hypermoderne Kontrolle des schwarzen Zentrums von der Flanke."}}],["kings-indian-attack",3,"A07","Königsindischer Angriff / KIA (1. Sf3 & 2. g3)","Anerkannte Hauptwaffe","Anerkannt • Universelles Angriffssystem","Bobby Fischers Lieblingswaffe: Königsindisch mit einem Mehrtempo für Weiß, gefolgt von e4-e5 und Königsangriff.","Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4 Bd6",{"2":{"title":"2. g3 (Königsindischer Angriff / KIA)","explanation":"Universelles weißes Angriffssystem gegen fast jede schwarze Antwort."}}],["birds-opening",3,"A03","Bird-Eröffnung (1. f4 d5)","Offbeat / Flankenspiel","Offbeat • Kontrolle über e5","Weiß kontrolliert sofort e5 und baut mit Sf3, e3, b3 und Lb2 eine langfristige Königsflügel-Initiative auf.","f4 d5 Nf3 Nf6 e3 g6 Be2 Bg7 O-O O-O d3 c5",{"0":{"title":"1. f4 (Bird-Eröffnung)","explanation":"Umgekehrtes Holländisch mit Kontrolle über e5."}}],["froms-gambit",3,"A02","Froms Gambit gegen Bird (1. f4 e5?!)","Zweifelhaft / Taktische Falle","Zweifelhaft • Opfer auf e5","Schwarz nutzt die Schwächung durch 1. f4 sofort mit 1... e5 aus; Weiß kann mit 2. e4! ins Königsgambit wechseln oder den Bauern annehmen.","f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 g3 g4 Nh4 Ne7",{"1":{"title":"1... e5?! (Froms Gambit)","reputation":"Zweifelhaft / Taktische Falle","explanation":"Schwarz opfert sofort e5, um die geschwächte Königsdiagonale e1-h4 anzugreifen.","drawbacks":["Bei genauer Verteidigung oder Zugumstellung mit 2. e4! steht Weiß mindestens ausgeglichen."],"eval":0.35}}],["larsen-opening",3,"A01","Larsen-Eröffnung (1. b3)","Offbeat / Hypermodern","Offbeat • Fianchetto auf b2","Bent Larsens Markenzeichen: Der Läufer auf b2 zielt sofort auf e5 und den schwarzen Königsflügel.","b3 e5 Bb2 Nc6 e3 Nf6 Bb5 Bd6 Na3 O-O",{"0":{"title":"1. b3 (Larsen-Eröffnung)","explanation":"Flankeneröffnung mit Fianchetto auf b2 und Druck gegen e5."}}],["sokolsky-orangutan",3,"A00","Sokolsky / Orang-Utan (1. b4?!)","Fragwürdig / Flankenzug","Fragwürdig • Überlässt Schwarz Zentrum","Weiß greift nach Raum am Damenflügel, doch Schwarz besetzt mit 1... e5 und ...d5 mühelos das Zentrum.","b4 e5 Bb2 Bxb4 Bxe5 Nf6 Nf3 O-O e3 d5",{"0":{"title":"1. b4?! (Sokolsky / Orang-Utan)","reputation":"Fragwürdig / Flankenzug","explanation":"Raumgewinn am Damenflügel auf Kosten des Zentrums.","drawbacks":["Schwarz besetzt das Zentrum sofort mit 1... e5 und ...d5."],"eval":-0.35}}],["grob-attack",3,"A00","Grob-Angriff (1. g4?!)","Stark fragwürdig / Widerlegt","Widerlegt • Königsflügel ruiniert","Der berüchtigte Flankenstoß 1. g4 schwächt den Königsflügel irreversibel – nach 1... d5! 2. Lg2 Lxg4 steht Schwarz bereits klar besser.","g4 d5 Bg2 Bxg4 c4 c6 cxd5 cxd5 Qb3 e6 Qxb7 Nd7",{"0":{"title":"1. g4?! (Grob-Angriff)","reputation":"Stark fragwürdig / Widerlegt","explanation":"Der berüchtigte Flankenstoß im 1. Zug.","drawbacks":["Schwächt den Königsflügel sofort massiv – nach 1... d5! steht Schwarz objektiv bereits klar besser."],"eval":-1.1}}],["unconv-wayward-queen",4,"C20","Früher Damenausflug / Parham-Angriff (2. Dh5?!)","Fragwürdig / Tempoverlust","Logischer Anfängerzug • Wird mit Tempo gejagt","Sieht nach direktem Angriff auf e5 und f7 aus, verliert aber nach 2... Sc6 3. Lc4 g6! 4. Df3 Sf6 wertvolle Entwicklungstempi.","e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bg7 d3 O-O",{"2":{"title":"2. Dh5?! (Früher Damenausflug / Parham-Angriff)","reputation":"Fragwürdig / Tempoverlust","explanation":"Sieht nach direktem Angriff auf e5 und f7 aus, ist aber ein klassischer Eröffnungsfehler.","drawbacks":["2... Sc6! deckt e5 mit Tempo, danach treibt ...g6 die Dame sofort zurück und Schwarz übernimmt die Initiative."],"eval":-0.55}}],["unconv-passive-d3-open",4,"C44","Passives 3. d3?! im Offenen Spiel","Offbeat / Passiv","Sieht solide aus • Sperrt Lf1 ein","Weiß deckt e4 übervorsichtig mit 3. d3, sperrt aber seinen eigenen Königsläufer ein – Schwarz gleicht sofort mit 3... d5! aus.","e4 e5 Nf3 Nc6 d3 Nf6 Be2 d5 exd5 Nxd5 O-O Be7",{"4":{"title":"3. d3?! (Passives Zentrum im Offenen Spiel)","reputation":"Offbeat / Passiv","explanation":"Deckt e4 scheinbar vorsichtig und solide ab.","drawbacks":["Sperrt den eigenen Königsläufer f1 ein und gibt Schwarz freie Hand für den sofortigen Ausgleich mit 3... d5!."],"eval":-0.15}}],["unconv-italian-four-knights-trick",4,"C50","Italienisches Vierspringerspiel (3. Sc3 Sf6 4. Lc4?!)","Fragwürdig / Zentrumsgabel-Trick","Sieht harmonisch aus • 4... Sxe4! sprengt Zentrum","Scheinbar natürliche Entwicklung aller Figuren, erlaubt Schwarz aber sofort 4... Nxe4! 5. Nxe4 d5! mit starkem Zentrum.","e4 e5 Nf3 Nc6 Nc3 Nf6 Bc4 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4",{"6":{"title":"4. Lc4?! (Zentrumsgabel-Trick nach Sxe4)","reputation":"Fragwürdig / Zentrumsgabel","explanation":"Sieht nach harmonischer Entwicklung aus, übersieht aber einen berühmten Taktik-Standard.","drawbacks":["Schwarz sprengt das Zentrum sofort mit 4... Nxe4! 5. Nxe4 d5! und gewinnt Raum sowie Läuferpaar."],"eval":-0.45}}],["unconv-ruy-cordel-bc5",4,"C64","Spanisch: Frühes 3... Lc5?! (Cordel-Verteidigung)","Fragwürdig / Tempoverlust","Logischer Läuferzug • Erlaubt c3 + d4!","Schwarz entwickelt den Läufer aktiv nach c5, doch Weiß errichtet mit 4. c3! und 5. d4! ein starkes Zentrum mit Tempo gegen Lc5.","e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6 O-O O-O d4 Bb6",{"5":{"title":"3... Lc5?! (Spanisch: Cordel-Verteidigung)","reputation":"Fragwürdig / Tempoverlust","explanation":"Schwarz entwickelt den Läufer aktiv auf c5 statt 3... a6 oder 3... Sf6.","drawbacks":["Erlaubt Weiß ein ideales Bauernzentrum mit 4. c3! und 5. d4! mit Tempo gegen Lc5."],"eval":0.65}}],["unconv-delayed-bowdler",4,"B50","Verzögerter Bowdler gegen Sizilianisch (3. Lc4?!)","Fragwürdig / Tempoverlust","Häufiger Online-Zug • Prallt an ...e6 ab","Nach 1. e4 c5 2. Sf3 d6 zieht Weiß 3. Lc4 statt 3. d4 – Schwarz spielt ...Sf6 und ...e6 und gewinnt sofort Zeit gegen den Läufer.","e4 c5 Nf3 d6 Bc4 Nf6 Nc3 e6 O-O Be7 d4 cxd4 Nxd4",{"4":{"title":"3. Lc4?! (Verzögerter Bowdler)","reputation":"Fragwürdig / Tempoverlust","explanation":"Häufiger Online-Zug: Weiß entwickelt den Läufer gegen f7 statt 3. d4 zu spielen.","drawbacks":["Nach 3... Sf6 und ...e6 prallt Lc4 wirkungslos an den schwarzen Bauern ab."],"eval":-0.25}}],["unconv-sicilian-early-d3",4,"B20","Sizilianisch: Frühes 2. d3?! ohne Sc3","Offbeat / Passiv","Vorsichtiger Zug • Überlässt Schwarz Raum","Weiß will einfach e4 decken und ruhig entwickeln, gibt Schwarz aber freie Hand für ...Sc6, ...g6, ...Lg7 und ...d5.","e4 c5 d3 Nc6 Nf3 g6 g3 Bg7 Bg2 e6 O-O Nge7",{"2":{"title":"2. d3?! (Vorsichtiges Sizilianisch ohne Sc3)","reputation":"Offbeat / Passiv","explanation":"Weiß will einfach e4 decken und ruhig entwickeln.","drawbacks":["Übt keinerlei Druck auf d5 oder c5 aus – Schwarz gleicht bequem aus."],"eval":-0.1}}],["unconv-french-nc3-d4",4,"C00","Französisch: 2. Sf3 d5 3. Sc3?! (Erlaubt 3... d4!)","Fragwürdig / Raumverlust","Logische Deckung • Springer wird vertrieben","Weiß deckt e4 mit 3. Sc3 statt e5/exd5 zu spielen – Schwarz stößt sofort 3... d4! vor und gewinnt Raum mit Tempo.","e4 e6 Nf3 d5 Nc3 d4 Ne2 c5 Ng3 Nc6 Bc4 Nf6",{"4":{"title":"3. Sc3?! (Erlaubt 3... d4!)","reputation":"Fragwürdig / Raumverlust","explanation":"Logisch aussehende Deckung von e4 nach 2. Sf3 d5.","drawbacks":["Schwarz stößt sofort 3... d4! vor, gewinnt wertvollen Raum und zwingt den Springer zum Rückzug."],"eval":-0.55}}],["unconv-early-london-bf4",4,"D00","Sofortiges 2. Lf4?! vor 2. Sf3 im Damenbauernspiel","Offbeat / Empfindliches b2","Sieht wie London aus • 2... c5! 3. e3 Db6!","Zieht Weiß 2. Lf4 bevor Sf3 steht, greift Schwarz sofort mit 2... c5! und 3... Db6! den ungedeckten Bauern auf b2 an.","d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5",{"2":{"title":"2. Lf4?! (Frühes London vor Sf3)","reputation":"Offbeat / Empfindliches b2","explanation":"Sieht aus wie das normale Londoner System.","drawbacks":["Ohne Sf3 kann Schwarz sofort mit 2... c5! und ...Db6! Druck auf den ungeschützten Bauern b2 machen."],"eval":-0.15}}],["unconv-queens-pawn-nc3",4,"D00","Symmetrisches 2. Sc3?! im Damenbauernspiel","Fragwürdig / Blockiert c-Bauern","Natürlicher Springerzug • Verhindert c2-c4","Der Springer auf c3 blockiert den wichtigen c2-Bauern – Schwarz baut mit ...Sf6, ...c6 und ...Lf5 ein müheloses Zentrum auf.","d4 d5 Nc3 Nf6 Bf4 c6 e3 Bf5 Nf3 e6 Bd3 Bxd3",{"2":{"title":"2. Sc3?! im Damenbauernspiel","reputation":"Fragwürdig / Blockiert c-Bauern","explanation":"Natürlicher Springerzug ins Zentrum.","drawbacks":["Blockiert den eigenen c2-Bauern – das fundamentale c2-c4 / c2-c3 fällt komplett weg."],"eval":-0.25}}],["unconv-veresov-2nc3",4,"D01","Indisch: 1. d4 Sf6 2. Sc3?! (Veresov-Versuch)","Offbeat / Blockiert c-Bauern","Zielt auf e4 • Schwarz verhindert mit 2... d5!","Weiß will 3. e4 erzwingen, doch Schwarz stoppt den Plan sofort mit 2... d5! und nutzt den blockierten c2-Bauern aus.","d4 Nf6 Nc3 d5 Bg5 Bf5 f3 c5 e4 dxe4 d5 exf3",{"2":{"title":"2. Sc3?! (Veresov-Versuch)","reputation":"Offbeat / Blockiert c-Bauern","explanation":"Weiß zielt auf ein schnelles 3. e4.","drawbacks":["2... d5! stoppt den Plan sofort und nutzt den fehlenden c-Bauern-Druck aus."],"eval":-0.2}}],["unconv-early-bg4-philidor",4,"C41","Frühe Fesselung 3... Lg4?! (Legal-Matt-Falle)","Fragwürdig / Taktische Falle","Vorsicht: 6. Sxe5? nur gegen 6... Lxd1??","Das Seekadetten-Matt (Legal-Matt) funktioniert gegen 6... Lxd1?? (7. Lxf7+ Ke7 8. Sd5#). Achtung: Auf 6. Sxe5? wäre 6... Sxe5! stärker.","e4 e5 Nf3 d6 Bc4 Bg4 Nc3 Nc6 h3 Bh5 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#",{"5":{"title":"3... Lg4?! (Seekadetten-Matt-Falle)","reputation":"Fragwürdig / Taktische Falle","explanation":"Sieht nach einer unangenehmen Fesselung gegen den Springer f3 aus.","drawbacks":["Führt nach 4. Sc3 Sc6 5. h3 Lh5 gegen das gierige 6... Lxd1?? direkt ins Legal-Matt (7. Lxf7+ Ke7 8. Sd5#). Hinweis: Auf 6. Sxe5? hätte Schwarz 6... Sxe5!"],"eval":0.35}}],["unconv-english-defense-b6",4,"A40","Englische Verteidigung (1. d4 e6 2. c4 b6?!)","Offbeat / Zentrumsverlust","Hypermodernes Fianchetto • Weiß baut d4+e4","Schwarz fianchettiert sofort nach b7, erlaubt Weiß aber mit 3. e4! und 4. Ld3 ein mächtiges Bauernzentrum.","d4 e6 c4 b6 e4 Bb7 Bd3 Nc6 Nf3 Nb4 Be2 Bxe4",{"3":{"title":"2... b6?! (Englische Verteidigung)","reputation":"Offbeat / Zentrumsverlust","explanation":"Hypermodernes Fianchetto nach 1. d4 e6 2. c4.","drawbacks":["Überlässt Weiß mit 3. e4 und 4. Ld3 kampflos die volle Zentrumsdominanz."],"eval":0.65}}],["unconv-bishops-opening-passive-d3",4,"C24","Läufereröffnung mit passivem 3. d3?!","Offbeat / Passiv","Vorsichtiger Aufbau • Schwarz übernimmt Zentrum","Nach 1. e4 e5 2. Lc4 Sf6 spielt Weiß 3. d3 statt 3. d4 – Schwarz bereitet mit ...c6 sofort ...d5! vor.","e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 exd5 cxd5 Bb3 Nc6",{"4":{"title":"3. d3?! in der Läufereröffnung","reputation":"Offbeat / Passiv","explanation":"Scheinbar ruhiger Aufbau, um e4 abzusichern.","drawbacks":["Gibt Schwarz sofort die Gelegenheit, das Zentrum mit ...c6 und ...d5! an sich zu reißen."],"eval":-0.25}}],["unconv-sicilian-closed-nc3-nc6-nc3",4,"B23","Sizilianisch: 2. Sf3 Sc6 3. Sc3?! (Verzicht auf d4)","Offbeat / Harmlos","Natürliche Entwicklung • Schwarz gleicht sofort aus","Ohne 3. d4 oder 3. Lb5 kann Schwarz bequem ...g6, ...Lg7 und ...e6/...Sge7 spielen, ohne dass Weiß Druck aufbaut.","e4 c5 Nf3 Nc6 Nc3 g6 Bb5 Bg7 O-O e5 d3 Nge7",{"4":{"title":"3. Sc3?! gegen 2... Sc6 (ohne d4)","reputation":"Offbeat / Harmlos","explanation":"Natürliche Entwicklung beider Springer nach 1. e4 c5.","drawbacks":["Verzichtet sowohl auf das scharfe 3. d4 als auch auf 3. Lb5 – Schwarz gleicht bequem aus."],"eval":0.0}}],["sicilian-alapin-d5",0,"B22","Sizilianisch: Alapin 2. c3 d5","Anerkannte Hauptwaffe","Anti-Sizilianisch • Sofortige Zentrumsöffnung","Schwarz kontert 2. c3 direkt mit 2... d5! – Weiß gewinnt nach 3. exd5 Dxd5 4. d4 Entwicklungsvorsprung gegen die Dame.","e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O",{"3":{"title":"2... d5 (Alapin Klassisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Die prinzipiellste Alternative zu 2... Sf6: Schwarz verhindert ein ungestörtes d4-Zentrum und übernimmt aktive Figurenkontrolle.","drawbacks":["Die schwarze Dame wird früh im Zentrum exponiert und bietet Weiß Entwicklungs-Tempi."]}}],["sicilian-closed-spassky",0,"B25","Geschlossenes Sizilianisch: Spassky-Angriff (6. f4 Sf6)","Anerkannte Hauptwaffe","Königsangriff • f4-f5 Sturm","Spasskys WM-Waffe: Nach 6. f4 Sf6 7. Sf3 0-0 8. 0-0 Tb8 9. h3 bremst Weiß ...b5-b4 ab und greift am Königsflügel an.","e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 Nf6 Nf3 O-O O-O Rb8 h3",{"10":{"title":"6. f4 (Spassky-Aufbau im Geschlossenen Sizilianisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß erobert Raum am Königsflügel und bereitet langfristig f4-f5 sowie einen Mattangriff gegen g7 vor.","drawbacks":["Wenn Schwarz rechtzeitig ...b5-b4 am Damenflügel durchsetzt, gerät der weiße Damenflügel unter Druck."]}}],["sicilian-sveshnikov-nd5",0,"B33","Sveshnikov: Hauptvariante (9. Sd5 Le7)","Anerkannte Hauptwaffe","WM-Theorie • Läuferpaar & ...f5-Hebel","Nach 9. Sd5 Le7 10. Lxf6 Lxf6 11. c3 behauptet Weiß die Kontrolle über d5, während Schwarz das Läuferpaar und ...f5 nutzt.","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3",{"16":{"title":"9. Sd5 (Sveshnikov Hauptvariante)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß besetzt das ideale Blockadefeld d5 und tauscht auf f6, um langfristig den Springer auf c2-e3-d5 zu verankern.","drawbacks":["Schwarz gewinnt das Läuferpaar und starken dynamischen Gegendruck durch ...f7-f5."]}}],["sicilian-sveshnikov-gxf6",0,"B33","Sveshnikov: Scharfe 9. Lxf6 gxf6-Struktur","Anerkannte Hauptwaffe","Kompromisslos • Offene g-Linie & ...f5","Mit 9. Lxf6 zerstört Weiß die schwarze Königsflügel-Struktur, doch 9... gxf6! öffnet die g-Linie und entfesselt sofort ...f5!.","e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5",{"17":{"title":"9... gxf6! (Sveshnikov Doppelbauer & ...f5)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz nimmt bewusst Doppelbauern auf f6/f7 in Kauf, um die Diagonale h6-c1 und die g-Linie für den Gegenschlag ...f5 zu öffnen.","drawbacks":["Die schwarzen Felder um den eigenen König erfordern aktive Verteidigung."]}}],["sicilian-taimanov-bastrikov",0,"B48","Taimanov: Bastrikov-Variante (6. Le3 a6 7. Dd2 Sf6 8. 0-0-0 Lb4)","Anerkannte Hauptwaffe","Scharf • Gegenangriff gegen c3 & e4","Gegen den Englischen Angriff im Taimanov kontert Schwarz aktiv mit ...Lb4 und Druck gegen den gefesselten Springer c3.","e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4 f3 Ne5",{"15":{"title":"8... Lb4! (Aktiver Taimanov-Gegenstoß)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz fesselt sofort Sc3, bedroht e4 und bereitet ...Se5/...d5 gegen den lang rochierten weißen König vor.","drawbacks":["Weiß kann mit f3, g4 und h4 einen direkten Sturm auf dem Königsflügel starten."]}}],["sicilian-kan-maroczy",0,"B42","Kan-Sizilianisch gegen Maróczy (5. c4)","Anerkannte Hauptwaffe","Strukturkampf • Gegenstoß ...Lb4!","Errichtet Weiß im Kan die Maróczy-Zange mit 5. c4, kontert Schwarz sofort mit 5... Sf6 6. Sc3 Lb4! gegen das weiße Zentrum.","e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Bb4 Bd3 Nc6 Nc2 Bxc3+",{"8":{"title":"5. c4 (Maróczy-Aufbau gegen Kan)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß kontrolliert d5 dauerhaft mit c4 und e4; Schwarz verhindert passive Einschnürung durch den aktiven Läuferzug ...Lb4!.","drawbacks":["Nach ...Lb4 ist e4 sofort angegriffen, was Weiß zu genauen Zugfolgen zwingt."]}}],["scotch-mieses",2,"C45","Schottische Partie: Mieses-Variante (4... Sf6 5. Sxc6 bxc6 6. e5)","Anerkannte Hauptwaffe","Kasparovs WM-Waffe • Scharfer Raumgewinn","Weiß tauscht auf c6, vertreibt Sf6 mit 6. e5 De7 7. De2 Sd5 8. c4 und schnürt das schwarze Zentrum ein.","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3",{"8":{"title":"5. Sxc6 (Mieses-Variante)","reputation":"Anerkannte Hauptwaffe","explanation":"Kasparovs legendäre Wiederentdeckung: Weiß erzeugt eine asymmetrische Struktur und jagt den schwarzen Springer mit e5 und c4.","drawbacks":["Schwarz bekommt offene Linien für seine Läufer und aktives Figurenspiel mit ...La6 und ...0-0-0."]}}],["scotch-steinitz",2,"C45","Schottische Partie: Steinitz-Variante (4... Dh4)","Anerkannte scharfe Sideline","Scharf • Angriff auf e4 & c7","Schwarz greift sofort e4 mit 4... Dh4 an; Weiß kontert mit 5. Sc3 Lb4 6. Le2! Dxe4 7. Sb5 und starkem Angriff.","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3",{"7":{"title":"4... Dh4 (Steinitz-Variante)","reputation":"Anerkannte scharfe Sideline","explanation":"Steinitz' provokanter Damenzug greift e4 sofort an, erlaubt Weiß aber nach 5. Sc3 Lb4 6. Le2! gefährliches Figurenspiel.","drawbacks":["Die schwarze Dame steht exponiert und der Punkt c7 wird nach 7. Sb5 sofort zum Problem."]}}],["vienna-gambit",2,"C29","Wiener Gambit (2. Sc3 Sf6 3. f4 d5)","Anerkannte Hauptwaffe","Scharfes Club-Repertoire • 4. fxe5","Ein verbessertes Königsgambit: Nimmt Schwarz auf f4, folgt 4. e5! – nur der zentrale Gegenstoß 3... d5! hält Schwarz im Spiel.","e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3",{"4":{"title":"3. f4! (Wiener Gambit)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß greift e5 von der Flanke an. Im Gegensatz zum Königsgambit ist ...Dh4+ nicht tödlich und 3... exf4?! verliert nach 4. e5! sofort Raum.","drawbacks":["Nach dem korrekten Gegenstoß 3... d5! 4. fxe5 Sxe4 entsteht ein zweischneidiger Kampf."]}}],["vienna-max-lange",2,"C25","Wiener Partie: Kopierte Variante (2. Sc3 Sc6 3. Lc4 Lc5 4. Dg4)","Anerkannte scharfe Sideline","Taktische Waffe • Sofortdruck auf g7","Kopiert Schwarz mit 2... Sc6 und 3... Lc5, stößt Weiß sofort mit 4. Dg4! gegen das ungeschützte Feld g7 vor.","e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1",{"6":{"title":"4. Dg4! (Druck auf g7 im Wiener)","reputation":"Anerkannte scharfe Sideline","explanation":"Nutzt aus, dass der Läufer c5 das Feld g7 ungedeckt lässt und zwingt Schwarz zu genauer Verteidigung gegen Dxg7 und Sd5.","drawbacks":["Nach 4... Df6 5. Sd5 Dxf2+ 6. Kd1 entstehen extrem scharfe taktische Verwicklungen."]}}],["kings-gambit-modern-d5",2,"C36","Königsgambit: Modernes Gegenspiel (2. f4 exf4 3. Sf3 d5!)","Anerkannte Hauptwaffe","Beste Schwarz-Antwort • Sofortiger Gegenstoß","Statt gierig mit ...g5 den Bauern zu klammern, gibt Schwarz den Bauern mit 3... d5! zurück und übernimmt die Initiative.","e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 bxc6",{"5":{"title":"3... d5! (Moderne Widerlegung des Königsgambits)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz öffnet sofort das Zentrum gegen den geschwächten weißen Königsflügel und entwickelt alle Figuren blitzschnell.","drawbacks":["Schwarz gibt den Mehrbauern freiwillig zurück, erhält dafür aber überlegene Figurenharmonie."]}}],["bishops-opening-berlin",2,"C24","Läufereröffnung: Berliner Verteidigung (2. Lc4 Sf6)","Anerkannte Sideline","Flexibel • Greift sofort e4 an","Weiß entwickelt erst Lc4 statt Sf3, um Petrow zu umgehen; Schwarz antwortet sofort aktiv mit 2... Sf6!.","e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 O-O O-O",{"2":{"title":"2. Lc4 (Läufereröffnung)","reputation":"Anerkannte Sideline","explanation":"Weiß hält sich den f2-f4-Hebel offen und umgeht die Russische Verteidigung. Mit 2... Sf6 greift Schwarz direkt e4 an.","drawbacks":["Gegen 3. d3 bereitet Schwarz mit ...c6 sofort den starken Gegenstoß ...d5! vor."]}}],["petrov-steinitz",2,"C43","Petrow: Steinitz-Angriff (3. d4 Sxe4 4. Ld3 d5)","Anerkannte Hauptwaffe","Scharfe Alternative zu 3. Sxe5","Weiß öffnet sofort mit 3. d4 das Zentrum; Schwarz behauptet sich nach 3... Sxe4 4. Ld3 d5 5. Sxe5 Sd7 souverän.","e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7",{"4":{"title":"3. d4 (Steinitz-Angriff gegen Petrow)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß verzichtet auf 3. Sxe5 und strebt offene Linien sowie aktives Läuferspiel an.","drawbacks":["Mit 4... d5 und 5... Sd7 neutralisiert Schwarz den weißen Druck sehr zuverlässig."]}}],["petrov-nimzowitsch",2,"C42","Petrow: Nimzowitsch-Angriff (5. Sc3 Sxc3 6. dxc3)","Anerkannte Hauptwaffe","Moderne Waffe • Lange Rochade","Weiß tauscht die Springer, öffnet die d-Linie mit 6. dxc3 und plant Le3, Dd2 und 0-0-0 für direkten Königsangriff.","e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2",{"8":{"title":"5. Sc3 (Nimzowitsch-Angriff im Petrow)","reputation":"Anerkannte Hauptwaffe","explanation":"Die modernste Methode, um gegen das solide Petrow auf Gewinn zu spielen: schnelle Entwicklung und entgegengesetzte Rochaden.","drawbacks":["Weiß nimmt Doppelbauern auf der c-Linie in Kauf, was im Endspiel für Schwarz günstig sein kann."]}}],["petrov-cochrane",2,"C42","Petrow: Cochrane-Gambit (4. Sxf7?! Kxf7)","Zweifelhaft / Riskant","Wildes Figurenopfer • 5... c5! kontert","Weiß opfert im 4. Zug den ganzen Springer auf f7 für zwei Bauern und Königsangriff – Schwarz widerlegt mit 5... c5!.","e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 cxd4 Qxd4",{"6":{"title":"4. Sxf7?! (Cochrane-Gambit)","reputation":"Zweifelhaft / Riskant","explanation":"Spektakuläres, aber objektiv riskantes Springeropfer, das den schwarzen König in die Mitte lockt.","drawbacks":["Nach 4... Kxf7 5. d4 c5! sprengt Schwarz das Zentrum auf und bleibt mit der Mehrfigur klar besser."],"eval":-0.8}}],["scandinavian-qd6",2,"B01","Skandinavisch: Gubinsky-Melts (3... Dd6)","Anerkannte Sideline","Moderne Alternative zu 3... Da5","Die Dame zieht nach d6 statt a5, hält e5 unter Kontrolle und bereitet ...a6, ...Sf6 und schnelle lange Rochade vor.","e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 Bg4",{"5":{"title":"3... Dd6 (Skandinavisch Gubinsky-Melts)","reputation":"Anerkannte Sideline","explanation":"Von Großmeistern wie Tiviakov beliebt gemacht: Vermeidet Angriffe gegen Da5 (wie Ld2/Sb5) und unterstützt ...e5.","drawbacks":["Die Dame auf d6 kann durch Sf3-e5 oder Lf4 erneut mit Tempo angegriffen werden."]}}],["pirc-classical",2,"B08","Pirc-Verteidigung: Klassisches System (4. Sf3 Lg7 5. Le2)","Anerkannte Hauptwaffe","Solide Kontrolle • 0-0 & Gegenstoß ...e5","Ruhiger, positioneller Aufbau von Weiß ohne das scharfe f4 – Schwarz kontert flexibel mit ...Lg4, ...Sc6 und ...e5.","e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6",{"6":{"title":"4. Sf3 (Klassisches Pirc)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß entwickelt harmonisch, sichert seinen König mit 0-0 und behält dauerhaften Raumvorteil im Zentrum.","drawbacks":["Ohne f4 hat Schwarz reichlich Zeit für ein bequemes Gegenspiel mit ...Lg4, ...Sc6 und ...e5."]}}],["pirc-150-attack",2,"B07","Pirc-Verteidigung: 150-Angriff (4. Le3 Lg7 5. Dd2 c6 6. f3 b5)","Anerkannte Hauptwaffe","Englischer-Angriff-Stil • 0-0-0 & Lh6","Weiß baut Le3, Dd2, f3 und 0-0-0 auf, um den Fianchetto-Läufer auf g7 abzutauschen; Schwarz stürmt sofort mit ...b5!","e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 O-O-O Nbd7",{"6":{"title":"4. Le3 (150-Angriff gegen Pirc)","reputation":"Anerkannte Hauptwaffe","explanation":"Einfacher, brandgefährlicher Plan: Dd2, Lh6, 0-0-0 und h4-h5 direkt gegen den schwarzen König.","drawbacks":["Weil Schwarz noch nicht kurz rochiert hat, startet ...c6 und ...b5 sofort einen rasenden Gegenangriff."]}}],["english-symmetrical",3,"A34","Englische Eröffnung: Symmetrische Variante (1. c4 c5)","Anerkannte Hauptwaffe","Anerkannt • Zentraler Hebel d2-d4!","Beide Seiten fianchettieren auf der langen Diagonale, bevor Weiß die Symmetrie mit d2-d4 dynamisch sprengt.","c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4",{"1":{"title":"1... c5 (Symmetrisches Englisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz kopiert die Flankenkontrolle von d5/d4 und strebt nach harmonischem Ausgleich im Zentrum.","drawbacks":["Weiß behält das Anzugsrecht und kann die Symmetrie als Erster mit d2-d4 aufbrechen."]}}],["english-botvinnik",3,"A26","Englisch: Botwinnik-System (c4, d3, e4 & Lg2)","Anerkannte Hauptwaffe","Weltmeister-System • Kontrolle über d5","Das ikonische Bauern-Dreieck c4-d3-e4 sichert Weiß die ewige Kontrolle über das zentrale Vorpostenfeld d5.","c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 e4 Nf6 Nge2",{"10":{"title":"6. e4 (Botwinnik-System)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß fixiert die weißen Felder im Zentrum, entwickelt den Springer über e2 und bereitet f2-f4 vor.","drawbacks":["Das Feld d4 bleibt als Gegenleistung schwach und kann von schwarzen Springern genutzt werden."]}}],["english-mikenas",3,"A18","Englisch: Mikenas-Angriff (1. c4 Sf6 2. Sc3 e6 3. e4)","Anerkannte scharfe Sideline","Scharf • Sofortiges e4-e5","Weiß verzichtet auf d4 und stößt schon im 3. Zug e4 vor – nach 3... d5 4. e5 d4 entstehen hochkomplexe Stellungen.","c4 Nf6 Nc3 e6 e4 d5 e5 d4 exf6 dxc3 bxc3 Qxf6 d4",{"4":{"title":"3. e4! (Mikenas-Carls-Angriff)","reputation":"Anerkannte scharfe Sideline","explanation":"Überraschende Waffe gegen 1... Sf6 2... e6: Weiß erobert sofort das Zentrum und umgeht alle ruhigen Nimzo-Strukturen.","drawbacks":["Nach 3... d5 4. e5 d4 5. exf6 dxc3 verliert Weiß an Bauernstruktur, gewinnt aber Tempo und Raum."]}}],["catalan-closed",3,"E06","Katalanisch: Geschlossene Variante (4... Le7)","Anerkannte Hauptwaffe","Positioneller Dauer-Druck","Schwarz verzichtet auf ...dxc4 und hält d5 fest; Weiß drückt langfristig mit c4, Lg2, Dc2 und Sbd2 auf den Damenflügel.","d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2",{"7":{"title":"4... Le7 (Geschlossenes Katalanisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Die solideste Antwort auf Katalanisch: Schwarz rochiert zügig und stützt d5 mit ...c6.","drawbacks":["Der Läufer auf c8 bleibt lange passiv und Weiß diktiert risikolos das Tempo."]}}],["catalan-bb4",3,"E01","Katalanisch: Schachvariante (4... Lb4+ 5. Ld2)","Anerkannte Hauptwaffe","Aktiv • Befragung der weißen Figuren","Schwarz schaltet 4... Lb4+ ein, um die weiße Figurenkoordination zu stören, zieht aber nach 5. Ld2 meist nach e7 zurück.","d4 Nf6 c4 e6 g3 d5 Bg2 Bb4+ Bd2 Be7 Nf3 O-O O-O",{"7":{"title":"4... Lb4+ (Katalanische Schachvariante)","reputation":"Anerkannte Hauptwaffe","explanation":"Zwingt den weißen Damenläufer nach d2, wo er dem Springer b1 vorübergehend das Feld d2 nimmt.","drawbacks":["Mit 5. Ld2 Le7 6. Sf3 behält Weiß trotzdem harmonische Entwicklung und den starken Läufer g2."]}}],["trompowsky-e6",3,"A45","Trompowsky: Klassisch 2... e6 3. e4 h6 4. Lxf6","Anerkannte Hauptwaffe","Solide Struktur • Zentrum d4+e4","Weiß baut ein starkes Bauernzentrum mit e4+d4 auf und gibt dafür nach 3... h6 das Läuferpaar auf f6 ab.","d4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3 d6 Qd2",{"3":{"title":"2... e6 (Solide Antwort auf Trompowsky)","reputation":"Anerkannte Hauptwaffe","explanation":"Vermeidet die scharfen 2... Se4-Komplikationen und sichert Schwarz nach 3. e4 h6 4. Lxf6 Dxf6 das Läuferpaar.","drawbacks":["Weiß übernimmt Raum im Zentrum und schnelle Entwicklung für 0-0-0."]}}],["trompowsky-c5",3,"A45","Trompowsky: Scharfes Bauernopfer (2... c5 3. d5 Db6)","Anerkannte scharfe Sideline","Dynamisches Gambit • Angriff gegen Db2","Auf 2... c5 3. d5 Db6 opfert Weiß den b2-Bauern mit 4. Sc3! Dxb2 5. Ld2 für gewaltigen Entwicklungsvorsprung.","d4 Nf6 Bg5 c5 d5 Qb6 Nc3 Qxb2 Bd2 Qb6 e4",{"3":{"title":"2... c5 (Gegenstoß gegen Trompowsky)","reputation":"Anerkannte scharfe Sideline","explanation":"Nutzt die Abwesenheit des Läufers von c1 aus, um sofort Druck auf b2 auszuüben.","drawbacks":["Nach 4. Sc3! Dxb2 5. Ld2 gerät die schwarze Dame in akute Fanggefahr."]}}],["kia-vs-sicilian",3,"A07","KIA gegen Sizilianisch (1. Sf3 c5 2. g3 Sc6 3. Lg2)","Anerkannte Hauptwaffe","Universeller Aufbau • d3 + e4","Weiß umgeht sämtliche offenen Sizilianisch-Bücher und baut mit g3, Lg2, 0-0, d3 und e4 einen mächtigen Königsangriff auf.","Nf3 c5 g3 Nc6 Bg2 g6 O-O Bg7 d3 d6 e4 Nf6 Re1",{"4":{"title":"3. Lg2 (KIA gegen Sizilianisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Verwandelt das Sizilianische in ein für Weiß extrem angenehmes geschlossenes System mit klarem Angriffsplan.","drawbacks":["Schwarz hat seinerseits freien Raum am Damenflügel mit ...Tb8 und ...b5."]}}],["kia-vs-french",3,"A07","KIA gegen Französisch (1. Sf3 e6 2. g3 d5 3. Lg2)","Anerkannte Hauptwaffe","Fischers Lieblingsstruktur • e4-e5","Einer der gefährlichsten Pläne im KIA: Mit e4-e5, Te1, Sf1-h2-g4 entsteht ein direkter Mattangriff gegen die schwarze kurze Rochade.","Nf3 e6 g3 d5 Bg2 Nf6 O-O Be7 d3 O-O Nbd2 c5 e4",{"12":{"title":"7. e4! (KIA-Durchbruch gegen Französisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Bereitet e4-e5 vor, sperrt den schwarzen Damenläufer dauerhaft ein und leitet den Königsangriff ein.","drawbacks":["Wenn Schwarz rechtzeitig mit ...b5 und ...c4 am Damenflügel durchbricht, entsteht ein scharfes Wettrennen."]}}],["nimzo-indian-classical",3,"E32","Nimzo-Indisch: Klassische Variante (4. Dc2)","Anerkannte Hauptwaffe","Verhindert Doppelbauern • Läuferpaar","Capablancas Zug 4. Dc2 schützt c3 mit der Dame; Schwarz antwortet flexibel mit 4... 0-0 5. a3 Lxc3+ 6. Dxc3 b6!.","d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7",{"6":{"title":"4. Dc2 (Klassisches Nimzo-Indisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Weiß sichert sich das Läuferpaar ohne die eigene Bauernstruktur auf der c-Linie zu beschädigen.","drawbacks":["Der frühe Damenzug kostet ein Entwicklungstempo, das Schwarz für schnelles ...b6/...Lb7 nutzt."]}}],["nimzo-indian-saemisch",3,"E29","Nimzo-Indisch: Sämisch-Variante (4. a3 Lxc3+ 5. bxc3)","Anerkannte scharfe Sideline","Asymmetrisch • Zentrumssturm vs. c4-Blockade","Weiß fordert das Läuferpaar sofort heraus und will mit f3 + e4 das Zentrum überrennen; Schwarz blockiert den schwachen c4-Bauern.","d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6 Bd3 O-O",{"6":{"title":"4. a3 (Sämisch-Variante)","reputation":"Anerkannte scharfe Sideline","explanation":"Kompromissloser Kampf: Weiß gewinnt das Läuferpaar und ein starkes Zentrum, akzeptiert dafür aber den statischen Doppelbauern c3/c4.","drawbacks":["Der Doppelbauer auf c4 kann durch ...b6, ...La6 und ...Sa5 unter dauerhaften Belagerungsdruck geraten."]}}],["slav-exchange",3,"D13","Slawisch: Abtauschvariante (3. cxd5 cxd5)","Anerkannte Hauptwaffe","Symmetrisch • Offene c-Linie","Weiß löst die Spannung sofort auf und spielt auf ruhige Entwicklung mit Lf4 und Tc1; Schwarz kopiert sicher mit ...Lf5.","d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5",{"4":{"title":"3. cxd5 (Abtausch-Slawisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Führt zu einer klaren, symmetrischen Struktur mit offener c-Linie ohne theoretische Fallstricke.","drawbacks":["Gibt Schwarz einen sehr einfachen Weg zu völligem Ausgleich über ...Sc6, ...Sf6 und ...Lf5."]}}],["qgd-exchange",3,"D35","QGD: Abtauschvariante (4. cxd5 exd5 5. Lg5)","Anerkannte Hauptwaffe","Karlsbader Struktur • Minoritätsangriff","Der strategische Klassiker: Weiß plant b2-b4-b5 am Damenflügel (Minoritätsangriff) oder f3+e4 im Zentrum.","d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Bf5 Qf3 Bg6",{"6":{"title":"4. cxd5 (QGD Abtauschvariante)","reputation":"Anerkannte Hauptwaffe","explanation":"Erzeugt die berühmte Karlsbader Bauernstruktur mit klaren Plänen für beide Seiten.","drawbacks":["Der Abtausch öffnet die Diagonale c8-h3, sodass Schwarz seinen Damenläufer frei nach f5 entwickeln kann."]}}],["qgd-ragozin",3,"D38","QGD: Ragozin-Verteidigung (4. Sf3 Lb4)","Anerkannte Hauptwaffe","Modernes Spitzen-Schach • Aktive Fesselung","Eine der beliebtesten Waffen der Weltelite: Schwarz kombiniert das solide QGD mit der aktiven Nimzo-Fesselung ...Lb4!","d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Bg5 h6 Bh4 dxc4",{"7":{"title":"4... Lb4! (Ragozin-Verteidigung)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz bekämpft das Zentrum aktiv mit Figuren und bereitet ...dxc4 oder ...c5 vor.","drawbacks":["Nach 5. Lg5 h6 6. Lh4 dxc4 entstehen scharfe, konkrete Stellungen mit geringem Fehlerspielraum."]}}],["grunfeld-russian",3,"D97","Grünfeld-Indisch: Russisches System (4. Sf3 Lg7 5. Db3)","Anerkannte Hauptwaffe","Druck auf d5 & b7 • Vermeidet Sxc3","Weiß deckt d4 mit Sf3 und greift mit 5. Db3 sofort d5 und b7 an – Schwarz antwortet aktiv mit 5... dxc4 6. Dxc4 0-0 7. e4 Lg4.","d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Bg4",{"8":{"title":"5. Db3 (Russisches System im Grünfeld)","reputation":"Anerkannte Hauptwaffe","explanation":"Zwingt Schwarz zur sofortigen Klärung auf c4, worauf Weiß ein starkes Zentrum e4+d4 ohne Doppelbauern aufbaut.","drawbacks":["Die weiße Dame auf c4 bietet Schwarz mit ...Le6, ...Sfd7/...Sb6 und ...Sc6 hervorragende Angriffspunkte."]}}],["grunfeld-fianchetto",3,"D78","Grünfeld-Indisch: Fianchetto-Variante (3. g3 Lg7 4. Lg2 d5)","Anerkannte Hauptwaffe","Positionell • Kampf um die lange Diagonale","Weiß verzichtet auf ein frühes e4 und setzt seinen eigenen Fianchetto-Läufer auf g2 dem schwarzen Drachen-Läufer entgegen.","d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 cxd5 Nxd5 Nf3 O-O O-O",{"7":{"title":"4... d5 (Grünfeld gegen Fianchetto)","reputation":"Anerkannte Hauptwaffe","explanation":"Schwarz beansprucht sofort das Zentrum und kontert anschließend mit ...c5 oder ...Sb6.","drawbacks":["Ohne das überdehnte weiße e4-Zentrum muss Schwarz geduldig um Gegenspiel kämpfen."]}}],["dutch-hopton",3,"A80","Holländisch: Hopton-Angriff (1. d4 f5 2. Lg5)","Anerkannte Sideline","Stört ...Sf6 • Taktische Fallen","Weiß stört die schwarze Entwicklung im 2. Zug mit 2. Lg5; Schwarz weicht mit 2... g6! ruhig ins Leningrader System aus.","d4 f5 Bg5 g6 Nc3 Bg7 e4 fxe4 Nxe4 d5",{"2":{"title":"2. Lg5 (Hopton-Angriff gegen Holländisch)","reputation":"Anerkannte Sideline","explanation":"Unangenehme Nebenwaffe gegen Holländisch, die ...Sf6 wegen Lxf6 mit Doppelbauern erschwert.","drawbacks":["Nach 2... g6! (statt des riskanten 2... h6 3. Lh4 g5?!) bleibt Schwarz völlig gesund."]}}],["benoni-taimanov",3,"A67","Moderne Benoni: Taimanov-Angriff (7. f4 Lg7 8. Lb5+)","Anerkannte Hauptwaffe","Schärfster Test • Druck auf e5 & d6","Die aggressivste Waffe gegen Benoni: Weiß stürmt mit e4+f4 und 8. Lb5+! – Schwarz verteidigt präzise mit 8... Sfd7!.","d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+ Nfd7",{"12":{"title":"7. f4 (Taimanov- / Flankenangriff gegen Benoni)","reputation":"Anerkannte Hauptwaffe","explanation":"Bereitet das scharfe e4-e5 vor und testet die Belastbarkeit der schwarzen Benoni-Struktur aufs Äußerste.","drawbacks":["Nach 8... Sfd7! und ...0-0 ist das weiße Zentrum überdehnt und anfällig für ...a6 und ...b5."]}}],["benoni-fianchetto",3,"A62","Moderne Benoni: Fianchetto-System (6. Sf3 g6 7. g3)","Anerkannte Hauptwaffe","Positionell • Sicherer König & Druck auf d6","Weiß verzichtet auf frühes e4, fianchettiert auf g2 und spielt ruhig gegen die strukturellen Schwächen des Benoni.","d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 g3 Bg7 Bg2 O-O",{"12":{"title":"7. g3 (Fianchetto-Benoni)","reputation":"Anerkannte Hauptwaffe","explanation":"Solide, positionelle Antwort auf Benoni: Der Läufer auf g2 neutralisiert seinen schwarzen Kollegen auf g7.","drawbacks":["Gibt Schwarz Zeit, den klassischen Damenflügel-Vorstoß ...a6, ...Tb8 und ...b5 in Ruhe vorzubereiten."]}}],["benko-declined",3,"A57","Benko-Gambit: Abgelehnt (4. Sf3 Lb7)","Anerkannte Sideline","Umgeht a-/b-Linien-Druck","Weiß lehnt das Bauernopfer auf b5 ab und entwickelt ruhig 4. Sf3; Schwarz greift mit 4... Lb7! sofort d5 an.","d4 Nf6 c4 c5 d5 b5 Nf3 Bb7 Bg5 Ne4 Bf4 Qa5+",{"6":{"title":"4. Sf3 (Abgelehntes Benko-Gambit)","reputation":"Anerkannte Sideline","explanation":"Weiß verweigert Schwarz die offenen Linien am Damenflügel und kämpft direkt ums Zentrum.","drawbacks":["Schwarz bekommt ohne Bauernopfer schnelles, aktives Figurenspiel auf der langen Diagonale mit ...Lb7!"]}}],["benko-half-accepted",3,"A57","Benko-Gambit: Halb angenommen (5. b6 d6)","Anerkannte Hauptwaffe","Positionell • Behält gesunden Damenflügel","Statt 5. bxa6 schiebt Weiß den Bauern mit 5. b6 weiter, um die a-Linie geschlossen zu halten; Schwarz holt b6 später zurück.","d4 Nf6 c4 c5 d5 b5 cxb5 a6 b6 d6 Nc3 Nbd7 e4 g6",{"8":{"title":"5. b6 (Halb angenommenes Benko-Gambit)","reputation":"Anerkannte Hauptwaffe","explanation":"Verhindert das gefürchtete Öffnen der a- und b-Linie für die schwarzen Türme und sichert Weiß einen ruhigen Aufbau.","drawbacks":["Der Bauer auf b6 geht in der Regel bald verloren, wonach Schwarz eine aktive Benoni-Struktur erhält."]}}],["sicilian-closed-d4-break",0,"B26","Geschlossenes Sizilianisch: Zentrumsstoß (9. Le3 Tb8 10. d4!)","Anerkannte Hauptwaffe","Aktiver Gegenstoß • Fordert Lg7 heraus","Gegen das klassische 9... Tb8 sprengt Weiß mit 10. d4! rechtzeitig das Zentrum, tauscht den Drachenläufer an und bremst ...b5-b4 aus.","e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e6 Nf3 Nge7 O-O O-O Be3 Rb8 d4 cxd4 Nxd4 Nxd4 Bxd4",{"18":{"title":"10. d4! (Zentrumsstoß im Geschlossenen Sizilianisch)","reputation":"Anerkannte Hauptwaffe","explanation":"Nutzt den ungedeckten Punkt a7 nach 9... Tb8 aus und öffnet das Zentrum, bevor der schwarze Damenflügel-Sturm anrollt.","drawbacks":["Erfordert präzises Figurenspiel, falls Schwarz nach ...cxd4 im Zentrum mit ...e5 oder ...d5 kontert."]}}],["sicilian-closed-bg4",0,"B25","Geschlossenes Sizilianisch: Fesselung 8... Lg4 (9. h3!)","Anerkannte Sideline","Läuferpaar • Lange Diagonale","Auf die häufige Fesselung 8... Lg4 erzwingt 9. h3! Lxf3 10. Lxf3 Sd4 11. Lg2 das Läuferpaar und sichert langfristige Initiative.","e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 Nf6 Nf3 O-O O-O Bg4 h3 Bxf3 Bxf3 Nd4 Bg2",{"16":{"title":"9. h3! (Gegen die Fesselung 8... Lg4)","reputation":"Anerkannte Sideline","explanation":"Zwingt den schwarzen Läufer sofort zu einer Entscheidung und sichert Weiß nach 9... Lxf3 10. Lxf3 das Läuferpaar bei sicherer Königsstellung.","drawbacks":["Das Feld d4 steht vorübergehend für den schwarzen Springer offen, wird aber mit Le3 und Se2 leicht neutralisiert."]}}]];

export const OPENING_CATALOG = RAW_OPENING_CATALOG.map((r) => ({
  id: r[0],
  category: CAT_LIST[r[1]],
  eco: r[2],
  name: r[3],
  reputation: r[4],
  badge: r[5],
  summary: r[6],
  moves: r[7].split(' '),
  _anns: r[8] || null
}));

class TreeNode {
  constructor(fen, san = null) {
    this.fen = fen;
    this.san = san;
    this.children = {};
    this.encyclopediaData = null;
  }
}

// Vorindizierter Lookup für CORE_ENCYCLOPEDIA (O(1) statt O(N) pro Zug!)
const CORE_ENCYC_BY_KEY = new Map(
  Object.entries(CORE_ENCYCLOPEDIA).map(([fen, val]) => [getPositionKey(fen), val])
);

let cachedOpeningTree = null;

export const buildOpeningTree = () => {
  if (cachedOpeningTree) return cachedOpeningTree;
  const startGame = new Chess();
  const root = new TreeNode(startGame.fen());
  root.encyclopediaData = CORE_ENCYCLOPEDIA[root.fen];

  for (let oIdx = 0; oIdx < OPENING_CATALOG.length; oIdx++) {
    const op = OPENING_CATALOG[oIdx];
    const movesArray = op.moves;
    const annotations = op._anns;
    let curr = root;
    const tempGame = new Chess();

    for (let index = 0; index < movesArray.length; index++) {
      const san = movesArray[index];
      let moveRes = null;
      try {
        moveRes = tempGame.move(san);
      } catch {
        moveRes = null;
      }
      if (!moveRes) break;

      const fullFen = tempGame.fen();
      const posKey = getPositionKey(fullFen);

      if (!curr.children[moveRes.san]) {
        curr.children[moveRes.san] = new TreeNode(fullFen, moveRes.san);
      }
      curr = curr.children[moveRes.san];

      if (!curr.encyclopediaData) {
        const coreMatch = CORE_ENCYC_BY_KEY.get(posKey);
        if (coreMatch) curr.encyclopediaData = coreMatch;
      }

      const ann = annotations ? annotations[String(index)] : null;
      if (ann) {
        curr.encyclopediaData = {
          name: ann.title,
          reputation: ann.reputation || curr.encyclopediaData?.reputation || 'Anerkannte Hauptwaffe',
          explanation: ann.explanation,
          strategicGoals: ann.goals || [
            'Zentrumskontrolle und Figurenaktivität harmonisieren.',
            'Königssicherheit gewährleisten und eigene Bauernhebel vorbereiten.'
          ],
          tacticalMotifs: ann.motifs || ['Entwicklungsvorsprung', 'Zentrumsdruck'],
          drawbacks: ann.drawbacks || curr.encyclopediaData?.drawbacks || [],
          pawnStructure: ann.structure || curr.encyclopediaData?.pawnStructure || 'Dynamische Mittelspielstruktur.',
          famousGames: ann.games || [],
          engineEvaluation: ann.eval !== undefined ? ann.eval : (curr.encyclopediaData?.engineEvaluation ?? 0.2),
          sidelineNotes: {
            ...(curr.encyclopediaData?.sidelineNotes || {}),
            ...(ann.sidelineNotes || {})
          }
        };
      }
    }

    if (curr !== root && !curr.encyclopediaData) {
      curr.encyclopediaData = {
        name: `${op.name} (${op.eco})`,
        reputation: op.reputation || 'Anerkannte Hauptwaffe',
        explanation: op.summary,
        strategicGoals: [
          op.badge || 'Harmonische Figurenentwicklung und Zentrumskontrolle.',
          'Nutze den Abfrage-Tab, um alle Varianten und Gegenstöße dieser Eröffnung aktiv zu trainieren.'
        ],
        tacticalMotifs: [op.category, op.eco],
        drawbacks: [],
        pawnStructure: 'Theoretische Grundstellung aus dem Eröffnungs-Atlas.',
        famousGames: [],
        engineEvaluation: 0.2,
        sidelineNotes: {}
      };
    }
  }

  cachedOpeningTree = root;
  return root;
};

export const MASTER_GAMES_DB = [
  {
    id: "kasparov-anand-1995",
    white: "G. Kasparov",
    black: "V. Anand",
    event: "Sizilianisch-Studie (Najdorf 6. Le3)",
    year: "1995",
    opening: "Sizilianisch Najdorf (6. Le3 e6 7. g4)",
    result: "1-0",
    moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be3", "e6", "g4", "h6", "f4", "Nc6", "Qf3", "e5", "Nf5", "g6", "Ng3", "exf4", "Qxf4", "Be6", "O-O-O", "Qe7", "Nd5", "Bxd5", "exd5", "Ne5", "Qa4+", "Qd7", "Qb3", "Nfxg4", "Bd4", "Be7", "h3", "Nf6", "Bxe5", "dxe5", "d6", "Bd8", "Bc4"],
    comments: {
      10: "Der moderne Englische Angriff gegen Najdorf!",
      12: "7. g4! – sofortiger Bauernsturm am Königsflügel.",
      18: "Der Springer springt aktiv nach f5 und stört die schwarze Koordination.",
      26: "Nd5! bricht die Stellung vor dem schwarzen König auf."
    }
  },
  {
    id: "spassky-geller-1968",
    white: "B. Spassky",
    black: "E. Geller",
    event: "Kandidatenmatch Sukhumi",
    year: "1968",
    opening: "Geschlossenes Sizilianisch (2. Sc3)",
    result: "1-0",
    moves: ["e4", "c5", "Nc3", "d6", "g3", "Nc6", "Bg2", "g6", "d3", "Bg7", "f4", "Nf6", "Nf3", "O-O", "O-O", "Rb8", "h3", "b5", "a3", "a5", "Be3", "b4", "axb4", "axb4", "Ne2", "Bb7", "b3", "Ra8", "Rc1", "Ra2", "g4", "Qa8", "Qe1", "Qa6", "Qf2", "Na7", "f5", "Nb5", "fxg6", "hxg6", "Ng5"],
    comments: {
      4: "Spasskys legendäre Waffe im Geschlossenen Sizilianisch: g3, Lg2, d3, f4!",
      10: "Der charakteristische Raumgewinn mit f4 – Vorbereitung des Königsangriffs.",
      30: "31. g4! eröffnet den Sturm auf den schwarzen König.",
      36: "37. f5! reißt die f-Linie endgültig auf."
    }
  },
  {
    id: "fischer-najdorf-1962",
    white: "R. Fischer",
    black: "M. Najdorf",
    event: "Olympiade Varna",
    year: "1962",
    opening: "Sizilianisch: Najdorf-Variante",
    result: "1-0",
    moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "h3", "Nc6", "g4", "Nxd4", "Qxd4", "e5", "Qd3", "Be7", "g5", "Nd7", "Be3", "Nc5", "Qd2", "Be6", "O-O-O", "O-O", "f3", "Rc8", "Kb1", "Nd7", "h4", "b5", "Bh3", "Bxh3", "Rxh3", "Nb6", "Bxb6", "Qxb6", "Nd5", "Qd8", "f4", "exf4", "Qxf4", "Qd7", "Qf5"],
    comments: {
      10: "Fischers berühmter Zug 6. h3! bereitet den Sturm g2-g4 vor.",
      12: "7. g4! ergreift sofort Raum am Königsflügel.",
      38: "20. Sd5! besetzt das ewige Traumfeld im Najdorf."
    }
  },
  {
    id: "kasparov-topalov-1999",
    white: "G. Kasparov",
    black: "V. Topalov",
    event: "Wijk aan Zee (Unsterbliche Partie)",
    year: "1999",
    opening: "Pirc-Verteidigung",
    result: "1-0",
    moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "Qd2", "c6", "f3", "b5", "Nge2", "Nbd7", "Bh6", "Bxh6", "Qxh6", "Bb7", "a3", "e5", "O-O-O", "Qe7", "Kb1", "a6", "Nc1", "O-O-O", "Nb3", "exd4", "Rxd4", "c5", "Rd1", "Nb6", "g3", "Kb8", "Na5", "Ba8", "Bh3", "d5", "Qf4+", "Ka7", "Rhe1", "d4", "Nd5", "Nbxd5", "exd5", "Qd6", "Rxd4"],
    comments: {
      14: "Typischer Tausch der Fianchetto-Läufer im Englischen Angriff.",
      46: "24. Txd4!! – Eines der berühmtesten Turmopfer der Schachgeschichte!"
    }
  },
  {
    id: "karpov-kasparov-1985",
    white: "A. Karpov",
    black: "G. Kasparov",
    event: "WM Moskau (Partie 16)",
    year: "1985",
    opening: "Sizilianisch: Kan/Taimanov",
    result: "0-1",
    moves: ["e4", "c5", "Nf3", "e6", "d4", "cxd4", "Nxd4", "Nc6", "Nb5", "d6", "c4", "Nf6", "N1c3", "a6", "Na3", "d5", "cxd5", "exd5", "exd5", "Nb4", "Be2", "Bc5", "O-O", "O-O", "Bf3", "Bf5", "Bg5", "Re8", "Qd2", "b5", "Rad1", "Nd3"],
    comments: {
      15: "Kasparovs genialer Bauernvorstoß 8... d5! reißt die Stellung auf.",
      31: "Der legendäre Oktopus-Springer auf d3 legt Weiß komplett lahm!"
    }
  }
];

export const findMatchingDrillPackId = (opening) => {
  if (!opening) return null;
  const id = (opening.id || '').toLowerCase();
  const name = (opening.name || '').toLowerCase();
  if (id.includes('najdorf')) return 'sicilian-najdorf-black';
  if (id.includes('dragon')) return 'sicilian-dragon-black';
  if (id.includes('sveshnikov') || id.includes('kalashnikov') || id.includes('loewenthal')) return 'sicilian-sveshnikov-black';
  if (id.includes('taimanov')) return 'sicilian-taimanov-black';
  if (id.includes('kan')) return 'sicilian-kan-black';
  if (id.includes('alapin')) return 'sicilian-alapin-white';
  if (id.includes('closed') && id.includes('sicilian')) return 'sicilian-closed-white';
  if (id.includes('grand-prix') || id.includes('chameleon')) return 'sicilian-closed-white';
  if (id.includes('sicilian') || name.includes('sizilian')) return 'sicilian-open-white';
  if (id.includes('ruy-lopez') || name.includes('spanisch')) return 'ruy-lopez-white';
  if (id.includes('italian') || id.includes('fried-liver') || id.includes('traxler') || name.includes('italien') || name.includes('zweispringer')) return 'italian-white';
  if (id.includes('scotch') || name.includes('schottisch')) return 'scotch-white';
  if (id.includes('vienna') || name.includes('wiener')) return 'vienna-white';
  if (id.includes('petrov') || name.includes('petrow')) return 'petrov-black';
  if (id.includes('french') || name.includes('französisch')) return 'french-black';
  if (id.includes('caro-kann')) return 'caro-kann-black';
  if (id.includes('scandinavian') || name.includes('skandinavisch')) return 'scandinavian-black';
  if (id.includes('pirc') || id.includes('modern-defense') || name.includes('pirc')) return 'pirc-black';
  if (id.includes('catalan') || name.includes('katalan')) return 'catalan-white';
  if (id.includes('nimzo') || id.includes('queens-indian')) return 'nimzo-indian-black';
  if (id.includes('semi-slav') || id.includes('slav') || name.includes('slawisch')) return 'slav-black';
  if (id.includes('qgd') || id.includes('qga') || id.includes('tarrasch') || name.includes('damengambit')) return 'queens-gambit-white';
  if (id.includes('kings-indian-attack') || id.includes('kia') || id.includes('reti')) return 'kia-white';
  if (id.includes('kings-indian') || name.includes('königsindisch')) return 'kings-indian-black';
  if (id.includes('grunfeld') || name.includes('grünfeld')) return 'grunfeld-black';
  if (id.includes('benko') || name.includes('benko')) return 'benko-black';
  if (id.includes('benoni') || name.includes('benoni')) return 'benoni-black';
  if (id.includes('dutch') || name.includes('holländisch')) return 'dutch-black';
  if (id.includes('london') || id.includes('colle') || name.includes('london')) return 'london-white';
  if (id.includes('trompowsky') || name.includes('trompowsky')) return 'trompowsky-white';
  if (id.includes('english') || name.includes('englisch')) return 'english-white';
  if (id.includes('kings-gambit') || id.includes('danish') || id.includes('four-knights') || id.includes('bishops-opening') || id.includes('philidor') || id.includes('damiano') || id.includes('latvian') || id.includes('elephant') || id.includes('wayward') || id.includes('passive-d3')) return 'e5-complete-black';
  return null;
};

// Wandelt auch nachträglich generierte Engine-Drills sauber in 1-Zug-Einzelstellungen um
