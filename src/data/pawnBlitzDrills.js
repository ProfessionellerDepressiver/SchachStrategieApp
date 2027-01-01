export const PAWN_BLITZ_DRILLS = [
  {
    "id": "pb-1",
    "title": "Quadratregel: Schafft es der schwarze König?",
    "fen": "8/8/8/P7/8/8/8/4k2K w - - 0 1",
    "answer": "white",
    "explanation": "Nach 1. a6! ist das Quadrat a6-d6-d8-a8 – der schwarze König auf e1 (nach ...Kd2 außerhalb!) kann den Bauern niemals einholen. Weiß gewinnt!"
  },
  {
    "id": "pb-2",
    "title": "Quadratregel: Schwarz am Zug!",
    "fen": "8/8/8/P7/8/8/4k3/7K b - - 0 1",
    "answer": "draw",
    "explanation": "Schwarz zieht 1... Kd3! und springt direkt ins Quadrat des a5-Bauern (a5-e5-e8-a8). Remis!"
  },
  {
    "id": "pb-3",
    "title": "Direkte Opposition (Weiß am Zug)",
    "fen": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
    "answer": "draw",
    "explanation": "Weil Weiß am Zug ist, muss er nach 1. Kd6 Kd8 2. e6 Ke8 3. e7 Kf7 4. Kd7 die Opposition abgeben – oder nach 1. Kf6 Kf8! Remis!"
  },
  {
    "id": "pb-4",
    "title": "Direkte Opposition (Schwarz am Zug)",
    "fen": "4k3/8/4K3/4P3/8/8/8/8 b - - 0 1",
    "answer": "white",
    "explanation": "Weiß HAT die Opposition! Nach 1... Kd8 2. Kf7 oder 1... Kf8 2. Kd7 läuft der e-Bauer sicher zur Dame. Weiß gewinnt!"
  },
  {
    "id": "pb-5",
    "title": "Schlüsselfelder auf der 6. Reihe (e5-Bauer)",
    "fen": "8/4k3/8/4P3/4K3/8/8/8 w - - 0 1",
    "answer": "white",
    "explanation": "Weiß erreicht nach 1. Kd5! Kd7 2. e6+ Ke7 3. Ke5 die Schlüsselfelder vor dem Bauern. Gewonnen für Weiß!"
  },
  {
    "id": "pb-6",
    "title": "Randbauer a-Linie gegen König in der Ecke",
    "fen": "k7/8/1K6/P7/8/8/8/8 w - - 0 1",
    "answer": "draw",
    "explanation": "Klassisches Patt-Motiv! Gegen einen Randbauern (a/h) genügt dem Verteidiger das Feld a8/a7 – Weiß kann Schwarz niemals aus der Ecke vertreiben. Remis!"
  },
  {
    "id": "pb-7",
    "title": "3-gegen-3 Bauern-Durchbruch!",
    "fen": "8/ppp5/8/PPP5/8/8/7k/4K3 w - - 0 1",
    "answer": "white",
    "explanation": "1. b6! cxb6 2. a6! bxa6 3. c6! (oder 1... axb6 2. c6!) – der weiße Durchbruch gewinnt sofort!"
  },
  {
    "id": "pb-8",
    "title": "Entfernter Freibauer (Schwarz am Zug)",
    "fen": "8/5pp1/6k1/8/1p6/6P1/5PK1/8 b - - 0 1",
    "answer": "black",
    "explanation": "Der b4-Freibauer zieht den weißen König weg, während ...Kg6-f5-e4 alle weißen Bauern frisst. Schwarz gewinnt!"
  },
  {
    "id": "pb-9",
    "title": "König hinter dem Bauern auf der 6. Reihe",
    "fen": "4k3/8/4P3/4K3/8/8/8/8 w - - 0 1",
    "answer": "draw",
    "explanation": "Ohne den König VOR dem Bauern kann Weiß nicht gewinnen: 1. Kd6 Kd8 2. e7+ Ke8 3. Ke6 ist Patt! Remis!"
  },
  {
    "id": "pb-10",
    "title": "König auf der 6. Reihe vor dem Bauern (egal wer zieht!)",
    "fen": "4k3/8/4K3/8/4P3/8/8/8 w - - 0 1",
    "answer": "white",
    "explanation": "Regel der 6. Reihe: Steht der eigene König auf der 6. Reihe vor dem Mittelbauern, gewinnt Weiß IMMER – selbst am Zug (1. Kd6 Kd8 2. e5 Ke8 3. e6)!"
  },
  {
    "id": "pb-11",
    "title": "Schwarzer h-Bauer vs. weißer König in der Ecke",
    "fen": "8/8/8/8/7p/6k1/8/7K b - - 0 1",
    "answer": "draw",
    "explanation": "Auch hier rettet die Randbauern-Regel Weiß: Der weiße König pendelt zwischen h1 und g1 – Schwarz erzwingt nur Patt! Remis!"
  },
  {
    "id": "pb-12",
    "title": "Gedeckter Freibauer im Bauernendspiel",
    "fen": "8/5k2/8/3P4/2P5/8/4K3/8 w - - 0 1",
    "answer": "white",
    "explanation": "Ein gedeckter Freibauer bindet den schwarzen König an das Quadrat (d5/c4), während der weiße König völlig frei eindringt. Glatt gewonnen für Weiß!"
  }
];
