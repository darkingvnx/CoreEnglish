(() => {
  'use strict';

  const STORAGE_KEY = 'nativecore_lessons_v2';
  const THEME_KEY = 'nativecore_theme_v1';
  const PROGRESS_KEY = 'nativecore_progress_v1';
  const GROUP_LABELS = { preposition: 'Giới từ', verb: 'Động từ', phrasal_verb: 'Cụm động từ', adjective: 'Tính từ', noun: 'Danh từ', other: 'Khác' };
  const GROUP_ORDER = ['preposition', 'verb', 'phrasal_verb', 'adjective', 'noun', 'other'];

  const state = {
    mode: 'core',
    railQuery: '',
    railExpanded: false,
    railGroup: 'all',
    railScope: 'word',
    progress: { learned: {}, fav: {}, recent: [] },
    data: { schema_version: '2.0', core_words: [], sentence_frames: [], roleplay_scenarios: [] },
    activeWordId: null,
    activeFrameId: null,
    selectedSlots: [],
    currentSentenceText: '',
    activeRoleplayId: null,
    rpCursor: 0,
    rpHistory: [],
    rpCompleted: false,
    speechRate: 1.0,
    isRecording: false,
    recognition: null
  };

  let el = {};

  function collectDOM() {
    el = {
      modeTabs: Array.from(document.querySelectorAll('.mode-tab')),
      btnSpeedToggle: document.getElementById('btn-speed-toggle'),
      btnOpenImport: document.getElementById('btn-open-import'),
      btnThemeToggle: document.getElementById('btn-theme-toggle'),
      railSearch: document.getElementById('rail-search'),
      btnRailExpand: document.getElementById('btn-rail-expand'),
      pillRail: document.getElementById('pill-rail'),
      railTabs: document.getElementById('rail-tabs'),
      railScroller: document.getElementById('rail-scroller'),
      railGrid: document.getElementById('rail-grid'),
      railPrev: document.getElementById('rail-prev'),
      railNext: document.getElementById('rail-next'),
      btnFavWord: document.getElementById('btn-fav-word'),
      btnLearnedWord: document.getElementById('btn-learned-word'),
      importReport: document.getElementById('import-report'),
      btnCheckJson: document.getElementById('btn-check-json'),

      panelCore: document.getElementById('panel-core'),
      panelChunks: document.getElementById('panel-chunks'),
      panelRoleplay: document.getElementById('panel-roleplay'),

      wordDisplay: document.getElementById('word-display'),
      wordPhonetic: document.getElementById('word-phonetic'),
      wordCategory: document.getElementById('word-category'),
      wordConcept: document.getElementById('word-concept'),
      btnSpeakWord: document.getElementById('btn-speak-word'),
      svgStageContainer: document.getElementById('svg-stage-container'),
      extensionsList: document.getElementById('extensions-list'),

      chunksHeading: document.getElementById('chunks-heading'),
      frameTabs: document.getElementById('frame-tabs'),
      liveSentenceText: document.getElementById('live-sentence-text'),
      btnRandomChunks: document.getElementById('btn-random-chunks'),
      btnSpeakSentence: document.getElementById('btn-speak-sentence'),
      chunkBuilder: document.getElementById('chunk-builder'),
      nativeLogicText: document.getElementById('native-logic-text'),
      vietnameseTrapText: document.getElementById('vietnamese-trap-text'),

      rpTitle: document.getElementById('rp-title'),
      rpNpcMeta: document.getElementById('rp-npc-meta'),
      btnRpRestart: document.getElementById('btn-rp-restart'),
      rpContext: document.getElementById('rp-context'),
      rpChatStream: document.getElementById('rp-chat-stream'),
      btnCue1: document.getElementById('btn-cue-1'),
      btnCue2: document.getElementById('btn-cue-2'),
      btnCue3: document.getElementById('btn-cue-3'),
      rpCuePanel: document.getElementById('rp-cue-panel'),
      rpForm: document.getElementById('rp-form'),
      btnRpMic: document.getElementById('btn-rp-mic'),
      rpInput: document.getElementById('rp-input'),
      btnRpSend: document.getElementById('btn-rp-send'),

      importModal: document.getElementById('import-modal'),
      btnCloseImport: document.getElementById('btn-close-import'),
      btnCancelImport: document.getElementById('btn-cancel-import'),
      jsonFileInput: document.getElementById('json-file-input'),
      btnExportJson: document.getElementById('btn-export-json'),
      btnExportAdded: document.getElementById('btn-export-added'),
      exportProgress: document.getElementById('export-progress'),
      btnResetData: document.getElementById('btn-reset-data'),
      jsonTextarea: document.getElementById('json-textarea'),
      importStatus: document.getElementById('import-status'),
      btnApplyJson: document.getElementById('btn-apply-json')
    };
  }

  /* WEB SPEECH API */
  function speak(text, rate = state.speechRate) {
    if (!('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find(v => v.lang === 'en-US' && /Google|Natural|Samantha|Aria/i.test(v.name)) ||
      voices.find(v => v.lang.startsWith('en-'));
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  }

  function initSpeechRecognition() {
    if (!el.btnRpMic) return;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      el.btnRpMic.disabled = true;
      el.btnRpMic.title = 'Trình duyệt không hỗ trợ Speech-to-Text';
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => {
      state.isRecording = true;
      el.btnRpMic?.classList.add('recording');
      if (el.btnRpMic) el.btnRpMic.textContent = '⏹️ Đang nghe...';
    };
    rec.onresult = (e) => {
      if (el.rpInput) {
        el.rpInput.value = e.results[0][0].transcript;
        el.rpInput.focus();
      }
    };
    rec.onerror = () => stopRecordingUI();
    rec.onend = () => stopRecordingUI();
    state.recognition = rec;
  }

  function stopRecordingUI() {
    state.isRecording = false;
    el.btnRpMic?.classList.remove('recording');
    if (el.btnRpMic) el.btnRpMic.textContent = '🎤 Nói';
  }

  function toggleMic() {
    if (!state.recognition) return;
    if (state.isRecording) state.recognition.stop();
    else {
      try { state.recognition.start(); } catch (_) { stopRecordingUI(); }
    }
  }

  /* STATIC CRISP SVGS */
  function renderSchemaSVG(type, wordLabel) {
    const schemas = {
      on_contact: `
        <svg viewBox="0 0 560 195" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="280" y1="22" x2="280" y2="165" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M168 74 C184 74, 184 102, 168 102" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M102 64 H168 V108 C168 119 159 128 148 128 H122 C111 128 102 119 102 108 V64 Z" fill="var(--accent)"/>
          <text x="135" y="102" text-anchor="middle" fill="var(--bg-sheet)" font-size="15" font-weight="700">ON</text>
          <line x1="94" y1="130" x2="176" y2="130" stroke="var(--signal)" stroke-width="5" stroke-linecap="round"/>
          <rect x="48" y="133" width="176" height="12" rx="6" fill="var(--border-strong)"/>
          <text x="136" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Bám dính lên bề mặt</text>

          <circle cx="420" cy="60" r="32" fill="var(--signal-soft)"/>
          <path d="M402 60 C402 48 410 40 420 40 C430 40 438 48 438 60 C438 68 432 74 430 82 H410 C408 74 402 68 402 60 Z" fill="var(--signal)"/>
          <rect x="411" y="83" width="18" height="9" rx="3" fill="var(--border-strong)"/>
          <path d="M322 124 H514" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M420 92 V124" stroke="var(--border-strong)" stroke-width="2.5"/>
          <line x1="354" y1="124" x2="410" y2="124" stroke="var(--signal)" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="354" cy="124" r="5.5" fill="var(--accent)"/>
          <circle cx="410" cy="124" r="5.5" fill="var(--accent)"/>
          <text x="420" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Nối mạch • Duy trì hoạt động</text>
        </svg>`,
      get_transition: `
        <svg viewBox="0 0 560 195" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="280" y1="22" x2="280" y2="165" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <circle cx="62" cy="108" r="14" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="4 3"/>
          <text x="62" y="112" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-weight="700">A</text>
          <path d="M84 108 H180 M170 100 L182 108 L170 116" stroke="var(--signal)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M192 94 L218 72 L244 94 V124 H192 V94 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
          <rect x="211" y="104" width="14" height="20" rx="2" fill="var(--accent)"/>
          <text x="148" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Chạm tới đích đến (get home)</text>

          <text x="322" y="72" fill="var(--ink-muted)" font-size="11.5" font-weight="600">Chưa quen</text>
          <text x="480" y="72" fill="var(--accent)" font-size="11.5" font-weight="700">Đã quen</text>
          <rect x="322" y="86" width="200" height="24" rx="12" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="2"/>
          <rect x="326" y="90" width="140" height="16" rx="8" fill="var(--accent)"/>
          <text x="422" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Chuyển dịch trạng thái (A → B)</text>
        </svg>`,
      off_detach: `
        <svg viewBox="0 0 560 195" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="280" y1="22" x2="280" y2="165" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <rect x="106" y="40" width="64" height="44" rx="10" fill="var(--danger)"/>
          <text x="138" y="67" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">OFF</text>
          <path d="M138 122 V92 M131 99 L138 92 L145 99" stroke="var(--danger)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="52" y="130" width="172" height="12" rx="6" fill="var(--border-strong)"/>
          <text x="138" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Tách rời khỏi bề mặt</text>

          <line x1="316" y1="110" x2="356" y2="110" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
          <line x1="356" y1="110" x2="424" y2="66" stroke="var(--danger)" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="432" y1="110" x2="516" y2="110" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
          <circle cx="356" cy="110" r="6" fill="var(--danger)"/>
          <circle cx="432" cy="110" r="6" fill="var(--border-strong)"/>
          <text x="418" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Ngắt kết nối • Hủy / Trì hoãn</text>
        </svg>`,
      take_grasp: `
        <svg viewBox="0 0 560 195" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="280" y1="22" x2="280" y2="165" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <rect x="54" y="68" width="54" height="54" rx="12" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="2.5"/>
          <text x="81" y="99" text-anchor="middle" fill="var(--signal)" font-size="12" font-weight="700">OBJ</text>
          <path d="M120 95 H174 M165 88 L175 95 L165 102" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="212" cy="95" r="28" fill="var(--accent)"/>
          <text x="212" y="99" text-anchor="middle" fill="var(--bg-sheet)" font-size="12" font-weight="700">YOU</text>
          <text x="142" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Chủ động nắm lấy</text>

          <circle cx="416" cy="86" r="38" fill="var(--bg-canvas)" stroke="var(--accent)" stroke-width="3"/>
          <line x1="416" y1="86" x2="416" y2="62" stroke="var(--ink-primary)" stroke-width="3" stroke-linecap="round"/>
          <line x1="416" y1="86" x2="438" y2="86" stroke="var(--signal)" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="416" cy="86" r="4" fill="var(--accent)"/>
          <text x="416" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Tiêu tốn thời gian / nỗ lực</text>
        </svg>`,
      in_container: `
        <svg viewBox="0 0 560 195" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="280" y1="22" x2="280" y2="165" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <polygon points="88,68 124,48 214,48 178,68" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
          <rect x="88" y="68" width="90" height="68" fill="var(--accent-soft)" fill-opacity="0.55" stroke="var(--accent)" stroke-width="2.5"/>
          <polygon points="178,68 214,48 214,116 178,136" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
          <circle cx="136" cy="102" r="18" fill="var(--signal)"/>
          <text x="136" y="107" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">IN</text>
          <text x="148" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Nằm gọn bên trong (Container)</text>

          <path d="M342 62 H326 V126 H342" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M494 62 H510 V126 H494" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="358" y="76" width="120" height="36" rx="18" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="2"/>
          <text x="418" y="99" text-anchor="middle" fill="var(--signal)" font-size="13" font-weight="700">in 10 minutes</text>
          <text x="418" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5" font-weight="500">Trong giới hạn thời gian / trạng thái</text>
        </svg>`
    };

    if (schemas[type]) return schemas[type];

    return `
      <svg viewBox="0 0 560 195" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="280" cy="88" r="46" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>
        <circle cx="280" cy="88" r="30" fill="var(--accent)"/>
        <text x="280" y="94" text-anchor="middle" fill="var(--bg-sheet)" font-size="16" font-weight="700">${escapeHtml(wordLabel || 'CORE')}</text>
        <text x="280" y="166" text-anchor="middle" fill="var(--ink-muted)" font-size="12.5">Lược đồ Nghĩa lõi (Cognitive Core)</text>
      </svg>`;
  }

  /* MODE SWITCHER & SCALABLE PILL RAIL */
  function setMode(mode) {
    if (!['core', 'chunks', 'roleplay'].includes(mode)) return;
    state.mode = mode;
    state.railQuery = '';
    state.railScope = 'word';
    if (el.railSearch) el.railSearch.value = '';

    el.modeTabs.forEach(tab => {
      const isActive = tab.dataset.mode === mode;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    el.panelCore?.classList.toggle('active', mode === 'core');
    el.panelChunks?.classList.toggle('active', mode === 'chunks');
    el.panelRoleplay?.classList.toggle('active', mode === 'roleplay');

    syncToWord();
    renderPillRail();

    if (mode === 'roleplay' && state.activeRoleplayId && state.rpHistory.length === 0) {
      startRoleplay(state.activeRoleplayId);
    }
  }

  /* ---------- PROGRESS (đã học / yêu thích / gần đây) ---------- */
  function loadProgress() {
    try {
      const p = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      return { learned: p.learned || {}, fav: p.fav || {}, recent: Array.isArray(p.recent) ? p.recent : [] };
    } catch (_) { return { learned: {}, fav: {}, recent: [] }; }
  }
  function saveProgress() { try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress)); } catch (_) {} }
  function toggleFlag(kind) {
    const id = state.activeWordId; if (!id) return;
    if (state.progress[kind][id]) delete state.progress[kind][id]; else state.progress[kind][id] = true;
    saveProgress(); updateProgressButtons(); renderPillRail();
  }
  function updateProgressButtons() {
    const id = state.activeWordId;
    const fav = !!(id && state.progress.fav[id]), learned = !!(id && state.progress.learned[id]);
    if (el.btnFavWord) { el.btnFavWord.classList.toggle('on', fav); el.btnFavWord.setAttribute('aria-pressed', String(fav)); el.btnFavWord.textContent = fav ? '★ Đã lưu' : '☆ Yêu thích'; }
    if (el.btnLearnedWord) { el.btnLearnedWord.classList.toggle('on', learned); el.btnLearnedWord.setAttribute('aria-pressed', String(learned)); el.btnLearnedWord.textContent = learned ? '✓ Đã học' : '○ Đánh dấu đã học'; }
  }

  /* ---------- GROUPS ---------- */
  function wordGroup(w) { return w.group || (w.category === 'preposition' ? 'preposition' : w.category === 'verb' ? 'verb' : (w.category || 'other')); }
  function groupLabel(g) { return GROUP_LABELS[g] || (g ? g.charAt(0).toUpperCase() + String(g).slice(1).replace(/_/g, ' ') : 'Khác'); }
  function orderGroups(keys) {
    return keys.slice().sort((x, y) => {
      const ix = GROUP_ORDER.indexOf(x), iy = GROUP_ORDER.indexOf(y);
      return (ix < 0 ? 99 : ix) - (iy < 0 ? 99 : iy) || String(x).localeCompare(String(y));
    });
  }
  function sortedWords() {
    return state.data.core_words.map((w, i) => ({ w, i }))
      .sort((a, b) => ((a.w.order ?? 1e6) - (b.w.order ?? 1e6)) || (a.i - b.i)).map(x => x.w);
  }

  /* ---------- LIÊN KẾT TỪ LÕI ↔ KHUNG CÂU ↔ TÌNH HUỐNG ---------- */
  function activeWord() { return state.data.core_words.find(w => w.id === state.activeWordId) || null; }
  function escapeRe(t) { return String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function mentionsWord(text, word) {
    const w = String(word || '').toLowerCase(); if (!w) return false;
    return (String(text || '').toLowerCase().match(/[a-z']+/g) || []).some(t => t === w || (w.length >= 3 && t.startsWith(w) && t.length <= w.length + 4));
  }
  /* Ưu tiên trường word_ids; nếu thiếu thì suy từ id/tên khung hoặc chunk trong lời thoại */
  function itemRelatesToWord(kind, item, wordId) {
    if (Array.isArray(item.word_ids) && item.word_ids.length) return item.word_ids.includes(wordId);
    const w = state.data.core_words.find(x => x.id === wordId); if (!w) return false;
    const lw = String(w.word).toLowerCase();
    if (kind === 'frame') {
      const label = `${item.pattern_name || ''} ${item.structure_display || ''}`;
      return String(item.id || '').startsWith(`frame_${lw}_`) ||
        new RegExp(`\\(${escapeRe(lw)}\\)|core ${escapeRe(lw)} chunk`, 'i').test(label);
    }
    return (item.dialogue || []).some(t => t.speaker === 'user' && (t.target_chunks || []).some(c => mentionsWord(c, lw)));
  }
  function relatedWordIds(kind, item) {
    return state.data.core_words.filter(w => itemRelatesToWord(kind, item, w.id)).map(w => w.id);
  }
  /* Chọn khung/tình huống ngoài phạm vi từ hiện tại thì chuyển "từ đang học" sang từ liên quan */
  function adoptWord(kind, item) {
    const ids = relatedWordIds(kind, item);
    if (ids.length && !ids.includes(state.activeWordId)) { state.activeWordId = ids[0]; renderCoreWord(); }
  }
  /* Vào chế độ Lắp ráp / Giao tiếp: tự nhảy tới mục đầu tiên của từ đang học */
  function syncToWord() {
    const w = activeWord(); if (!w || state.mode === 'core') return;
    if (state.mode === 'chunks') {
      const list = state.data.sentence_frames.filter(f => itemRelatesToWord('frame', f, w.id));
      if (list.length && !list.some(f => f.id === state.activeFrameId)) selectFrame(list[0].id);
    } else if (state.mode === 'roleplay') {
      const list = state.data.roleplay_scenarios.filter(r => itemRelatesToWord('roleplay', r, w.id));
      if (list.length && !list.some(r => r.id === state.activeRoleplayId)) startRoleplay(list[0].id);
    }
  }

  /* ---------- RAIL MODEL ---------- */
  function railItems(ignoreScope = false) {
    const q = state.railQuery.trim().toLowerCase();
    const has = (v) => String(v || '').toLowerCase().includes(q);
    if (state.mode === 'core') {
      return sortedWords()
        .filter(w => !q || has(w.word) || has(w.core_image_concept) || (w.tags || []).some(has))
        .map(w => ({ id: w.id, label: w.word, sub: w.ipa, group: wordGroup(w), active: w.id === state.activeWordId,
          learned: !!state.progress.learned[w.id], fav: !!state.progress.fav[w.id], pick: () => selectWord(w.id) }))
        .map((it, i) => ({ it, i })).sort((a, b) => orderGroups([a.it.group, b.it.group]).indexOf(a.it.group) - orderGroups([a.it.group, b.it.group]).indexOf(b.it.group) || a.i - b.i).map(x => x.it);
    }
    const wid = state.activeWordId;
    const scoped = (list) => (ignoreScope || state.railScope === 'all' || !wid) ? list : list.filter(i => i.rel);
    if (state.mode === 'chunks') {
      return scoped(state.data.sentence_frames.filter(f => !q || has(f.pattern_name))
        .map(f => ({ id: f.id, label: f.pattern_name, group: 'frame', rel: !!wid && itemRelatesToWord('frame', f, wid), active: f.id === state.activeFrameId,
          pick: () => { adoptWord('frame', f); selectFrame(f.id); } })));
    }
    return scoped(state.data.roleplay_scenarios.filter(r => !q || has(r.title))
      .map(r => ({ id: r.id, label: r.title, group: 'roleplay', rel: !!wid && itemRelatesToWord('roleplay', r, wid), active: r.id === state.activeRoleplayId,
        pick: () => { adoptWord('roleplay', r); startRoleplay(r.id); } })));
  }
  function filterByTab(items) {
    const g = state.railGroup;
    if (state.mode !== 'core' || g === 'all') return items;
    if (g === 'fav') return items.filter(i => i.fav);
    if (g === 'recent') return state.progress.recent.map(id => items.find(i => i.id === id)).filter(Boolean);
    return items.filter(i => i.group === g);
  }
  const drag = { down: false, x: 0, left: 0, moved: false };
  function makePill(item, afterPick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rail-pill ${item.active ? 'active' : ''} ${item.learned ? 'learned' : ''}`;
    btn.innerHTML = `<span>${escapeHtml(item.label)}</span>` +
      (item.sub ? `<span class="rail-pill-sub">${escapeHtml(item.sub)}</span>` : '') +
      (item.fav ? '<span class="rail-mark fav" title="Yêu thích">★</span>' : '') +
      (item.learned ? '<span class="rail-mark" title="Đã học">✓</span>' : '');
    btn.addEventListener('click', () => { if (drag.moved) return; item.pick(); if (afterPick) afterPick(); });
    return btn;
  }
  function renderRailTabs(items) {
    if (!el.railTabs) return;
    el.railTabs.innerHTML = '';
    if (state.mode !== 'core') {
      const w = activeWord();
      if (!w) { el.railTabs.hidden = true; return; }
      el.railTabs.hidden = false;
      [{ key: 'word', label: `Của từ ${w.word}`, count: items.filter(i => i.rel).length }, { key: 'all', label: 'Tất cả', count: items.length }].forEach(t => {
        const b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'tab');
        b.className = `rail-tab ${t.key === state.railScope ? 'active' : ''}`;
        b.setAttribute('aria-selected', String(t.key === state.railScope));
        b.innerHTML = `${escapeHtml(t.label)} <span class="rail-tab-count">${t.count}</span>`;
        b.addEventListener('click', () => { state.railScope = t.key; if (t.key === 'word') syncToWord(); renderPillRail(); });
        el.railTabs.appendChild(b);
      });
      return;
    }
    el.railTabs.hidden = false;
    const tabs = [{ key: 'all', label: 'Tất cả', count: items.length }];
    orderGroups([...new Set(items.map(i => i.group))]).forEach(g => tabs.push({ key: g, label: groupLabel(g), count: items.filter(i => i.group === g).length }));
    const favCount = items.filter(i => i.fav).length;
    if (favCount) tabs.push({ key: 'fav', label: '★ Yêu thích', count: favCount });
    const recentCount = state.progress.recent.filter(id => items.some(i => i.id === id)).length;
    if (recentCount) tabs.push({ key: 'recent', label: 'Gần đây', count: recentCount });
    if (!tabs.some(t => t.key === state.railGroup)) state.railGroup = 'all';
    tabs.forEach(t => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab');
      b.className = `rail-tab ${t.key === state.railGroup ? 'active' : ''}`;
      b.setAttribute('aria-selected', String(t.key === state.railGroup));
      b.innerHTML = `${escapeHtml(t.label)} <span class="rail-tab-count">${t.count}</span>`;
      b.addEventListener('click', () => { state.railGroup = t.key; renderPillRail(); });
      el.railTabs.appendChild(b);
    });
  }
  function updateRailArrows() {
    const r = el.pillRail; if (!r || !el.railScroller) return;
    const max = r.scrollWidth - r.clientWidth;
    el.railScroller.classList.toggle('can-left', r.scrollLeft > 2);
    el.railScroller.classList.toggle('can-right', r.scrollLeft < max - 2);
  }
  function centerActivePill(smooth = true) {
    const r = el.pillRail, a = r?.querySelector('.rail-pill.active'); if (!a) return;
    r.scrollTo({ left: a.offsetLeft - (r.clientWidth - a.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
  }

  function renderPillRail() {
    if (!el.pillRail) return;
    const items = railItems();
    renderRailTabs(state.mode === 'core' ? items : railItems(true));
    const view = filterByTab(items);
    el.pillRail.innerHTML = '';
    if (!view.length) {
      const w = activeWord();
      const kind = state.mode === 'chunks' ? 'khung câu' : 'tình huống';
      const msg = state.mode !== 'core' && state.railScope === 'word' && w && !state.railQuery.trim()
        ? `Chưa có ${kind} cho từ ${w.word}. Bấm "Tất cả" để xem toàn bộ.`
        : { core: 'Không tìm thấy từ lõi phù hợp.', chunks: 'Không tìm thấy khung câu phù hợp.', roleplay: 'Không tìm thấy tình huống phù hợp.' }[state.mode];
      el.pillRail.innerHTML = `<span class="rail-label">${msg}</span>`;
    } else if (state.mode === 'core' && state.railGroup === 'all') {
      orderGroups([...new Set(view.map(i => i.group))]).forEach((g, idx) => {
        if (idx > 0) { const d = document.createElement('div'); d.className = 'rail-divider'; el.pillRail.appendChild(d); }
        const group = document.createElement('div'); group.className = 'rail-group';
        group.innerHTML = `<span class="rail-label">${escapeHtml(groupLabel(g))}:</span>`;
        view.filter(i => i.group === g).forEach(i => group.appendChild(makePill(i)));
        el.pillRail.appendChild(group);
      });
    } else {
      const group = document.createElement('div'); group.className = 'rail-group';
      view.forEach(i => group.appendChild(makePill(i)));
      el.pillRail.appendChild(group);
    }
    centerActivePill(false);
    updateRailArrows();
    if (state.railExpanded) renderRailGrid(items);
  }

  function renderRailGrid(items = railItems()) {
    if (!el.railGrid) return;
    el.railGrid.innerHTML = '';
    const inner = document.createElement('div'); inner.className = 'rail-grid-inner';
    const close = () => toggleRailGrid(false);
    const sections = state.mode === 'core'
      ? orderGroups([...new Set(items.map(i => i.group))]).map(g => ({ title: groupLabel(g), list: items.filter(i => i.group === g) }))
      : [{ title: state.mode === 'chunks' ? 'Khung câu' : 'Tình huống', list: items }];
    if (!items.length) inner.innerHTML = '<span class="rail-label">Không có mục nào khớp.</span>';
    sections.forEach(sec => {
      const wrap = document.createElement('div');
      wrap.innerHTML = `<div class="rail-grid-title">${escapeHtml(sec.title)} · ${sec.list.length}</div>`;
      const grid = document.createElement('div'); grid.className = 'rail-grid-items';
      sec.list.forEach(i => grid.appendChild(makePill(i, close)));
      wrap.appendChild(grid); inner.appendChild(wrap);
    });
    el.railGrid.appendChild(inner);
  }
  function toggleRailGrid(open) {
    state.railExpanded = open;
    if (el.railGrid) el.railGrid.hidden = !open;
    if (el.btnRailExpand) { el.btnRailExpand.textContent = open ? 'Thu gọn' : 'Mở rộng'; el.btnRailExpand.setAttribute('aria-expanded', String(open)); }
    if (open) renderRailGrid();
  }
  function stepItem(dir) {
    const view = filterByTab(railItems()); if (!view.length) return;
    const idx = view.findIndex(i => i.active);
    view[(idx + dir + view.length) % view.length].pick();
  }

  /* MODE 1: CORE WORDS */
  function selectWord(wordId) {
    state.activeWordId = wordId;
    state.progress.recent = [wordId, ...state.progress.recent.filter(id => id !== wordId)].slice(0, 8);
    saveProgress();
    renderCoreWord();
    renderPillRail();
  }

  function renderCoreWord() {
    const wordObj = state.data.core_words.find(w => w.id === state.activeWordId);
    if (!wordObj) return;

    if (el.wordDisplay) el.wordDisplay.textContent = wordObj.word || '';
    if (el.wordPhonetic) el.wordPhonetic.textContent = wordObj.ipa || '';
    if (el.wordCategory) el.wordCategory.textContent = `${groupLabel(wordGroup(wordObj))} lõi`;
    updateProgressButtons();
    if (el.wordConcept) el.wordConcept.textContent = wordObj.core_image_concept || '';

    if (el.svgStageContainer) {
      const customSvg = wordObj.custom_svg && window.NCSvg ? window.NCSvg.safe(wordObj.custom_svg) : '';
      el.svgStageContainer.innerHTML = customSvg || renderSchemaSVG(wordObj.svg_type, wordObj.word);
    }

    if (el.extensionsList) {
      el.extensionsList.innerHTML = '';
      (wordObj.branches || []).forEach(branch => {
        const tierLabel = branch.level === 'physical' ? 'Nghĩa Vật lý' : 'Nghĩa Trừu tượng';
        const row = document.createElement('div');
        row.className = 'ext-row';
        row.innerHTML = `
          <div class="ext-tier">
            <div>${tierLabel}</div>
            <div style="margin-top:4px;font-family:var(--font-mono);font-size:0.8rem;color:var(--signal);">${escapeHtml(branch.chunk)}</div>
          </div>
          <div class="ext-body">
            <div class="ext-example">“${escapeHtml(branch.example)}”</div>
            <div class="ext-meaning">${escapeHtml(branch.native_logic)}</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" title="Nghe ví dụ" aria-label="Nghe ví dụ">🔊</button>
        `;
        row.querySelector('button').addEventListener('click', () => speak(branch.example));
        el.extensionsList.appendChild(row);
      });
    }
  }

  /* MODE 2: SENTENCE FRAMES */
  function selectFrame(frameId) {
    state.activeFrameId = frameId;
    state.selectedSlots = [];
    renderSentenceFrame();
    renderPillRail();
  }

  function inferRole(slot, idx) {
    if (slot.role) return slot.role;
    if (idx === 0) return 'opener';
    if (idx === 1) return 'core';
    return 'variable';
  }

  function renderSentenceFrame() {
    if (!el.chunkBuilder) return;
    const frame = state.data.sentence_frames.find(f => f.id === state.activeFrameId);
    if (!frame) {
      el.chunkBuilder.innerHTML = '<p style="color:var(--ink-muted)">Chưa có khung cấu trúc câu.</p>';
      return;
    }

    if (el.chunksHeading) el.chunksHeading.textContent = frame.pattern_name || '';
    if (el.frameTabs) {
      el.frameTabs.innerHTML = `<span class="rail-pill" style="cursor:default;font-family:var(--font-mono);font-size:0.78rem;">${escapeHtml(frame.structure_display || '')}</span>`;
    }

    const slots = frame.slots || [];
    if (state.selectedSlots.length !== slots.length) {
      state.selectedSlots = slots.map(() => 0);
    }

    el.chunkBuilder.innerHTML = '';
    slots.forEach((slot, slotIdx) => {
      const role = inferRole(slot, slotIdx);
      const slotDiv = document.createElement('div');
      slotDiv.className = 'chunk-slot';
      slotDiv.dataset.role = role;

      const label = document.createElement('div');
      label.className = 'chunk-slot-label';
      label.textContent = slot.slot_name || `Vị trí ${slotIdx + 1}`;
      slotDiv.appendChild(label);

      const optsDiv = document.createElement('div');
      optsDiv.className = 'chunk-options';

      (slot.options || []).forEach((opt, optIdx) => {
        const text = typeof opt === 'string' ? opt : (opt?.text || '');
        const meaning = typeof opt === 'string' ? '' : (opt?.meaning || '');

        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `chunk-chip ${state.selectedSlots[slotIdx] === optIdx ? 'selected' : ''}`;
        chip.innerHTML = meaning
          ? `<span>${escapeHtml(text)}</span> <span style="opacity:0.7;font-weight:400;font-size:0.78rem;">· ${escapeHtml(meaning)}</span>`
          : escapeHtml(text);

        chip.addEventListener('click', () => {
          state.selectedSlots[slotIdx] = optIdx;
          updateLiveSentence(frame, true);
          renderSentenceFrame();
        });
        optsDiv.appendChild(chip);
      });

      slotDiv.appendChild(optsDiv);
      el.chunkBuilder.appendChild(slotDiv);
    });

    updateLiveSentence(frame, false);

    if (el.nativeLogicText) {
      const meanings = slots
        .map((slot, i) => {
          const opt = slot.options?.[state.selectedSlots[i]];
          return typeof opt === 'object' && opt?.meaning ? opt.meaning : '';
        })
        .filter(Boolean)
        .join(' ');
      el.nativeLogicText.textContent = meanings
        ? `Nghĩa tự nhiên của tổ hợp hiện tại: "${meanings}".`
        : 'Bấm vào từng cụm màu để luyện phản xạ lắp ghép câu theo khối.';
    }
    if (el.vietnameseTrapText) el.vietnameseTrapText.textContent = frame.anti_translation_tip || '';
  }

  function updateLiveSentence(frame, shouldSpeak) {
    const slots = frame.slots || [];
    const plainParts = slots.map((slot, i) => {
      const opt = slot.options?.[state.selectedSlots[i]];
      return typeof opt === 'string' ? opt : (opt?.text || '');
    });
    const sentence = plainParts.join(' ').replace(/\s+([,.!?])/g, '$1') + '.';
    state.currentSentenceText = sentence;

    if (el.liveSentenceText) {
      el.liveSentenceText.innerHTML = slots
        .map((slot, i) => {
          const opt = slot.options?.[state.selectedSlots[i]];
          const text = escapeHtml(typeof opt === 'string' ? opt : (opt?.text || ''));
          const role = escapeHtml(inferRole(slot, i));
          return `<span class="live-chunk" data-role="${role}">${text}</span>`;
        })
        .join(' ') + '.';
    }
    if (shouldSpeak) speak(sentence);
  }

  function randomizeChunks() {
    const frame = state.data.sentence_frames.find(f => f.id === state.activeFrameId);
    if (!frame || !frame.slots?.length) return;
    state.selectedSlots = frame.slots.map(slot => Math.floor(Math.random() * (slot.options?.length || 1)));
    updateLiveSentence(frame, true);
    renderSentenceFrame();
  }

  /* MODE 3: ROLEPLAY */
  function startRoleplay(rpId) {
    const rp = state.data.roleplay_scenarios.find(r => r.id === rpId);
    if (!rp) return;

    state.activeRoleplayId = rp.id;
    state.rpCursor = 0;
    state.rpCompleted = false;
    state.rpHistory = [];

    if (el.rpTitle) el.rpTitle.textContent = rp.title || '';
    if (el.rpNpcMeta) el.rpNpcMeta.textContent = `Người đối thoại: ${rp.npc_name || 'Người bản địa'}`;
    if (el.rpContext) el.rpContext.textContent = rp.context || '';
    if (el.rpCuePanel) el.rpCuePanel.hidden = true;
    if (el.rpInput) { el.rpInput.value = ''; el.rpInput.disabled = false; }
    if (el.btnRpSend) el.btnRpSend.disabled = false;

    advanceNativeTurns(rp, state.mode === 'roleplay');
    renderPillRail();
  }

  function advanceNativeTurns(rp, autoSpeak = true) {
    const dialogue = rp.dialogue || [];
    let lastNativeLine = '';
    while (state.rpCursor < dialogue.length && dialogue[state.rpCursor].speaker === 'native') {
      const turn = dialogue[state.rpCursor];
      state.rpHistory.push({ sender: 'npc', name: rp.npc_name || 'Người bản địa', text: turn.text, vi: turn.vi || '' });
      lastNativeLine = turn.text;
      state.rpCursor += 1;
    }
    renderChatStream();
    if (autoSpeak && lastNativeLine) speak(lastNativeLine);
    if (state.rpCursor >= dialogue.length) completeRoleplay();
  }

  function completeRoleplay() {
    state.rpCompleted = true;
    if (el.rpInput) el.rpInput.disabled = true;
    if (el.btnRpSend) el.btnRpSend.disabled = true;
    setTimeout(() => {
      state.rpHistory.push({
        sender: 'npc',
        name: 'NativeCore Coach',
        text: 'Awesome job! You completed this conversation scenario.',
        vi: 'Tuyệt vời! Bạn đã hoàn thành tình huống này. Bấm "Luyện lại" hoặc chọn tình huống khác ở thanh phía trên.'
      });
      renderChatStream();
    }, 400);
  }

  function renderChatStream() {
    if (!el.rpChatStream) return;
    el.rpChatStream.innerHTML = '';
    state.rpHistory.forEach(msg => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${msg.sender === 'npc' ? 'bubble-npc' : 'bubble-user'}`;
      if (msg.sender === 'npc') {
        bubble.innerHTML = `
          <div class="bubble-meta">
            <strong>${escapeHtml(msg.name || 'Native')}</strong>
            <button type="button" class="btn btn-ghost btn-sm" style="min-height:28px;padding:2px 8px;">🔊 Nghe</button>
          </div>
          <div>${escapeHtml(msg.text)}</div>
          ${msg.vi ? `<div class="bubble-vi">${escapeHtml(msg.vi)}</div>` : ''}
        `;
        bubble.querySelector('button').addEventListener('click', () => speak(msg.text));
      } else {
        bubble.innerHTML = `
          <div class="bubble-meta"><strong>Bạn</strong><span>${escapeHtml(msg.feedback || '')}</span></div>
          <div>${escapeHtml(msg.text)}</div>
        `;
      }
      el.rpChatStream.appendChild(bubble);
    });
    el.rpChatStream.scrollTop = el.rpChatStream.scrollHeight;
  }

  function handleRoleplaySubmit(e) {
    e.preventDefault();
    if (state.rpCompleted || !el.rpInput) return;
    const userText = el.rpInput.value.trim();
    if (!userText) return;

    const rp = state.data.roleplay_scenarios.find(r => r.id === state.activeRoleplayId);
    const turn = rp?.dialogue?.[state.rpCursor];
    if (!turn || turn.speaker !== 'user') return;

    const lower = userText.toLowerCase();
    const expected = turn.target_chunks || [];
    const matched = expected.filter(chunk => lower.includes(chunk.toLowerCase()));
    const feedback = expected.length === 0
      ? '✓ Đã ghi nhận'
      : matched.length > 0
        ? `✓ Bắt trúng cụm lõi: ${matched.join(', ')}`
        : '💡 Thử dùng cụm lõi ở Gợi ý 2 nhé';

    state.rpHistory.push({ sender: 'user', text: userText, feedback });
    el.rpInput.value = '';
    if (el.rpCuePanel) el.rpCuePanel.hidden = true;
    renderChatStream();

    state.rpCursor += 1;
    setTimeout(() => advanceNativeTurns(rp, true), 500);
  }

  function buildAutoCloze(text, targetChunks) {
    let masked = text || '';
    (targetChunks || []).forEach(chunk => {
      const escaped = chunk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      masked = masked.replace(new RegExp(escaped, 'gi'), '___');
    });
    return masked;
  }

  function showSmartCue(level) {
    if (!el.rpCuePanel) return;
    const rp = state.data.roleplay_scenarios.find(r => r.id === state.activeRoleplayId);
    const turn = rp?.dialogue?.[state.rpCursor];
    if (!turn || turn.speaker !== 'user' || state.rpCompleted) return;

    el.rpCuePanel.hidden = false;
    if (level === 1) {
      el.rpCuePanel.innerHTML = `<strong>Tư duy lõi:</strong> ${escapeHtml(turn.core_cue || 'Hãy phản xạ tự nhiên theo bối cảnh.')}`;
    } else if (level === 2) {
      const clozeText = turn.cloze || buildAutoCloze(turn.text, turn.target_chunks);
      el.rpCuePanel.innerHTML = `<strong>Khung câu khuyết:</strong> <code>${escapeHtml(clozeText)}</code>`;
    } else if (level === 3) {
      const variations = (turn.accepted_variations || []).map(v => `<li style="margin-top:4px;">${escapeHtml(v)}</li>`).join('');
      el.rpCuePanel.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <span><strong>Mẫu bản địa:</strong> ${escapeHtml(turn.text)}</span>
          <button type="button" id="btn-play-sample" class="btn btn-sm">🔊 Nghe mẫu</button>
        </div>
        ${variations ? `<div style="margin-top:8px;font-size:0.84rem;color:var(--ink-secondary);"><strong>Cách nói tự nhiên khác:</strong><ul style="padding-left:18px;">${variations}</ul></div>` : ''}
      `;
      document.getElementById('btn-play-sample')?.addEventListener('click', () => speak(turn.text));
    }
  }

  /* DATA LOADING & SMART JSON MERGE */
  async function loadInitialData() {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (validateLessonData(parsed)) { applyData(parsed); return; }
      } catch (_) { localStorage.removeItem(STORAGE_KEY); }
    }
    try {
      applyData(structuredClone(window.NC_LESSONS));
    } catch (err) {
      if (el.wordDisplay) el.wordDisplay.textContent = 'Chưa nạp được dữ liệu';
      if (el.wordConcept) el.wordConcept.textContent = 'Kiểm tra file data/lessons.js hoặc bấm "Nạp JSON" ở thanh trên cùng.';
      console.error('[NativeCore] Fetch failed:', err);
    }
  }

  function validateLessonData(obj) {
    return obj && typeof obj === 'object' && (
      Array.isArray(obj.core_words) || Array.isArray(obj.sentence_frames) || Array.isArray(obj.roleplay_scenarios)
    );
  }

  function applyData(json) {
    state.data = {
      schema_version: json.schema_version || '2.0',
      core_words: Array.isArray(json.core_words) ? json.core_words : [],
      sentence_frames: Array.isArray(json.sentence_frames) ? json.sentence_frames : [],
      roleplay_scenarios: Array.isArray(json.roleplay_scenarios) ? json.roleplay_scenarios : []
    };

    if (state.data.core_words.length > 0 && !state.data.core_words.some(w => w.id === state.activeWordId)) {
      state.activeWordId = state.data.core_words[0].id;
    }
    if (state.data.sentence_frames.length > 0 && !state.data.sentence_frames.some(f => f.id === state.activeFrameId)) {
      state.activeFrameId = state.data.sentence_frames[0].id;
      state.selectedSlots = [];
    }
    if (state.data.roleplay_scenarios.length > 0 && !state.data.roleplay_scenarios.some(r => r.id === state.activeRoleplayId)) {
      state.activeRoleplayId = state.data.roleplay_scenarios[0].id;
      state.rpHistory = [];
    }

    renderCoreWord();
    renderSentenceFrame();
    renderPillRail();
  }

  function mergeById(existingList = [], incomingList = []) {
    const map = new Map();
    existingList.forEach(item => { if (item && item.id) map.set(item.id, item); });
    let added = 0, updated = 0;
    incomingList.forEach(item => {
      if (!item || !item.id) return;
      if (map.has(item.id)) updated += 1; else added += 1;
      map.set(item.id, item);
    });
    return { list: Array.from(map.values()), added, updated };
  }

  function openImportModal() {
    if (!el.importModal) return;
    if (el.jsonTextarea) el.jsonTextarea.value = '';
    importCtx = null; if (el.importReport) el.importReport.innerHTML = '';
    setImportStatus('Chế độ gộp thông minh: dán gói JSON mới để cộng thêm vào dữ liệu hiện có.', false);
    el.importModal.classList.add('open');
  }

  function closeImportModal() { el.importModal?.classList.remove('open'); }

  /* ---------- KIỂM TRA & GỘP JSON ---------- */
  let importCtx = null;
  function currentIds() {
    return {
      core_words: state.data.core_words.map(w => w.id),
      sentence_frames: state.data.sentence_frames.map(f => f.id),
      roleplay_scenarios: state.data.roleplay_scenarios.map(r => r.id)
    };
  }
  function runImportCheck() {
    const raw = el.jsonTextarea?.value.trim() || '';
    if (!raw) { setImportStatus('Vui lòng chọn file hoặc dán mã JSON mới.', true); return null; }
    let parsed;
    try { parsed = JSON.parse(raw); } catch (err) {
      importCtx = null; if (el.importReport) el.importReport.innerHTML = '';
      setImportStatus(`Lỗi cú pháp JSON: ${err.message}`, true); return null;
    }
    const res = window.NCValidate ? window.NCValidate.check(parsed, currentIds()) : { errors: [], warnings: [], stats: {} };
    const svgReports = [];
    (Array.isArray(parsed.core_words) ? parsed.core_words : []).forEach((w, index) => {
      if (w && typeof w.custom_svg === 'string' && w.custom_svg.trim() && window.NCSvg) {
        svgReports.push({ index, word: w.word || w.id || `#${index}`, result: window.NCSvg.check(w.custom_svg) });
      }
    });
    importCtx = { raw, parsed, res, svgReports };
    renderImportReport();
    const e = res.errors.length, w = res.warnings.length;
    if (e) setImportStatus(`Có ${e} lỗi dữ liệu. Sửa rồi bấm "Kiểm tra" lại.`, true);
    else setImportStatus(`Dữ liệu hợp lệ${w ? ` (${w} cảnh báo)` : ''}. Xem SVG (nếu có) rồi bấm "Gộp & Lưu".`, false);
    return importCtx;
  }
  function renderImportReport() {
    if (!el.importReport || !importCtx) return;
    const { res, svgReports } = importCtx;
    const li = (cls, arr) => arr.length ? `<ul class="${cls}">${arr.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul>` : '';
    const st = res.stats || {};
    let html = `<div>Gói JSON: <strong>${st.words || 0}</strong> từ lõi · <strong>${st.frames || 0}</strong> khung câu · <strong>${st.roleplays || 0}</strong> tình huống</div>`;
    const pgr = importCtx.parsed.progress;
    if (pgr && typeof pgr === 'object') html += `<div>Kèm tiến độ: <strong>${Object.keys(pgr.learned || {}).length}</strong> đã học · <strong>${Object.keys(pgr.fav || {}).length}</strong> yêu thích (sẽ gộp thêm, không xóa tiến độ hiện có)</div>`;
    html += li('rep-err', res.errors);
    if (svgReports.length) {
      html += '<div><strong>Kiểm soát SVG</strong> (trái: giao diện Sáng, phải: giao diện Tối)</div><div class="svg-cards">';
      svgReports.forEach(sr => {
        const r = sr.result, label = { pass: 'Đạt', warn: 'Cần xem', reject: 'Bị loại' }[r.status];
        const prev = r.svg ? `<div class="svg-prevs"><div class="svg-prev" data-theme="light">${r.svg}</div><div class="svg-prev" data-theme="dark">${r.svg}</div></div>` : '<div class="rep-err">Không thể hiển thị: SVG bị loại. App sẽ dùng hình mặc định.</div>';
        html += `<div class="svg-card"><div class="svg-card-head"><span>${escapeHtml(sr.word)} · ${r.score}/100</span><span class="svg-badge ${r.status}">${label}</span></div>${prev}` +
          (r.issues.length ? `<ul>${r.issues.map(i => `<li class="${i.level === 'error' ? 'rep-err' : 'rep-warn'}">${escapeHtml(i.msg)}</li>`).join('')}</ul>` : '') +
          `<label class="svg-use"><input type="checkbox" data-svg="${sr.index}" ${r.status === 'reject' ? 'disabled' : 'checked'}> Dùng SVG này (bỏ chọn = dùng hình mặc định)</label></div>`;
      });
      html += '</div>';
    }
    if (res.warnings.length) {
      const body = li('rep-warn', res.warnings);
      html += res.warnings.length > 4
        ? `<details><summary class="rep-warn">${res.warnings.length} cảnh báo (bấm để xem)</summary>${body}</details>`
        : body;
    }
    el.importReport.innerHTML = html;
  }

  function handleApplyJson() {
    const raw = el.jsonTextarea?.value.trim() || '';
    const ctx = (importCtx && importCtx.raw === raw) ? importCtx : runImportCheck();
    if (!ctx) return;
    if (ctx.res.errors.length) { setImportStatus(`Còn ${ctx.res.errors.length} lỗi dữ liệu, chưa thể gộp. Hãy sửa rồi kiểm tra lại.`, true); return; }
    const parsed = ctx.parsed;
    ctx.svgReports.forEach(sr => {
      const w = parsed.core_words[sr.index];
      const cb = el.importReport?.querySelector(`input[data-svg="${sr.index}"]`);
      const use = cb ? cb.checked : sr.result.status !== 'reject';
      if (use && sr.result.svg) w.custom_svg = sr.result.svg; else delete w.custom_svg;
    });
    const wRes = mergeById(state.data.core_words, parsed.core_words || []);
    const fRes = mergeById(state.data.sentence_frames, parsed.sentence_frames || []);
    const rRes = mergeById(state.data.roleplay_scenarios, parsed.roleplay_scenarios || []);
    const merged = {
      schema_version: parsed.schema_version || state.data.schema_version || '2.1',
      core_words: wRes.list, sentence_frames: fRes.list, roleplay_scenarios: rRes.list
    };
    let progressNote = '';
    const pg = parsed.progress;
    if (pg && typeof pg === 'object') {
      const knownIds = new Set(wRes.list.map(w => w.id));
      let n = 0;
      ['learned', 'fav'].forEach(k => Object.keys(pg[k] || {}).forEach(id => {
        if (pg[k][id] && knownIds.has(id) && !state.progress[k][id]) { state.progress[k][id] = true; n++; }
      }));
      saveProgress(); progressNote = `, +${n} mục tiến độ`;
    }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch (err) { setImportStatus('Không lưu được vào trình duyệt (đầy bộ nhớ?).', true); return; }
    applyData(merged);
    updateProgressButtons();
    const added = wRes.added + fRes.added + rRes.added, updated = wRes.updated + fRes.updated + rRes.updated;
    setImportStatus(`Đã gộp thành công: +${added} mục mới, cập nhật ${updated} mục trùng ID${progressNote}.`, false);
    importCtx = null;
    setTimeout(closeImportModal, 850);
  }

  function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (el.jsonTextarea) el.jsonTextarea.value = reader.result;
      setImportStatus(`Đã đọc file "${file.name}". Bấm "Gộp & Lưu" để áp dụng.`, false);
    };
    reader.readAsText(file);
  }

  /* ---------- XUẤT / SAO LƯU ---------- */
  function downloadJson(obj, name) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function handleExportJson(onlyAdded = false) {
    const stamp = new Date().toISOString().slice(0, 10);
    const out = { schema_version: state.data.schema_version || '2.1' };
    let note = '';
    if (onlyAdded) {
      let def;
      try {
        def = structuredClone(window.NC_LESSONS);
        if (!def) throw new Error('missing');
      } catch (_) {
        setImportStatus('Không đọc được data/lessons.js để so sánh hoặc dùng "Xuất toàn bộ".', true);
        return;
      }
      ['core_words', 'sentence_frames', 'roleplay_scenarios'].forEach(k => {
        const base = new Map((def[k] || []).map(x => [x.id, JSON.stringify(x)]));
        out[k] = state.data[k].filter(x => base.get(x.id) !== JSON.stringify(x));
      });
      const n = out.core_words.length + out.sentence_frames.length + out.roleplay_scenarios.length;
      if (!n) { setImportStatus('Chưa có mục nào được thêm hoặc sửa so với dữ liệu mặc định.', false); return; }
      note = `${out.core_words.length} từ, ${out.sentence_frames.length} khung câu, ${out.roleplay_scenarios.length} tình huống`;
    } else {
      out.core_words = state.data.core_words;
      out.sentence_frames = state.data.sentence_frames;
      out.roleplay_scenarios = state.data.roleplay_scenarios;
      note = `${out.core_words.length} từ, ${out.sentence_frames.length} khung câu, ${out.roleplay_scenarios.length} tình huống`;
    }
    if (el.exportProgress?.checked) {
      out.progress = { learned: state.progress.learned, fav: state.progress.fav };
      note += `, tiến độ (${Object.keys(state.progress.learned).length} đã học, ${Object.keys(state.progress.fav).length} yêu thích)`;
    }
    downloadJson(out, `nativecore-${onlyAdded ? 'added' : 'backup'}-${stamp}.json`);
    setImportStatus(`Đã xuất: ${note}.`, false);
  }

  async function handleResetData() {
    localStorage.removeItem(STORAGE_KEY);
    state.activeWordId = null;
    state.activeFrameId = null;
    state.activeRoleplayId = null;
    await loadInitialData();
    setImportStatus('Đã khôi phục dữ liệu mặc định từ data/lessons.js.', false);
  }

  function setImportStatus(msg, isError) {
    if (!el.importStatus) return;
    el.importStatus.textContent = msg;
    el.importStatus.className = `status-msg ${isError ? 'error' : 'ok'}`;
  }

  /* THEME, EVENTS & BOOTSTRAP */
  function initTheme() { setTheme(localStorage.getItem(THEME_KEY) || 'light'); }
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    if (el.btnThemeToggle) el.btnThemeToggle.textContent = theme === 'dark' ? 'Sáng' : 'Tối';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function bindEvents() {
    el.modeTabs.forEach(tab => tab.addEventListener('click', () => setMode(tab.dataset.mode)));

    el.railSearch?.addEventListener('input', (e) => {
      state.railQuery = e.target.value;
      renderPillRail();
    });

    el.btnRailExpand?.addEventListener('click', () => toggleRailGrid(!state.railExpanded));
    el.btnFavWord?.addEventListener('click', () => toggleFlag('fav'));
    el.btnLearnedWord?.addEventListener('click', () => toggleFlag('learned'));
    el.railPrev?.addEventListener('click', () => el.pillRail.scrollBy({ left: -el.pillRail.clientWidth * 0.7, behavior: 'smooth' }));
    el.railNext?.addEventListener('click', () => el.pillRail.scrollBy({ left: el.pillRail.clientWidth * 0.7, behavior: 'smooth' }));
    el.pillRail?.addEventListener('scroll', updateRailArrows, { passive: true });
    window.addEventListener('resize', updateRailArrows);

    el.pillRail?.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.pillRail.scrollWidth > el.pillRail.clientWidth) {
        e.preventDefault();
        el.pillRail.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    el.pillRail?.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag.down = true; drag.moved = false; drag.x = e.clientX; drag.left = el.pillRail.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!drag.down) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; el.pillRail.classList.add('dragging'); }
      if (drag.moved) el.pillRail.scrollLeft = drag.left - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!drag.down) return;
      drag.down = false; el.pillRail.classList.remove('dragging');
      setTimeout(() => { drag.moved = false; }, 60);
    });

    el.btnThemeToggle?.addEventListener('click', () => {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });

    el.btnSpeedToggle?.addEventListener('click', () => {
      state.speechRate = state.speechRate === 1.0 ? 0.8 : 1.0;
      el.btnSpeedToggle.textContent = `${state.speechRate.toFixed(1)}x`;
    });

    el.btnSpeakWord?.addEventListener('click', () => {
      const w = state.data.core_words.find(item => item.id === state.activeWordId);
      if (w) speak(w.word);
    });

    el.btnRandomChunks?.addEventListener('click', randomizeChunks);
    el.btnSpeakSentence?.addEventListener('click', () => speak(state.currentSentenceText));
    el.btnRpRestart?.addEventListener('click', () => startRoleplay(state.activeRoleplayId));
    el.btnCue1?.addEventListener('click', () => showSmartCue(1));
    el.btnCue2?.addEventListener('click', () => showSmartCue(2));
    el.btnCue3?.addEventListener('click', () => showSmartCue(3));
    el.btnRpMic?.addEventListener('click', toggleMic);
    el.rpForm?.addEventListener('submit', handleRoleplaySubmit);

    el.btnOpenImport?.addEventListener('click', openImportModal);
    el.btnCloseImport?.addEventListener('click', closeImportModal);
    el.btnCancelImport?.addEventListener('click', closeImportModal);
    el.importModal?.addEventListener('click', (e) => { if (e.target === el.importModal) closeImportModal(); });
    el.jsonFileInput?.addEventListener('change', handleFileUpload);
    el.btnExportJson?.addEventListener('click', () => handleExportJson(false));
    el.btnExportAdded?.addEventListener('click', () => handleExportJson(true));
    el.btnResetData?.addEventListener('click', handleResetData);
    el.btnApplyJson?.addEventListener('click', handleApplyJson);
    el.btnCheckJson?.addEventListener('click', runImportCheck);
    el.jsonTextarea?.addEventListener('input', () => { importCtx = null; });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && el.importModal?.classList.contains('open')) { closeImportModal(); return; }
      if (e.key === 'Escape' && state.railExpanded) { toggleRailGrid(false); return; }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (el.importModal?.classList.contains('open')) return;
      if (e.key === '/') { e.preventDefault(); el.railSearch?.focus(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepItem(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepItem(1); return; }
      if (e.key === '1') setMode('core');
      if (e.key === '2') setMode('chunks');
      if (e.key === '3') setMode('roleplay');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    collectDOM();
    state.progress = loadProgress();
    initTheme();
    initSpeechRecognition();
    bindEvents();
    loadInitialData();
  });
})();