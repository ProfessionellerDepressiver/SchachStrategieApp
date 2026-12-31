export const LS_ACTIVITY_LOG = 'schach_v4_activity_log';
export const LS_LAST_BACKUP = 'schach_v4_last_backup_at';

function toDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function readActivityLog() {
  try {
    const raw = localStorage.getItem(LS_ACTIVITY_LOG);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function recordTrainingAction(weight = 1) {
  try {
    const log = readActivityLog();
    const key = toDateKey();
    log[key] = (log[key] || 0) + weight;
    const keys = Object.keys(log).sort();
    if (keys.length > 180) {
      for (const oldKey of keys.slice(0, keys.length - 180)) {
        delete log[oldKey];
      }
    }
    localStorage.setItem(LS_ACTIVITY_LOG, JSON.stringify(log));
    return log;
  } catch {
    return {};
  }
}

export function getHeatmapDays(log, totalDays = 84) {
  const out = [];
  const today = new Date();
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = toDateKey(d);
    out.push({ key, count: log[key] || 0 });
  }
  return out;
}

export function getActivityStreak(log) {
  let streak = 0;
  const d = new Date();
  if (!(log[toDateKey(d)] > 0)) {
    d.setDate(d.getDate() - 1);
  }
  while (log[toDateKey(d)] > 0 && streak < 365) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function getDaysSinceLastBackup() {
  try {
    const raw = localStorage.getItem(LS_LAST_BACKUP);
    if (!raw) return null;
    const ms = Date.now() - Number(raw);
    if (Number.isNaN(ms) || ms < 0) return 0;
    return Math.floor(ms / 86400000);
  } catch {
    return null;
  }
}

export function markBackupExportedNow() {
  try {
    localStorage.setItem(LS_LAST_BACKUP, String(Date.now()));
  } catch {}
}
