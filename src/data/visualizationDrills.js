export const VISUALIZATION_DRILLS = [
  {
    "id": "viz-1",
    "title": "Greek Gift im Kopf bis zum Schluss rechnen",
    "rating": "1600 Elo",
    "fen": "r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPPN1PPP/R1BQ1RK1 w - - 0 9",
    "sequence": [
      "Bxh7+",
      "Kxh7",
      "Ng5+",
      "Kg8",
      "Qh5"
    ],
    "sequenceLabel": "1. Lxh7+ Kxh7 2. Sg5+ Kg8 3. Dh5",
    "question": "Auf welchem Feld droht Weiß nach dieser 5-Halbzug-Sequenz direkt Matt in 1?",
    "options": [
      {
        "id": "a",
        "text": "Auf f7 (Dxf7#)",
        "correct": false
      },
      {
        "id": "b",
        "text": "Auf h7 (Dh7#)",
        "correct": true
      },
      {
        "id": "c",
        "text": "Auf g7 (Dg7#)",
        "correct": false
      }
    ],
    "explanation": "Der Springer auf g5 deckt h7, die Dame auf h5 zielt auf h7 – ohne ...Te8 ist Dh7# sofort Matt!"
  },
  {
    "id": "viz-2",
    "title": "Forcierter Damentausch im Endspiel",
    "rating": "1650 Elo",
    "fen": "6k1/6p1/5p1p/1p1q4/1P6/P3QP2/6PP/6K1 w - - 0 35",
    "sequence": [
      "Qe8+",
      "Kh7",
      "Qe4+",
      "Qxe4",
      "fxe4"
    ],
    "sequenceLabel": "1. De8+ Kh7 2. De4+ Dxe4 3. fxe4",
    "question": "Wie ist das entstehende Bauernendspiel nach 3. fxe4 zu bewerten?",
    "options": [
      {
        "id": "a",
        "text": "Klar gewonnen für Weiß (Mehrbauer & entfernter Freibauer am Damenflügel)",
        "correct": true
      },
      {
        "id": "b",
        "text": "Remis, weil der weiße König abgeschnitten ist",
        "correct": false
      },
      {
        "id": "c",
        "text": "Besser für Schwarz wegen der Mehrheit am Königsflügel",
        "correct": false
      }
    ],
    "explanation": "Weiß hat einen gesunden Mehrbauern und eine 2-gegen-1-Mehrheit am Damenflügel – technisch leicht gewonnen!"
  },
  {
    "id": "viz-3",
    "title": "3-gegen-3 Bauern-Durchbruch visualisieren",
    "rating": "1650 Elo",
    "fen": "8/ppp5/8/PPP5/8/8/7k/4K3 w - - 0 1",
    "sequence": [
      "b6",
      "cxb6",
      "a6",
      "bxa6",
      "c6"
    ],
    "sequenceLabel": "1. b6 cxb6 2. a6 bxa6 3. c6",
    "question": "Welcher weiße Bauer läuft nach dieser Zugfolge unaufhaltsam zur Dame durch?",
    "options": [
      {
        "id": "a",
        "text": "Der a-Bauer",
        "correct": false
      },
      {
        "id": "b",
        "text": "Der b-Bauer",
        "correct": false
      },
      {
        "id": "c",
        "text": "Der c-Bauer (auf c6 → c7 → c8=D)",
        "correct": true
      }
    ],
    "explanation": "Durch das doppelte Bauernopfer b6! und a6! räumt Weiß dem c-Bauern die Linie bis c8 komplett frei."
  },
  {
    "id": "viz-4",
    "title": "Grundreihen-Fesselung nach Dxc8!",
    "rating": "1750 Elo",
    "fen": "2r2rk1/4bppp/p2qp3/1p1p4/1P6/P3BN2/2Q2PPP/2RR2K1 w - - 0 22",
    "sequence": [
      "Qxc8",
      "Rxc8",
      "Rxc8+",
      "Bf8",
      "Bc5"
    ],
    "sequenceLabel": "1. Dxc8 Txc8 2. Txc8+ Lf8 3. Lc5",
    "question": "Welche zwei schwarzen Figuren greift der weiße Läufer auf c5 gleichzeitig an?",
    "options": [
      {
        "id": "a",
        "text": "Dame d6 und den gefesselten Läufer f8",
        "correct": true
      },
      {
        "id": "b",
        "text": "Turm c8 und Bauer a6",
        "correct": false
      },
      {
        "id": "c",
        "text": "König g8 und Bauer b5",
        "correct": false
      }
    ],
    "explanation": "Auf c5 spießte der Läufer die Dame d6 und den auf der 8. Reihe gefesselten Läufer f8 auf – entscheidender Materialgewinn!"
  },
  {
    "id": "viz-5",
    "title": "Isolani-Auflösung mit dxc5!",
    "rating": "1700 Elo",
    "fen": "r2q1rk1/1b2bppp/1pn1pn2/2p5/3P4/2N1BN2/PP3PPP/R1BQ1RK1 w - - 0 11",
    "sequence": [
      "dxc5",
      "bxc5",
      "Qa4",
      "Qb6"
    ],
    "sequenceLabel": "1. dxc5 bxc5 2. Da4 Db6",
    "question": "Welche neue permanente Schwäche hat Schwarz nach 1. dxc5 bxc5 bekommen?",
    "options": [
      {
        "id": "a",
        "text": "Den isolierten und leicht angreifbaren Bauern auf c5",
        "correct": true
      },
      {
        "id": "b",
        "text": "Einen schwachen König auf g8",
        "correct": false
      },
      {
        "id": "c",
        "text": "Einen eingesperrten Läufer auf e7",
        "correct": false
      }
    ],
    "explanation": "Durch dxc5 gibt Weiß seinen eigenen Isolani ab und hinterlässt Schwarz einen schwachen, isolierten c5-Bauern."
  },
  {
    "id": "viz-6",
    "title": "Zentrumssprengung gegen unrochierten König",
    "rating": "1600 Elo",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5",
    "sequence": [
      "d4",
      "exd4",
      "e5",
      "d5",
      "Bb5"
    ],
    "sequenceLabel": "1. d4 exd4 2. e5 d5 3. Lb5",
    "question": "Welche schwarze Figur wird durch 3. Lb5 direkt gegen den König e8 gefesselt?",
    "options": [
      {
        "id": "a",
        "text": "Der Springer auf f6",
        "correct": false
      },
      {
        "id": "b",
        "text": "Der Springer auf c6",
        "correct": true
      },
      {
        "id": "c",
        "text": "Die Dame auf d8",
        "correct": false
      }
    ],
    "explanation": "Lb5 fesselt Sc6 gegen den unrochierten König auf e8 und nutzt die offene e-Linie gnadenlos aus."
  },
  {
    "id": "viz-7",
    "title": "Lucena-Brücke im Kopf bauen",
    "rating": "1750 Elo",
    "fen": "4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1",
    "sequence": [
      "Rc4",
      "Ra8+",
      "Kd7",
      "Ra7+",
      "Kd6"
    ],
    "sequenceLabel": "1. Tc4 Ta8+ 2. Kd7 Ta7+ 3. Kd6",
    "question": "Auf welcher Reihe blockiert der weiße Turm später das entscheidende Schach von hinten?",
    "options": [
      {
        "id": "a",
        "text": "Auf der 4. Reihe (mit Te4!)",
        "correct": true
      },
      {
        "id": "b",
        "text": "Auf der 7. Reihe (mit Te7)",
        "correct": false
      },
      {
        "id": "c",
        "text": "Auf der 1. Reihe (mit Tc1)",
        "correct": false
      }
    ],
    "explanation": "Genau dafür war 1. Tc4! gedacht: Sobald der weiße König die 5. Reihe erreicht, stellt sich der Turm auf e4 dazwischen."
  },
  {
    "id": "viz-8",
    "title": "Najdorf 6. Le3 e5! – Wo landet der Springer?",
    "rating": "1650 Elo",
    "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6",
    "sequence": [
      "e5",
      "Nb3",
      "Be6",
      "f3",
      "Be7"
    ],
    "sequenceLabel": "6... e5 7. Sb3 Le6 8. f3 Le7",
    "question": "Welches zentrale Feld in der schwarzen Stellung wird durch 6... e5 strukturell geschwächt (muss aber aktiv kontrolliert werden)?",
    "options": [
      {
        "id": "a",
        "text": "Das Feld d5",
        "correct": true
      },
      {
        "id": "b",
        "text": "Das Feld f5",
        "correct": false
      },
      {
        "id": "c",
        "text": "Das Feld c5",
        "correct": false
      }
    ],
    "explanation": "Nach ...e5 entsteht ein Loch auf d5 und ein rückständiger Bauer auf d6 – dafür gewinnt Schwarz Raum, Tempo und aktives Figurenspiel."
  }
];
