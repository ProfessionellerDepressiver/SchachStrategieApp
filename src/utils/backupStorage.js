import { Chess } from 'chess.js';
import { markBackupExportedNow } from './trainingHistory';

export const STRATEGY_BACKUP_KEYS = [
  'schach_v4_sparring_done',
  'schach_v4_quiz_srs',
  'schach_v4_woodpecker',
  'schach_v4_book_read',
  'schach_v4_custom_pgn',
  'schach_v4_blunder_puzzles',
  'schach_v4_game_review',
  'schach_v4_game_archive',
  'schach_v4_board_theme',
  'schach_v4_activity_log',
  'schach_v4_book_notes',
  'schach_v4_survival_best',
  'schach_v4_coord_best',
  'schach_v4_last_backup_at',
  'schach_v4_book_bookmarks',
  'schach_v4_usernames',
  'schach_v4_goal_plan',
  'schach_v4_sparring_medals',
  'schach_v4_woodpecker_history',
  'schach_v4_solitaire_best'
];

export const OPENINGS_BACKUP_KEYS = [
  'uom_board_theme_v1',
  'uom_drill_progress_v1',
  'uom_drill_custom_packs_v1',
  'uom_drill_engine_extras_v1',
  'uom_drill_sessions_v1',
  'uom_drill_active_pack_v1',
  'uom_drill_submode_v1',
  'uom_drill_favorites_v1'
];

export const ALL_BACKUP_KEYS = [...STRATEGY_BACKUP_KEYS, ...OPENINGS_BACKUP_KEYS];
const ALLOWED_KEY_SET = new Set(ALL_BACKUP_KEYS);

export function createBackupPayload() {
  const data = {};
  for (const key of ALL_BACKUP_KEYS) {
    try {
      const val = localStorage.getItem(key);
      if (val !== null) {
        data[key] = val;
      }
    } catch {
      // ignore storage read errors
    }
  }
  return {
    app: 'SchachMaster',
    version: 1,
    exportedAt: new Date().toISOString(),
    keyCount: Object.keys(data).length,
    data
  };
}

export function downloadBackupFile() {
  const payload = createBackupPayload();
  const stamp = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `schachmaster-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  markBackupExportedNow();
  return payload.keyCount;
}

/**
 * Importiert sowohl das kombinierte SchachMaster-Backup ({ app, data: {...} })
 * als auch direkte localStorage-Dumps aus der alten SchachApp (flaches Objekt).
 */
export function importBackupText(rawJsonText) {
  let parsed;
  try {
    parsed = JSON.parse(rawJsonText);
  } catch {
    throw new Error('Die Datei enthält kein gültiges JSON.');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Unbekanntes Backup-Format.');
  }

  const sourceMap =
    parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)
      ? parsed.data
      : parsed;

  let restoredStrategy = 0;
  let restoredOpenings = 0;

  for (const [key, rawVal] of Object.entries(sourceMap)) {
    if (!ALLOWED_KEY_SET.has(key)) continue;
    if (rawVal === undefined || rawVal === null) continue;
    const strVal = typeof rawVal === 'string' ? rawVal : JSON.stringify(rawVal);
    try {
      localStorage.setItem(key, strVal);
      if (STRATEGY_BACKUP_KEYS.includes(key)) restoredStrategy++;
      else restoredOpenings++;
    } catch {
      // ignore quota errors
    }
  }

  // Falls nur das Theme der alten SchachApp importiert wurde, synchronisieren
  if (sourceMap.uom_board_theme_v1 && !sourceMap.schach_v4_board_theme) {
    try {
      localStorage.setItem('schach_v4_board_theme', String(sourceMap.uom_board_theme_v1));
    } catch {
      // ignore
    }
  }

  const total = restoredStrategy + restoredOpenings;
  if (total === 0) {
    throw new Error('In dieser JSON-Datei wurden keine passenden SchachMaster-Daten gefunden.');
  }

  return { total, restoredStrategy, restoredOpenings };
}

export function getOpeningProgressSummary() {
  try {
    const raw = localStorage.getItem('uom_drill_progress_v1');
    const map = raw ? JSON.parse(raw) : {};
    const entries = Object.values(map || {});
    let mastered = 0;
    let errors = 0;
    let due = 0;
    const now = Date.now();
    for (const rec of entries) {
      if (!rec || typeof rec !== 'object') continue;
      if (rec.mastered) mastered++;
      if (rec.lastOutcome === 'failed' || ((rec.errors || 0) > 0 && !rec.mastered)) errors++;
      if ((rec.dueAt || 0) <= now) due++;
    }
    const customRaw = localStorage.getItem('uom_drill_custom_packs_v1');
    const customPacks = customRaw ? JSON.parse(customRaw) : [];
    return {
      tracked: entries.length,
      mastered,
      errors,
      due,
      customPackCount: Array.isArray(customPacks) ? customPacks.length : 0
    };
  } catch {
    return { tracked: 0, mastered: 0, errors: 0, due: 0, customPackCount: 0 };
  }
}

/**
 * Speichert die Eröffnungssequenz einer eigenen Partie als abfragbares
 * Custom-Paket direkt im Speicher des Eröffnungs-Abfrage-Modus (ohne schwere Daten-Imports!).
 */
export function saveOpeningLineAsCustomPack({ title, side = 'white', moves = [], note = '' }) {
  const cleanMoves = (moves || []).filter(Boolean).slice(0, 20);
  if (cleanMoves.length < 2) {
    throw new Error('Mindestens 2 Halbzüge werden für einen Eröffnungs-Drill benötigt.');
  }

  const g = new Chess();
  const verified = [];
  for (const san of cleanMoves) {
    try {
      const res = g.move(san);
      if (!res) break;
      verified.push(res.san);
    } catch {
      break;
    }
  }
  if (verified.length < 2) {
    throw new Error('Die Eröffnungszüge konnten nicht als gültige Partie gelesen werden.');
  }

  const newPack = {
    id: `custom-game-${Date.now()}`,
    name: title || 'Eigene Partie (Eröffnung)',
    eco: 'PARTIE',
    side: side === 'black' ? 'black' : 'white',
    isCustom: true,
    minDeviationPly: side === 'black' ? 2 : 1,
    description:
      note ||
      `Aus deiner analysierten Partie gespeichert (${Math.ceil(verified.length / 2)} Züge).`,
    lines: [
      {
        kind: 'main',
        startFen: null,
        label: title || 'Eigene Partie',
        note: note || `Sequenz aus deiner Partie: ${verified.join(' ')}`,
        moves: verified
      }
    ]
  };

  let existing = [];
  try {
    const raw = localStorage.getItem('uom_drill_custom_packs_v1');
    existing = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(existing)) existing = [];
  } catch {
    existing = [];
  }

  const updated = [newPack, ...existing];
  localStorage.setItem('uom_drill_custom_packs_v1', JSON.stringify(updated));
  return newPack;
}
