import {
  MIDGAME_CATEGORIES,
  MIDGAME_LESSONS,
  MIDGAME_MASTER_GAMES
} from './midgameCurriculum';
import {
  ENDGAME_CATEGORIES,
  ENDGAME_LESSONS,
  ENDGAME_MASTER_GAMES
} from './endgameCurriculum';

export const OPENING_CATEGORIES = [
  {
    id: 'openings-e4',
    area: 'openings',
    title: '1. e4 Hauptsysteme',
    subtitle: 'Sizilianisch Najdorf & Englischer Angriff',
    badge: 'Eröffnungs-Atlas',
    description:
      'Übergang von 1. e4 in konkrete Mittelspiel-Pläne und typische Clubspieler-Abweichungen.',
    categoryGuide: {
      title: 'Konzept: Von der Eröffnung direkt in den Mittelspiel-Plan',
      summary:
        'Eröffnungszüge auswendig zu lernen bringt auf 1500 Elo wenig, wenn du nicht weißt, welcher Mittelspiel-Plan daraus folgt. Hier lernst du die exakte Brücke zwischen deinen Eröffnungen und den 6 Mittelspiel-Reitern.',
      rules: [
        'Jeder Eröffnungszug bereitet eine konkrete Bauernstruktur vor.',
        'Kenne immer die typische Clubspieler-Falle in deiner Hauptvariante.'
      ]
    }
  },
  {
    id: 'openings-d4',
    area: 'openings',
    title: '1. d4 & Geschlossene Spiele',
    subtitle: 'Damengambit → Karlsbader Struktur',
    badge: 'Eröffnungs-Atlas',
    description:
      'Strukturelle Grundlagen für 1. d4 – führt direkt in die Karlsbader Struktur der Mittelspiel-Masterclass.',
    categoryGuide: {
      title: 'Konzept: 1. d4 – Kontrolle über Struktur und Zentrum',
      summary:
        'Mit 1. d4 und 2. c4 kämpfst du langfristig um das Zentrum und wählst gezielt die Bauernstruktur (z. B. Abtauschvariante → Karlsbader Minderheitsangriff).',
      rules: [
        'Spiele cxd5 exd5 im richtigen Moment, um die halboffene c-Linie zu öffnen.',
        'Vermeide verfrühtes c5?, das dem Gegner freies Gegenspiel schenkt.'
      ]
    }
  }
];

export const OPENING_LESSONS = [
  {
    id: 'op-najdorf-english',
    categoryId: 'openings-e4',
    title: 'Sizilianisch Najdorf: Englischer Angriff (6. Le3 e5!)',
    rating: '1500–2000+ Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Aktives Gegenspiel (0.0 / Ausgleich)',
    side: 'black',
    fen: 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6',
    conceptGuide: {
      title: 'Lernkonzept: Warum 6... e5! im Najdorf so stark ist',
      explanation:
        'Nach 6. Le3 droht Weiß mit f3, Dd2 und 0-0-0 einen gefährlichen Königsangriff. Mit 6... e5! nimmt Schwarz sofort Raum im Zentrum, vertreibt den starken weißen Springer von d4 nach b3 und öffnet die Diagonale für den Läufer c8. Das scheinbare Loch auf d5 wird durch aktive Figuren und späteres ...d5! kompensiert.',
      rules: [
        'Vertreibe den zentralen Springer d4 sofort mit ...e5!.',
        'Entwickle danach ...Le6, ...Le7 und ...Sbd7 für Gegenspiel auf der c-Linie.'
      ]
    },
    diagnosis:
      'Weiß hat 6. Le3 (Englischer Angriff) gespielt. Greife sofort mit 6... e5! das Zentrum an.',
    planSteps: [
      '1. Mit 6... e5! den Springer d4 nach b3 vertreiben.',
      '2. Mit ...Le6, ...Le7 und ...Sbd7 den Vorstoß ...b5 und ...d5 vorbereiten.'
    ],
    pawnStructure: 'Najdorf-Struktur mit rückständigem d6-Bauern und starkem Figurenspiel.',
    mainLine: ['e5', 'Nb3', 'Be6', 'f3', 'Be7', 'Qd2', 'O-O', 'O-O-O', 'Nbd7'],
    acceptedFirstMoves: ['e5', 'e6'],
    mainLineComment:
      'Übergang in das klassische Najdorf-Mittelspiel mit entgegengesetzten Rochaden.',
    alternatives: [
      {
        move: 'e6',
        label: 'Flexibles Scheveningen-System',
        explanation:
          'Vermeidet das Loch auf d5 und hält ...e5 oder ...b5 offen.'
      }
    ],
    trap: {
      move: 'Ng4',
      title: '1500-Elo-Fehler: Verfrühtes 6... Sg4?',
      explanation:
        'Nach 6... Sg4? spielt Weiß einfach Lg5! und f3/Dd2 – der schwarze Springer verliert wertvolle Tempi.',
      refutationLine: ['Ng4', 'Bg5', 'Nf6', 'Qd2']
    }
  },
  {
    id: 'op-qgd-carlsbad',
    categoryId: 'openings-d4',
    title: 'Damengambit Abtauschvariante → Karlsbader Struktur',
    rating: '1500–1950 Elo',
    goalType: 'advantage',
    goalLabel: 'Ziel: Strategischer Vorteil (+0.8)',
    side: 'white',
    fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5',
    conceptGuide: {
      title: 'Lernkonzept: Übergang in die Karlsbader Struktur',
      explanation:
        'Mit 5. cxd5 exd5 legt Weiß die zentrale Bauernstruktur fest. Weiß erhält die halboffene c-Linie und bereitet den berühmten Minderheitsangriff (b2-b4-b5) aus unserem ersten Mittelspiel-Reiter vor.',
      rules: [
        'Mit cxd5 exd5 die Struktur festlegen und sofort Lg5! entwickeln.',
        'Niemals zu früh c5? spielen, sonst schließt du das Zentrum ohne Vorteil.'
      ]
    },
    diagnosis:
      'Lege mit 5. cxd5! exd5 die Karlsbader Struktur fest und entwickle Lg5.',
    planSteps: [
      '1. Mit cxd5 exd5 die halboffene c-Linie öffnen.',
      '2. Läufer nach g5/d3 und Dame nach c2 entwickeln.'
    ],
    pawnStructure: 'Übergang in die Karlsbader Struktur (direkt verknüpft mit „Midgame Plan“).',
    mainLine: ['cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'c6', 'Bd3', 'Nbd7', 'Qc2'],
    acceptedFirstMoves: ['cxd5', 'Bg5'],
    mainLineComment:
      'Perfekte Brücke: Exakt aus dieser Stellung entsteht unsere erste Lektion im Mittelspiel-Reiter „Midgame Plan“!',
    alternatives: [
      {
        move: 'Bg5',
        label: 'Spannung halten mit 5. Lg5',
        explanation:
          'Hält die Spannung im Zentrum aufrecht, bevor auf d5 getauscht wird.'
      }
    ],
    trap: {
      move: 'c5',
      title: '1500-Elo-Fehler: Vorzeitiges 5. c5?',
      explanation:
        'Mit 5. c5? nimmt Weiß jede Spannung aus dem Zentrum und erlaubt Schwarz mit ...b6 sofort bequemes Gegenspiel.',
      refutationLine: ['c5', 'b6', 'b4', 'a5']
    }
  }
];

export const UNIFIED_CATEGORIES = [
  ...OPENING_CATEGORIES,
  ...MIDGAME_CATEGORIES,
  ...ENDGAME_CATEGORIES
];

export const UNIFIED_LESSONS = [
  ...OPENING_LESSONS,
  ...MIDGAME_LESSONS,
  ...ENDGAME_LESSONS
];

export const UNIFIED_MASTER_GAMES = [
  ...MIDGAME_MASTER_GAMES,
  ...ENDGAME_MASTER_GAMES
];
