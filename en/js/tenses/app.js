(function () {
  "use strict";

  const STORAGE_MASTERED = "tc_mastered_v2";
  const STORAGE_NOTEBOOK = "tc_notebook_v2";

  const state = {
    view: "tense",
    tenseId: "present-simple",
    filterCore: false,
    sbSubj: "plural",
    sbType: "pos",
    labTab: "build",
    buildIdx: 0,
    buildPicked: [],
    fixIdx: 0,
    ruleTab: "s",
    vquizIdx: 0,
    phTab: "alpha",
    selectedAlpha: "A",
    selectedPattern: "p1",
    tfSampleId: "t1",
    tfMode: "neg",
    mastered: [],
    notebook: []
  };

  const $ = (id) => document.getElementById(id);

  function showError(msg) {
    const banner = $("load-error-banner");
    if (banner) {
      banner.textContent = msg;
      banner.hidden = false;
    }
    console.error("[TenseCraft]", msg);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {
      console.warn("SpeechSynthesis error:", e);
    }
  }

  function loadStorage() {
    try {
      const m = JSON.parse(localStorage.getItem(STORAGE_MASTERED) || "[]");
      const n = JSON.parse(localStorage.getItem(STORAGE_NOTEBOOK) || "[]");
      state.mastered = Array.isArray(m) ? m : [];
      state.notebook = Array.isArray(n) ? n : [];
    } catch (e) {
      state.mastered = [];
      state.notebook = [];
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_MASTERED, JSON.stringify(state.mastered));
      localStorage.setItem(STORAGE_NOTEBOOK, JSON.stringify(state.notebook));
    } catch (e) {
      console.warn("localStorage error:", e);
    }
  }

  function addToNotebook(promptVi, correctAnswer, why) {
    if (!correctAnswer) return;
    const exists = state.notebook.some(
      (item) => item.answer.toLowerCase() === correctAnswer.toLowerCase()
    );
    if (!exists) {
      state.notebook.unshift({
        id: Date.now() + Math.random().toString(16).slice(2, 6),
        vi: promptVi || "",
        answer: correctAnswer,
        why: why || ""
      });
      saveStorage();
      updateNotebookBadge();
    }
  }

  function updateNotebookBadge() {
    const badge = $("notebook-badge");
    if (badge) badge.textContent = String(state.notebook.length);
  }

  function updateProgress() {
    const total = window.TC_TENSES.length;
    const done = state.mastered.length;
    $("progress-text").textContent = `${done}/${total} thì`;
    $("progress-fill").style.width = `${Math.round((done / total) * 100)}%`;
  }

  function renderTokens(tokens, container) {
    container.innerHTML = tokens
      .map(([text, role, changed]) => {
        const cls = `token chip-${role || "obj"}${changed ? " token-changed" : ""}`;
        return `<span class="${cls}">${escapeHtml(text)}</span>`;
      })
      .join("");
  }

  // ==================== ĐIỀU HƯỚNG & SIDEBAR ====================
  function renderSidebar() {
    const list = $("tense-nav-list");
    const groups = [
      { key: "present", label: "Nhóm Hiện tại" },
      { key: "past", label: "Nhóm Quá khứ" },
      { key: "future", label: "Nhóm Tương lai" }
    ];

    let html = "";
    groups.forEach((g) => {
      const items = window.TC_TENSES.filter(
        (t) => t.group === g.key && (!state.filterCore || t.core)
      );
      if (!items.length) return;
      html += `<div class="tense-group-title">${g.label}</div>`;
      items.forEach((t) => {
        const isActive = state.view === "tense" && state.tenseId === t.id;
        const isDone = state.mastered.includes(t.id);
        html += `
          <button class="tense-item${isActive ? " active" : ""}" type="button" data-tense="${t.id}">
            <span>
              <span class="tense-item-vi">${escapeHtml(t.vi)}</span>
              <span class="tense-item-en">${escapeHtml(t.en)}</span>
            </span>
            <span class="master-dot${isDone ? " done" : ""}" title="${isDone ? "Đã nắm vững" : "Chưa hoàn thành"}"></span>
          </button>`;
      });
    });

    list.innerHTML = html;

    document.querySelectorAll(".tool-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
  }

  function switchView(viewName, tenseId) {
    state.view = viewName;
    if (tenseId) {
      state.tenseId = tenseId;
      state.buildIdx = 0;
      state.buildPicked = [];
      state.fixIdx = 0;
    }

    const views = ["tense", "verbs", "phonics", "patterns", "transformer", "notebook"];
    views.forEach((v) => {
      const el = $(`view-${v}`);
      if (el) el.hidden = v !== viewName;
    });

    if (viewName === "tense") renderTenseView();
    if (viewName === "verbs") renderVerbsView();
    if (viewName === "phonics") renderPhonicsView();
    if (viewName === "patterns") renderPatternsView();
    if (viewName === "transformer") renderTransformerView();
    if (viewName === "notebook") renderNotebookView();

    renderSidebar();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeMobileSidebar() {
    $("sidebar").classList.remove("open");
    $("sidebar-overlay").hidden = true;
  }

  // ==================== VIEW 1: CHI TIẾT TỪNG THÌ ====================
  function buildTimelineSVG(type, label) {
    let shape = "";
    if (type === "repeat") {
      shape = `
        <circle cx="150" cy="48" r="6" fill="#1d4ed8"/>
        <circle cx="240" cy="48" r="6" fill="#1d4ed8"/>
        <circle cx="330" cy="48" r="7" fill="#047857"/>
        <circle cx="420" cy="48" r="6" fill="#1d4ed8"/>
        <circle cx="510" cy="48" r="6" fill="#1d4ed8"/>`;
    } else if (type === "now-span") {
      shape = `<rect x="285" y="38" width="90" height="20" rx="10" fill="#6d28d9" opacity="0.25" stroke="#6d28d9" stroke-width="2"/>`;
    } else if (type === "past-to-now" || type === "past-to-now-wave") {
      shape = `
        <line x1="160" y1="48" x2="330" y2="48" stroke="#047857" stroke-width="5" ${type === "past-to-now-wave" ? 'stroke-dasharray="6 4"' : ""}/>
        <circle cx="160" cy="48" r="6" fill="#047857"/>
        <circle cx="330" cy="48" r="7" fill="#047857"/>`;
    } else if (type === "past-point") {
      shape = `<circle cx="170" cy="48" r="8" fill="#c2410c"/>`;
    } else if (type === "past-span") {
      shape = `<rect x="120" y="38" width="110" height="20" rx="10" fill="#c2410c" opacity="0.22" stroke="#c2410c" stroke-width="2"/>`;
    } else if (type === "past-before-past" || type === "past-before-past-wave") {
      shape = `
        <circle cx="110" cy="48" r="8" fill="#6d28d9"/>
        <line x1="118" y1="48" x2="220" y2="48" stroke="#6d28d9" stroke-width="3" stroke-dasharray="5 4"/>
        <circle cx="225" cy="48" r="6" fill="#c2410c"/>`;
    } else if (type === "future-point") {
      shape = `<circle cx="490" cy="48" r="8" fill="#1d4ed8"/>`;
    } else if (type === "future-span") {
      shape = `<rect x="440" y="38" width="110" height="20" rx="10" fill="#1d4ed8" opacity="0.22" stroke="#1d4ed8" stroke-width="2"/>`;
    } else {
      shape = `
        <line x1="330" y1="48" x2="500" y2="48" stroke="#1d4ed8" stroke-width="4" stroke-dasharray="6 4"/>
        <circle cx="500" cy="48" r="8" fill="#047857"/>`;
    }

    return `
      <svg viewBox="0 0 660 96" width="100%" height="96" role="img" aria-label="${escapeHtml(label)}">
        <line x1="30" y1="48" x2="630" y2="48" stroke="#94a3b8" stroke-width="2"/>
        <line x1="330" y1="22" x2="330" y2="74" stroke="#334155" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="60" y="84" font-size="12" fill="#526071" font-weight="600">QUÁ KHỨ</text>
        <text x="330" y="16" font-size="12" fill="#17202a" font-weight="700" text-anchor="middle">HIỆN TẠI (NOW)</text>
        <text x="545" y="84" font-size="12" fill="#526071" font-weight="600">TƯƠNG LAI</text>
        ${shape}
      </svg>
      <div class="note-line" style="text-align:center;margin-top:4px;">${escapeHtml(label)}</div>`;
  }

  function getCurrentTense() {
    return window.TC_TENSES.find((t) => t.id === state.tenseId) || window.TC_TENSES[0];
  }

  function renderTenseView() {
    const t = getCurrentTense();
    $("mobile-title").textContent = t.vi;
    $("tense-badge-group").textContent = `Nhóm ${t.groupLabel}${t.core ? " · Cốt lõi giao tiếp" : ""}`;
    $("tense-title").textContent = t.vi;
    $("tense-en-title").textContent = t.en;
    $("tense-tagline").textContent = t.tagline;

    const isDone = state.mastered.includes(t.id);
    const mBtn = $("master-toggle-btn");
    mBtn.textContent = isDone ? "✓ Đã nắm vững thì này" : "Đánh dấu đã nắm vững";
    mBtn.classList.toggle("is-done", isDone);

    $("timeline-svg-wrap").innerHTML = buildTimelineSVG(t.timeline.type, t.timeline.label);
    $("usage-list").innerHTML = t.usages.map((u) => `<li>${escapeHtml(u)}</li>`).join("");

    $("compare-title").textContent = t.compare.title;
    $("compare-col-a").textContent = t.compare.colA;
    $("compare-col-b").textContent = t.compare.colB;
    $("compare-tbody").innerHTML = t.compare.rows
      .map(
        (r) =>
          `<tr><td><strong>${escapeHtml(r[0])}</strong></td><td>${escapeHtml(r[1])}</td><td>${escapeHtml(r[2])}</td></tr>`
      )
      .join("");

    renderSentenceBuilder();

    $("signal-grid").innerHTML = t.signals
      .map(
        (s) => `
        <div class="info-card">
          <h3>${escapeHtml(s.pos)}</h3>
          <div style="margin-bottom:6px;color:var(--c-time);font-weight:600;">${escapeHtml(s.words)}</div>
          <div class="note-line">Ví dụ: ${escapeHtml(s.example)}</div>
        </div>`
      )
      .join("");

    $("error-clinic-list").innerHTML = t.clinic
      .map(
        (c) => `
        <div class="clinic-item">
          <div class="clinic-wrong">✗ ${escapeHtml(c.wrong)}</div>
          <div class="clinic-right">✓ ${escapeHtml(c.right)}</div>
          <div class="clinic-why">${escapeHtml(c.why)}</div>
        </div>`
      )
      .join("");

    renderLab();
  }

  function renderSentenceBuilder() {
    const t = getCurrentTense();
    const data = t.builder[state.sbSubj][state.sbType];

    $("sb-subj-plural").classList.toggle("active", state.sbSubj === "plural");
    $("sb-subj-singular").classList.toggle("active", state.sbSubj === "singular");
    $("sb-type-pos").classList.toggle("active", state.sbType === "pos");
    $("sb-type-neg").classList.toggle("active", state.sbType === "neg");
    $("sb-type-q").classList.toggle("active", state.sbType === "q");

    renderTokens(data.formula, $("sb-formula"));
    renderTokens(data.tokens, $("sb-sentence"));
    $("sb-ipa").textContent = data.ipa;
    $("sb-vi").textContent = data.vi;
    $("sb-note").textContent = data.note;
  }

  // ==================== PHÒNG TẬP GHÉP CÂU ====================
  function renderLab() {
    $("lab-tab-build").classList.toggle("active", state.labTab === "build");
    $("lab-tab-fix").classList.toggle("active", state.labTab === "fix");
    $("lab-panel-build").hidden = state.labTab !== "build";
    $("lab-panel-fix").hidden = state.labTab !== "fix";

    if (state.labTab === "build") renderBuildExercise();
    else renderFixExercise();
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  let currentShuffledWords = [];

  function renderBuildExercise() {
    const t = getCurrentTense();
    const list = t.buildExercises || [];
    if (!list.length) return;
    if (state.buildIdx >= list.length) state.buildIdx = 0;

    const ex = list[state.buildIdx];
    $("build-counter").textContent = `Câu ${state.buildIdx + 1}/${list.length}`;
    $("build-vi-prompt").textContent = `Dịch & ghép câu: "${ex.vi}"`;
    $("build-feedback").hidden = true;
    $("build-next-btn").hidden = true;

    if (!state.buildPicked.length) {
      currentShuffledWords = shuffleArray(ex.words.map((w, idx) => ({ w, idx })));
    }

    drawBuildZones();
  }

  function drawBuildZones() {
    const ansZone = $("build-answer-zone");
    const bankZone = $("build-word-bank");

    if (!state.buildPicked.length) {
      ansZone.innerHTML = `<span class="panel-note">Bấm vào các mảnh từ bên dưới để lắp câu...</span>`;
    } else {
      ansZone.innerHTML = state.buildPicked
        .map(
          (item, pos) =>
            `<button class="word-tile" type="button" data-unpick="${pos}">${escapeHtml(item.w)}</button>`
        )
        .join("");
    }

    const pickedIds = new Set(state.buildPicked.map((p) => p.idx));
    bankZone.innerHTML = currentShuffledWords
      .map(
        (item) =>
          `<button class="word-tile${pickedIds.has(item.idx) ? " used" : ""}" type="button" data-pick="${item.idx}">${escapeHtml(item.w)}</button>`
      )
      .join("");
  }

  function renderFixExercise() {
    const t = getCurrentTense();
    const list = t.fixExercises || [];
    if (!list.length) return;
    if (state.fixIdx >= list.length) state.fixIdx = 0;

    const ex = list[state.fixIdx];
    $("fix-counter").textContent = `Câu ${state.fixIdx + 1}/${list.length}`;
    $("fix-vi-prompt").textContent = `Nghĩa tiếng Việt: "${ex.vi}"`;
    $("fix-sentence-box").textContent = `Câu sai: ${ex.wrong}`;
    $("fix-feedback").hidden = true;
    $("fix-next-btn").hidden = true;

    $("fix-options").innerHTML = ex.options
      .map(
        (opt, i) =>
          `<button class="option-btn" type="button" data-fix-opt="${i}">${escapeHtml(opt)}</button>`
      )
      .join("");
  }

  // ==================== VIEW 2: BIẾN ĐỔI ĐỘNG TỪ ====================
  function analyzeVerb(raw) {
    const v = (raw || "").trim().toLowerCase();
    if (!v) return;

    const irreg = window.TC_TOOLS.irregularVerbs.find((x) => x.v1 === v);
    const vowels = ["a", "e", "i", "o", "u"];
    const isVowel = (c) => vowels.includes(c);

    // 1. Chia -s / -es
    let vs = v + "s";
    let sWhy = `Động từ "${v}" không kết thúc bằng (o, s, ch, x, sh, z) nên chỉ thêm -s.`;
    if (v === "have") {
      vs = "has";
      sWhy = "Trường hợp đặc biệt: have đổi thành has cho He/She/It.";
    } else if (/(o|s|ch|x|sh|z)$/.test(v)) {
      vs = v + "es";
      sWhy = `Kết thúc bằng đuôi thuộc nhóm (o, s, ch, x, sh, z) nên thêm -es.`;
    } else if (v.endsWith("y") && v.length > 1 && !isVowel(v[v.length - 2])) {
      vs = v.slice(0, -1) + "ies";
      sWhy = `Kết thúc bằng Phụ âm + y nên đổi y → i rồi thêm -es.`;
    }

    // Cách đọc đuôi -s/-es
    let sSound = "/z/ (sau âm hữu thanh hoặc nguyên âm)";
    if (/(s|sh|ch|x|z|ge|ce)$/.test(v)) sSound = "/ɪz/ (đọc thêm 1 âm tiết vì kết thúc bằng âm gió)";
    else if (/(p|t|k|f|gh|ph|th)$/.test(v)) sSound = "/s/ (sau âm vô thanh)";

    // 2. Chia -ing
    let ving = v + "ing";
    let ingWhy = "Thêm trực tiếp -ing.";
    const isCVC =
      v.length >= 3 &&
      !isVowel(v[v.length - 1]) &&
      !["w", "x", "y"].includes(v[v.length - 1]) &&
      isVowel(v[v.length - 2]) &&
      !isVowel(v[v.length - 3]) &&
      v.length <= 5;

    if (v.endsWith("ie")) {
      ving = v.slice(0, -2) + "ying";
      ingWhy = "Tận cùng bằng -ie nên đổi ie → y rồi thêm -ing.";
    } else if (v.endsWith("e") && !v.endsWith("ee") && v !== "be") {
      ving = v.slice(0, -1) + "ing";
      ingWhy = "Bỏ chữ -e câm ở cuối rồi thêm -ing.";
    } else if (isCVC) {
      ving = v + v[v.length - 1] + "ing";
      ingWhy = `Kết thúc bằng 1 Nguyên âm + 1 Phụ âm (CVC) nên gấp đôi chữ "${v[v.length - 1]}".`;
    } else if (v.length >= 3 && isVowel(v[v.length - 2]) && isVowel(v[v.length - 3])) {
      ingWhy = `Có 2 nguyên âm đứng liền nhau trước phụ âm cuối nên KHÔNG gấp đôi phụ âm.`;
    }

    // 3. Chia V2 / V3
    let v2 = irreg ? irreg.v2 : v + "ed";
    let v3 = irreg ? irreg.v3 : v + "ed";
    let edWhy = irreg
      ? `Động từ bất quy tắc (nghĩa: ${irreg.vi}). Cần học thuộc cột 2 và cột 3.`
      : "Động từ có quy tắc: thêm -ed.";

    if (!irreg) {
      if (v.endsWith("e")) {
        v2 = v3 = v + "d";
        edWhy = "Tận cùng bằng -e nên chỉ thêm -d.";
      } else if (v.endsWith("y") && v.length > 1 && !isVowel(v[v.length - 2])) {
        v2 = v3 = v.slice(0, -1) + "ied";
        edWhy = "Phụ âm + y → đổi y thành i rồi thêm -ed.";
      } else if (isCVC) {
        v2 = v3 = v + v[v.length - 1] + "ed";
        edWhy = `Cấu trúc CVC 1 âm tiết nên gấp đôi phụ âm cuối "${v[v.length - 1]}" rồi thêm -ed.`;
      }
    }

    let edSound = irreg ? "Bất quy tắc (xem IPA bên trên)" : "/d/ (sau âm hữu thanh / nguyên âm)";
    if (!irreg) {
      if (/(t|d|te|de)$/.test(v)) edSound = "/ɪd/ (sau âm /t/ hoặc /d/)";
      else if (/(p|k|f|s|sh|ch|x)$/.test(v)) edSound = "/t/ (sau âm vô thanh)";
    }

    const ipaEntry = window.TC_TOOLS.ipaDictionary[v];
    const ipaText = irreg ? irreg.ipa1 : ipaEntry ? ipaEntry.ipa : "Bấm Nghe để kiểm tra âm";

    $("verb-result-box").innerHTML = `
      <div class="sentence-stage">
        <div class="sentence-stage-top">
          <div>
            <strong style="font-size:19px;">${escapeHtml(v)}</strong>
            <span class="ipa-line" style="margin-left:8px;">${escapeHtml(ipaText)}</span>
          </div>
          <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(v)}">Nghe phát âm</button>
        </div>
        <div class="table-wrap" style="margin-top:12px;">
          <table class="data-table">
            <thead>
              <tr><th>V0 (Gốc)</th><th>V-s / -es</th><th>V-ing</th><th>V2 (Quá khứ)</th><th>V3 (Phân từ 2)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${escapeHtml(v)}</strong></td>
                <td><strong style="color:var(--c-verb)">${escapeHtml(vs)}</strong></td>
                <td><strong style="color:var(--c-subj)">${escapeHtml(ving)}</strong></td>
                <td><strong style="color:var(--c-aux)">${escapeHtml(v2)}</strong></td>
                <td><strong style="color:var(--c-time)">${escapeHtml(v3)}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul class="usage-list" style="margin-top:12px;">
          <li><strong>Chia -s/-es:</strong> ${escapeHtml(sWhy)} → Đọc đuôi: <code>${escapeHtml(sSound)}</code></li>
          <li><strong>Chia -ing:</strong> ${escapeHtml(ingWhy)}</li>
          <li><strong>Chia V2/V3:</strong> ${escapeHtml(edWhy)} → Đọc đuôi -ed: <code>${escapeHtml(edSound)}</code></li>
        </ul>
      </div>`;
  }

  function renderVerbsView() {
    $("mobile-title").textContent = "Biến đổi động từ & V1–V3";

    const quick = ["boil", "watch", "study", "play", "stop", "write", "go", "eat"];
    $("verb-quick-chips").innerHTML = quick
      .map((w) => `<button class="q-chip" type="button" data-quick-verb="${w}">${w}</button>`)
      .join("");

    if (!$("verb-input").value) {
      $("verb-input").value = "boil";
    }
    analyzeVerb($("verb-input").value);

    $("verb-map-grid").innerHTML = window.TC_TOOLS.verbMap
      .map(
        (m) => `
        <div class="info-card">
          <h3>${escapeHtml(m.title)}</h3>
          <p style="margin:0 0 6px;font-size:13.5px;"><strong>Khi nào dùng:</strong> ${escapeHtml(m.when)}</p>
          <p style="margin:0 0 6px;font-size:13.5px;color:var(--c-subj);"><strong>Ví dụ:</strong> ${escapeHtml(m.example)}</p>
          <p style="margin:0;font-size:13px;color:var(--err);"><strong>Bẫy hay gặp:</strong> ${escapeHtml(m.trap)}</p>
        </div>`
      )
      .join("");

    renderSuffixTable();
    renderVerbQuiz();
  }

  function renderSuffixTable() {
    $("rule-tab-s").classList.toggle("active", state.ruleTab === "s");
    $("rule-tab-ing").classList.toggle("active", state.ruleTab === "ing");
    $("rule-tab-ed").classList.toggle("active", state.ruleTab === "ed");

    const rows = window.TC_TOOLS.suffixRules[state.ruleTab] || [];
    $("rule-table-body").innerHTML = rows
      .map(
        (r) =>
          `<tr><td><strong>${escapeHtml(r.rule)}</strong></td><td>${escapeHtml(r.apply)}</td><td>${escapeHtml(r.notApply)}</td></tr>`
      )
      .join("");
  }

  function renderVerbQuiz() {
    const list = window.TC_TOOLS.verbQuiz;
    if (state.vquizIdx >= list.length) state.vquizIdx = 0;
    const q = list[state.vquizIdx];

    $("vquiz-counter").textContent = `Câu ${state.vquizIdx + 1}/${list.length}`;
    $("vquiz-prompt").textContent = q.prompt;
    $("vquiz-feedback").hidden = true;
    $("vquiz-next-btn").hidden = true;

    $("vquiz-options").innerHTML = q.options
      .map(
        (opt, i) =>
          `<button class="option-btn" type="button" data-vquiz-opt="${i}">${escapeHtml(opt)}</button>`
      )
      .join("");
  }

  // ==================== VIEW 3: NGUYÊN ÂM, PHỤ ÂM & IPA ====================
  function renderPhonicsView() {
    $("mobile-title").textContent = "Nguyên âm, Phụ âm & IPA";

    $("ph-tab-alpha").classList.toggle("active", state.phTab === "alpha");
    $("ph-tab-voice").classList.toggle("active", state.phTab === "voice");
    $("ph-tab-ipa").classList.toggle("active", state.phTab === "ipa");

    $("ph-panel-alpha").hidden = state.phTab !== "alpha";
    $("ph-panel-voice").hidden = state.phTab !== "voice";
    $("ph-panel-ipa").hidden = state.phTab !== "ipa";

    // Tab 1: Alphabet
    $("alpha-grid").innerHTML = window.TC_TOOLS.alphabet
      .map((a) => {
        const typeCls = a.type === "vowel" ? " vowel" : a.type === "semi" ? " semi" : "";
        const actCls = a.ch === state.selectedAlpha ? " active" : "";
        return `<button class="alpha-tile${typeCls}${actCls}" type="button" data-alpha="${a.ch}">${a.ch}</button>`;
      })
      .join("");

    const sel = window.TC_TOOLS.alphabet.find((a) => a.ch === state.selectedAlpha) || window.TC_TOOLS.alphabet[0];
    const typeLabel = sel.type === "vowel" ? "Nguyên âm (Uể Oải)" : sel.type === "semi" ? "Bán nguyên âm" : "Phụ âm";
    $("alpha-detail-box").innerHTML = `<strong>Chữ ${sel.ch} (${typeLabel}):</strong> ${escapeHtml(sel.note)}`;

    // Tab 2: Sounds
    $("voiceless-grid").innerHTML = window.TC_TOOLS.sounds.voiceless
      .map(
        (s) => `
        <button class="sound-tile" type="button" data-speak="${escapeHtml(s.ex)}">
          <div class="sound-ipa">${escapeHtml(s.ipa)}</div>
          <div class="sound-ex">${escapeHtml(s.ex)} · ${escapeHtml(s.note)}</div>
        </button>`
      )
      .join("");

    $("voiced-grid").innerHTML = window.TC_TOOLS.sounds.voiced
      .map(
        (s) => `
        <button class="sound-tile" type="button" data-speak="${escapeHtml(s.ex)}">
          <div class="sound-ipa">${escapeHtml(s.ipa)}</div>
          <div class="sound-ex">${escapeHtml(s.ex)} · ${escapeHtml(s.note)}</div>
        </button>`
      )
      .join("");

    $("sound-rules-box").innerHTML = window.TC_TOOLS.sounds.rulesHtml;

    // Tab 3: IPA Decoder
    const samples = Object.keys(window.TC_TOOLS.ipaDictionary);
    $("ipa-quick-chips").innerHTML = samples
      .map((w) => `<button class="q-chip" type="button" data-ipa-word="${w}">${w}</button>`)
      .join("");

    if (!$("ipa-input").value) $("ipa-input").value = "station";
    decodeIPA($("ipa-input").value);

    $("phonics-rules-grid").innerHTML = window.TC_TOOLS.phonicsRules
      .map(
        (r) => `
        <div class="info-card">
          <h3>${escapeHtml(r.title)}</h3>
          <p style="margin:0 0 6px;font-size:13.5px;">${escapeHtml(r.desc)}</p>
          <div class="note-line"><strong>Ví dụ:</strong> ${escapeHtml(r.ex)}</div>
        </div>`
      )
      .join("");
  }

  function decodeIPA(raw) {
    const w = (raw || "").trim().toLowerCase();
    if (!w) return;
    const dict = window.TC_TOOLS.ipaDictionary[w];

    if (dict) {
      $("ipa-result-box").innerHTML = `
        <div class="sentence-stage">
          <div class="sentence-stage-top">
            <div>
              <strong style="font-size:20px;">${escapeHtml(w)}</strong>
              <span class="ipa-line" style="margin-left:10px;font-size:16px;">${escapeHtml(dict.ipa)}</span>
            </div>
            <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(w)}">Nghe phát âm</button>
          </div>
          <div class="token-row" style="margin-top:12px;">
            ${dict.chunks
              .map(
                ([letters, sound]) =>
                  `<span class="token chip-verb">${escapeHtml(letters)} → ${escapeHtml(sound)}</span>`
              )
              .join("")}
          </div>
          <div class="note-line" style="margin-top:10px;"><strong>Mẹo nhớ:</strong> ${escapeHtml(dict.tip)}</div>
        </div>`;
      return;
    }

    // Đoán cụm Phonics cho từ mới bất kỳ
    const patterns = [
      ["tion", "/ʃn/"], ["sion", "/ʒn/"], ["igh", "/aɪ/"], ["tch", "/tʃ/"],
      ["sh", "/ʃ/"], ["ch", "/tʃ/"], ["ph", "/f/"], ["th", "/θ/"],
      ["kn", "/n/ (k câm)"], ["wr", "/r/ (w câm)"], ["oi", "/ɔɪ/"], ["oy", "/ɔɪ/"],
      ["ee", "/iː/"], ["ea", "/iː/"], ["oo", "/uː/"], ["ou", "/aʊ/"], ["ow", "/oʊ/"]
    ];
    const found = patterns.filter(([p]) => w.includes(p));
    const chipsHtml = found.length
      ? found
          .map(([p, s]) => `<span class="token chip-subj">Cụm "${escapeHtml(p)}" → thường đọc ${escapeHtml(s)}</span>`)
          .join("")
      : `<span class="token chip-obj">Đọc ghép từng âm cơ bản theo bảng 26 chữ cái</span>`;

    $("ipa-result-box").innerHTML = `
      <div class="sentence-stage">
        <div class="sentence-stage-top">
          <strong style="font-size:20px;">${escapeHtml(w)}</strong>
          <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(w)}">Nghe phát âm chuẩn</button>
        </div>
        <div class="token-row" style="margin-top:10px;">${chipsHtml}</div>
        <div class="note-line" style="margin-top:8px;">Mẹo: Bấm nút "Nghe phát âm chuẩn" kết hợp nhìn cụm chữ cái để ghi nhớ âm thanh từ mới.</div>
      </div>`;
  }

  // ==================== VIEW 4: 5 KHUÔN CÂU & 4 TỪ LOẠI ====================
  function renderPatternsView() {
    $("mobile-title").textContent = "5 Khuôn câu & 4 Từ loại";
    const list = window.TC_TOOLS.patterns;

    $("pattern-tabs").innerHTML = list
      .map(
        (p) =>
          `<button class="q-chip${p.id === state.selectedPattern ? " active" : ""}" type="button" data-pattern="${p.id}">${escapeHtml(p.name)}</button>`
      )
      .join("");

    const cur = list.find((p) => p.id === state.selectedPattern) || list[0];
    const box = $("pattern-detail-box");
    const plain = cur.tokens.map((x) => x[0]).join(" ");
    box.innerHTML = `
      <div class="sentence-stage">
        <div class="sentence-stage-top">
          <strong>${escapeHtml(cur.name)}</strong>
          <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(plain)}">Nghe câu mẫu</button>
        </div>
        <p class="note-line" style="margin:6px 0 12px;">${escapeHtml(cur.desc)}</p>
        <div id="pattern-token-row" class="token-row token-row-lg"></div>
        <div class="vi-line" style="margin-top:10px;">${escapeHtml(cur.vi)}</div>
        <div class="note-line" style="color:var(--err);margin-top:6px;"><strong>Bẫy hay gặp:</strong> ${escapeHtml(cur.trap)}</div>
      </div>`;
    renderTokens(cur.tokens, $("pattern-token-row"));

    $("wordtypes-grid").innerHTML = window.TC_TOOLS.wordTypes
      .map(
        (wt) => `
        <div class="info-card">
          <h3>${escapeHtml(wt.name)}</h3>
          <p style="margin:0 0 6px;font-size:13.5px;"><strong>Vị trí:</strong> ${escapeHtml(wt.role)}</p>
          <p style="margin:0 0 6px;font-size:13.5px;"><strong>Đuôi nhận biết:</strong> ${escapeHtml(wt.suffixes)}</p>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;">
            <span><strong>${escapeHtml(wt.example)}</strong> <span class="ipa-line">${escapeHtml(wt.ipa)}</span></span>
            <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(wt.example)}">Nghe</button>
          </div>
        </div>`
      )
      .join("");
  }

  // ==================== VIEW 5: BỘ BIẾN HÌNH CÂU ====================
  function renderTransformerView() {
    $("mobile-title").textContent = "Bộ biến hình câu";
    const samples = window.TC_TOOLS.transformerSamples;

    const sel = $("tf-select");
    if (!sel.options.length) {
      sel.innerHTML = samples
        .map((s) => `<option value="${s.id}">${escapeHtml(s.label)}</option>`)
        .join("");
    }
    sel.value = state.tfSampleId;

    const cur = samples.find((s) => s.id === state.tfSampleId) || samples[0];
    const baseText = cur.base.tokens.map((x) => x[0]).join(" ");
    $("tf-base-box").innerHTML = `
      <div class="sentence-stage-top">
        <span class="box-caption" style="margin:0;">Câu gốc</span>
        <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(baseText)}">Nghe câu gốc</button>
      </div>
      <div id="tf-base-tokens" class="token-row token-row-lg" style="margin-top:8px;"></div>
      <div class="ipa-line">${escapeHtml(cur.base.ipa)}</div>
      <div class="vi-line">${escapeHtml(cur.base.vi)}</div>`;
    renderTokens(cur.base.tokens, $("tf-base-tokens"));

    const modeKeys = Object.keys(cur.modes);
    if (!cur.modes[state.tfMode]) state.tfMode = modeKeys[0];

    $("tf-mode-btns").innerHTML = modeKeys
      .map(
        (k) =>
          `<button class="q-chip${k === state.tfMode ? " active" : ""}" type="button" data-tf-mode="${k}">${escapeHtml(cur.modes[k].label)}</button>`
      )
      .join("");

    const m = cur.modes[state.tfMode];
    const resText = m.tokens.map((x) => x[0]).join(" ");
    $("tf-result-box").innerHTML = `
      <div class="sentence-stage-top">
        <span class="box-caption" style="margin:0;">Sau khi biến đổi (${escapeHtml(m.label)}) — Ô có viền xanh là phần vừa đổi</span>
        <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(resText)}">Nghe câu mới</button>
      </div>
      <div id="tf-res-tokens" class="token-row token-row-lg" style="margin-top:8px;"></div>
      <div class="ipa-line">${escapeHtml(m.ipa)}</div>
      <div class="vi-line">${escapeHtml(m.vi)}</div>
      <div class="note-line">${escapeHtml(m.note)}</div>`;
    renderTokens(m.tokens, $("tf-res-tokens"));
  }

  // ==================== VIEW 6: SỔ TAY CÂU HAY SAI ====================
  function renderNotebookView() {
    $("mobile-title").textContent = "Sổ tay câu hay sai";
    $("nb-count-text").textContent = `${state.notebook.length} câu`;
    const list = $("nb-list");

    if (!state.notebook.length) {
      list.innerHTML = `<div class="detail-callout">Chưa có câu sai nào được lưu. Khi bạn làm sai ở Phòng tập ghép câu hoặc Chia động từ, câu đó sẽ tự động xuất hiện tại đây để bạn luyện lại.</div>`;
      return;
    }

    list.innerHTML = state.notebook
      .map(
        (item) => `
        <div class="clinic-item" data-nb-id="${item.id}">
          <div style="font-weight:600;margin-bottom:4px;">${escapeHtml(item.vi)}</div>
          <div class="clinic-right">Đáp án chuẩn: ${escapeHtml(item.answer)}</div>
          ${item.why ? `<div class="clinic-why" style="margin-bottom:8px;">${escapeHtml(item.why)}</div>` : ""}
          <div class="input-bar" style="margin-bottom:0;">
            <input class="text-input" type="text" placeholder="Gõ lại chính xác câu chuẩn để xóa khỏi sổ..." data-nb-input="${item.id}">
            <button class="btn-primary btn-sm" type="button" data-nb-check="${item.id}">Kiểm tra</button>
            <button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(item.answer)}">Nghe</button>
          </div>
        </div>`
      )
      .join("");
  }

  // ==================== MODAL ĐỘNG TỪ BẤT QUY TẮC ====================
  function renderIrregTable(query) {
    const q = (query || "").trim().toLowerCase();
    const rows = window.TC_TOOLS.irregularVerbs.filter(
      (v) =>
        !q ||
        v.v1.includes(q) ||
        v.v2.includes(q) ||
        v.v3.includes(q) ||
        v.vi.toLowerCase().includes(q)
    );

    $("irreg-tbody").innerHTML = rows
      .map(
        (v) => `
        <tr>
          <td><strong>${escapeHtml(v.v1)}</strong><div class="ipa-line" style="margin:0;">${escapeHtml(v.ipa1)}</div></td>
          <td><strong>${escapeHtml(v.v2)}</strong><div class="ipa-line" style="margin:0;">${escapeHtml(v.ipa2)}</div></td>
          <td><strong>${escapeHtml(v.v3)}</strong><div class="ipa-line" style="margin:0;">${escapeHtml(v.ipa3)}</div></td>
          <td>${escapeHtml(v.vi)}</td>
          <td><button class="btn-secondary btn-sm" type="button" data-speak="${escapeHtml(v.v1 + ", " + v.v2.split("/")[0] + ", " + v.v3.split("/")[0])}">Nghe</button></td>
        </tr>`
      )
      .join("");
  }

  // ==================== GẮN SỰ KIỆN ====================
  function bindEvents() {
    // Mobile menu
    $("mobile-menu-btn").addEventListener("click", () => {
      $("sidebar").classList.add("open");
      $("sidebar-overlay").hidden = false;
    });
    $("sidebar-overlay").addEventListener("click", closeMobileSidebar);

    // Lọc 12 thì / 6 thì
    $("filter-all").addEventListener("click", () => {
      state.filterCore = false;
      $("filter-all").classList.add("active");
      $("filter-core").classList.remove("active");
      renderSidebar();
    });
    $("filter-core").addEventListener("click", () => {
      state.filterCore = true;
      $("filter-core").classList.add("active");
      $("filter-all").classList.remove("active");
      renderSidebar();
    });

    // Click sidebar (tenses & tools)
    $("sidebar").addEventListener("click", (e) => {
      const tenseBtn = e.target.closest("[data-tense]");
      if (tenseBtn) {
        switchView("tense", tenseBtn.dataset.tense);
        return;
      }
      const toolBtn = e.target.closest("[data-view]");
      if (toolBtn) {
        switchView(toolBtn.dataset.view);
      }
    });

    // Đánh dấu nắm vững thì
    $("master-toggle-btn").addEventListener("click", () => {
      const id = state.tenseId;
      const idx = state.mastered.indexOf(id);
      if (idx >= 0) state.mastered.splice(idx, 1);
      else state.mastered.push(id);
      saveStorage();
      updateProgress();
      renderTenseView();
      renderSidebar();
    });

    // Sentence builder controls
    $("sb-subj-plural").addEventListener("click", () => { state.sbSubj = "plural"; renderSentenceBuilder(); });
    $("sb-subj-singular").addEventListener("click", () => { state.sbSubj = "singular"; renderSentenceBuilder(); });
    $("sb-type-pos").addEventListener("click", () => { state.sbType = "pos"; renderSentenceBuilder(); });
    $("sb-type-neg").addEventListener("click", () => { state.sbType = "neg"; renderSentenceBuilder(); });
    $("sb-type-q").addEventListener("click", () => { state.sbType = "q"; renderSentenceBuilder(); });
    $("sb-speak-btn").addEventListener("click", () => {
      const data = getCurrentTense().builder[state.sbSubj][state.sbType];
      speak(data.tokens.map((x) => x[0]).join(" "));
    });

    // Lab tabs
    $("lab-tab-build").addEventListener("click", () => { state.labTab = "build"; renderLab(); });
    $("lab-tab-fix").addEventListener("click", () => { state.labTab = "fix"; renderLab(); });

    // Build exercise clicks
    $("build-word-bank").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick]");
      if (!btn) return;
      const idx = Number(btn.dataset.pick);
      const item = currentShuffledWords.find((x) => x.idx === idx);
      if (item) {
        state.buildPicked.push(item);
        drawBuildZones();
      }
    });

    $("build-answer-zone").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-unpick]");
      if (!btn) return;
      state.buildPicked.splice(Number(btn.dataset.unpick), 1);
      drawBuildZones();
    });

    $("build-reset-btn").addEventListener("click", () => {
      state.buildPicked = [];
      $("build-feedback").hidden = true;
      drawBuildZones();
    });

    $("build-hint-btn").addEventListener("click", () => {
      const ex = getCurrentTense().buildExercises[state.buildIdx];
      const nextPos = state.buildPicked.length;
      if (nextPos >= ex.words.length) return;
      const targetWord = ex.words[nextPos];
      const pickedIds = new Set(state.buildPicked.map((p) => p.idx));
      const found = currentShuffledWords.find((x) => x.w === targetWord && !pickedIds.has(x.idx));
      if (found) {
        state.buildPicked.push(found);
        drawBuildZones();
      }
    });

    $("build-check-btn").addEventListener("click", () => {
      const ex = getCurrentTense().buildExercises[state.buildIdx];
      const userAns = state.buildPicked.map((p) => p.w).join(" ").trim();
      const fb = $("build-feedback");
      fb.hidden = false;

      if (userAns === ex.answer) {
        fb.className = "feedback-box ok";
        fb.textContent = `Chính xác! "${ex.answer}"`;
        speak(ex.answer);
        $("build-next-btn").hidden = false;
      } else {
        fb.className = "feedback-box err";
        fb.textContent = `Chưa đúng trật tự. Đáp án chuẩn: "${ex.answer}" (Đã lưu vào Sổ tay câu hay sai).`;
        addToNotebook(ex.vi, ex.answer, `Thì ${getCurrentTense().vi}`);
      }
    });

    $("build-next-btn").addEventListener("click", () => {
      state.buildIdx++;
      state.buildPicked = [];
      renderBuildExercise();
    });

    // Fix exercise clicks
    $("fix-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fix-opt]");
      if (!btn) return;
      const ex = getCurrentTense().fixExercises[state.fixIdx];
      const chosen = Number(btn.dataset.fixOpt);
      const fb = $("fix-feedback");
      fb.hidden = false;

      document.querySelectorAll("#fix-options .option-btn").forEach((b, i) => {
        b.disabled = true;
        if (i === ex.correct) b.classList.add("correct");
        else if (i === chosen) b.classList.add("wrong");
      });

      if (chosen === ex.correct) {
        fb.className = "feedback-box ok";
        fb.textContent = `Chính xác! ${ex.why}`;
        speak(ex.options[ex.correct]);
      } else {
        fb.className = "feedback-box err";
        fb.textContent = `Chưa đúng. ${ex.why} (Đã lưu vào Sổ tay câu hay sai).`;
        addToNotebook(ex.vi, ex.options[ex.correct], ex.why);
      }
      $("fix-next-btn").hidden = false;
    });

    $("fix-next-btn").addEventListener("click", () => {
      state.fixIdx++;
      renderFixExercise();
    });

    // View 2: Verbs
    $("verb-analyze-btn").addEventListener("click", () => analyzeVerb($("verb-input").value));
    $("verb-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") analyzeVerb($("verb-input").value);
    });
    $("verb-quick-chips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-quick-verb]");
      if (!chip) return;
      $("verb-input").value = chip.dataset.quickVerb;
      analyzeVerb(chip.dataset.quickVerb);
    });

    $("rule-tab-s").addEventListener("click", () => { state.ruleTab = "s"; renderSuffixTable(); });
    $("rule-tab-ing").addEventListener("click", () => { state.ruleTab = "ing"; renderSuffixTable(); });
    $("rule-tab-ed").addEventListener("click", () => { state.ruleTab = "ed"; renderSuffixTable(); });

    $("vquiz-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vquiz-opt]");
      if (!btn) return;
      const q = window.TC_TOOLS.verbQuiz[state.vquizIdx];
      const chosen = Number(btn.dataset.vquizOpt);
      const fb = $("vquiz-feedback");
      fb.hidden = false;

      document.querySelectorAll("#vquiz-options .option-btn").forEach((b, i) => {
        b.disabled = true;
        if (i === q.correct) b.classList.add("correct");
        else if (i === chosen) b.classList.add("wrong");
      });

      if (chosen === q.correct) {
        fb.className = "feedback-box ok";
        fb.textContent = `Chính xác! ${q.why}`;
        speak(q.answerText);
      } else {
        fb.className = "feedback-box err";
        fb.textContent = `Chưa đúng. ${q.why} (Đã lưu vào Sổ tay câu hay sai).`;
        addToNotebook(q.prompt, q.answerText, q.why);
      }
      $("vquiz-next-btn").hidden = false;
    });

    $("vquiz-next-btn").addEventListener("click", () => {
      state.vquizIdx++;
      renderVerbQuiz();
    });

    // View 3: Phonics & IPA
    $("ph-tab-alpha").addEventListener("click", () => { state.phTab = "alpha"; renderPhonicsView(); });
    $("ph-tab-voice").addEventListener("click", () => { state.phTab = "voice"; renderPhonicsView(); });
    $("ph-tab-ipa").addEventListener("click", () => { state.phTab = "ipa"; renderPhonicsView(); });

    $("alpha-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-alpha]");
      if (!btn) return;
      state.selectedAlpha = btn.dataset.alpha;
      renderPhonicsView();
    });

    $("ipa-decode-btn").addEventListener("click", () => decodeIPA($("ipa-input").value));
    $("ipa-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") decodeIPA($("ipa-input").value);
    });
    $("ipa-quick-chips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-ipa-word]");
      if (!chip) return;
      $("ipa-input").value = chip.dataset.ipaWord;
      decodeIPA(chip.dataset.ipaWord);
    });

    // View 4: Patterns
    $("pattern-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pattern]");
      if (!btn) return;
      state.selectedPattern = btn.dataset.pattern;
      renderPatternsView();
    });

    // View 5: Transformer
    $("tf-select").addEventListener("change", (e) => {
      state.tfSampleId = e.target.value;
      renderTransformerView();
    });
    $("tf-mode-btns").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tf-mode]");
      if (!btn) return;
      state.tfMode = btn.dataset.tfMode;
      renderTransformerView();
    });

    // View 6: Notebook
    $("nb-clear-btn").addEventListener("click", () => {
      state.notebook = [];
      saveStorage();
      updateNotebookBadge();
      renderNotebookView();
    });

    $("nb-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-nb-check]");
      if (!btn) return;
      const id = btn.dataset.nbCheck;
      const input = document.querySelector(`[data-nb-input="${id}"]`);
      const item = state.notebook.find((x) => x.id === id);
      if (!input || !item) return;

      const typed = input.value.trim().replace(/\s+/g, " ").toLowerCase();
      const target = item.answer.trim().replace(/\s+/g, " ").toLowerCase();
      if (typed === target) {
        speak(item.answer);
        state.notebook = state.notebook.filter((x) => x.id !== id);
        saveStorage();
        updateNotebookBadge();
        renderNotebookView();
      } else {
        input.style.borderColor = "var(--err)";
        input.focus();
      }
    });

    // Nút phát âm dùng chung toàn trang
    document.body.addEventListener("click", (e) => {
      const sp = e.target.closest("[data-speak]");
      if (sp) speak(sp.dataset.speak);
    });

    // Modal động từ bất quy tắc
    const openIrreg = () => {
      $("irreg-modal").hidden = false;
      renderIrregTable($("irreg-search").value);
      $("irreg-search").focus();
    };
    $("open-irreg-btn").addEventListener("click", openIrreg);
    $("mobile-irreg-btn").addEventListener("click", openIrreg);
    $("irreg-close-btn").addEventListener("click", () => { $("irreg-modal").hidden = true; });
    $("irreg-modal").addEventListener("click", (e) => {
      if (e.target === $("irreg-modal")) $("irreg-modal").hidden = true;
    });
    $("irreg-search").addEventListener("input", (e) => renderIrregTable(e.target.value));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") $("irreg-modal").hidden = true;
    });
  }

  // ==================== KHỞI TẠO ====================
  function init() {
    try {
      if (!Array.isArray(window.TC_TENSES) || !window.TC_TENSES.length) {
        showError("Không nạp được file data/tenses.js. Hãy kiểm tra lại tên file và cấu trúc thư mục.");
        return;
      }
      if (!window.TC_TOOLS) {
        showError("Không nạp được file data/tools.js. Hãy kiểm tra lại tên file và cấu trúc thư mục.");
        return;
      }

      loadStorage();
      updateProgress();
      updateNotebookBadge();
      bindEvents();
      switchView("tense", "present-simple");
    } catch (err) {
      showError("Lỗi khởi tạo ứng dụng: " + err.message);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();