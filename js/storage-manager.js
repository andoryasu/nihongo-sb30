/**
 * SB30 Storage Manager (v2)
 * Penyimpanan lokal terpusat dan berversi untuk seluruh halaman SB30 Nihongo Hub.
 * Tidak menyimpan database statis kotoba ke localStorage.
 */
(function (global) {
  const NAMESPACE = 'sb30_v2';
  const VERSION = 2;

  const KEYS = {
    BOOKMARKS: `${NAMESPACE}_bookmarks`,
    PROGRESS: `${NAMESPACE}_progress`,
    HISTORY: `${NAMESPACE}_history`,
    SESSION: `${NAMESPACE}_flashcard_session`,
    PREFS: `${NAMESPACE}_prefs`,
    LEGACY_STARS: 'sb30_kotoba_stars_v1'
  };

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function getItem(key, fallback) {
    try {
      return safeParse(global.localStorage.getItem(key), fallback);
    } catch {
      return fallback;
    }
  }

  function setItem(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.warn('[SB30Storage] Gagal menyimpan:', key, err);
      return false;
    }
  }

  function removeItem(key) {
    try {
      global.localStorage.removeItem(key);
    } catch {}
  }

  function migrateLegacyBookmarks() {
    const current = getItem(KEYS.BOOKMARKS, null);
    if (current && current._v === VERSION) return current;

    const legacy = getItem(KEYS.LEGACY_STARS, {});
    const data = {};
    Object.keys(legacy).forEach((uid) => {
      if (legacy[uid]) data[uid] = true;
    });

    const wrapped = { _v: VERSION, items: data, updatedAt: Date.now() };
    setItem(KEYS.BOOKMARKS, wrapped);
    return wrapped;
  }

  const StorageManager = {
    VERSION,
    KEYS,
    get(key, fallback = {}) {
      return getItem(key, fallback);
    },
    set(key, value) {
      return setItem(key, value);
    },
    remove(key) {
      removeItem(key);
    },
    getBookmarks() {
      const wrapped = migrateLegacyBookmarks();
      return wrapped.items || {};
    },
    saveBookmarks(itemsObj) {
      setItem(KEYS.BOOKMARKS, { _v: VERSION, items: itemsObj, updatedAt: Date.now() });
      // Jaga kompatibilitas mundur dengan kunci lama
      setItem(KEYS.LEGACY_STARS, itemsObj);
    },
    getProgress() {
      const raw = getItem(KEYS.PROGRESS, null);
      if (raw && raw._v === VERSION) return raw.items || {};
      return {};
    },
    saveProgress(itemsObj) {
      setItem(KEYS.PROGRESS, { _v: VERSION, items: itemsObj, updatedAt: Date.now() });
    },
    getHistory() {
      const raw = getItem(KEYS.HISTORY, null);
      if (raw && raw._v === VERSION && Array.isArray(raw.items)) return raw.items;
      return [];
    },
    saveHistory(list) {
      const trimmed = list.slice(-200);
      setItem(KEYS.HISTORY, { _v: VERSION, items: trimmed, updatedAt: Date.now() });
    },
    getSession() {
      const raw = getItem(KEYS.SESSION, null);
      if (raw && raw._v === VERSION && raw.data) return raw.data;
      return null;
    },
    saveSession(data) {
      if (!data) {
        removeItem(KEYS.SESSION);
        return;
      }
      setItem(KEYS.SESSION, { _v: VERSION, data, updatedAt: Date.now() });
    },
    getPrefs() {
      const raw = getItem(KEYS.PREFS, null);
      if (raw && raw._v === VERSION && raw.data) return raw.data;
      return { showFuri: true };
    },
    savePrefs(data) {
      setItem(KEYS.PREFS, { _v: VERSION, data, updatedAt: Date.now() });
    }
  };

  global.SB30Storage = StorageManager;
})(window);
