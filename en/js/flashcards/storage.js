/**
 * LexiFlip Storage Engine (v5.0)
 * Quản lý lưu trữ tiến độ học tập, bộ từ tùy chỉnh, chống xung đột ID và tự động nâng cấp dữ liệu cũ từ v4.x
 */
window.FlashcardStorage = (function () {
  const STORAGE_KEY = "lexiflip_cambridge_state_v2";
  const CURRENT_SCHEMA_VERSION = 3;

  function createDefaultState() {
    let defaultTheme = "light";
    try {
      const ceTheme = localStorage.getItem("ce_theme");
      if (ceTheme === "dark" || ceTheme === "light") {
        defaultTheme = ceTheme;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        defaultTheme = "dark";
      }
    } catch (e) {
      // Ignore storage / matchMedia restriction
    }

    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      masteredIds: [],
      reviewIds: [],
      customCards: [],
      visualOverrides: {},
      theme: defaultTheme,
      accent: "en-GB",
      activeTopic: "all",
      activeLevel: "all",
      activeStatus: "all"
    };
  }

  function uniqueStringList(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (typeof v === "string" && v.trim() && !seen.has(v)) {
        seen.add(v);
        out.push(v);
      }
    }
    return out;
  }

  function sanitizeAndMigrate(rawParsed) {
    const base = createDefaultState();
    if (!rawParsed || typeof rawParsed !== "object") return base;

    const prevVersion = Number(rawParsed.schemaVersion) || 2;
    const legacyMap = window.VOCAB_LEGACY_ID_MAP || {};
    const builtInCards = Array.isArray(window.VOCAB_DATA) ? window.VOCAB_DATA : [];
    const builtInWordToId = new Map();
    const builtInIds = new Set();

    builtInCards.forEach((c) => {
      if (c && c.id && c.word) {
        builtInIds.add(c.id);
        builtInWordToId.set(String(c.word).trim().toLowerCase(), c.id);
      }
    });

    // Migrate old v4.x custom cards & remap any previously imported dot1-4/shopping cards to built-in IDs
    const oldCustomIdToNewId = {};
    const rawCustom = Array.isArray(rawParsed.customCards) ? rawParsed.customCards : [];
    const cleanCustom = [];
    const seenCustomWords = new Set();
    const usedIds = new Set(builtInIds);
    const visualOverrides =
      rawParsed.visualOverrides && typeof rawParsed.visualOverrides === "object" && !Array.isArray(rawParsed.visualOverrides)
        ? { ...rawParsed.visualOverrides }
        : {};

    rawCustom.forEach((item, idx) => {
      if (!item || typeof item !== "object" || !item.word || !item.meaning) return;
      const wKey = String(item.word).trim().toLowerCase();
      if (!wKey) return;

      // If this previously imported custom word is now built-in (e.g. from dot1-4 or shopping),
      // map its old custom ID to the canonical built-in ID so user progress is preserved!
      if (builtInWordToId.has(wKey)) {
        const canonicalId = builtInWordToId.get(wKey);
        if (item.id && item.id !== canonicalId) {
          oldCustomIdToNewId[String(item.id)] = canonicalId;
        }
        return;
      }

      if (seenCustomWords.has(wKey)) return;
      seenCustomWords.add(wKey);

      const copy = { ...item };
      let cid = copy.id ? String(copy.id).trim() : `custom-${Date.now()}-${idx}`;
      if (usedIds.has(cid)) {
        const nextId = `custom-${cid}-${idx}`;
        oldCustomIdToNewId[cid] = nextId;
        cid = nextId;
      }
      copy.id = cid;
      usedIds.add(cid);
      cleanCustom.push(copy);
    });

    const remapId = (id) => {
      if (oldCustomIdToNewId[id]) return oldCustomIdToNewId[id];
      if (prevVersion < CURRENT_SCHEMA_VERSION && legacyMap[id]) {
        return legacyMap[id];
      }
      return id;
    };

    const masteredIds = uniqueStringList((rawParsed.masteredIds || []).map(remapId));
    const masteredSet = new Set(masteredIds);
    // Enforce mutual exclusion: a card cannot be simultaneously mastered and marked for review
    const reviewIds = uniqueStringList((rawParsed.reviewIds || []).map(remapId)).filter((id) => !masteredSet.has(id));

    let theme = rawParsed.theme === "dark" ? "dark" : rawParsed.theme === "light" ? "light" : base.theme;
    // Sync with CoreEnglish parent shell theme if present
    try {
      const ceTheme = localStorage.getItem("ce_theme");
      if (ceTheme === "dark" || ceTheme === "light") {
        theme = ceTheme;
      }
    } catch (e) {
      // ignore
    }

    const migrated = {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      masteredIds,
      reviewIds,
      customCards: cleanCustom,
      visualOverrides,
      theme,
      accent: rawParsed.accent === "en-US" ? "en-US" : "en-GB",
      activeTopic: typeof rawParsed.activeTopic === "string" && rawParsed.activeTopic ? rawParsed.activeTopic : "all",
      activeLevel: ["all", "A1", "A2", "B1", "B2"].includes(rawParsed.activeLevel) ? rawParsed.activeLevel : "all",
      activeStatus: ["all", "new", "review", "mastered"].includes(rawParsed.activeStatus) ? rawParsed.activeStatus : "all"
    };

    // Persist migration immediately if upgraded from older schema
    if (prevVersion < CURRENT_SCHEMA_VERSION) {
      save(migrated);
    }

    return migrated;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return sanitizeAndMigrate(parsed);
    } catch (e) {
      return createDefaultState();
    }
  }

  function save(state) {
    try {
      const masteredIds = uniqueStringList(state.masteredIds);
      const masteredSet = new Set(masteredIds);
      const reviewIds = uniqueStringList(state.reviewIds).filter((id) => !masteredSet.has(id));

      const payload = {
        schemaVersion: CURRENT_SCHEMA_VERSION,
        masteredIds,
        reviewIds,
        customCards: Array.isArray(state.customCards) ? state.customCards : [],
        visualOverrides:
          state.visualOverrides && typeof state.visualOverrides === "object" ? state.visualOverrides : {},
        theme: state.theme === "dark" ? "dark" : "light",
        accent: state.accent === "en-US" ? "en-US" : "en-GB",
        activeTopic: typeof state.activeTopic === "string" ? state.activeTopic : "all",
        activeLevel: typeof state.activeLevel === "string" ? state.activeLevel : "all",
        activeStatus: typeof state.activeStatus === "string" ? state.activeStatus : "all"
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetProgress(state) {
    const next = {
      ...state,
      masteredIds: [],
      reviewIds: []
    };
    save(next);
    return next;
  }

  return {
    STORAGE_KEY,
    CURRENT_SCHEMA_VERSION,
    createDefaultState,
    load,
    save,
    resetProgress
  };
})();
