/**
 * SB30 Progress Manager
 * Mengelola bookmark, progres hafal/belum per kata, riwayat sesi, dan resume belajar.
 */
(function (global) {
  const S = global.SB30Storage;
  if (!S) {
    console.error('[SB30Progress] storage-manager.js harus dimuat terlebih dahulu.');
    return;
  }

  let bookmarks = S.getBookmarks();
  let progress = S.getProgress();
  let history = S.getHistory();

  function buildWordId(babNum, idx, item) {
    const token = (item.k || item.h || 'x').trim();
    return `b${babNum}_${idx}_${token}`;
  }

  const ProgressManager = {
    buildWordId,

    // --- Bookmark ---
    isBookmarked(uid) {
      return !!bookmarks[uid];
    },
    toggleBookmark(uid) {
      if (bookmarks[uid]) delete bookmarks[uid];
      else bookmarks[uid] = true;
      S.saveBookmarks(bookmarks);
      return !!bookmarks[uid];
    },
    getBookmarkCount() {
      return Object.keys(bookmarks).length;
    },

    // --- Progres per kata ---
    recordAnswer(uid, babNum, isMastered) {
      const now = Date.now();
      const prev = progress[uid] || { bab: babNum, ok: 0, ng: 0, status: 'new', lastSeen: 0 };
      if (isMastered) {
        prev.ok += 1;
        prev.status = 'mastered';
      } else {
        prev.ng += 1;
        prev.status = 'missed';
      }
      prev.lastSeen = now;
      progress[uid] = prev;
      S.saveProgress(progress);

      history.push({ uid, bab: babNum, ok: isMastered, t: now });
      S.saveHistory(history);
      return prev;
    },
    getWordStatus(uid) {
      return progress[uid] ? progress[uid].status : 'new';
    },
    getBabSummary(babNum) {
      let mastered = 0;
      let missed = 0;
      Object.values(progress).forEach((p) => {
        if (p.bab === babNum) {
          if (p.status === 'mastered') mastered += 1;
          else if (p.status === 'missed') missed += 1;
        }
      });
      return { mastered, missed, reviewed: mastered + missed };
    },
    getOverallSummary() {
      let mastered = 0;
      let missed = 0;
      Object.values(progress).forEach((p) => {
        if (p.status === 'mastered') mastered += 1;
        else if (p.status === 'missed') missed += 1;
      });
      return { mastered, missed, reviewed: mastered + missed, bookmarks: Object.keys(bookmarks).length };
    },

    // --- Resume sesi terakhir ---
    saveSessionState(sessionData) {
      S.saveSession(sessionData);
    },
    getSessionState() {
      return S.getSession();
    },
    clearSessionState() {
      S.saveSession(null);
    },

    // --- Preferensi ---
    getPrefs() {
      return S.getPrefs();
    },
    savePrefs(prefs) {
      S.savePrefs(prefs);
    }
  };

  global.SB30Progress = ProgressManager;
})(window);
