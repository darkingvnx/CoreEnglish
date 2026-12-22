/**
 * HánNgữ Studio (CoreEnglish v2.0 — Independent Chinese Module)
 * Không gian học Tiếng Trung độc lập 100% với Tiếng Anh: Bộ thủ, Chiết tự, Tập viết Mễ tự cách, Ngữ pháp, Pinyin & SRS.
 */
(function () {
  const SRS_KEY = "ce_zh_srs";
  const LEGACY_SRS_KEY = "zh_srs_v1";
  const LAYOUT_KEY = "ce_zh_layout";

  const RADICALS = Array.isArray(window.ZH_RADICALS) ? window.ZH_RADICALS : [];
  const CLINIC = Array.isArray(window.ZH_CLINIC) ? window.ZH_CLINIC : [];
  const ZH_WORDS = Array.isArray(window.ZH_VOCAB) ? window.ZH_VOCAB : [];
  const GRAMMAR = window.ZH_GRAMMAR || { grammarRules: [], idioms: [], SYNTAX_PUZZLES: [] };
  const GRAMMAR_RULES = GRAMMAR.grammarRules || [];
  const IDIOMS = GRAMMAR.idioms || [];
  const PUZZLES = GRAMMAR.SYNTAX_PUZZLES || [];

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

  let zhSrs = loadSrs();
  let curHanzi = ZH_WORDS[0] || { zh: "参加", pinyin: "cānjiā", vn: "Tham dự", hanziDeconstruct: "参 + 加" };
  let showWatermark = true;
  let isDrawing = false;
  let curPuzzleIdx = 0;
  let userZHSelection = [];
  let puzzleOrder = [];
  let voiceTarget = curHanzi;
  let blitzTimer = null;
  let blitzTimeLeft = 100;
  let blitzCombo = 0;
  let blitzTarget = null;
  let srsCursor = 0;
  let srsFlipped = false;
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

  function speakZH(text, onEnd) {
    if (window.CESpeech) {
      window.CESpeech.speak(text, "zh-CN", 0.88, { onEnd: onEnd || null });
    } else if (onEnd) {
      onEnd();
    }
  }

  const TITLES = {
    radicals: "Mạng lưới Bộ thủ chữ Hán",
    deconstruct: "Chiết tự & Kho từ vựng Tiếng Trung",
    writing: "Bảng tập viết Mễ tự cách",
    syntax: "Xếp khối trật tự câu & Ngữ pháp Tiếng Trung",
    pinyin: "Phòng luyện phát âm Pinyin & Chữa ngọng",
    blitz: "Đấu trường phản xạ & Flashcard Tiếng Trung"
  };

  function setLayout(mode) {
    if (!["tactile3d", "dock", "focus"].includes(mode)) mode = "tactile3d";
    try { localStorage.setItem(LAYOUT_KEY, mode); } catch (e) {}
    document.documentElement.setAttribute("data-layout", mode);
    document.querySelectorAll("[data-layout-btn]").forEach((b) => {
      b.classList.toggle("is-on", b.dataset.layoutBtn === mode);
    });
    document.getElementById("btn-focus-toggle")?.classList.toggle("hidden", mode !== "focus");
  }

  function switchTab(tab) {
    if (!TITLES[tab]) tab = "radicals";
    Object.keys(TITLES).forEach((t) => {
      document.getElementById("sec-" + t)?.classList.toggle("hidden", t !== tab);
      document.getElementById("rail-btn-" + t)?.classList.toggle("is-active", t === tab);
      document.getElementById("focus-btn-" + t)?.classList.toggle("is-active", t === tab);
    });
    const titleEl = document.getElementById("topbar-module-title");
    if (titleEl) titleEl.textContent = TITLES[tab];
    if (tab === "writing") drawHanziWatermark();
    if (tab === "syntax") initSyntaxPuzzle();
    if (tab === "blitz") renderSRSCard();
  }

  // 1. Radicals
  function renderRadicals() {
    const grid = document.getElementById("radicals-grid");
    grid.innerHTML = RADICALS.map(
      (r) => `
      <div class="bg-slate-900 border border-slate-700 hover:border-emerald-500/50 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span class="text-3xl font-black text-emerald-400 zh-font">${esc(r.radical)}</span>
            <span class="caption-4 text-slate-400 font-mono">Bộ thủ cốt lõi</span>
          </div>
          <h3 class="title-3 text-slate-50 mt-2.5">${esc(r.name)}</h3>
          <p class="body-6 text-slate-400 mt-1">${esc(r.desc)}</p>
        </div>
        <div class="space-y-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
          ${(r.chars || [])
            .map(
              (c) => `
            <div class="flex items-center justify-between text-xs">
              <div>
                <strong class="text-emerald-300 text-lg zh-font">${esc(c.hz)}</strong>
                <span class="text-slate-400 font-mono ml-1">[${esc(c.py)}]</span>
                <span class="text-amber-300 font-semibold">(${esc(c.hv)})</span>:
                <span class="text-slate-200">${esc(c.mean)}</span>
              </div>
              <button data-speak-zh="${esc(c.hz)}" class="p-1.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white" title="Nghe phát âm">
                <i class="ph ph-speaker-high"></i>
              </button>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
    ).join("");
    grid.querySelectorAll("[data-speak-zh]").forEach((b) => b.addEventListener("click", () => speakZH(b.dataset.speakZh)));
  }

  // 2. Deconstruct
  function renderDeconstructList(q) {
    const query = String(q || "").trim().toLowerCase();
    const filtered = ZH_WORDS.filter(
      (w) =>
        !query ||
        w.zh.includes(query) ||
        w.pinyin.toLowerCase().includes(query) ||
        w.vn.toLowerCase().includes(query) ||
        w.hanziDeconstruct.toLowerCase().includes(query)
    );
    const wrap = document.getElementById("zh-word-cards");
    wrap.innerHTML = filtered
      .map(
        (w) => `
      <div class="bg-slate-950 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 space-y-2.5 flex flex-col justify-between">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-baseline gap-2.5">
              <span class="text-3xl font-black text-emerald-300 zh-font">${esc(w.zh)}</span>
              <span class="font-mono text-sm text-amber-300">[${esc(w.pinyin)}]</span>
            </div>
            <p class="body-4 text-slate-100 mt-1">${esc(w.vn)}</p>
          </div>
          <div class="flex gap-1.5">
            <button data-speak-zh="${esc(w.zh)}" class="py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-emerald-300 hover:text-white button-xsm">
              <i class="ph ph-speaker-high"></i> Nghe
            </button>
            <button data-write-zh="${esc(w.zh)}" class="py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-amber-500 text-amber-300 hover:text-slate-950 button-xsm">
              Viết
            </button>
          </div>
        </div>
        <p class="caption-2 text-slate-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
          <strong class="text-emerald-400">Chiết tự:</strong> ${esc(w.hanziDeconstruct)}
        </p>
        ${
          w.example?.zh
            ? `<div class="text-xs space-y-0.5 pt-1">
                <div class="flex items-center justify-between">
                  <span class="text-emerald-300 font-semibold zh-font text-sm">${esc(w.example.zh)}</span>
                  <button data-speak-zh="${esc(w.example.zh)}" class="text-emerald-400 hover:underline">Nghe câu</button>
                </div>
                <p class="font-mono text-slate-400">${esc(w.example.pinyin || "")}</p>
                <p class="text-slate-300">${esc(w.example.vn || "")}</p>
              </div>`
            : ""
        }
      </div>
    `
      )
      .join("");

    wrap.querySelectorAll("[data-speak-zh]").forEach((b) => b.addEventListener("click", () => speakZH(b.dataset.speakZh)));
    wrap.querySelectorAll("[data-write-zh]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = ZH_WORDS.findIndex((x) => x.zh === b.dataset.writeZh);
        pickWritingWord(idx >= 0 ? idx : 0);
        switchTab("writing");
      });
    });
  }

  // 3. Writing Pad
  function renderWritingList() {
    const list = document.getElementById("writing-word-list");
    list.innerHTML = ZH_WORDS.map(
      (w, idx) => `
      <button data-pick-write="${idx}" class="p-2.5 rounded-xl border text-left transition ${
        w.zh === curHanzi.zh
          ? "bg-emerald-950/60 border-emerald-500 text-emerald-300"
          : "bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-600"
      }">
        <div class="text-xl font-bold zh-font">${esc(w.zh)}</div>
        <div class="text-[11px] font-mono text-slate-400">${esc(w.pinyin)} · ${esc(w.vn)}</div>
      </button>
    `
    ).join("");
    list.querySelectorAll("[data-pick-write]").forEach((b) => {
      b.addEventListener("click", () => pickWritingWord(Number(b.dataset.pickWrite)));
    });
  }

  function pickWritingWord(idx) {
    curHanzi = ZH_WORDS[idx] || ZH_WORDS[0];
    document.getElementById("hanzi-target-char").textContent = curHanzi.zh;
    document.getElementById("hanzi-target-pinyin").textContent = `[${curHanzi.pinyin}]`;
    document.getElementById("hanzi-target-mean").textContent = `${curHanzi.vn} — ${curHanzi.hanziDeconstruct}`;
    renderWritingList();
    drawHanziWatermark();
  }

  function initHanziPad() {
    const pad = document.getElementById("hanzi-pad");
    if (!pad) return;
    const ctx = pad.getContext("2d");
    const pos = (e) => {
      const r = pad.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (pad.width / r.width), y: (e.clientY - r.top) * (pad.height / r.height) };
    };
    pad.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      isDrawing = true;
      try { pad.setPointerCapture(e.pointerId); } catch (_) {}
      const p = pos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#b3203a";
      ctx.lineTo(p.x + 0.01, p.y);
      ctx.stroke();
    });
    pad.addEventListener("pointermove", (e) => {
      if (!isDrawing) return;
      const p = pos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const end = () => { isDrawing = false; };
    pad.addEventListener("pointerup", end);
    pad.addEventListener("pointercancel", end);
  }

  function drawHanziWatermark() {
    const pad = document.getElementById("hanzi-pad");
    if (!pad) return;
    const ctx = pad.getContext("2d");
    ctx.clearRect(0, 0, pad.width, pad.height);
    if (showWatermark) {
      ctx.fillStyle = "rgba(148, 163, 184, 0.24)";
      ctx.font = `bold ${curHanzi.zh.length > 1 ? "110px" : "170px"} "Noto Sans SC", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(curHanzi.zh, pad.width / 2, pad.height / 2);
    }
  }

  // 4. Syntax & Grammar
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
    userZHSelection = [];
    const p = PUZZLES[curPuzzleIdx];
    if (p) puzzleOrder = shuffledIdx(p.zhBlocks.length);
    renderSyntaxPuzzle();
  }

  function renderSyntaxPuzzle() {
    const p = PUZZLES[curPuzzleIdx];
    const box = document.getElementById("syntax-puzzle-box");
    if (!p || !box) return;
    const zhWords = userZHSelection.map((i) => p.zhBlocks[i]);
    const isDone = zhWords.length === p.zhBlocks.length && zhWords.join("") === p.zhBlocks.join("");
    box.innerHTML = `
      <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap justify-between items-center gap-2">
        <span class="body-4 text-amber-300">Nghĩa cần ghép: "${esc(p.vnPrompt)}"</span>
        <span class="caption-4 font-mono text-slate-400">Câu ${curPuzzleIdx + 1} / ${PUZZLES.length}</span>
      </div>
      <div class="bg-slate-950 p-4 rounded-xl border ${isDone ? "border-emerald-500" : "border-slate-800"} space-y-3">
        <div class="flex justify-between items-center">
          <span class="caption-3 text-emerald-300">Xếp các khối chữ Hán theo đúng trật tự ${isDone ? "✓ Chính xác!" : ""}</span>
          <div class="flex gap-3">
            <button id="btn-zh-undo" class="caption-4 text-slate-300 underline">↩ Bỏ khối cuối</button>
            <button id="btn-zh-reset" class="caption-4 text-slate-300 underline">Làm lại</button>
          </div>
        </div>
        <div class="min-h-[3.2rem] p-3 bg-slate-900 rounded-xl flex flex-wrap gap-2">
          ${zhWords.map((w) => `<span class="px-3.5 py-1.5 bg-emerald-600 text-white rounded-lg text-lg font-bold zh-font">${esc(w)}</span>`).join("")}
        </div>
        <div class="flex flex-wrap gap-2">
          ${puzzleOrder
            .map(
              (i) => `
            <button data-zh-pick="${i}" ${userZHSelection.includes(i) ? "disabled" : ""} class="px-3.5 py-2 bg-slate-800 text-emerald-300 text-base font-bold rounded-lg border border-slate-600 zh-font ${userZHSelection.includes(i) ? "opacity-30" : "hover:border-emerald-400"}">
              ${esc(p.zhBlocks[i])}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
      ${isDone ? `<p class="body-5 text-amber-300 font-mono">Pinyin: ${esc(p.zhPinyin)}</p>` : ""}
      <p class="body-6 text-sky-300">Ghi chú ngữ pháp: ${esc(p.explanation)}</p>
    `;

    document.getElementById("btn-zh-undo")?.addEventListener("click", () => {
      userZHSelection.pop();
      renderSyntaxPuzzle();
    });
    document.getElementById("btn-zh-reset")?.addEventListener("click", initSyntaxPuzzle);
    box.querySelectorAll("[data-zh-pick]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.zhPick);
        if (userZHSelection.includes(idx)) return;
        userZHSelection.push(idx);
        renderSyntaxPuzzle();
        if (userZHSelection.length === p.zhBlocks.length && userZHSelection.map((i) => p.zhBlocks[i]).join("") === p.zhBlocks.join("")) {
          speakZH(p.zhBlocks.join(""));
        }
      });
    });
  }

  function renderGrammarAndIdioms() {
    document.getElementById("grammar-rules-box").innerHTML = GRAMMAR_RULES.map(
      (g) => `
      <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
        <h4 class="body-4 text-slate-50">${esc(g.title)}</h4>
        <p class="text-emerald-300 zh-font text-sm">${esc(g.formulaZH)}</p>
        <p class="caption-2 text-amber-300">${esc(g.tip)}</p>
        <p class="caption-2 text-slate-300 zh-font">Ví dụ: ${esc(g.zhEx)}</p>
      </div>
    `
    ).join("");

    const idBox = document.getElementById("idioms-box");
    idBox.innerHTML = IDIOMS.map(
      (i) => `
      <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
        <div class="flex items-center justify-between">
          <strong class="text-emerald-300 zh-font text-lg">${esc(i.zh)} <span class="font-mono text-xs text-slate-400">(${esc(i.pinyin)})</span></strong>
          <button data-speak-zh="${esc(i.zh)}" class="p-1.5 rounded-lg bg-slate-800 text-emerald-300"><i class="ph ph-speaker-high"></i></button>
        </div>
        <p class="body-5 text-amber-300">${esc(i.vn)}</p>
        <p class="caption-4 text-slate-400">${esc(i.note)}</p>
      </div>
    `
    ).join("");
    idBox.querySelectorAll("[data-speak-zh]").forEach((b) => b.addEventListener("click", () => speakZH(b.dataset.speakZh)));
  }

  // 5. Pinyin & Clinic
  function loadRandomVoiceTarget() {
    voiceTarget = ZH_WORDS[Math.floor(Math.random() * ZH_WORDS.length)] || curHanzi;
    document.getElementById("voice-target-text").textContent = voiceTarget.zh;
    document.getElementById("voice-target-sub").textContent = `[${voiceTarget.pinyin}]`;
    document.getElementById("voice-target-meaning").textContent = `Nghĩa: ${voiceTarget.vn}`;
  }

  function startSpeechEvaluation() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return alert("Hãy dùng trình duyệt Chrome hoặc Edge để nhận diện giọng nói.");
    const rec = new SpeechRec();
    rec.lang = "zh-CN";
    rec.onresult = (e) => {
      const heard = e.results[0][0].transcript.trim();
      document.getElementById("voice-heard-text").textContent = `Nghe được: "${heard}"`;
      document.getElementById("voice-score-badge").textContent = heard.includes(voiceTarget.zh)
        ? "Chuẩn xác!"
        : "Gần đúng — chú ý thanh điệu và âm cong lưỡi!";
    };
    rec.start();
  }

  function renderClinic() {
    document.getElementById("clinic-cards-box").innerHTML = CLINIC.map(
      (c) => `
      <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
        <h4 class="body-4 text-slate-50">${esc(c.title)}</h4>
        <p class="caption-2 text-rose-300"><strong>Lỗi:</strong> ${esc(c.problem)}</p>
        <p class="caption-2 text-emerald-300 whitespace-pre-line"><strong>Cách sửa:</strong> ${esc(c.fix)}</p>
        <p class="caption-4 text-amber-300 font-mono">Cặp luyện: ${esc(c.pair)}</p>
      </div>
    `
    ).join("");
  }

  // 6. Blitz & SRS
  function startBlitzRound() {
    if (!ZH_WORDS.length) return;
    if (blitzTimer) clearInterval(blitzTimer);
    blitzTarget = ZH_WORDS[Math.floor(Math.random() * ZH_WORDS.length)];
    const opts = [blitzTarget];
    while (opts.length < 4 && opts.length < ZH_WORDS.length) {
      const c = ZH_WORDS[Math.floor(Math.random() * ZH_WORDS.length)];
      if (!opts.some((o) => o.zh === c.zh)) opts.push(c);
    }
    opts.sort(() => Math.random() - 0.5);
    blitzTimeLeft = 100;
    const bar = document.getElementById("blitz-timer-bar");
    bar.style.transform = "scaleX(1)";

    const arena = document.getElementById("blitz-arena");
    arena.innerHTML = `
      <div class="bg-slate-950 p-4 rounded-xl border border-yellow-500/30">
        <span class="caption-3 uppercase text-yellow-400">Chọn chữ Hán tương ứng</span>
        <h4 class="heading-5 text-slate-50 mt-1">"${esc(blitzTarget.vn)}"</h4>
      </div>
      <div class="grid grid-cols-2 gap-3">
        ${opts
          .map(
            (o) => `
          <button data-blitz-zh="${esc(o.zh)}" class="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-center">
            <span class="text-2xl font-bold text-emerald-300 zh-font block">${esc(o.zh)}</span>
            <span class="caption-3 font-mono text-slate-300 block mt-1">${esc(o.pinyin)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
    arena.querySelectorAll("[data-blitz-zh]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (blitzTimer) clearInterval(blitzTimer);
        if (btn.dataset.blitzZh === blitzTarget.zh) {
          blitzCombo++;
          speakZH(blitzTarget.zh);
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
          <p class="body-4 text-rose-400">Hết giờ! Đáp án: <strong class="zh-font">${esc(blitzTarget.zh)}</strong> (${esc(blitzTarget.pinyin)})</p>
          <button id="btn-blitz-retry" class="mt-2 py-2 px-4 bg-yellow-500 text-slate-950 button-sm rounded-lg">Chơi tiếp</button>
        `;
        document.getElementById("btn-blitz-retry")?.addEventListener("click", startBlitzRound);
      }
    }, 100);
  }

  function updateMastery() {
    const count = Object.values(zhSrs).filter((v) => v === "easy").length;
    document.getElementById("zh-mastery-counter").textContent = `${count} từ`;
  }

  function renderSRSCard() {
    const box = document.getElementById("srs-card-display");
    if (!ZH_WORDS.length || !box) return;
    const w = ZH_WORDS[srsCursor % ZH_WORDS.length];
    document.getElementById("srs-card-index").textContent = `${(srsCursor % ZH_WORDS.length) + 1} / ${ZH_WORDS.length}`;
    if (!srsFlipped) {
      box.innerHTML = `
        <span class="caption-4 text-emerald-400">Bấm vào thẻ để lật</span>
        <h2 class="text-5xl font-black text-emerald-300 zh-font">${esc(w.zh)}</h2>
        <p class="font-mono text-amber-300">[${esc(w.pinyin)}]</p>
      `;
    } else {
      box.innerHTML = `
        <h3 class="text-2xl font-bold text-amber-300">${esc(w.vn)}</h3>
        <p class="caption-2 text-slate-300 max-w-md">${esc(w.hanziDeconstruct)}</p>
      `;
    }
  }

  // Radio
  function togglePodcastRadio() {
    podcastPlaying = !podcastPlaying;
    const btn = document.getElementById("btn-podcast-toggle");
    if (podcastPlaying) {
      if (btn) btn.innerHTML = `<i class="ph ph-stop"></i> Dừng Radio`;
      runPodcastStep();
    } else {
      window.CESpeech?.stop();
      if (btn) btn.innerHTML = `<i class="ph ph-play"></i> Phát Radio Hán Ngữ`;
      const np = document.getElementById("podcast-now-playing");
      if (np) np.textContent = "Đã tạm dừng Radio.";
    }
  }

  function runPodcastStep() {
    if (!podcastPlaying || !ZH_WORDS.length) return;
    const w = ZH_WORDS[podcastCursor % ZH_WORDS.length];
    const np = document.getElementById("podcast-now-playing");
    if (np) np.textContent = `Đang đọc: ${w.zh} [${w.pinyin}] — ${w.vn}`;
    speakZH(w.zh, () => {
      if (!podcastPlaying) return;
      setTimeout(() => {
        if (w.example?.zh) {
          speakZH(w.example.zh, () => {
            if (!podcastPlaying) return;
            setTimeout(() => { podcastCursor++; runPodcastStep(); }, 950);
          });
        } else {
          podcastCursor++;
          runPodcastStep();
        }
      }, 550);
    });
  }

  // Events
  document.querySelectorAll("[data-tab]").forEach((el) => el.addEventListener("click", () => switchTab(el.dataset.tab)));
  document.querySelectorAll("[data-layout-btn]").forEach((el) => el.addEventListener("click", () => setLayout(el.dataset.layoutBtn)));
  document.getElementById("btn-sidebar-collapse")?.addEventListener("click", () => document.documentElement.classList.toggle("sidebar-collapsed"));
  document.getElementById("btn-focus-toggle")?.addEventListener("click", () => document.documentElement.classList.toggle("sidebar-collapsed"));
  document.getElementById("btn-theme-quick")?.addEventListener("click", () => window.CETheme?.toggle());
  document.getElementById("rail-btn-radio")?.addEventListener("click", togglePodcastRadio);
  document.getElementById("btn-podcast-toggle")?.addEventListener("click", togglePodcastRadio);

  document.getElementById("zh-search-input")?.addEventListener("input", (e) => renderDeconstructList(e.target.value));
  document.getElementById("btn-speak-hanzi")?.addEventListener("click", () => speakZH(curHanzi.zh));
  document.getElementById("btn-clear-pad")?.addEventListener("click", drawHanziWatermark);
  document.getElementById("btn-toggle-watermark")?.addEventListener("click", () => { showWatermark = !showWatermark; drawHanziWatermark(); });

  document.getElementById("btn-next-puzzle")?.addEventListener("click", () => {
    curPuzzleIdx = (curPuzzleIdx + 1) % (PUZZLES.length || 1);
    initSyntaxPuzzle();
  });

  document.getElementById("btn-voice-random")?.addEventListener("click", loadRandomVoiceTarget);
  document.getElementById("btn-voice-speak")?.addEventListener("click", () => speakZH(voiceTarget.zh));
  document.getElementById("btn-voice-record")?.addEventListener("click", startSpeechEvaluation);

  document.getElementById("btn-blitz-start")?.addEventListener("click", startBlitzRound);
  document.getElementById("srs-card-display")?.addEventListener("click", () => {
    srsFlipped = !srsFlipped;
    if (srsFlipped && ZH_WORDS.length) speakZH(ZH_WORDS[srsCursor % ZH_WORDS.length].zh);
    renderSRSCard();
  });
  document.querySelectorAll("[data-srs]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const w = ZH_WORDS[srsCursor % ZH_WORDS.length];
      if (w) {
        zhSrs[w.zh] = btn.dataset.srs;
        saveSrs(zhSrs);
        updateMastery();
      }
      srsCursor++;
      srsFlipped = false;
      renderSRSCard();
    });
  });

  if (window.CETheme) {
    window.CETheme.onChange(() => drawHanziWatermark());
  }

  // Boot
  setLayout(localStorage.getItem(LAYOUT_KEY) || localStorage.getItem("zh_layout") || "tactile3d");
  renderRadicals();
  renderDeconstructList("");
  renderWritingList();
  initHanziPad();
  drawHanziWatermark();
  renderGrammarAndIdioms();
  renderClinic();
  updateMastery();
  renderSRSCard();
})();
