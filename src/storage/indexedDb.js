const DB_NAME = 'toeic950_db';
const DB_VERSION = 1;
const STORE_CUSTOM_LISTENING = 'custom_listening_sets';

function isIndexedDbAvailable() {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error('IndexedDB is not available'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_CUSTOM_LISTENING)) {
        db.createObjectStore(STORE_CUSTOM_LISTENING, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB'));
  });
}

export async function saveCustomListeningPack(pack) {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_LISTENING, 'readwrite');
      const store = tx.objectStore(STORE_CUSTOM_LISTENING);
      const req = store.put(pack);
      req.onsuccess = () => resolve(pack);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch {
    return null;
  }
}

export async function listCustomListeningPacks() {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_LISTENING, 'readonly');
      const store = tx.objectStore(STORE_CUSTOM_LISTENING);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? req.result : [];
        rows.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch {
    return [];
  }
}

export async function deleteCustomListeningPack(id) {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_LISTENING, 'readwrite');
      const store = tx.objectStore(STORE_CUSTOM_LISTENING);
      const req = store.delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch {
    return false;
  }
}
