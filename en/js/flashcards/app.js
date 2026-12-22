/**
 * LexiFlip Cambridge A1–B2 (v5.0)
 * Flashcard 3D + Mô phỏng SVG trực quan + Luyện gõ chính tả LCS + Danh sách từ phân trang + Import/Export JSON an toàn (100% Offline)
 */
(function () {
  const defaultCards = window.VOCAB_DATA || [];
  const defaultTopics = window.VOCAB_TOPICS || [];
  const topicGroups = window.VOCAB_TOPIC_GROUPS || [];
  const storage = window.FlashcardStorage;
  const speech = window.SpeechHelper;
  const visualizer = window.VocabVisualizer;

  let state = storage.load();
  let deck = [];
  let currentIndex = 0;
  let isFlipped = false;
  let activeMode = "flashcard"; // "flashcard" | "typing" | "list"
  let searchQuery = "";
  let listPage = 1;
  const LIST_PAGE_SIZE = 20;

  let toastTimer = null;
  let autoAdvanceTimer = null;
  let searchDebounceTimer = null;
  let topicDrawerOpen = false;

  // Typing Mode state
  let typingCorrectCount = 0;
  let typingStreak = 0;
  let hintRevealLevel = 0;
  let typingSolvedCurrent = false;

  // Accepted UK/US spelling variants
  const SPELLING_ALIASES = {
    favourite: ["favorite"],
    favorite: ["favourite"],
    apologize: ["apologise"],
    apologise: ["apologize"],
    colour: ["color"],
    color: ["colour"],
    neighbour: ["neighbor"],
    neighbor: ["neighbour"],
    grey: ["gray"],
    gray: ["grey"],
    organize: ["organise"],
    organise: ["organize"],
    realize: ["realise"],
    realise: ["realize"],
    centre: ["center"],
    center: ["centre"],
    theatre: ["theater"],
    theater: ["theatre"],
    programme: ["program"],
    program: ["programme"],
    travelled: ["traveled"],
    traveled: ["travelled"],
    travelling: ["traveling"],
    traveling: ["travelling"],
    cancelled: ["canceled"],
    canceled: ["cancelled"],
    practice: ["practise"],
    practise: ["practice"]
  };

  // DOM References
  const elHtml = document.documentElement;
  const elBtnTheme = document.getElementById("btn-theme");
  const elIconSun = document.getElementById("icon-sun");
  const elIconMoon = document.getElementById("icon-moon");
  const elBtnAccentUK = document.getElementById("btn-accent-uk");
  const elBtnAccentUS = document.getElementById("btn-accent-us");

  const elProgressBadge = document.getElementById("progress-badge");
  const elReviewCountLabel = document.getElementById("review-count-label");
  const elProgressPercent = document.getElementById("progress-percent");
  const elProgressBar = document.getElementById("progress-bar");
  const elBtnReset = document.getElementById("btn-reset");

  // Search & Filter Controls
  const elInputSearch = document.getElementById("input-search");
  const elBtnClearSearch = document.getElementById("btn-clear-search");
  const elSelectTopic = document.getElementById("select-topic");
  const elBtnToggleTopics = document.getElementById("btn-toggle-topics");
  const elTopicDrawer = document.getElementById("topic-drawer");
  const elTopicFilters = document.getElementById("topic-filters");
  const elLevelFilters = document.getElementById("level-filters");
  const elStatusFilters = document.getElementById("status-filters");
  const elBtnShuffle = document.getElementById("btn-shuffle");

  // Modes
  const elBtnModeFlashcard = document.getElementById("btn-mode-flashcard");
  const elBtnModeTyping = document.getElementById("btn-mode-typing");
  const elBtnModeList = document.getElementById("btn-mode-list");
  const elPanelFlashcard = document.getElementById("panel-mode-flashcard");
  const elPanelTyping = document.getElementById("panel-mode-typing");
  const elPanelList = document.getElementById("panel-mode-list");
  const elCardNavControls = document.getElementById("card-nav-controls");

  // Empty & Stage
  const elEmptyState = document.getElementById("empty-state");
  const elEmptyStateTitle = document.getElementById("empty-state-title");
  const elEmptyStateDesc = document.getElementById("empty-state-desc");
  const elBtnBackAll = document.getElementById("btn-back-all");
  const elCardStage = document.getElementById("card-stage");
  const elCardCounter = document.getElementById("card-counter");
  const elTypingStreakPill = document.getElementById("typing-streak-pill");
  const elCardStatusPill = document.getElementById("card-status-pill");

  // Flashcard DOM
  const elCardScene = document.getElementById("flashcard-scene");
  const elCardInner = document.getElementById("flashcard-inner");
  const elFrontTopic = document.getElementById("front-topic");
  const elFrontLevel = document.getElementById("front-level");
  const elFrontVisualBox = document.getElementById("front-visual-box");
  const elFrontVisualSvg = document.getElementById("front-visual-svg");
  const elFrontVisualCaption = document.getElementById("front-visual-caption");
  const elFrontWord = document.getElementById("front-word");
  const elFrontPos = document.getElementById("front-pos");
  const elFrontGrammar = document.getElementById("front-grammar");
  const elFrontIpaUK = document.getElementById("front-ipa-uk");
  const elFrontIpaUS = document.getElementById("front-ipa-us");
  const elBtnSpeakUK = document.getElementById("btn-speak-uk");
  const elBtnSpeakUS = document.getElementById("btn-speak-us");

  const elBackWordMini = document.getElementById("back-word-mini");
  const elBackLevelBadge = document.getElementById("back-level-badge");
  const elBackMeaning = document.getElementById("back-meaning");
  const elBackDefEn = document.getElementById("back-definition-en");
  const elBackExampleEn = document.getElementById("back-example-en");
  const elBackExampleVi = document.getElementById("back-example-vi");
  const elBackCollocationsWrap = document.getElementById("back-collocations-wrap");
  const elBtnSpeakExample = document.getElementById("btn-speak-example");

  const elRatingActions = document.getElementById("rating-actions");
  const elBtnMarkReview = document.getElementById("btn-mark-review");
  const elBtnMarkMastered = document.getElementById("btn-mark-mastered");

  // Typing Mode DOM
  const elTypingTopic = document.getElementById("typing-topic");
  const elTypingPos = document.getElementById("typing-pos");
  const elTypingLevel = document.getElementById("typing-level");
  const elTypingVisualSvg = document.getElementById("typing-visual-svg");
  const elTypingMeaning = document.getElementById("typing-meaning");
  const elTypingDefEn = document.getElementById("typing-def-en");
  const elBtnTypingListen = document.getElementById("btn-typing-listen");
  const elBtnTypingHint = document.getElementById("btn-typing-hint");
  const elTypingHintDisplay = document.getElementById("typing-hint-display");
  const elTypingForm = document.getElementById("typing-form");
  const elInputTypingAnswer = document.getElementById("input-typing-answer");
  const elTypingFeedback = document.getElementById("typing-feedback");
  const elTypingFeedbackTitle = document.getElementById("typing-feedback-title");
  const elBtnTypingReveal = document.getElementById("btn-typing-reveal");
  const elTypingDiffRow = document.getElementById("typing-diff-row");
  const elTypingAnswerInfo = document.getElementById("typing-answer-info");

  // Word List Mode DOM
  const elListSummary = document.getElementById("list-summary");
  const elWordListGrid = document.getElementById("word-list-grid");
  const elListPagination = document.getElementById("list-pagination");
  const elBtnListPrev = document.getElementById("btn-list-prev");
  const elBtnListNext = document.getElementById("btn-list-next");
  const elListPageInfo = document.getElementById("list-page-info");

  const elBtnPrev = document.getElementById("btn-prev");
  const elBtnFlip = document.getElementById("btn-flip");
  const elBtnNext = document.getElementById("btn-next");
  const elToast = document.getElementById("toast");

  // Studio Modal DOM
  const elBtnOpenStudio = document.getElementById("btn-open-studio");
  const elStudioModal = document.getElementById("studio-modal");
  const elBtnCloseStudio = document.getElementById("btn-close-studio");
  const elTabBtnCreate = document.getElementById("tab-btn-create");
  const elTabPanelCreate = document.getElementById("tab-panel-create");
  const elCreateVisualPreview = document.getElementById("create-visual-preview");
  const elCreateVisualCaption = document.getElementById("create-visual-caption");
  const elNewWord = document.getElementById("new-word");
  const elNewMeaning = document.getElementById("new-meaning");
  const elNewPos = document.getElementById("new-pos");
  const elNewLevel = document.getElementById("new-level");
  const elNewTopic = document.getElementById("new-topic");
  const elTopicSuggestions = document.getElementById("topic-suggestions");
  const elNewIpa = document.getElementById("new-ipa");
  const elNewExampleEn = document.getElementById("new-example-en");
  const elNewExampleVi = document.getElementById("new-example-vi");
  const elTabBtnImport = document.getElementById("tab-btn-import");
  const elTabBtnPrompt = document.getElementById("tab-btn-prompt");
  const elTabPanelImport = document.getElementById("tab-panel-import");
  const elTabPanelPrompt = document.getElementById("tab-panel-prompt");

  const elDropzone = document.getElementById("json-dropzone");
  const elInputFileJson = document.getElementById("input-file-json");
  const elBtnPickFile = document.getElementById("btn-pick-file");
  const elBtnExportAll = document.getElementById("btn-export-all");
  const elBtnExportCustom = document.getElementById("btn-export-custom");
  const elBtnExportBackup = document.getElementById("btn-export-backup");

  const elCustomCountInfo = document.getElementById("custom-count-info");
  const elBtnClearCustom = document.getElementById("btn-clear-custom");
  const elTextareaJsonImport = document.getElementById("textarea-json-import");
  const elImportError = document.getElementById("import-error");
  const elBtnImportJson = document.getElementById("btn-import-json");

  const elInputPromptTopic = document.getElementById("input-prompt-topic");
  const elInputPromptLevel = document.getElementById("input-prompt-level");
  const elInputPromptCount = document.getElementById("input-prompt-count");
  const elTextareaPrompt = document.getElementById("textarea-prompt");
  const elBtnCopyPrompt = document.getElementById("btn-copy-prompt");

  // === Data Helpers (Cached O(N) aggregation) ===
  function getAllCards() {
    const overrides = state.visualOverrides || {};
    const builtIn = defaultCards.map((c) => {
      const ov = overrides[c.word.toLowerCase()];
      return ov ? { ...c, ...ov } : c;
    });
    return [...builtIn, ...(state.customCards || [])];
  }

  function computeAggregates(allCards) {
    const masteredSet = new Set(state.masteredIds);
    const reviewSet = new Set(state.reviewIds);
    const topicCounts = {};
    const levelCounts = { A1: 0, A2: 0, B1: 0, B2: 0 };
    let validMastered = 0;
    let validReview = 0;
    let validNew = 0;

    for (let i = 0; i < allCards.length; i++) {
      const c = allCards[i];
      topicCounts[c.topic] = (topicCounts[c.topic] || 0) + 1;
      if (levelCounts[c.level] !== undefined) levelCounts[c.level]++;
      if (masteredSet.has(c.id)) validMastered++;
      else if (reviewSet.has(c.id)) validReview++;
      else validNew++;
    }

    return {
      total: allCards.length,
      masteredSet,
      reviewSet,
      topicCounts,
      levelCounts,
      validMastered,
      validReview,
      validNew
    };
  }

  function getAllTopics() {
    const base = defaultTopics.filter((t) => t.id !== "review");
    const knownIds = new Set(base.map((t) => t.id));
    const extra = [];
    (state.customCards || []).forEach((c) => {
      if (c.topic && !knownIds.has(c.topic)) {
        knownIds.add(c.topic);
        extra.push({ id: c.topic, label: c.topicLabel || c.topic });
      }
    });
    const reviewTab = defaultTopics.find((t) => t.id === "review") || { id: "review", label: "Cần ôn lại" };
    return [...base, ...extra, reviewTab];
  }

  function showToast(message) {
    elToast.textContent = message;
    elToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elToast.classList.remove("is-visible");
    }, 2400);
  }

  function showImportError(msg) {
    if (!msg) {
      elImportError.classList.add("hidden");
      elImportError.textContent = "";
    } else {
      elImportError.textContent = msg;
      elImportError.classList.remove("hidden");
    }
  }

  // === Theme ===
  function applyTheme() {
    const isDark = state.theme === "dark";
    elHtml.classList.toggle("dark", isDark);
    elHtml.setAttribute("data-theme", isDark ? "dark" : "light");
    elIconSun.classList.toggle("hidden", !isDark);
    elIconMoon.classList.toggle("hidden", isDark);
  }

  function toggleTheme() {
    state.theme = window.CETheme ? window.CETheme.toggle() : (state.theme === "dark" ? "light" : "dark");
    storage.save(state);
    applyTheme();
  }

  if (window.CETheme) {
    window.CETheme.onChange((t) => {
      state.theme = t;
      storage.save(state);
      applyTheme();
    });
  }

  // === Accent ===
  function applyAccentUI() {
    const isUK = state.accent === "en-GB";
    const activeCls = "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm";
    const inactiveCls = "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200";
    elBtnAccentUK.className = "px-2.5 py-1 rounded-lg transition-colors cursor-pointer " + (isUK ? activeCls : inactiveCls);
    elBtnAccentUS.className = "px-2.5 py-1 rounded-lg transition-colors cursor-pointer " + (!isUK ? activeCls : inactiveCls);
  }

  function setAccent(accent) {
    state.accent = accent;
    storage.save(state);
    applyAccentUI();
    showToast(accent === "en-GB" ? "Giọng mặc định: Anh - Anh (UK)" : "Giọng mặc định: Anh - Mỹ (US)");
  }

  // === Study Mode Switcher ===
  function setStudyMode(mode) {
    activeMode = mode;
    const isFlash = mode === "flashcard";
    const isTyping = mode === "typing";
    const isList = mode === "list";

    const activeBtn = "px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm";
    const inactiveBtn = "px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white";

    elBtnModeFlashcard.className = isFlash ? activeBtn : inactiveBtn;
    elBtnModeTyping.className = isTyping ? activeBtn : inactiveBtn;
    elBtnModeList.className = isList ? activeBtn : inactiveBtn;

    elPanelFlashcard.classList.toggle("hidden", !isFlash);
    elPanelTyping.classList.toggle("hidden", !isTyping);
    elBtnFlip.classList.toggle("hidden", !isFlash);
    elTypingStreakPill.classList.toggle("hidden", !isTyping);

    if (deck.length === 0) {
      elCardStage.classList.add("hidden");
      elPanelList.classList.add("hidden");
      elEmptyState.classList.remove("hidden");
      return;
    }

    elEmptyState.classList.add("hidden");
    elCardStage.classList.toggle("hidden", isList);
    elPanelList.classList.toggle("hidden", !isList);

    if (isList) {
      renderWordList();
    } else if (isTyping) {
      resetTypingUIForCurrentCard();
      setTimeout(() => elInputTypingAnswer.focus(), 50);
    }
  }

  // === Filter & Deck Builder ===
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function buildDeck(keepOrder) {
    clearTimeout(autoAdvanceTimer);
    const allCards = getAllCards();
    const agg = computeAggregates(allCards);
    const topics = getAllTopics();

    if (!topics.some((t) => t.id === state.activeTopic)) {
      state.activeTopic = "all";
    }

    const qRaw = searchQuery.trim().toLowerCase();
    const qNorm = normalizeText(qRaw);

    let filtered = allCards.filter((c) => {
      // Topic filter
      if (state.activeTopic === "review") {
        if (!agg.reviewSet.has(c.id)) return false;
      } else if (state.activeTopic !== "all" && c.topic !== state.activeTopic) {
        return false;
      }

      // CEFR Level filter
      if (state.activeLevel && state.activeLevel !== "all" && c.level !== state.activeLevel) {
        return false;
      }

      // Status filter
      if (state.activeStatus === "mastered" && !agg.masteredSet.has(c.id)) return false;
      if (state.activeStatus === "review" && !agg.reviewSet.has(c.id)) return false;
      if (state.activeStatus === "new" && (agg.masteredSet.has(c.id) || agg.reviewSet.has(c.id))) return false;

      // Search query filter (matches English word, Vietnamese meaning with/without diacritics, IPA, topicLabel, collocations)
      if (qRaw) {
        const matchDirect =
          c.word.toLowerCase().includes(qRaw) ||
          c.meaning.toLowerCase().includes(qRaw) ||
          (c.ipaUK && c.ipaUK.toLowerCase().includes(qRaw)) ||
          (c.topicLabel && c.topicLabel.toLowerCase().includes(qRaw)) ||
          (Array.isArray(c.collocations) && c.collocations.some((col) => col.toLowerCase().includes(qRaw)));
        if (matchDirect) return true;
        return normalizeText(c.meaning).includes(qNorm) || normalizeText(c.topicLabel).includes(qNorm);
      }

      return true;
    });

    const prevCardId = keepOrder && deck[currentIndex] ? deck[currentIndex].id : null;
    deck = filtered;

    if (!keepOrder) {
      currentIndex = 0;
      listPage = 1;
    } else {
      if (prevCardId) {
        const stillIdx = deck.findIndex((c) => c.id === prevCardId);
        if (stillIdx >= 0) currentIndex = stillIdx;
        else if (currentIndex >= deck.length) currentIndex = Math.max(0, deck.length - 1);
      } else if (currentIndex >= deck.length) {
        currentIndex = Math.max(0, deck.length - 1);
      }
      const totalPages = Math.max(1, Math.ceil(deck.length / LIST_PAGE_SIZE));
      if (listPage > totalPages) listPage = totalPages;
    }

    setFlipped(false, true);
    renderFilterUI(allCards, agg, topics);
    renderProgress(agg);
    renderCard();
    if (activeMode === "list") {
      renderWordList();
    }
  }

  function shuffleDeck() {
    if (deck.length <= 1) {
      showToast("Cần ít nhất 2 thẻ để trộn");
      return;
    }
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    currentIndex = 0;
    listPage = 1;
    setFlipped(false, true);
    renderCard();
    if (activeMode === "list") renderWordList();
    showToast(`Đã xáo trộn ${deck.length} thẻ`);
  }

  // === Filter UI Rendering (Dropdown + Grouped Chips + Level + Status) ===
  function renderFilterUI(allCards, agg, topics) {
    const topicMap = new Map(topics.map((t) => [t.id, t]));
    const countFor = (tid) =>
      tid === "all" ? agg.total : tid === "review" ? agg.validReview : agg.topicCounts[tid] || 0;

    // 1. Populate Grouped Topic <select>
    elSelectTopic.innerHTML = "";
    const optAll = document.createElement("option");
    optAll.value = "all";
    optAll.textContent = `Tất cả chủ đề (${agg.total})`;
    elSelectTopic.appendChild(optAll);

    const optReview = document.createElement("option");
    optReview.value = "review";
    optReview.textContent = `Cần ôn lại (${agg.validReview})`;
    elSelectTopic.appendChild(optReview);

    const groupedTopicIds = new Set(["all", "review"]);
    topicGroups.forEach((grp) => {
      const og = document.createElement("optgroup");
      og.label = grp.label;
      let addedAny = false;
      grp.topics.forEach((tid) => {
        const t = topicMap.get(tid);
        if (!t) return;
        groupedTopicIds.add(tid);
        const opt = document.createElement("option");
        opt.value = t.id;
        opt.textContent = `${t.label} (${countFor(t.id)})`;
        og.appendChild(opt);
        addedAny = true;
      });
      if (addedAny) elSelectTopic.appendChild(og);
    });

    const extraTopics = topics.filter((t) => !groupedTopicIds.has(t.id));
    if (extraTopics.length) {
      const ogExtra = document.createElement("optgroup");
      ogExtra.label = "Chủ đề tự thêm";
      extraTopics.forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t.id;
        opt.textContent = `${t.label} (${countFor(t.id)})`;
        ogExtra.appendChild(opt);
      });
      elSelectTopic.appendChild(ogExtra);
    }
    elSelectTopic.value = state.activeTopic;

    // Update datalist for Create Word modal
    if (elTopicSuggestions) {
      elTopicSuggestions.innerHTML = "";
      topics.forEach((t) => {
        if (t.id === "all" || t.id === "review") return;
        const opt = document.createElement("option");
        opt.value = t.label;
        elTopicSuggestions.appendChild(opt);
      });
    }

    // 2. Render Collapsible Grouped Topic Chips (only populate if drawer is open or on build)
    elTopicFilters.innerHTML = "";
    const topRow = document.createElement("div");
    topRow.className = "flex flex-wrap items-center gap-1.5";
    ["all", "review"].forEach((tid) => {
      const t = topicMap.get(tid);
      if (t) topRow.appendChild(createTopicChip(t, countFor(tid)));
    });
    elTopicFilters.appendChild(topRow);

    topicGroups.forEach((grp) => {
      const box = document.createElement("div");
      box.className = "flex flex-col gap-1.5";
      const heading = document.createElement("span");
      heading.className = "text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500";
      heading.textContent = grp.label;
      box.appendChild(heading);

      const row = document.createElement("div");
      row.className = "flex flex-wrap items-center gap-1.5";
      grp.topics.forEach((tid) => {
        const t = topicMap.get(tid);
        if (t) row.appendChild(createTopicChip(t, countFor(tid)));
      });
      box.appendChild(row);
      elTopicFilters.appendChild(box);
    });

    if (extraTopics.length) {
      const box = document.createElement("div");
      box.className = "flex flex-col gap-1.5";
      const heading = document.createElement("span");
      heading.className = "text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500";
      heading.textContent = "Chủ đề tự thêm";
      box.appendChild(heading);

      const row = document.createElement("div");
      row.className = "flex flex-wrap items-center gap-1.5";
      extraTopics.forEach((t) => row.appendChild(createTopicChip(t, countFor(t.id))));
      box.appendChild(row);
      elTopicFilters.appendChild(box);
    }

    // 3. Render Level Filter Pills
    elLevelFilters.innerHTML = "";
    const levels = [
      { id: "all", label: "Mọi cấp" },
      { id: "A1", label: `A1 (${agg.levelCounts.A1})` },
      { id: "A2", label: `A2 (${agg.levelCounts.A2})` },
      { id: "B1", label: `B1 (${agg.levelCounts.B1})` },
      { id: "B2", label: `B2 (${agg.levelCounts.B2})` }
    ];
    levels.forEach((lv) => {
      const active = state.activeLevel === lv.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer " +
        (active
          ? "bg-indigo-600 text-white shadow-sm"
          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700");
      btn.textContent = lv.label;
      btn.addEventListener("click", () => {
        state.activeLevel = lv.id;
        storage.save(state);
        buildDeck(false);
      });
      elLevelFilters.appendChild(btn);
    });

    // 4. Render Status Filter Pills
    elStatusFilters.innerHTML = "";
    const statuses = [
      { id: "all", label: "Tất cả" },
      { id: "new", label: `Chưa học (${agg.validNew})` },
      { id: "review", label: `Ôn lại (${agg.validReview})` },
      { id: "mastered", label: `Đã thuộc (${agg.validMastered})` }
    ];
    statuses.forEach((st) => {
      const active = state.activeStatus === st.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer " +
        (active
          ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm"
          : "border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800");
      btn.textContent = st.label;
      btn.addEventListener("click", () => {
        state.activeStatus = st.id;
        storage.save(state);
        buildDeck(false);
      });
      elStatusFilters.appendChild(btn);
    });
  }

  function createTopicChip(topic, count) {
    const isActive = state.activeTopic === topic.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isActive ? "true" : "false");

    const baseClass = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-medium transition-all cursor-pointer";
    const activeClass = "bg-indigo-600 text-white shadow-sm";
    const inactiveClass = "bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700";

    btn.className = baseClass + " " + (isActive ? activeClass : inactiveClass);
    btn.innerHTML = `<span>${topic.label}</span><span class="text-[11px] px-1.5 py-0.5 rounded-md ${
      isActive ? "bg-white/20 text-white" : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400"
    }">${count}</span>`;

    btn.addEventListener("click", () => {
      state.activeTopic = topic.id;
      storage.save(state);
      buildDeck(false);
    });
    return btn;
  }

  function renderProgress(aggOpt) {
    const agg = aggOpt || computeAggregates(getAllCards());
    const pct = agg.total > 0 ? Math.round((agg.validMastered / agg.total) * 100) : 0;

    elProgressBadge.textContent = `Đã thuộc ${agg.validMastered}/${agg.total} từ`;
    elReviewCountLabel.textContent = `Cần ôn lại: ${agg.validReview}`;
    elProgressPercent.textContent = `${pct}%`;
    elProgressBar.style.width = `${pct}%`;
    elCustomCountInfo.textContent = `Từ đã thêm: ${(state.customCards || []).length}`;
  }

  function updateCardStatusPill(card) {
    if (!card) return;
    const isMastered = state.masteredIds.includes(card.id);
    const isReview = state.reviewIds.includes(card.id);

    if (isMastered) {
      elCardStatusPill.textContent = "Đã thuộc";
      elCardStatusPill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
    } else if (isReview) {
      elCardStatusPill.textContent = "Cần ôn lại";
      elCardStatusPill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";
    } else {
      elCardStatusPill.textContent = "Chưa học";
      elCardStatusPill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";
    }
  }

  function setFlipped(next, instant) {
    isFlipped = next;
    if (instant) {
      elCardInner.classList.add("no-transition");
      elCardInner.classList.toggle("is-flipped", isFlipped);
      void elCardInner.offsetWidth;
      elCardInner.classList.remove("no-transition");
    } else {
      elCardInner.classList.toggle("is-flipped", isFlipped);
    }

    if (isFlipped) {
      elRatingActions.classList.remove("opacity-0", "pointer-events-none", "translate-y-2");
      elRatingActions.classList.add("opacity-100", "translate-y-0");
    } else {
      elRatingActions.classList.add("opacity-0", "pointer-events-none", "translate-y-2");
      elRatingActions.classList.remove("opacity-100", "translate-y-0");
    }
  }

  function resetTypingUIForCurrentCard() {
    hintRevealLevel = 0;
    typingSolvedCurrent = false;
    elInputTypingAnswer.value = "";
    elInputTypingAnswer.className = "flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors";
    elTypingHintDisplay.classList.add("hidden");
    elTypingHintDisplay.textContent = "";
    elTypingFeedback.classList.add("hidden");
    elTypingAnswerInfo.classList.add("hidden");
    elBtnTypingReveal.classList.remove("hidden");
  }

  function renderCard() {
    if (deck.length === 0) {
      elCardStage.classList.add("hidden");
      elPanelList.classList.add("hidden");
      elEmptyState.classList.remove("hidden");
      if (searchQuery.trim()) {
        elEmptyStateTitle.textContent = `Không tìm thấy từ khớp "${searchQuery.trim()}"`;
        elEmptyStateDesc.textContent = "Hãy thử từ khóa khác hoặc bấm nút bên dưới để đặt lại bộ lọc.";
      } else {
        elEmptyStateTitle.textContent = "Không có thẻ nào trong mục này";
        elEmptyStateDesc.textContent = "Bạn chưa đánh dấu từ nào khớp bộ lọc, hoặc đã thuộc hết các từ trong danh sách.";
      }
      return;
    }

    elEmptyState.classList.add("hidden");
    elCardStage.classList.toggle("hidden", activeMode === "list");
    elPanelList.classList.toggle("hidden", activeMode !== "list");

    const card = deck[currentIndex];
    elCardCounter.textContent = `Thẻ ${currentIndex + 1} / ${deck.length}`;
    updateCardStatusPill(card);

    // === Flashcard Mode ===
    elFrontTopic.textContent = card.topicLabel || card.topic;
    elFrontLevel.textContent = card.level || "A1";
    elFrontWord.textContent = card.word;
    elFrontPos.textContent = card.pos || "";
    if (card.grammar) {
      elFrontGrammar.textContent = card.grammar;
      elFrontGrammar.classList.remove("hidden");
    } else {
      elFrontGrammar.classList.add("hidden");
    }
    elFrontIpaUK.textContent = card.ipaUK || card.ipa || "—";
    elFrontIpaUS.textContent = card.ipaUS || card.ipaUK || card.ipa || "—";

    const visualFront = visualizer.render(card, { hideWord: false });
    elFrontVisualSvg.innerHTML = visualFront.svg;
    elFrontVisualCaption.textContent = visualFront.caption;

    // Back face
    elBackWordMini.textContent = `${card.word} · ${card.pos || ""}${card.grammar ? " " + card.grammar : ""}`;
    if (elBackLevelBadge) {
      elBackLevelBadge.textContent = `Cambridge ${card.level || "A1"}`;
    }
    elBackMeaning.textContent = card.meaning;
    elBackDefEn.textContent = card.definitionEn || "";
    elBackExampleEn.textContent = card.exampleEn ? `"${card.exampleEn}"` : "";
    elBackExampleVi.textContent = card.exampleVi || "";

    elBackCollocationsWrap.innerHTML = "";
    if (Array.isArray(card.collocations) && card.collocations.length) {
      card.collocations.forEach((col) => {
        const chip = document.createElement("span");
        chip.className = "text-[11px] font-medium px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-500/25";
        chip.textContent = col;
        elBackCollocationsWrap.appendChild(chip);
      });
    }

    // === Typing Mode ===
    elTypingTopic.textContent = card.topicLabel || card.topic;
    elTypingPos.textContent = `${card.pos || ""}${card.grammar ? " " + card.grammar : ""}`;
    elTypingLevel.textContent = card.level || "A1";
    elTypingMeaning.textContent = card.meaning;
    elTypingDefEn.textContent = card.definitionEn || "";

    const visualTyping = visualizer.render(card, { hideWord: true });
    elTypingVisualSvg.innerHTML = visualTyping.svg;
    resetTypingUIForCurrentCard();
  }

  // === Mode 3: Paginated Word List ===
  function renderWordList() {
    elWordListGrid.innerHTML = "";
    if (!deck.length) return;

    const total = deck.length;
    const totalPages = Math.max(1, Math.ceil(total / LIST_PAGE_SIZE));
    listPage = Math.max(1, Math.min(listPage, totalPages));
    const startIdx = (listPage - 1) * LIST_PAGE_SIZE;
    const endIdx = Math.min(total, startIdx + LIST_PAGE_SIZE);

    elListSummary.textContent = `Hiển thị ${startIdx + 1}–${endIdx} / ${total} từ`;
    elListPageInfo.textContent = `Trang ${listPage} / ${totalPages}`;
    elBtnListPrev.disabled = listPage <= 1;
    elBtnListNext.disabled = listPage >= totalPages;
    elBtnListPrev.classList.toggle("opacity-50", listPage <= 1);
    elBtnListNext.classList.toggle("opacity-50", listPage >= totalPages);
    elListPagination.classList.toggle("hidden", totalPages <= 1);

    const masteredSet = new Set(state.masteredIds);
    const reviewSet = new Set(state.reviewIds);
    const frag = document.createDocumentFragment();

    for (let i = startIdx; i < endIdx; i++) {
      const card = deck[i];
      const idx = i;
      const isMastered = masteredSet.has(card.id);
      const isReview = reviewSet.has(card.id);

      const item = document.createElement("div");
      item.className = "word-list-item rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-sm flex items-start justify-between gap-3 transition-all cursor-pointer";

      const statusBadge = isMastered
        ? `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">Đã thuộc</span>`
        : isReview
        ? `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">Ôn lại</span>`
        : `<span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">Chưa học</span>`;

      const left = document.createElement("div");
      left.className = "flex-1 min-w-0";
      left.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5 mb-1">
          <span class="text-base font-bold text-slate-900 dark:text-white">${escapeText(card.word)}</span>
          <span class="text-xs italic text-indigo-600 dark:text-indigo-400">${escapeText(card.pos || "")}</span>
          <span class="text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeText(card.level || "A1")}</span>
          ${statusBadge}
        </div>
        <p class="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">${escapeText(card.ipaUK || "")}</p>
        <p class="text-sm font-medium text-slate-700 dark:text-slate-200">${escapeText(card.meaning)}</p>
        <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-1">${escapeText(card.topicLabel || card.topic)}</p>
      `;

      const right = document.createElement("div");
      right.className = "flex flex-col items-end gap-1.5 shrink-0";

      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "w-8 h-8 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-300 hover:text-indigo-600 flex items-center justify-center cursor-pointer";
      speakBtn.title = "Nghe phát âm";
      speakBtn.setAttribute("aria-label", `Nghe phát âm ${card.word}`);
      speakBtn.innerHTML = `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M15.54 8.46a5 5 0 010 7.07"></path></svg>`;
      speakBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const ok = speech.speak(card.word, state.accent, 0.9);
        if (!ok) showToast("Trình duyệt không hỗ trợ Web Speech API");
      });

      const studyBtn = document.createElement("button");
      studyBtn.type = "button";
      studyBtn.className = "px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[11px] font-semibold hover:bg-indigo-100 cursor-pointer";
      studyBtn.textContent = "Học thẻ";
      studyBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        jumpToCard(idx, "flashcard");
      });

      right.appendChild(speakBtn);
      right.appendChild(studyBtn);
      item.appendChild(left);
      item.appendChild(right);

      item.addEventListener("click", () => jumpToCard(idx, "flashcard"));
      frag.appendChild(item);
    }

    elWordListGrid.appendChild(frag);
  }

  function escapeText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function jumpToCard(idx, targetMode) {
    currentIndex = Math.max(0, Math.min(idx, deck.length - 1));
    setFlipped(false, true);
    setStudyMode(targetMode || "flashcard");
    renderCard();
  }

  // === Typing Mode Verification Logic (LCS Character Diff + Normalized Spaces + Aliases) ===
  function cleanAnswer(str) {
    return String(str || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function isCorrectSpelling(userInput, targetWord) {
    const cleanUser = cleanAnswer(userInput);
    const cleanTarget = cleanAnswer(targetWord);
    if (cleanUser === cleanTarget) return true;
    const aliases = SPELLING_ALIASES[cleanTarget] || [];
    return aliases.includes(cleanUser);
  }

  function computeLcsOps(u, t) {
    const m = u.length;
    const n = t.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (u[i] === t[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const ops = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (u[i] === t[j]) {
        ops.push({ type: "match", ch: u[i] });
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        ops.push({ type: "extra", ch: u[i] });
        i++;
      } else {
        ops.push({ type: "miss", ch: t[j] });
        j++;
      }
    }
    while (i < m) ops.push({ type: "extra", ch: u[i++] });
    while (j < n) ops.push({ type: "miss", ch: t[j++] });
    return ops;
  }

  function renderLetterDiff(userInput, targetWord) {
    elTypingDiffRow.innerHTML = "";
    const u = cleanAnswer(userInput);
    const t = cleanAnswer(targetWord);
    const ops = computeLcsOps(u, t);

    ops.forEach((op) => {
      const span = document.createElement("span");
      const displayChar = op.ch === " " ? "␣" : op.ch;
      if (op.type === "match") {
        span.className = "px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-bold";
        span.textContent = displayChar;
      } else if (op.type === "extra") {
        span.className = "px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 font-bold line-through";
        span.textContent = displayChar;
      } else {
        span.className = "px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold";
        span.textContent = op.ch === " " ? "␣" : "_";
      }
      elTypingDiffRow.appendChild(span);
    });
  }

  function handleTypingSubmit(e) {
    e.preventDefault();
    if (!deck.length) return;
    const card = deck[currentIndex];

    if (typingSolvedCurrent) {
      goNext();
      setTimeout(() => elInputTypingAnswer.focus(), 50);
      return;
    }

    const answer = elInputTypingAnswer.value || "";
    if (!answer.trim()) {
      showToast("Hãy nhập từ tiếng Anh trước khi kiểm tra");
      elInputTypingAnswer.focus();
      return;
    }

    const correct = isCorrectSpelling(answer, card.word);
    elTypingFeedback.classList.remove("hidden");

    if (correct) {
      typingSolvedCurrent = true;
      typingCorrectCount++;
      typingStreak++;
      elTypingStreakPill.textContent = `Đúng: ${typingCorrectCount} · Chuỗi: ${typingStreak}`;

      elInputTypingAnswer.className = "flex-1 px-4 py-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-500/10 text-base font-semibold text-emerald-800 dark:text-emerald-300 focus:outline-none transition-colors";
      elTypingFeedback.className = "rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-3.5 text-sm flex flex-col gap-2";
      elTypingFeedbackTitle.className = "font-bold text-emerald-700 dark:text-emerald-300";
      elTypingFeedbackTitle.textContent = "Chính xác! Nhấn Enter lần nữa để qua từ tiếp theo.";
      elBtnTypingReveal.classList.add("hidden");

      renderLetterDiff(card.word, card.word);
      elTypingAnswerInfo.textContent = `${card.word} · UK ${card.ipaUK || ""} · US ${card.ipaUS || ""}${card.exampleEn ? ` — "${card.exampleEn}"` : ""}`;
      elTypingAnswerInfo.classList.remove("hidden");

      state.reviewIds = state.reviewIds.filter((id) => id !== card.id);
      if (!state.masteredIds.includes(card.id)) {
        state.masteredIds.push(card.id);
      }
      storage.save(state);

      const allCards = getAllCards();
      const agg = computeAggregates(allCards);
      renderProgress(agg);
      renderFilterUI(allCards, agg, getAllTopics());
      updateCardStatusPill(card);
      speech.speak(card.word, state.accent, 0.92);
    } else {
      typingStreak = 0;
      elTypingStreakPill.textContent = `Đúng: ${typingCorrectCount} · Chuỗi: ${typingStreak}`;

      elInputTypingAnswer.className = "flex-1 px-4 py-3 rounded-2xl border-2 border-rose-400 bg-rose-50/40 dark:bg-rose-500/10 text-base font-semibold text-rose-700 dark:text-rose-300 focus:outline-none transition-colors";
      elTypingFeedback.className = "rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 p-3.5 text-sm flex flex-col gap-2";
      elTypingFeedbackTitle.className = "font-bold text-rose-700 dark:text-rose-300";
      elTypingFeedbackTitle.textContent = "Chưa chính xác — Kiểm tra ký tự thừa (gạch ngang) hoặc thiếu (_):";
      elBtnTypingReveal.classList.remove("hidden");

      renderLetterDiff(answer, card.word);
    }
  }

  function showTypingHint() {
    if (!deck.length) return;
    const word = deck[currentIndex].word;
    hintRevealLevel = Math.min(word.length, hintRevealLevel + 1);
    const chars = word.split("").map((ch, idx) => {
      if (ch === " ") return " / ";
      if (ch === "-") return "-";
      if (idx < hintRevealLevel || idx === word.length - 1) return ch;
      return "_";
    });
    elTypingHintDisplay.textContent = chars.join(" ");
    elTypingHintDisplay.classList.remove("hidden");
    elInputTypingAnswer.focus();
  }

  function revealTypingAnswer() {
    if (!deck.length) return;
    const card = deck[currentIndex];
    elTypingAnswerInfo.textContent = `Đáp án chuẩn: ${card.word} (UK ${card.ipaUK || ""} · US ${card.ipaUS || ""})`;
    elTypingAnswerInfo.classList.remove("hidden");

    state.masteredIds = state.masteredIds.filter((id) => id !== card.id);
    if (!state.reviewIds.includes(card.id)) {
      state.reviewIds.push(card.id);
    }
    storage.save(state);

    const allCards = getAllCards();
    const agg = computeAggregates(allCards);
    renderProgress(agg);
    renderFilterUI(allCards, agg, getAllTopics());
    updateCardStatusPill(card);
    speech.speak(card.word, state.accent, 0.9);
  }

  // === Navigation ===
  function goNext() {
    clearTimeout(autoAdvanceTimer);
    if (deck.length <= 1) return;
    currentIndex = (currentIndex + 1) % deck.length;
    setFlipped(false, true);
    renderCard();
    if (activeMode === "typing") setTimeout(() => elInputTypingAnswer.focus(), 40);
  }

  function goPrev() {
    clearTimeout(autoAdvanceTimer);
    if (deck.length <= 1) return;
    currentIndex = (currentIndex - 1 + deck.length) % deck.length;
    setFlipped(false, true);
    renderCard();
    if (activeMode === "typing") setTimeout(() => elInputTypingAnswer.focus(), 40);
  }

  function markCard(status) {
    if (!deck.length) return;
    clearTimeout(autoAdvanceTimer);
    const card = deck[currentIndex];

    state.masteredIds = state.masteredIds.filter((id) => id !== card.id);
    state.reviewIds = state.reviewIds.filter((id) => id !== card.id);

    if (status === "mastered") {
      state.masteredIds.push(card.id);
      showToast(`Đã thuộc: "${card.word}"`);
    } else {
      state.reviewIds.push(card.id);
      showToast(`Đã thêm "${card.word}" vào mục Cần ôn lại`);
    }

    storage.save(state);

    // If current filter excludes this newly-marked card, rebuild cleanly
    const shouldRebuild =
      (state.activeTopic === "review" && status === "mastered") ||
      (state.activeStatus === "new") ||
      (state.activeStatus === "review" && status === "mastered") ||
      (state.activeStatus === "mastered" && status === "review");

    if (shouldRebuild) {
      buildDeck(true);
      return;
    }

    const allCards = getAllCards();
    const agg = computeAggregates(allCards);
    renderFilterUI(allCards, agg, getAllTopics());
    renderProgress(agg);
    updateCardStatusPill(card);

    if (deck.length > 1) {
      autoAdvanceTimer = setTimeout(() => goNext(), 220);
    } else {
      renderCard();
    }
  }

  function speakWord(accentOverride) {
    if (!deck.length) return;
    const ok = speech.speak(deck[currentIndex].word, accentOverride || state.accent, 0.9);
    if (!ok) showToast("Trình duyệt không hỗ trợ Web Speech API");
  }

  function speakCurrentExample() {
    if (!deck.length) return;
    const ex = deck[currentIndex].exampleEn;
    if (!ex) {
      showToast("Thẻ này chưa có câu ví dụ");
      return;
    }
    const ok = speech.speak(ex, state.accent, 0.92);
    if (!ok) showToast("Trình duyệt không hỗ trợ Web Speech API");
  }

  // === JSON Import & Export Engine (Non-destructive merge & full deduplication) ===
  function extractVisualFromItem(item) {
    let rawSvg = "";
    let caption = item.visualCaption ? String(item.visualCaption).trim() : "";
    if (typeof item.visualSvg === "string") rawSvg = item.visualSvg.trim();
    else if (typeof item.visual === "string" && item.visual.trim().startsWith("<svg")) rawSvg = item.visual.trim();
    else if (item.visual && typeof item.visual === "object") {
      if (typeof item.visual.svg === "string") rawSvg = item.visual.svg.trim();
      if (!caption && item.visual.caption) caption = String(item.visual.caption).trim();
    } else if (typeof item.svg === "string") rawSvg = item.svg.trim();
    return { rawSvg, caption };
  }

  function normalizeCard(item, idx, existingIds) {
    if (!item || typeof item !== "object" || !item.word || !item.meaning) return null;
    const safeTopic = (item.topic || "custom").toString().toLowerCase().replace(/[^a-z0-9_-]/g, "") || "custom";
    let safeId = item.id ? String(item.id).trim() : `${safeTopic}-${Date.now()}-${idx}`;
    while (existingIds.has(safeId)) {
      safeId = `${safeId}-${Date.now().toString().slice(-4)}-${idx}`;
    }
    existingIds.add(safeId);

    const vis = extractVisualFromItem(item);
    const validSvg = vis.rawSvg && visualizer.sanitizeSvg(vis.rawSvg) ? vis.rawSvg : "";

    return {
      id: safeId,
      topic: safeTopic,
      topicLabel: item.topicLabel ? String(item.topicLabel).trim() : "Tự thêm",
      level: ["A1", "A2", "B1", "B2"].includes(item.level) ? item.level : "A1",
      word: String(item.word).trim(),
      pos: item.pos ? String(item.pos).trim() : "noun",
      grammar: item.grammar ? String(item.grammar).trim() : "",
      ipaUK: item.ipaUK || item.ipa || "",
      ipaUS: item.ipaUS || item.ipaUK || item.ipa || "",
      definitionEn: item.definitionEn || "",
      meaning: String(item.meaning).trim(),
      collocations: Array.isArray(item.collocations) ? item.collocations.filter((x) => typeof x === "string") : [],
      exampleEn: item.exampleEn || "",
      exampleVi: item.exampleVi || "",
      visualCaption: vis.caption,
      visualSvg: validSvg
    };
  }

  function processJsonPayload(rawText) {
    showImportError("");
    const trimmed = (rawText || "").trim();
    if (!trimmed) {
      showImportError("Nội dung JSON đang trống.");
      return;
    }

    let cleaned = trimmed;
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    }

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      showImportError("Lỗi cú pháp JSON: " + err.message);
      return;
    }

    // Backup restore mode (non-destructive merge)
    if (parsed && !Array.isArray(parsed) && typeof parsed === "object") {
      if (parsed.type === "lexiflip-backup" || Array.isArray(parsed.customCards) || Array.isArray(parsed.masteredIds)) {
        const legacyMap = window.VOCAB_LEGACY_ID_MAP || {};
        const builtInByWord = new Map(defaultCards.map((c) => [c.word.toLowerCase(), c]));
        const existingIds = new Set(getAllCards().map((c) => c.id));
        const existingWords = new Set(getAllCards().map((c) => c.word.toLowerCase()));
        const backupIdMap = {};
        let addedCards = 0;

        if (Array.isArray(parsed.customCards)) {
          parsed.customCards.forEach((item, idx) => {
            if (!item || typeof item !== "object" || !item.word || !item.meaning) return;
            const wKey = String(item.word).trim().toLowerCase();
            if (builtInByWord.has(wKey)) {
              if (item.id) backupIdMap[String(item.id)] = builtInByWord.get(wKey).id;
              return;
            }
            if (existingWords.has(wKey)) return;
            const norm = normalizeCard(item, idx, existingIds);
            if (norm) {
              if (item.id && item.id !== norm.id) backupIdMap[String(item.id)] = norm.id;
              state.customCards.push(norm);
              existingWords.add(wKey);
              addedCards++;
            }
          });
        }

        const remapBackupId = (id) => {
          if (backupIdMap[id]) return backupIdMap[id];
          if ((Number(parsed.version) || 0) < 5 && legacyMap[id]) return legacyMap[id];
          return id;
        };

        if (Array.isArray(parsed.masteredIds)) {
          state.masteredIds = Array.from(new Set([...state.masteredIds, ...parsed.masteredIds.map(remapBackupId)]));
        }
        if (Array.isArray(parsed.reviewIds)) {
          const masteredSet = new Set(state.masteredIds);
          state.reviewIds = Array.from(
            new Set([...state.reviewIds, ...parsed.reviewIds.map(remapBackupId)].filter((id) => !masteredSet.has(id)))
          );
        }
        if (parsed.visualOverrides && typeof parsed.visualOverrides === "object") {
          state.visualOverrides = { ...state.visualOverrides, ...parsed.visualOverrides };
        }

        const saved = storage.save(state);
        buildDeck(false);
        closeStudioModal();
        showToast(saved ? `Đã gộp sao lưu an toàn (+${addedCards} từ mới)` : "Đã nhập nhưng trình duyệt không thể lưu vào localStorage.");
        return;
      }

      if (Array.isArray(parsed.cards)) parsed = parsed.cards;
      else if (Array.isArray(parsed.data)) parsed = parsed.data;
    }

    if (!Array.isArray(parsed) || parsed.length === 0) {
      showImportError("File JSON phải là mảng từ vựng [...] hoặc file sao lưu LexiFlip hợp lệ.");
      return;
    }

    const existingIds = new Set(getAllCards().map((c) => c.id));
    const defaultWordSet = new Set(defaultCards.map((c) => c.word.toLowerCase()));
    const customByWord = new Map();
    (state.customCards || []).forEach((c) => {
      customByWord.set(c.word.toLowerCase(), c);
    });

    let added = 0;
    let updated = 0;
    let skipped = 0;

    parsed.forEach((item, idx) => {
      if (!item || typeof item !== "object" || !item.word || !item.meaning) return;
      const wKey = String(item.word).trim().toLowerCase();
      const vis = extractVisualFromItem(item);

      if (customByWord.has(wKey)) {
        const target = customByWord.get(wKey);
        let changed = false;
        if (vis.rawSvg && vis.rawSvg !== target.visualSvg && visualizer.sanitizeSvg(vis.rawSvg)) {
          target.visualSvg = vis.rawSvg;
          changed = true;
        }
        if (vis.caption && vis.caption !== target.visualCaption) {
          target.visualCaption = vis.caption;
          changed = true;
        }
        if (changed) updated++;
        else skipped++;
        return;
      }

      if (defaultWordSet.has(wKey)) {
        const old = (state.visualOverrides || {})[wKey];
        if (vis.rawSvg && visualizer.sanitizeSvg(vis.rawSvg) && (!old || old.visualSvg !== vis.rawSvg || old.visualCaption !== vis.caption)) {
          state.visualOverrides = { ...state.visualOverrides, [wKey]: { visualSvg: vis.rawSvg, visualCaption: vis.caption } };
          updated++;
          return;
        }
        skipped++;
        return;
      }

      const norm = normalizeCard(item, idx, existingIds);
      if (norm) {
        state.customCards.push(norm);
        customByWord.set(wKey, norm);
        added++;
      }
    });

    if (added === 0 && updated === 0 && skipped > 0) {
      showImportError(`Tất cả ${skipped} từ trong file đều đã có sẵn và không có thay đổi mới.`);
      return;
    }
    if (added === 0 && updated === 0) {
      showImportError("Không tìm thấy từ vựng hợp lệ (cần ít nhất trường word và meaning).");
      return;
    }

    const saved = storage.save(state);
    elTextareaJsonImport.value = "";
    buildDeck(false);
    closeStudioModal();
    const parts = [];
    if (added > 0) parts.push(`thêm ${added} từ`);
    if (updated > 0) parts.push(`cập nhật mô phỏng ${updated} từ`);
    if (skipped > 0) parts.push(`bỏ qua ${skipped} từ trùng`);
    showToast(saved ? `Hoàn tất: ${parts.join(", ")}!` : "Đã nhập nhưng trình duyệt không lưu được (hết dung lượng hoặc chế độ riêng tư).");
  }

  function handleFileSelected(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".json") && file.type !== "application/json") {
      showImportError("Vui lòng chọn đúng file có đuôi .json.");
      return;
    }
    const reader = new FileReader();
    reader.onload = function (ev) {
      processJsonPayload(String(ev.target.result || ""));
    };
    reader.onerror = function () {
      showImportError("Không thể đọc file. Vui lòng thử lại.");
    };
    reader.readAsText(file, "utf-8");
  }

  function downloadJsonFile(dataObj, filename) {
    const jsonStr = JSON.stringify(dataObj, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function getDateStamp() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function updatePromptPreview() {
    const topicVal = (elInputPromptTopic.value || "Mua sắm").trim();
    const levelVal = elInputPromptLevel.value || "A1–B2";
    const countVal = Math.max(1, Math.min(30, parseInt(elInputPromptCount.value, 10) || 10));

    let tpl = window.CAMBRIDGE_PROMPT_TEMPLATE || "";
    tpl = tpl
      .replace("[SỐ_LƯỢNG, ví dụ: 10]", String(countVal))
      .replace("[TÊN_CHỦ_ĐỀ, ví dụ: Mua sắm / Sức khỏe / Công nghệ]", topicVal)
      .replace(/\(trình độ A1–(?:A2|B2)\)/g, `(trình độ ${levelVal})`);
    elTextareaPrompt.value = tpl;
  }

  // === Tab 1: Create Word Live Preview & Submit ===
  function updateCreateVisualPreview() {
    const draft = {
      word: (elNewWord.value || "").trim() || "get up",
      meaning: (elNewMeaning.value || "").trim(),
      pos: elNewPos.value || "noun",
      topicLabel: (elNewTopic.value || "").trim() || "Tự thêm"
    };
    // Use render() so exact SCENES, particle phrasals, and semantic archetypes all match!
    const sim = visualizer.render(draft, { hideWord: false });
    elCreateVisualPreview.innerHTML = sim.svg;
    elCreateVisualCaption.textContent = sim.caption;
  }

  function resolveTopicIdFromLabel(label) {
    const clean = label.trim().toLowerCase();
    const existing = getAllTopics().find(
      (t) => t.id !== "all" && t.id !== "review" && (t.label.toLowerCase() === clean || t.id.toLowerCase() === clean)
    );
    if (existing) return { id: existing.id, label: existing.label };
    const safeTopic =
      label
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "custom";
    return { id: safeTopic, label: label.trim() || "Tự thêm" };
  }

  function handleCreateWordSubmit(e) {
    e.preventDefault();
    const word = (elNewWord.value || "").trim();
    const meaning = (elNewMeaning.value || "").trim();
    if (!word || !meaning) {
      showToast("Vui lòng nhập Từ tiếng Anh và Nghĩa tiếng Việt");
      return;
    }

    const wKey = word.toLowerCase();
    const allCards = getAllCards();
    const duplicate = allCards.find((c) => c.word.toLowerCase() === wKey);
    if (duplicate) {
      showToast(`Từ "${word}" đã có sẵn trong mục "${duplicate.topicLabel}"!`);
      return;
    }

    const topicInfo = resolveTopicIdFromLabel(elNewTopic.value || "Tự thêm");
    const existingIds = new Set(allCards.map((c) => c.id));
    let safeId = `${topicInfo.id}-${Date.now()}`;
    while (existingIds.has(safeId)) safeId += "x";

    const draftCard = {
      id: safeId,
      topic: topicInfo.id,
      topicLabel: topicInfo.label,
      level: elNewLevel ? elNewLevel.value : "A1",
      word: word,
      pos: elNewPos.value || "noun",
      grammar: elNewPos.value === "noun" ? "[C]" : "",
      ipaUK: (elNewIpa.value || "").trim(),
      ipaUS: (elNewIpa.value || "").trim(),
      definitionEn: "",
      meaning: meaning,
      collocations: [],
      exampleEn: (elNewExampleEn.value || "").trim() || `I am practicing the word "${word}" today.`,
      exampleVi: (elNewExampleVi.value || "").trim() || `Hôm nay tôi đang luyện từ "${meaning}".`
    };

    // Generate hideWord-safe SVG so Typing Mode never leaks answers
    const sim = visualizer.render(draftCard, { hideWord: true });
    draftCard.visualCaption = sim.caption;
    // Keep visualSvg dynamic unless it's a pure icon/scene (without "? ? ?")
    if (!sim.svg.includes("? ? ?")) {
      draftCard.visualSvg = sim.svg.trim();
    }

    state.customCards.push(draftCard);
    state.activeTopic = topicInfo.id;
    state.activeLevel = "all";
    state.activeStatus = "all";
    searchQuery = "";
    elInputSearch.value = "";
    elBtnClearSearch.classList.add("hidden");
    storage.save(state);

    elNewWord.value = "";
    elNewMeaning.value = "";
    elNewIpa.value = "";
    elNewExampleEn.value = "";
    elNewExampleVi.value = "";

    buildDeck(false);
    const newIdx = deck.findIndex((c) => c.id === draftCard.id);
    if (newIdx >= 0) {
      currentIndex = newIdx;
      setStudyMode("flashcard");
      renderCard();
    }
    closeStudioModal();
    showToast(`Đã tạo "${word}" kèm mô phỏng trực quan!`);
  }

  function switchStudioTab(tab) {
    const isCreate = tab === "create";
    const isImport = tab === "import";
    const isPrompt = tab === "prompt";

    elTabPanelCreate.classList.toggle("hidden", !isCreate);
    elTabPanelImport.classList.toggle("hidden", !isImport);
    elTabPanelPrompt.classList.toggle("hidden", !isPrompt);

    const activeTabCls = "px-3.5 py-2 text-xs sm:text-sm font-semibold border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 cursor-pointer";
    const inactiveTabCls = "px-3.5 py-2 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer";
    elTabBtnCreate.className = isCreate ? activeTabCls : inactiveTabCls;
    elTabBtnImport.className = isImport ? activeTabCls : inactiveTabCls;
    elTabBtnPrompt.className = isPrompt ? activeTabCls : inactiveTabCls;
  }

  function openStudioModal() {
    updatePromptPreview();
    updateCreateVisualPreview();
    showImportError("");
    elStudioModal.classList.remove("hidden");
  }

  function closeStudioModal() {
    elStudioModal.classList.add("hidden");
  }

  // === Event Listeners ===
  elBtnTheme.addEventListener("click", toggleTheme);
  elBtnAccentUK.addEventListener("click", () => setAccent("en-GB"));
  elBtnAccentUS.addEventListener("click", () => setAccent("en-US"));
  elBtnShuffle.addEventListener("click", shuffleDeck);

  elBtnModeFlashcard.addEventListener("click", () => setStudyMode("flashcard"));
  elBtnModeTyping.addEventListener("click", () => setStudyMode("typing"));
  elBtnModeList.addEventListener("click", () => setStudyMode("list"));

  // Search input with lightweight debounce
  elInputSearch.addEventListener("input", () => {
    const val = elInputSearch.value || "";
    elBtnClearSearch.classList.toggle("hidden", !val.length);
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      searchQuery = val;
      buildDeck(false);
    }, 120);
  });

  elBtnClearSearch.addEventListener("click", () => {
    elInputSearch.value = "";
    searchQuery = "";
    elBtnClearSearch.classList.add("hidden");
    buildDeck(false);
    elInputSearch.focus();
  });

  elSelectTopic.addEventListener("change", () => {
    state.activeTopic = elSelectTopic.value || "all";
    storage.save(state);
    buildDeck(false);
  });

  elBtnToggleTopics.addEventListener("click", () => {
    topicDrawerOpen = !topicDrawerOpen;
    elTopicDrawer.classList.toggle("hidden", !topicDrawerOpen);
    elBtnToggleTopics.classList.toggle("border-indigo-500", topicDrawerOpen);
    elBtnToggleTopics.classList.toggle("text-indigo-600", topicDrawerOpen);
  });

  elBtnListPrev.addEventListener("click", () => {
    if (listPage > 1) {
      listPage--;
      renderWordList();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  elBtnListNext.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(deck.length / LIST_PAGE_SIZE));
    if (listPage < totalPages) {
      listPage++;
      renderWordList();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  elBtnReset.addEventListener("click", () => {
    if (!state.masteredIds.length && !state.reviewIds.length) {
      showToast("Tiến độ hiện đang trống");
      return;
    }
    if (window.confirm("Bạn có chắc muốn đặt lại toàn bộ tiến độ học không?")) {
      state = storage.resetProgress(state);
      buildDeck(false);
      showToast("Đã đặt lại toàn bộ tiến độ");
    }
  });

  elBtnBackAll.addEventListener("click", () => {
    state.activeTopic = "all";
    state.activeLevel = "all";
    state.activeStatus = "all";
    searchQuery = "";
    elInputSearch.value = "";
    elBtnClearSearch.classList.add("hidden");
    storage.save(state);
    buildDeck(false);
  });

  // Visual click replays animation + speaks word without flipping
  elFrontVisualBox.addEventListener("click", (e) => {
    e.stopPropagation();
    elFrontVisualSvg.classList.remove("sim-replay");
    void elFrontVisualSvg.offsetWidth;
    elFrontVisualSvg.classList.add("sim-replay");
    speakWord();
  });

  // Mobile Touch Swipe on Flashcard (Left = Next, Right = Prev)
  let touchStartX = 0;
  let touchStartY = 0;
  let swipedRecently = false;
  elCardScene.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        swipedRecently = false;
      }
    },
    { passive: true }
  );
  elCardScene.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        swipedRecently = true;
        if (dx < 0) goNext();
        else goPrev();
        setTimeout(() => {
          swipedRecently = false;
        }, 250);
      }
    },
    { passive: true }
  );

  elCardScene.addEventListener("click", (e) => {
    if (swipedRecently) return;
    if (e.target.closest("button") || e.target.closest("#front-visual-box")) return;
    setFlipped(!isFlipped);
  });

  elBtnFlip.addEventListener("click", () => setFlipped(!isFlipped));
  elBtnPrev.addEventListener("click", goPrev);
  elBtnNext.addEventListener("click", goNext);

  elBtnSpeakUK.addEventListener("click", (e) => {
    e.stopPropagation();
    speakWord("en-GB");
  });

  elBtnSpeakUS.addEventListener("click", (e) => {
    e.stopPropagation();
    speakWord("en-US");
  });

  elBtnSpeakExample.addEventListener("click", (e) => {
    e.stopPropagation();
    speakCurrentExample();
  });

  elBtnMarkReview.addEventListener("click", () => markCard("review"));
  elBtnMarkMastered.addEventListener("click", () => markCard("mastered"));

  // Typing Mode Listeners
  elTypingForm.addEventListener("submit", handleTypingSubmit);
  elBtnTypingListen.addEventListener("click", () => speakWord());
  elBtnTypingHint.addEventListener("click", showTypingHint);
  elBtnTypingReveal.addEventListener("click", revealTypingAnswer);

  // Studio Modal Listeners
  elBtnOpenStudio.addEventListener("click", openStudioModal);
  elBtnCloseStudio.addEventListener("click", closeStudioModal);
  elStudioModal.addEventListener("click", (e) => {
    if (e.target === elStudioModal) closeStudioModal();
  });
  elTabBtnCreate.addEventListener("click", () => switchStudioTab("create"));
  elTabPanelCreate.addEventListener("submit", handleCreateWordSubmit);
  elNewWord.addEventListener("input", updateCreateVisualPreview);
  elNewMeaning.addEventListener("input", updateCreateVisualPreview);
  elNewPos.addEventListener("change", updateCreateVisualPreview);
  elNewTopic.addEventListener("input", updateCreateVisualPreview);
  elTabBtnImport.addEventListener("click", () => switchStudioTab("import"));
  elTabBtnPrompt.addEventListener("click", () => switchStudioTab("prompt"));

  elBtnPickFile.addEventListener("click", (e) => {
    e.stopPropagation();
    elInputFileJson.value = "";
    elInputFileJson.click();
  });

  elDropzone.addEventListener("click", () => {
    elInputFileJson.value = "";
    elInputFileJson.click();
  });

  elInputFileJson.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleFileSelected(file);
  });

  elDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    elDropzone.classList.add("is-dragover");
  });

  elDropzone.addEventListener("dragleave", () => {
    elDropzone.classList.remove("is-dragover");
  });

  elDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    elDropzone.classList.remove("is-dragover");
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleFileSelected(file);
  });

  elBtnExportAll.addEventListener("click", () => {
    const all = getAllCards();
    downloadJsonFile(all, `lexiflip-cambridge-all-${getDateStamp()}.json`);
    showToast(`Đã xuất ${all.length} từ vựng ra file .json`);
  });

  elBtnExportCustom.addEventListener("click", () => {
    const custom = state.customCards || [];
    if (!custom.length) {
      showToast("Bạn chưa có từ tự thêm nào để xuất");
      return;
    }
    downloadJsonFile(custom, `lexiflip-custom-vocab-${getDateStamp()}.json`);
    showToast(`Đã xuất ${custom.length} từ tự thêm ra file .json`);
  });

  elBtnExportBackup.addEventListener("click", () => {
    const backup = {
      type: "lexiflip-backup",
      version: 5.0,
      exportedAt: new Date().toISOString(),
      masteredIds: state.masteredIds,
      reviewIds: state.reviewIds,
      customCards: state.customCards || [],
      visualOverrides: state.visualOverrides || {}
    };
    downloadJsonFile(backup, `lexiflip-backup-${getDateStamp()}.json`);
    showToast("Đã tải file sao lưu tiến độ & từ vựng!");
  });

  elBtnImportJson.addEventListener("click", () => {
    processJsonPayload(elTextareaJsonImport.value);
  });

  // Single unified Clear Custom button that properly cleans customCards, visualOverrides, and orphaned progress IDs
  elBtnClearCustom.addEventListener("click", () => {
    const n = (state.customCards || []).length;
    const ovCount = Object.keys(state.visualOverrides || {}).length;
    if (!n && !ovCount) {
      showToast("Chưa có từ tùy chỉnh nào");
      return;
    }
    if (window.confirm(`Xóa toàn bộ ${n} từ đã tự thêm/nhập (và các hình ghi đè) khỏi trình duyệt này?`)) {
      const customIds = new Set((state.customCards || []).map((c) => c.id));
      state.customCards = [];
      state.visualOverrides = {};
      state.masteredIds = state.masteredIds.filter((id) => !customIds.has(id));
      state.reviewIds = state.reviewIds.filter((id) => !customIds.has(id));
      state.activeTopic = "all";
      storage.save(state);
      buildDeck(false);
      showToast(`Đã xóa ${n} từ tùy chỉnh`);
    }
  });

  elInputPromptTopic.addEventListener("input", updatePromptPreview);
  elInputPromptLevel.addEventListener("change", updatePromptPreview);
  elInputPromptCount.addEventListener("input", updatePromptPreview);

  elBtnCopyPrompt.addEventListener("click", () => {
    elTextareaPrompt.select();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(elTextareaPrompt.value)
        .then(() => {
          showToast("Đã sao chép Prompt chuẩn Cambridge!");
        })
        .catch(() => {
          document.execCommand("copy");
          showToast("Đã sao chép Prompt!");
        });
    } else {
      document.execCommand("copy");
      showToast("Đã sao chép Prompt!");
    }
  });

  // Keyboard Shortcuts (Safe against button/input double-triggers)
  document.addEventListener("keydown", (e) => {
    if (!elStudioModal.classList.contains("hidden")) {
      if (e.key === "Escape") closeStudioModal();
      return;
    }
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.code === "Space" && activeMode === "flashcard") {
      // Prevent native button activation if a button currently has focus
      if (tag === "BUTTON") e.target.blur();
      e.preventDefault();
      if (deck.length) setFlipped(!isFlipped);
    } else if (e.key === "ArrowRight" && activeMode !== "list") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft" && activeMode !== "list") {
      e.preventDefault();
      goPrev();
    } else if (e.key.toLowerCase() === "s" && activeMode !== "list") {
      e.preventDefault();
      speakWord();
    } else if (e.key === "1" && activeMode === "flashcard" && isFlipped) {
      e.preventDefault();
      markCard("review");
    } else if (e.key === "2" && activeMode === "flashcard" && isFlipped) {
      e.preventDefault();
      markCard("mastered");
    }
  });

  // Init
  applyTheme();
  applyAccentUI();
  setStudyMode("flashcard");
  buildDeck(false);
})();
