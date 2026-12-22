/**
 * WordRoots Studio (CoreEnglish v2.0 — Pure English Module)
 * Không gian học Gốc từ Latin/Hy Lạp, Tiền tố/Hậu tố, X-Ray, Xưởng từ, Phản xạ SRS & Xếp câu Tiếng Anh.
 * Tách biệt 100% với Tiếng Trung (zh/).
 */
(function () {
  const DB_KEY = "ce_en_roots_db";
  const LEGACY_DB_KEY = "linguamorph_v5_db";
  const SRS_KEY = "ce_en_roots_srs";
  const LEGACY_SRS_KEY = "linguamorph_v5_srs";
  const LAYOUT_KEY = "ce_en_roots_layout";

  const BASE_ROOTS = Array.isArray(window.EN_ROOTS) ? window.EN_ROOTS : [];
  const MORPHEMES = window.EN_MORPHEMES || {};
  const SYNTAX = window.EN_ROOT_SYNTAX || { grammarRules: [], SYNTAX_PUZZLES: [] };

  function stripParenZh(str) {
    return String(str || "").replace(/\s*\([^)]*[\u4e00-\u9fff][^)]*\)/g, "").trim();
  }

  function sanitizeRootEntry(r) {
    if (!r || !r.id || !r.rootCode) return null;
    return {
      id: String(r.id),
      rootCode: String(r.rootCode),
      origin: String(r.origin || ""),
      coreMeaningVN: String(r.coreMeaningVN || ""),
      tip: String(r.tip || ""),
      words: (Array.isArray(r.words) ? r.words : [])
        .filter((w) => w && w.en)
        .map((w) => ({
          en: String(w.en),
          ipa: String(w.ipa || ""),
          readTip: String(w.readTip || ""),
          pos: String(w.pos || ""),
          morphemes: w.morphemes || { prefix: "", root: r.id, suffix: "" },
          vn: String(w.vn || ""),
          derivatives: (Array.isArray(w.derivatives) ? w.derivatives : []).map((d) => ({
            word: String(d.word || ""),
            ipa: String(d.ipa || ""),
            mean: stripParenZh(d.mean || "")
          })),
          recognitionSign: stripParenZh(w.recognitionSign || ""),
          example: {
            en: String(w.example?.en || ""),
            vn: String(w.example?.vn || ""),
            grammarNote:
              w.example?.grammarNote && !/[\u4e00-\u9fff]|tiếng Trung/i.test(w.example.grammarNote)
                ? String(w.example.grammarNote)
                : ""
          }
        }))
    };
  }

  function loadRootsDb() {
    try {
      const raw = localStorage.getItem(DB_KEY) || localStorage.getItem(LEGACY_DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed.roots) ? parsed.roots : [];
        const clean = list.map(sanitizeRootEntry).filter(Boolean);
        if (clean.length) return clean;
      }
    } catch (e) {}
    return BASE_ROOTS.map(sanitizeRootEntry).filter(Boolean);
  }

  function saveRootsDb(roots) {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify({ version: 2, roots }));
    } catch (e) {}
  }

  function loadSrs() {
    try {
      const raw = localStorage.getItem(SRS_KEY) || localStorage.getItem(LEGACY_SRS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveSrs(obj) {
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  let rootsDb = loadRootsDb();
  let srsState = loadSrs();
  let currentTab = "explorer";
  let activeRootId = rootsDb[0] ? rootsDb[0].id : "";
  let activeMorphTab = "prefix";
  let dictTarget = null;
  let blitzTimer = null;
  let blitzTimeLeft = 100;
  let blitzCombo = 0;
  let blitzTarget = null;
  let srsCursor = 0;
  let srsFlipped = false;
  let curPuzzleIdx = 0;
  let puzzleOrder = [];
  let userSelection = [];
  let voiceTarget = null;
  let podcastPlaying = false;
  let podcastCursor = 0;

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function getAllWords() {
    const out = [];
    rootsDb.forEach((r) => {
      (r.words || []).forEach((w) => out.push({ ...w, rootId: r.id, rootCode: r.rootCode, coreMeaningVN: r.coreMeaningVN }));
    });
    return out;
  }

  function speakEN(text, onEnd) {
    if (window.CESpeech) {
      window.CESpeech.speak(text, "en-US", 0.92, { onEnd: onEnd || null });
    } else if (onEnd) {
      onEnd();
    }
  }

  // === Layout & Tab Routing ===
  const TITLES = {
    explorer: "Khám phá Gốc từ & Gia đình từ Tiếng Anh",
    poster: "Sơ đồ Cây Họ Từ & Phiếu In A4",
    immersion: "Đọc X-Ray Gốc từ & Nghe chép Tiếng Anh",
    workbench: "Xưởng Lắp Ghép Tiền tố + Gốc từ + Hậu tố",
    blitz: "Đấu trường Phản xạ & Flashcard SRS",
    syntax: "Xếp khối Câu Tiếng Anh & Phát âm IPA",
    database: "Quản lý Kho dữ liệu Gốc từ JSON"
  };

  function setLayout(mode) {
    if (!["tactile3d", "dock", "focus"].includes(mode)) mode = "tactile3d";
    try { localStorage.setItem(LAYOUT_KEY, mode); } catch (e) {}
    document.documentElement.setAttribute("data-layout", mode);
    document.querySelectorAll("[data-layout-btn]").forEach((b) => {
      b.classList.toggle("is-on", b.dataset.layoutBtn === mode);
    });
    const focusToggle = document.getElementById("btn-focus-toggle");
    if (focusToggle) focusToggle.classList.toggle("hidden", mode !== "focus");
  }

  function switchTab(tab) {
    if (!TITLES[tab]) tab = "explorer";
    currentTab = tab;
    Object.keys(TITLES).forEach((t) => {
      document.getElementById("sec-" + t)?.classList.toggle("hidden", t !== tab);
      document.getElementById("rail-btn-" + t)?.classList.toggle("is-active", t === tab);
      document.getElementById("focus-btn-" + t)?.classList.toggle("is-active", t === tab);
    });
    const titleEl = document.getElementById("topbar-module-title");
    if (titleEl) titleEl.textContent = TITLES[tab];

    if (tab === "poster") renderPoster();
    if (tab === "immersion" && !dictTarget) nextDictation();
    if (tab === "workbench") renderWorkbenchResult();
    if (tab === "blitz") renderSRSCard();
    if (tab === "syntax") {
      initSyntaxPuzzle();
      if (!voiceTarget) loadRandomVoiceTarget();
    }
    if (tab === "database") updateDbStats();
  }

  // === TAB 1: EXPLORER ===
  function renderRootPills(query) {
    const q = String(query || "").trim().toLowerCase();
    const filtered = rootsDb.filter((r) => {
      if (!q) return true;
      if (r.rootCode.toLowerCase().includes(q) || r.coreMeaningVN.toLowerCase().includes(q)) return true;
      return (r.words || []).some((w) => w.en.toLowerCase().includes(q) || w.vn.toLowerCase().includes(q));
    });

    const bar = document.getElementById("root-pills-bar");
    if (!filtered.length) {
      bar.innerHTML = `<span class="caption-2 text-slate-400">Không tìm thấy gốc từ khớp "${esc(query)}".</span>`;
      return;
    }

    if (!filtered.some((r) => r.id === activeRootId)) {
      activeRootId = filtered[0].id;
    }

    bar.innerHTML = filtered
      .map((r) => {
        const active = r.id === activeRootId;
        return `<button data-pick-root="${esc(r.id)}" class="px-3.5 py-2 rounded-xl border text-xs font-bold transition ${
          active
            ? "bg-emerald-600 text-white border-emerald-500"
            : "bg-slate-950 text-slate-200 border-slate-700 hover:border-emerald-400"
        }">${esc(r.rootCode)} <span class="opacity-75 font-normal">(${(r.words || []).length})</span></button>`;
      })
      .join("");

    bar.querySelectorAll("[data-pick-root]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRootId = btn.dataset.pickRoot;
        renderRootPills(document.getElementById("root-search-input")?.value || "");
        renderActiveRoot();
      });
    });

    renderActiveRoot();
  }

  function renderActiveRoot() {
    const root = rootsDb.find((r) => r.id === activeRootId) || rootsDb[0];
    const hero = document.getElementById("root-hero-card");
    if (!root) {
      hero.innerHTML = `<p class="body-5 text-slate-400">Chưa có dữ liệu gốc từ.</p>`;
      return;
    }

    const wordsHtml = (root.words || [])
      .map((w) => {
        const m = w.morphemes || {};
        const chips = [
          m.prefix ? `<span class="px-2.5 py-1 rounded-lg bg-sky-950 border border-sky-500/30 text-sky-300 text-xs font-mono">${esc(m.prefix)}</span>` : "",
          `<span class="px-2.5 py-1 rounded-lg bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">${esc(m.root || root.id)}</span>`,
          m.suffix ? `<span class="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-mono">${esc(m.suffix)}</span>` : ""
        ]
          .filter(Boolean)
          .join(`<span class="text-slate-500 font-bold">+</span>`);

        const derivs = (w.derivatives || [])
          .map(
            (d) =>
              `<div class="text-xs flex flex-wrap items-baseline gap-1.5"><strong class="text-emerald-300">${esc(d.word)}</strong><span class="font-mono text-slate-400">${esc(d.ipa)}</span><span class="text-slate-300">— ${esc(d.mean)}</span></div>`
          )
          .join("");

        return `
          <article class="bg-slate-950 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 space-y-3 flex flex-col justify-between">
            <div class="space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="flex items-baseline gap-2 flex-wrap">
                    <h3 class="text-2xl font-black text-emerald-300">${esc(w.en)}</h3>
                    <span class="font-mono text-xs text-amber-300">${esc(w.ipa)}</span>
                    ${w.pos ? `<span class="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">${esc(w.pos)}</span>` : ""}
                  </div>
                  ${w.readTip ? `<p class="text-xs text-slate-400">Đọc nhanh: <span class="font-mono text-slate-300">${esc(w.readTip)}</span></p>` : ""}
                  <p class="body-4 text-slate-100 mt-1">${esc(w.vn)}</p>
                </div>
                <button data-speak-en="${esc(w.en)}" class="py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-emerald-300 hover:text-white button-xsm shrink-0" title="Nghe phát âm">
                  <i class="ph ph-speaker-high"></i> Nghe
                </button>
              </div>

              <div class="flex flex-wrap items-center gap-1.5">${chips}</div>

              ${w.recognitionSign ? `<p class="caption-2 text-sky-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800"><strong>Mẹo nhận diện:</strong> ${esc(w.recognitionSign)}</p>` : ""}

              ${derivs ? `<div class="space-y-1 bg-slate-900 p-2.5 rounded-xl border border-slate-800"><span class="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">Từ phái sinh cùng gốc</span>${derivs}</div>` : ""}
            </div>

            ${
              w.example?.en
                ? `<div class="pt-2 border-t border-slate-800 space-y-1 text-xs">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-slate-100 font-semibold">"${esc(w.example.en)}"</span>
                      <button data-speak-en="${esc(w.example.en)}" class="text-emerald-400 hover:underline shrink-0">Nghe câu</button>
                    </div>
                    <p class="text-slate-400">${esc(w.example.vn || "")}</p>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    hero.innerHTML = `
      <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
        <div class="space-y-1">
          <span class="caption-3 uppercase tracking-wider text-amber-400">${esc(root.origin || "Gốc Latin / Hy Lạp")}</span>
          <h2 class="heading-5 text-slate-50">${esc(root.rootCode)} — <span class="text-emerald-300">${esc(root.coreMeaningVN)}</span></h2>
          ${root.tip ? `<p class="body-6 text-slate-400">${esc(root.tip)}</p>` : ""}
        </div>
        <span class="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold">${(root.words || []).length} từ cốt lõi</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${wordsHtml}</div>
    `;

    hero.querySelectorAll("[data-speak-en]").forEach((btn) => {
      btn.addEventListener("click", () => speakEN(btn.dataset.speakEn));
    });
  }

  function renderMorphemeReference() {
    const grid = document.getElementById("morpheme-ref-grid");
    const list =
      activeMorphTab === "prefix"
        ? MORPHEMES.EVERYDAY_PREFIXES || MORPHEMES.WORKBENCH_PREFIXES || []
        : MORPHEMES.WORKBENCH_SUFFIXES || [];

    document.getElementById("btn-morph-prefix").className =
      "py-1 px-3 rounded-lg button-xsm " + (activeMorphTab === "prefix" ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-300");
    document.getElementById("btn-morph-suffix").className =
      "py-1 px-3 rounded-lg button-xsm " + (activeMorphTab === "suffix" ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-300");

    grid.innerHTML = list
      .map((item) => {
        const code = item.prefix || item.code || item.label || "";
        const mean = item.mean || item.meaning || item.desc || "";
        const ex = item.ex || item.examples || item.example || "";
        return `
          <div class="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <strong class="font-mono text-sm text-emerald-300">${esc(code)}</strong>
              ${item.pos ? `<span class="text-[11px] text-amber-300 font-mono">${esc(item.pos)}</span>` : ""}
            </div>
            <p class="caption-2 text-slate-200">${esc(mean)}</p>
            ${ex ? `<p class="text-[11px] text-slate-400 font-mono">${esc(Array.isArray(ex) ? ex.join(", ") : ex)}</p>` : ""}
          </div>
        `;
      })
      .join("");
  }

  // === TAB 2: POSTER & PRINT A4 ===
  function populatePosterSelect() {
    const sel = document.getElementById("poster-root-select");
    if (!sel) return;
    sel.innerHTML = rootsDb.map((r) => `<option value="${esc(r.id)}">${esc(r.rootCode)} — ${esc(r.coreMeaningVN)}</option>`).join("");
    sel.value = activeRootId;
  }

  function renderPoster() {
    populatePosterSelect();
    const sel = document.getElementById("poster-root-select");
    const root = rootsDb.find((r) => r.id === (sel?.value || activeRootId)) || rootsDb[0];
    const canvas = document.getElementById("poster-canvas");
    if (!root || !canvas) return;

    canvas.innerHTML = `
      <div class="text-center space-y-2 border-b border-slate-800 pb-4">
        <span class="caption-3 uppercase tracking-widest text-emerald-400">${esc(root.origin)}</span>
        <h2 class="text-3xl font-black text-slate-50">${esc(root.rootCode)}</h2>
        <p class="body-4 text-amber-300">${esc(root.coreMeaningVN)}</p>
        <p class="caption-2 text-slate-400 max-w-3xl mx-auto">${esc(root.tip || "")}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${(root.words || [])
          .map(
            (w) => `
          <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <div class="flex items-baseline justify-between gap-2">
              <strong class="text-xl font-bold text-emerald-300">${esc(w.en)}</strong>
              <span class="font-mono text-xs text-slate-400">${esc(w.ipa)}</span>
            </div>
            <p class="text-xs font-mono text-sky-300">${esc([w.morphemes?.prefix, w.morphemes?.root, w.morphemes?.suffix].filter(Boolean).join(" + "))}</p>
            <p class="body-5 text-slate-100">${esc(w.vn)}</p>
            ${w.example?.en ? `<p class="caption-4 text-slate-400 italic">"${esc(w.example.en)}"</p>` : ""}
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // === TAB 3: IMMERSION X-RAY & DICTATION ===
  function runXRay() {
    const raw = (document.getElementById("xray-input")?.value || "").trim();
    const out = document.getElementById("xray-output");
    if (!raw) {
      out.innerHTML = `<span class="text-slate-400">Hãy nhập hoặc bấm "Đoạn mẫu" để quét gốc từ.</span>`;
      return;
    }
    const allWords = getAllWords();
    const wordMap = new Map();
    allWords.forEach((w) => {
      wordMap.set(w.en.toLowerCase(), w);
      (w.derivatives || []).forEach((d) => {
        const clean = String(d.word || "").split(/\s+/)[0].toLowerCase();
        if (clean && !wordMap.has(clean)) {
          wordMap.set(clean, { en: clean, vn: d.mean, rootCode: w.rootCode, coreMeaningVN: w.coreMeaningVN });
        }
      });
    });

    const parts = raw.split(/([A-Za-z]+)/);
    let hits = 0;
    const html = parts
      .map((tok) => {
        if (!/^[A-Za-z]+$/.test(tok)) return esc(tok);
        const low = tok.toLowerCase();
        let found = wordMap.get(low);
        if (!found) {
          for (const [k, v] of wordMap.entries()) {
            if (k.length >= 4 && (low.startsWith(k) || low === k + "s" || low === k + "ed" || low === k + "ing")) {
              found = v;
              break;
            }
          }
        }
        if (found) {
          hits++;
          return `<mark title="${esc(found.rootCode + ": " + found.vn)}" class="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-semibold cursor-pointer" data-speak-en="${esc(tok)}">${esc(tok)} <span class="text-[10px] text-amber-300 font-mono">[${esc(found.rootCode)}]</span></mark>`;
        }
        return esc(tok);
      })
      .join("");

    out.innerHTML = `<div class="mb-2 text-xs text-emerald-400 font-semibold">Phát hiện ${hits} từ chứa gốc quen thuộc (nhấp từ sáng màu để nghe):</div><div>${html}</div>`;
    out.querySelectorAll("[data-speak-en]").forEach((el) => {
      el.addEventListener("click", () => speakEN(el.dataset.speakEn));
    });
  }

  function nextDictation() {
    const all = getAllWords().filter((w) => w.example?.en);
    dictTarget = all[Math.floor(Math.random() * all.length)] || getAllWords()[0];
    if (!dictTarget) return;
    document.getElementById("dict-prompt-vn").textContent = `Nghĩa: "${dictTarget.vn}" (${dictTarget.rootCode})`;
    document.getElementById("dict-answer").value = "";
    document.getElementById("dict-feedback").textContent = "";
  }

  function checkDictation() {
    if (!dictTarget) return;
    const val = (document.getElementById("dict-answer").value || "").trim().toLowerCase();
    const fb = document.getElementById("dict-feedback");
    if (val === dictTarget.en.toLowerCase()) {
      fb.className = "caption-2 text-emerald-300 font-semibold";
      fb.textContent = `Chính xác! "${dictTarget.en}" (${dictTarget.ipa}) — "${dictTarget.example?.en || ""}"`;
      speakEN(dictTarget.en);
    } else {
      fb.className = "caption-2 text-rose-300";
      fb.textContent = `Chưa đúng. Đáp án là "${dictTarget.en}" (${dictTarget.ipa}).`;
    }
  }

  // === TAB 4: WORKBENCH ===
  function initWorkbench() {
    const pSel = document.getElementById("wb-prefix-sel");
    const rSel = document.getElementById("wb-root-sel");
    const sSel = document.getElementById("wb-suffix-sel");
    const prefixes = MORPHEMES.WORKBENCH_PREFIXES || MORPHEMES.EVERYDAY_PREFIXES || [];
    const suffixes = MORPHEMES.WORKBENCH_SUFFIXES || [];

    pSel.innerHTML =
      `<option value="">(Không dùng tiền tố)</option>` +
      prefixes
        .map((p, i) => `<option value="${i}">${esc(p.code || p.prefix)} — ${esc(p.mean || p.meaning)}</option>`)
        .join("");

    rSel.innerHTML = rootsDb
      .map((r) => `<option value="${esc(r.id)}">${esc(r.rootCode)} — ${esc(r.coreMeaningVN)}</option>`)
      .join("");

    sSel.innerHTML =
      `<option value="">(Không dùng hậu tố)</option>` +
      suffixes
        .map((s, i) => `<option value="${i}">${esc(s.code || s.suffix)} — ${esc(s.mean || s.meaning)}</option>`)
        .join("");

    pSel.addEventListener("change", renderWorkbenchResult);
    rSel.addEventListener("change", renderWorkbenchResult);
    sSel.addEventListener("change", renderWorkbenchResult);
    renderWorkbenchResult();
  }

  function renderWorkbenchResult() {
    const pIdx = document.getElementById("wb-prefix-sel")?.value;
    const rId = document.getElementById("wb-root-sel")?.value;
    const sIdx = document.getElementById("wb-suffix-sel")?.value;
    const prefixes = MORPHEMES.WORKBENCH_PREFIXES || MORPHEMES.EVERYDAY_PREFIXES || [];
    const suffixes = MORPHEMES.WORKBENCH_SUFFIXES || [];

    const pObj = pIdx !== "" && pIdx != null ? prefixes[Number(pIdx)] : null;
    const rObj = rootsDb.find((r) => r.id === rId) || rootsDb[0];
    const sObj = sIdx !== "" && sIdx != null ? suffixes[Number(sIdx)] : null;
    const box = document.getElementById("wb-result-card");
    if (!rObj || !box) return;

    const pClean = pObj ? String(pObj.code || pObj.prefix || "").replace(/[^a-z]/gi, "").toLowerCase() : "";
    const sClean = sObj ? String(sObj.code || sObj.suffix || "").replace(/[^a-z]/gi, "").toLowerCase() : "";
    const combined = pClean + rObj.id.toLowerCase() + sClean;

    // Look for real matching word in this root family
    const match = (rObj.words || []).find((w) => {
      const we = w.en.toLowerCase();
      return we === combined || (pClean && we.startsWith(pClean.slice(0, 2)) && we.includes(rObj.id.slice(0, 3)));
    });

    box.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="caption-3 uppercase tracking-wider text-emerald-400">Công thức hình thái</span>
          <div class="text-3xl font-black text-slate-50 mt-1">
            ${pClean ? `<span class="text-sky-300">${esc(pClean)}-</span>` : ""}<span class="text-amber-300">${esc(rObj.id)}</span>${sClean ? `<span class="text-emerald-300">-${esc(sClean)}</span>` : ""}
          </div>
          <p class="body-5 text-slate-300 mt-2">
            Ý nghĩa tổ hợp:
            ${pObj ? `<strong class="text-sky-300">${esc(pObj.mean || pObj.meaning)}</strong> + ` : ""}
            <strong class="text-amber-300">${esc(rObj.coreMeaningVN)}</strong>
            ${sObj ? ` + <strong class="text-emerald-300">${esc(sObj.mean || sObj.meaning)}</strong>` : ""}
          </p>
        </div>
        ${
          match
            ? `<div class="bg-slate-900 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
                <span class="text-[11px] uppercase text-emerald-400 font-bold">Từ thực tế trong họ ${esc(rObj.rootCode)}</span>
                <div class="flex items-center gap-2">
                  <strong class="text-xl text-emerald-300">${esc(match.en)}</strong>
                  <span class="font-mono text-xs text-amber-300">${esc(match.ipa)}</span>
                  <button data-speak-en="${esc(match.en)}" class="p-1.5 rounded bg-slate-800 text-emerald-300"><i class="ph ph-speaker-high"></i></button>
                </div>
                <p class="caption-2 text-slate-300">${esc(match.vn)}</p>
              </div>`
            : `<p class="caption-2 text-slate-400">Thử đổi tiền tố/hậu tố để khám phá các từ thực tế như: <strong>${(rObj.words || []).map((w) => esc(w.en)).join(", ")}</strong>.</p>`
        }
      </div>
    `;
    box.querySelectorAll("[data-speak-en]").forEach((b) => b.addEventListener("click", () => speakEN(b.dataset.speakEn)));
  }

  // === TAB 5: BLITZ & SRS ===
  function updateMastery() {
    const count = Object.values(srsState).filter((v) => v === "easy").length;
    const el = document.getElementById("en-mastery-counter");
    if (el) el.textContent = `${count} từ`;
  }

  function startBlitzRound() {
    const all = getAllWords();
    if (!all.length) return;
    if (blitzTimer) clearInterval(blitzTimer);
    blitzTarget = all[Math.floor(Math.random() * all.length)];
    const opts = [blitzTarget];
    while (opts.length < 4 && opts.length < all.length) {
      const c = all[Math.floor(Math.random() * all.length)];
      if (!opts.some((o) => o.en === c.en)) opts.push(c);
    }
    opts.sort(() => Math.random() - 0.5);
    blitzTimeLeft = 100;
    const bar = document.getElementById("blitz-timer-bar");
    bar.style.transform = "scaleX(1)";

    const arena = document.getElementById("blitz-arena");
    arena.innerHTML = `
      <div class="bg-slate-950 p-4 rounded-xl border border-yellow-500/30">
        <span class="caption-3 uppercase text-yellow-400">Chọn từ Tiếng Anh tương ứng (${esc(blitzTarget.rootCode)})</span>
        <h4 class="heading-5 text-slate-50 mt-1">"${esc(blitzTarget.vn)}"</h4>
      </div>
      <div class="grid grid-cols-2 gap-3">
        ${opts
          .map(
            (o) => `
          <button data-blitz-ans="${esc(o.en)}" class="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-center">
            <span class="text-xl font-bold text-emerald-300 block">${esc(o.en)}</span>
            <span class="caption-4 font-mono text-slate-400 block mt-1">${esc(o.ipa)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
    arena.querySelectorAll("[data-blitz-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (blitzTimer) clearInterval(blitzTimer);
        if (btn.dataset.blitzAns === blitzTarget.en) {
          blitzCombo++;
          speakEN(blitzTarget.en);
        } else {
          blitzCombo = 0;
        }
        document.getElementById("blitz-combo").textContent = String(blitzCombo);
        startBlitzRound();
      });
    });

    blitzTimer = setInterval(() => {
      blitzTimeLeft -= 3;
      bar.style.transform = `scaleX(${Math.max(0, blitzTimeLeft) / 100})`;
      if (blitzTimeLeft <= 0) {
        clearInterval(blitzTimer);
        blitzCombo = 0;
        document.getElementById("blitz-combo").textContent = "0";
        arena.innerHTML = `
          <p class="body-4 text-rose-400">Hết giờ! Đáp án: <strong>${esc(blitzTarget.en)}</strong> (${esc(blitzTarget.ipa)})</p>
          <button id="btn-blitz-retry" class="mt-2 py-2 px-4 bg-yellow-500 text-slate-950 button-sm rounded-lg">Chơi tiếp</button>
        `;
        document.getElementById("btn-blitz-retry")?.addEventListener("click", startBlitzRound);
      }
    }, 100);
  }

  function renderSRSCard() {
    const all = getAllWords();
    const box = document.getElementById("srs-card-display");
    if (!all.length || !box) return;
    const w = all[srsCursor % all.length];
    document.getElementById("srs-card-index").textContent = `${(srsCursor % all.length) + 1} / ${all.length}`;
    if (!srsFlipped) {
      box.innerHTML = `
        <span class="caption-4 text-emerald-400">${esc(w.rootCode)} · Bấm để lật</span>
        <h2 class="text-4xl font-black text-emerald-300">${esc(w.en)}</h2>
        <p class="font-mono text-amber-300">${esc(w.ipa)}</p>
      `;
    } else {
      box.innerHTML = `
        <h3 class="text-2xl font-bold text-amber-300">${esc(w.vn)}</h3>
        <p class="caption-2 text-sky-300 font-mono">${esc([w.morphemes?.prefix, w.morphemes?.root, w.morphemes?.suffix].filter(Boolean).join(" + "))}</p>
        ${w.example?.en ? `<p class="caption-2 text-slate-300 max-w-md">"${esc(w.example.en)}"</p>` : ""}
      `;
    }
  }

  // === TAB 6: SYNTAX & VOICE ===
  function shuffledIdx(n) {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    if (n > 1 && a.every((v, i) => v === i)) a.reverse();
    return a;
  }

  function initSyntaxPuzzle() {
    userSelection = [];
    const puzzles = SYNTAX.SYNTAX_PUZZLES || [];
    const p = puzzles[curPuzzleIdx];
    if (p) puzzleOrder = shuffledIdx(p.enBlocks.length);
    renderSyntaxPuzzle();
  }

  function renderSyntaxPuzzle() {
    const puzzles = SYNTAX.SYNTAX_PUZZLES || [];
    const p = puzzles[curPuzzleIdx];
    const box = document.getElementById("syntax-puzzle-box");
    if (!p || !box) return;
    const words = userSelection.map((i) => p.enBlocks[i]);
    const isDone = words.length === p.enBlocks.length && words.join(" ") === p.enBlocks.join(" ");

    box.innerHTML = `
      <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap justify-between items-center gap-2">
        <span class="body-4 text-amber-300">Nghĩa cần ghép: "${esc(p.vnPrompt)}"</span>
        <span class="caption-4 font-mono text-slate-400">Câu ${curPuzzleIdx + 1} / ${puzzles.length}</span>
      </div>
      <div class="bg-slate-950 p-4 rounded-xl border ${isDone ? "border-emerald-500" : "border-slate-800"} space-y-3">
        <div class="flex justify-between items-center">
          <span class="caption-3 text-emerald-300">Xếp các khối Tiếng Anh theo đúng trật tự ${isDone ? "✓ Chính xác!" : ""}</span>
          <div class="flex gap-3">
            <button id="btn-syn-undo" class="caption-4 text-slate-300 underline">↩ Bỏ khối cuối</button>
            <button id="btn-syn-reset" class="caption-4 text-slate-300 underline">Làm lại</button>
          </div>
        </div>
        <div class="min-h-[3.2rem] p-3 bg-slate-900 rounded-xl flex flex-wrap gap-2">
          ${words.map((w) => `<span class="px-3.5 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-bold">${esc(w)}</span>`).join("")}
        </div>
        <div class="flex flex-wrap gap-2">
          ${puzzleOrder
            .map(
              (i) => `
            <button data-syn-pick="${i}" ${userSelection.includes(i) ? "disabled" : ""} class="px-3.5 py-2 bg-slate-800 text-emerald-300 text-sm font-bold rounded-lg border border-slate-600 ${userSelection.includes(i) ? "opacity-30" : "hover:border-emerald-400"}">
              ${esc(p.enBlocks[i])}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
      <p class="body-6 text-sky-300">Ghi chú ngữ pháp: ${esc(p.explanation)}</p>
    `;

    document.getElementById("btn-syn-undo")?.addEventListener("click", () => {
      userSelection.pop();
      renderSyntaxPuzzle();
    });
    document.getElementById("btn-syn-reset")?.addEventListener("click", initSyntaxPuzzle);
    box.querySelectorAll("[data-syn-pick]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.synPick);
        if (userSelection.includes(idx)) return;
        userSelection.push(idx);
        renderSyntaxPuzzle();
        if (userSelection.length === p.enBlocks.length && userSelection.map((i) => p.enBlocks[i]).join(" ") === p.enBlocks.join(" ")) {
          speakEN(p.enBlocks.join(" "));
        }
      });
    });
  }

  function renderGrammarRules() {
    const box = document.getElementById("en-grammar-rules-box");
    if (!box) return;
    box.innerHTML = (SYNTAX.grammarRules || [])
      .map(
        (g) => `
      <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
        <h4 class="body-4 text-slate-50">${esc(g.title)}</h4>
        <p class="text-emerald-300 font-mono text-xs">${esc(g.formulaEN)}</p>
        <p class="caption-2 text-amber-300">${esc(g.tip)}</p>
        <p class="caption-2 text-slate-300 italic">Ví dụ: "${esc(g.enEx)}"</p>
      </div>
    `
      )
      .join("");
  }

  function loadRandomVoiceTarget() {
    const all = getAllWords();
    voiceTarget = all[Math.floor(Math.random() * all.length)] || all[0];
    if (!voiceTarget) return;
    document.getElementById("voice-target-text").textContent = voiceTarget.en;
    document.getElementById("voice-target-ipa").textContent = voiceTarget.ipa;
    document.getElementById("voice-target-mean").textContent = `Nghĩa: ${voiceTarget.vn}`;
  }

  function startSpeechEval() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return alert("Hãy dùng trình duyệt Chrome hoặc Edge để nhận diện giọng nói.");
    const rec = new SpeechRec();
    rec.lang = "en-US";
    rec.onresult = (e) => {
      const heard = e.results[0][0].transcript.trim();
      document.getElementById("voice-heard-text").textContent = `Nghe được: "${heard}"`;
      document.getElementById("voice-score-badge").textContent = heard.toLowerCase().includes(voiceTarget.en.toLowerCase())
        ? "Chuẩn xác!"
        : "Gần đúng — chú ý trọng âm và âm cuối!";
    };
    rec.start();
  }

  // === TAB 7: DATABASE IMPORT / EXPORT ===
  function updateDbStats() {
    const badge = document.getElementById("db-stats-badge");
    if (badge) badge.textContent = `${rootsDb.length} họ gốc từ · ${getAllWords().length} từ cốt lõi`;
  }

  function handleDbImport(file) {
    const msg = document.getElementById("db-status-msg");
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target.result || ""));
        const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.roots) ? parsed.roots : [];
        if (!arr.length) throw new Error("Không tìm thấy mảng gốc từ hợp lệ.");
        const map = new Map(rootsDb.map((r) => [r.id, r]));
        let added = 0;
        arr.forEach((raw) => {
          const clean = sanitizeRootEntry(raw);
          if (clean && !map.has(clean.id)) {
            map.set(clean.id, clean);
            added++;
          }
        });
        rootsDb = Array.from(map.values());
        saveRootsDb(rootsDb);
        updateDbStats();
        renderRootPills("");
        initWorkbench();
        msg.textContent = `Đã gộp thêm ${added} họ gốc từ Tiếng Anh (tổng ${rootsDb.length} họ).`;
      } catch (err) {
        msg.textContent = "Lỗi nhập JSON: " + err.message;
      }
    };
    reader.readAsText(file, "utf-8");
  }

  // === RADIO PODCAST ===
  function togglePodcastRadio() {
    podcastPlaying = !podcastPlaying;
    const btn = document.getElementById("btn-podcast-toggle");
    if (podcastPlaying) {
      if (btn) btn.innerHTML = `<i class="ph ph-stop"></i> Dừng Radio`;
      runPodcastStep();
    } else {
      window.CESpeech?.stop();
      if (btn) btn.innerHTML = `<i class="ph ph-play"></i> Phát Radio Gốc Từ`;
      const np = document.getElementById("podcast-now-playing");
      if (np) np.textContent = "Đã tạm dừng Radio.";
    }
  }

  function runPodcastStep() {
    const all = getAllWords();
    if (!podcastPlaying || !all.length) return;
    const w = all[podcastCursor % all.length];
    const np = document.getElementById("podcast-now-playing");
    if (np) np.textContent = `Đang đọc: ${w.en} (${w.rootCode}) — ${w.vn}`;
    speakEN(w.en, () => {
      if (!podcastPlaying) return;
      setTimeout(() => {
        if (w.example?.en) {
          speakEN(w.example.en, () => {
            if (!podcastPlaying) return;
            setTimeout(() => { podcastCursor++; runPodcastStep(); }, 900);
          });
        } else {
          podcastCursor++;
          runPodcastStep();
        }
      }, 500);
    });
  }

  // === BIND EVENTS & BOOT ===
  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.addEventListener("click", () => switchTab(el.dataset.tab));
  });
  document.querySelectorAll("[data-layout-btn]").forEach((el) => {
    el.addEventListener("click", () => setLayout(el.dataset.layoutBtn));
  });
  document.getElementById("btn-sidebar-collapse")?.addEventListener("click", () => document.documentElement.classList.toggle("sidebar-collapsed"));
  document.getElementById("btn-focus-toggle")?.addEventListener("click", () => document.documentElement.classList.toggle("sidebar-collapsed"));
  document.getElementById("btn-theme-quick")?.addEventListener("click", () => window.CETheme?.toggle());
  document.getElementById("rail-btn-radio")?.addEventListener("click", togglePodcastRadio);
  document.getElementById("btn-podcast-toggle")?.addEventListener("click", togglePodcastRadio);

  document.getElementById("root-search-input")?.addEventListener("input", (e) => renderRootPills(e.target.value));
  document.getElementById("btn-morph-prefix")?.addEventListener("click", () => { activeMorphTab = "prefix"; renderMorphemeReference(); });
  document.getElementById("btn-morph-suffix")?.addEventListener("click", () => { activeMorphTab = "suffix"; renderMorphemeReference(); });

  document.getElementById("poster-root-select")?.addEventListener("change", renderPoster);
  document.getElementById("btn-print-poster")?.addEventListener("click", () => window.print());

  document.getElementById("btn-run-xray")?.addEventListener("click", runXRay);
  document.getElementById("btn-sample-xray")?.addEventListener("click", () => {
    document.getElementById("xray-input").value = "I will attend the international meeting tomorrow to inspect our new portable devices and extend the export contract.";
    runXRay();
  });
  document.getElementById("btn-dict-play")?.addEventListener("click", () => dictTarget && speakEN(dictTarget.example?.en || dictTarget.en));
  document.getElementById("btn-dict-next")?.addEventListener("click", nextDictation);
  document.getElementById("btn-dict-check")?.addEventListener("click", checkDictation);

  document.getElementById("btn-blitz-start")?.addEventListener("click", startBlitzRound);
  document.getElementById("srs-card-display")?.addEventListener("click", () => {
    srsFlipped = !srsFlipped;
    const all = getAllWords();
    if (srsFlipped && all.length) speakEN(all[srsCursor % all.length].en);
    renderSRSCard();
  });
  document.querySelectorAll("[data-srs]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const all = getAllWords();
      const w = all[srsCursor % all.length];
      if (w) {
        srsState[w.en] = btn.dataset.srs;
        saveSrs(srsState);
        updateMastery();
      }
      srsCursor++;
      srsFlipped = false;
      renderSRSCard();
    });
  });

  document.getElementById("btn-syntax-next")?.addEventListener("click", () => {
    const len = (SYNTAX.SYNTAX_PUZZLES || []).length || 1;
    curPuzzleIdx = (curPuzzleIdx + 1) % len;
    initSyntaxPuzzle();
  });
  document.getElementById("btn-voice-next")?.addEventListener("click", loadRandomVoiceTarget);
  document.getElementById("btn-voice-listen")?.addEventListener("click", () => voiceTarget && speakEN(voiceTarget.en));
  document.getElementById("btn-voice-record")?.addEventListener("click", startSpeechEval);

  document.getElementById("db-file-input")?.addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) handleDbImport(f);
    e.target.value = "";
  });
  document.getElementById("btn-db-export")?.addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(rootsDb, null, 2)], { type: "application/json" }));
    a.download = "coreenglish-word-roots.json";
    a.click();
  });
  document.getElementById("btn-db-reset")?.addEventListener("click", () => {
    if (!confirm("Khôi phục bộ Gốc từ Tiếng Anh mặc định?")) return;
    localStorage.removeItem(DB_KEY);
    rootsDb = BASE_ROOTS.map(sanitizeRootEntry).filter(Boolean);
    updateDbStats();
    renderRootPills("");
    initWorkbench();
    document.getElementById("db-status-msg").textContent = "Đã khôi phục bộ dữ liệu mặc định.";
  });

  // Boot
  setLayout(localStorage.getItem(LAYOUT_KEY) || localStorage.getItem("linguamorph_layout") || "tactile3d");
  renderRootPills("");
  renderMorphemeReference();
  initWorkbench();
  renderGrammarRules();
  updateMastery();
  updateDbStats();
})();
