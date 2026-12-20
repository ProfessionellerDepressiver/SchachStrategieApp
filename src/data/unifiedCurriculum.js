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

// Beispiel-Brücke für deine Eröffnungs-Lektionen (kann 1:1 mit deiner bisherigen openings-Datenbank erweitert werden)
export const OPENING_CATEGORIES = [
  {
    id: 'openings-e4',
    area: 'openings',
    title: '1. e4 Hauptsysteme',
    subtitle: 'Spanisch, Italienisch & Sizilianisch (Najdorf)',
    badge: 'Eröffnungs-Atlas',
    description:
      'Dein bestehendes 1. e4 Repertoire inklusive typischer Clubspieler-Abweichungen und Ideen für das frühe Mittelspiel.'
  },
  {
    id: 'openings-d4',
    area: 'openings',
    title: '1. d4 & Geschlossene Spiele',
    subtitle: 'Damengambit, Nimzo-Indisch & Katalanisch',
    badge: 'Eröffnungs-Atlas',
    description:
      'Strukturelle Grundlagen für 1. d4 – führt direkt in die Karlsbader und IQP-Strukturen der Mittelspiel-Masterclass.'
  }
];

export const OPENING_LESSONS = [
  {
    id: 'op-najdorf-english',
    categoryId: 'openings-e4',
    title: 'Sizilianisch Najdorf: Englischer Angriff (6. Le3)',
    rating: '1500–2000+ Elo',
    side: 'black',
    fen: 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6',
    diagnosis:
      'Die Grundstellung des Najdorf-Sizilianers. Gegen 6. Le3 reagiert Schwarz flexibel mit ...e5 (erzwingt Sb3 und kontrolliert d4) oder ...e6 mit Gegenspiel am Damenflügel.',
    planSteps: [
      '1. Mit 6... e5 den Springer d4 nach b3 vertreiben.',
      '2. Mit ...Le6, ...Le7 und ...Sbd7 den Vorstoß ...b5 und ...d5 vorbereiten.'
    ],
    pawnStructure: 'Najdorf-Struktur mit rückständigem d6-Bauern und starkem Feld d5.',
    mainLine: ['Be3', 'e5', 'Nb3', 'Be6', 'f3', 'Be7', 'Qd2', 'O-O', 'O-O-O', 'Nbd7'],
    mainLineComment:
      'Übergang in das klassische Najdorf-Mittelspiel mit entgegengesetzten Rochaden (siehe Mittelspiel-Reiter „Prophylaxe“ & „Angriff“).',
    alternatives: [
      {
        move: 'Bg5',
        label: 'Hauptvariante 6. Lg5',
        explanation:
          'Fesselt den Springer f6 direkt; Schwarz antwortet klassisch mit 6... e6 und 7... Le7.'
      }
    ],
    trap: {
      move: 'Bc4',
      title: 'Clubspieler-Abweichung: 6. Lc4?!',
      explanation:
        'Auf c4 steht der Läufer nach 6... e6 und 7... b5! im Tempo-Feuer, und Schwarz übernimmt mühelos die Initiative am Damenflügel.',
      refutationLine: ['Bc4', 'e6', 'Bb3', 'b5']
    }
  },
  {
    id: 'op-qgd-carlsbad',
    categoryId: 'openings-d4',
    title: 'Damengambit Abtauschvariante → Karlsbader Struktur',
    rating: '1500–1950 Elo',
    side: 'white',
    fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5',
    diagnosis:
      'Mit 5. cxd5 exd5 legt Weiß die zentrale Bauernstruktur fest und steuert direkt auf den Minderheitsangriff im Mittelspiel zu.',
    planSteps: [
      '1. Mit cxd5 exd5 die halboffene c-Linie öffnen.',
      '2. Läufer nach g5/d3 und Dame nach c2 entwickeln, um anschließend b2-b4-b5 zu spielen.'
    ],
    pawnStructure: 'Übergang in die Karlsbader Struktur (direkt verknüpft mit Reiter „Midgame Plan“).',
    mainLine: ['cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'c6', 'Bd3', 'Nbd7', 'Qc2'],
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
        'Mit 5. c5? nimmt Weiß jede Spannung aus dem Zentrum und erlaubt Schwarz mit ...b6 sofort bequemes Gegenspiel am Damenflügel.',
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