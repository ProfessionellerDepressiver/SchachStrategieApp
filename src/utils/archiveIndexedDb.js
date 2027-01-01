const DB_NAME = 'SchachMasterArchiveDB';
const DB_VERSION = 1;
const STORE_NAME = 'games';
const MAX_ARCHIVE_GAMES = 500;

function openArchiveDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') { reject(new Error('No IndexedDB')); return; }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
  });
}

export async function loadArchiveFromIdb(fallbackArray = []) {
  try {
    const db = await openArchiveDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const items = Array.isArray(req.result) ? req.result : [];
        if (items.length === 0 && fallbackArray.length > 0) { resolve(fallbackArray); return; }
        items.sort((a, b) => (b._savedAt || 0) - (a._savedAt || 0));
        resolve(items.slice(0, MAX_ARCHIVE_GAMES));
      };
      req.onerror = () => resolve(fallbackArray);
    });
  } catch {
    return fallbackArray;
  }
}

export async function saveArchiveToIdb(gamesArray = []) {
  try {
    const db = await openArchiveDb();
    const list = (Array.isArray(gamesArray) ? gamesArray : []).slice(0, MAX_ARCHIVE_GAMES);
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.clear();
      const baseTs = Date.now();
      list.forEach((g, idx) => {
        if (g && g.id) store.put({ ...g, _savedAt: g._savedAt || baseTs - idx });
      });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}
