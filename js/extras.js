(function () {
  "use strict";

  const STORAGE_THEME = "tc_theme_v2";
  const STORAGE_MASTERED = "tc_mastered_v2";
  const STORAGE_NOTEBOOK = "tc_notebook_v2";
  const $ = (id) => document.getElementById(id);

  const extraState = {
    arenaCoreOnly: true,
    arenaPool: [],
    arenaIdx: 0,
    arenaScore: 0,
    prepIdx: 0
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function speakText(text) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  // ==================== 1. DARK MODE ====================
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || "light";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = $("theme-toggle-btn");
    if (btn) btn.textContent = theme === "dark" ? "☀ Chế độ sáng" : "☾ Chế độ tối";
  }

  // ==================== 2. IMPORT / EXPORT JSON ====================
  function exportBackup() {
    const data = {
      exportedAt: new Date().toISOString(),
      mastered: JSON.parse(localStorage.getItem(STORAGE_MASTERED) || "[]"),
      notebook: JSON.parse(localStorage.getItem(STORAGE_NOTEBOOK) || "[]")
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tensecraft-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed.mastered)) {
          localStorage.setItem(STORAGE_MASTERED, JSON.stringify(parsed.mastered));
        }
        if (Array.isArray(parsed.notebook)) {
          localStorage.setItem(STORAGE_NOTEBOOK, JSON.stringify(parsed.notebook));
        }
        alert("Đã khôi phục tiến độ thành công! Trang sẽ tải lại để cập nhật.");
        window.location.reload();
      } catch (e) {
        alert("File JSON không hợp lệ. Vui lòng chọn đúng file sao lưu của TenseCraft.");
      }
    };
    reader.readAsText(file);
  }

  // ==================== 3. LUYỆN NÓI (SPEECH RECOGNITION) ====================
  function startSpeechCheck(targetSentence, outputEl, btnEl) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      outputEl.hidden = false;
      outputEl.innerHTML = "Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome hoặc Edge.";
      return;
    }

    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    btnEl.classList.add("recording");
    btnEl.textContent = "● Đang nghe...";
    outputEl.hidden = false;
    outputEl.textContent = "Hãy đọc to câu tiếng Anh...";

    rec.onresult = (event) => {
      const spoken = event.results[0][0].transcript.trim();
      const norm = (s) => s.toLowerCase().replace(/[^a-z0-9'\s]/g, "").split(/\s+/).filter(Boolean);
      const targetWords = norm(targetSentence);
      const spokenSet = new Set(norm(spoken));

      let matched = 0;
      const diffHtml = targetWords
        .map((w) => {
          if (spokenSet.has(w)) {
            matched++;
            return `<span class="word-ok">${escapeHtml(w)}</span>`;
          }
          return `<span class="word-miss" title="Chưa nhận diện rõ âm này">${escapeHtml(w)}</span>`;
        })
        .join(" ");

      const pct = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 0;
      outputEl.innerHTML = `
        <div><strong>Bạn đã đọc:</strong> "${escapeHtml(spoken)}" — Độ khớp: <strong>${pct}%</strong></div>
        <div style="margin-top:6px;">${diffHtml}</div>`;
    };

    rec.onerror = (e) => {
      outputEl.textContent = `Không thu được âm thanh (${e.error}). Hãy kiểm tra quyền Micro trên trình duyệt.`;
    };

    rec.onend = () => {
      btnEl.classList.remove("recording");
      btnEl.textContent = "🎤 Luyện đọc";
    };

    rec.start();
  }

  // ==================== 4. TRỘN THÌ ARENA ====================
  function buildArenaPool() {
    const tenses = (window.TC_TENSES || []).filter((t) => !extraState.arenaCoreOnly || t.core);
    const pool = [];
    tenses.forEach((t) => {
      (t.fixExercises || []).forEach((ex) => {
        pool.push({
          tenseVi: t.vi,
          vi: ex.vi,
          wrong: ex.wrong,
          options: ex.options,
          correct: ex.correct,
          why: ex.why
        });
      });
    });
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    extraState.arenaPool = pool;
    extraState.arenaIdx = 0;
    extraState.arenaScore = 0;
  }

  function renderArenaQuestion() {
    const pool = extraState.arenaPool;
    if (!pool.length) return;
    if (extraState.arenaIdx >= pool.length) {
      $("arena-body").innerHTML = `
        <div class="detail-callout">
          <strong>Hoàn thành vòng Trộn Thì!</strong> Điểm của bạn: <strong>${extraState.arenaScore}/${pool.length}</strong>.
          <div style="margin-top:10px;">
            <button id="arena-restart-btn" class="btn-primary" type="button">Trộn vòng mới</button>
          </div>
        </div>`;
      $("arena-restart-btn").addEventListener("click", () => {
        buildArenaPool();
        renderArenaQuestion();
      });
      return;
    }

    const q = pool[extraState.arenaIdx];
    $("arena-counter").textContent = `Câu ${extraState.arenaIdx + 1}/${pool.length} · Điểm: ${extraState.arenaScore}`;
    $("arena-body").innerHTML = `
      <div class="prompt-box">Nghĩa: "${escapeHtml(q.vi)}" (Đã ẩn tên thì — hãy tự nhìn dấu hiệu!)</div>
      <div class="wrong-sentence-box">Câu cần sửa: ${escapeHtml(q.wrong)}</div>
      <div id="arena-options" class="option-list">
        ${q.options
          .map(
            (opt, i) =>
              `<button class="option-btn" type="button" data-arena-opt="${i}"><strong>[${i + 1}]</strong> ${escapeHtml(opt)}</button>`
          )
          .join("")}
      </div>
      <div id="arena-feedback" class="feedback-box" hidden></div>
      <div class="action-row">
        <button id="arena-next-btn" class="btn-secondary" type="button" hidden>Câu tiếp theo (Enter)</button>
      </div>`;

    $("arena-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-arena-opt]");
      if (!btn) return;
      const chosen = Number(btn.dataset.arenaOpt);
      const fb = $("arena-feedback");
      fb.hidden = false;

      document.querySelectorAll("#arena-options .option-btn").forEach((b, i) => {
        b.disabled = true;
        if (i === q.correct) b.classList.add("correct");
        else if (i === chosen) b.classList.add("wrong");
      });

      if (chosen === q.correct) {
        extraState.arenaScore++;
        fb.className = "feedback-box ok";
        fb.textContent = `Chính xác! Đây là thì ${q.tenseVi}. ${q.why}`;
        speakText(q.options[q.correct]);
      } else {
        fb.className = "feedback-box err";
        fb.textContent = `Chưa đúng. Đây là thì ${q.tenseVi}. ${q.why}`;
      }
      $("arena-next-btn").hidden = false;
    });

    $("arena-next-btn").addEventListener("click", () => {
      extraState.arenaIdx++;
      renderArenaQuestion();
    });
  }

  // ==================== 5. BẢN ĐỒ GIỚI TỪ ====================
  function renderPrepQuiz() {
    const list = window.TC_EXTRAS.prepositions.quiz;
    if (extraState.prepIdx >= list.length) extraState.prepIdx = 0;
    const q = list[extraState.prepIdx];

    $("prep-counter").textContent = `Câu ${extraState.prepIdx + 1}/${list.length}`;
    $("prep-prompt").textContent = q.prompt;
    $("prep-feedback").hidden = true;
    $("prep-next-btn").hidden = true;

    $("prep-options").innerHTML = q.options
      .map(
        (opt, i) =>
          `<button class="option-btn" type="button" data-prep-opt="${i}"><strong>[${i + 1}]</strong> ${escapeHtml(opt)}</button>`
      )
      .join("");
  }

  // ==================== GẮN GIAO DIỆN MỞ RỘNG ====================
  function mountExtras() {
    if (!window.TC_EXTRAS) return;

    // 1. Thêm 2 nút vào thanh điều hướng bên trái
    const toolNav = document.querySelector(".tool-nav");
    if (toolNav) {
      toolNav.insertAdjacentHTML(
        "beforeend",
        `
        <button class="tool-nav-btn" type="button" data-extra-view="arena">
          <span>Trộn Thì Arena</span>
        </button>
        <button class="tool-nav-btn" type="button" data-extra-view="prepositions">
          <span>Bản đồ Giới từ (in/on/at)</span>
        </button>`
      );
    }

    // 2. Thêm Dark Mode & Import/Export vào chân Sidebar
    const footer = document.querySelector(".sidebar-footer");
    if (footer) {
      footer.insertAdjacentHTML(
        "beforeend",
        `
        <div class="footer-actions">
          <button id="theme-toggle-btn" class="btn-secondary btn-sm" type="button">☾ Chế độ tối</button>
          <button id="export-json-btn" class="btn-secondary btn-sm" type="button">Xuất JSON</button>
        </div>
        <div class="footer-actions">
          <button id="import-json-btn" class="btn-secondary btn-sm" style="grid-column:span 2;" type="button">Nạp file sao lưu JSON</button>
          <input id="import-json-input" type="file" accept=".json" hidden>
        </div>
        <div class="shortcut-hint">Phím tắt: 1–4 chọn · Enter qua câu · Space nghe</div>`
      );
    }

    // 3. Thêm nút Luyện đọc Micro vào Cỗ máy lắp ráp câu
    const sbSpeak = $("sb-speak-btn");
    if (sbSpeak && sbSpeak.parentElement) {
      sbSpeak.insertAdjacentHTML(
        "afterend",
        `<button id="sb-mic-btn" class="btn-secondary btn-sm mic-btn" type="button">🎤 Luyện đọc</button>`
      );
      sbSpeak.closest(".sentence-stage").insertAdjacentHTML(
        "beforeend",
        `<div id="sb-speech-diff" class="speech-diff" hidden></div>`
      );
      $("sb-mic-btn").addEventListener("click", () => {
        const text = $("sb-sentence").textContent.trim();
        startSpeechCheck(text, $("sb-speech-diff"), $("sb-mic-btn"));
      });
    }

    // 4. Tạo 2 View mới trong #main-content
    const main = $("main-content");
    const prepData = window.TC_EXTRAS.prepositions;
    main.insertAdjacentHTML(
      "beforeend",
      `
      <section id="view-arena" class="view-section" hidden>
        <header class="view-header">
          <div>
            <div class="group-tag">Luyện phản xạ thực chiến</div>
            <h1 class="page-title">Chế độ Trộn Thì (Mixed Tenses Arena)</h1>
            <p class="page-lead">Ẩn hoàn toàn tên thì để bạn tự đọc dấu hiệu thời gian và chọn cấu trúc chuẩn như khi giao tiếp thật.</p>
          </div>
          <div class="segmented">
            <button id="arena-mode-core" class="seg-btn active" type="button">6 thì cốt lõi</button>
            <button id="arena-mode-all" class="seg-btn" type="button">Tất cả 12 thì</button>
          </div>
        </header>
        <article class="panel">
          <div class="panel-head">
            <h2>Thử thách sửa lỗi trộn thì</h2>
            <span id="arena-counter" class="meta-pill">Câu 1</span>
          </div>
          <div id="arena-body"></div>
        </article>
      </section>

      <section id="view-prepositions" class="view-section" hidden>
        <header class="view-header">
          <div>
            <div class="group-tag">Công cụ nền tảng</div>
            <h1 class="page-title">Bản đồ Giới từ Thời gian &amp; Nơi chốn</h1>
            <p class="page-lead">Ghi nhớ theo hình phễu từ rộng đến hẹp: IN (lớn) → ON (bề mặt/ngày) → AT (điểm chính xác).</p>
          </div>
        </header>
        <article class="panel">
          <div class="panel-head">
            <h2>Tam giác ngược IN — ON — AT</h2>
          </div>
          <div class="pyramid-wrap">
            ${prepData.tiers
              .map(
                (t) => `
              <div class="pyramid-tier ${t.cls}">
                <strong>${escapeHtml(t.prep)}</strong>
                <div style="margin-top:4px;"><strong>Thời gian:</strong> ${escapeHtml(t.time)}</div>
                <div><strong>Nơi chốn:</strong> ${escapeHtml(t.place)}</div>
              </div>`
              )
              .join("")}
          </div>
          <div class="card-grid">
            ${prepData.toFor
              .map(
                (item) => `
              <div class="info-card">
                <h3>${escapeHtml(item.prep)}</h3>
                <p style="margin:0 0 6px;font-size:13.5px;">${escapeHtml(item.desc)}</p>
                <div class="note-line"><strong>Cụm hay dùng:</strong> ${escapeHtml(item.ex)}</div>
              </div>`
              )
              .join("")}
          </div>
        </article>
        <article class="panel">
          <div class="panel-head">
            <h2>Bài tập nhanh Giới từ</h2>
            <span id="prep-counter" class="meta-pill">Câu 1/6</span>
          </div>
          <div id="prep-prompt" class="prompt-box"></div>
          <div id="prep-options" class="option-list"></div>
          <div id="prep-feedback" class="feedback-box" hidden></div>
          <div class="action-row">
            <button id="prep-next-btn" class="btn-secondary" type="button" hidden>Câu tiếp theo (Enter)</button>
          </div>
        </article>
      </section>`
    );

    // 5. Điều hướng cho 2 View mới
    function showExtraView(name) {
      document.querySelectorAll(".view-section").forEach((s) => (s.hidden = true));
      document.querySelectorAll(".tool-nav-btn, .tense-item").forEach((b) => b.classList.remove("active"));
      const target = $(`view-${name}`);
      if (target) target.hidden = false;
      const btn = document.querySelector(`[data-extra-view="${name}"]`);
      if (btn) btn.classList.add("active");

      if (name === "arena") {
        $("mobile-title").textContent = "Trộn Thì Arena";
        buildArenaPool();
        renderArenaQuestion();
      } else if (name === "prepositions") {
        $("mobile-title").textContent = "Bản đồ Giới từ";
        renderPrepQuiz();
      }
      $("sidebar").classList.remove("open");
      $("sidebar-overlay").hidden = true;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll("[data-extra-view]").forEach((btn) => {
      btn.addEventListener("click", () => showExtraView(btn.dataset.extraView));
    });

    // Ẩn view mở rộng khi người dùng bấm lại các mục cũ
    $("sidebar").addEventListener("click", (e) => {
      if (e.target.closest("[data-tense]") || e.target.closest("[data-view]")) {
        $("view-arena").hidden = true;
        $("view-prepositions").hidden = true;
        document.querySelectorAll("[data-extra-view]").forEach((b) => b.classList.remove("active"));
      }
    });

    // Sự kiện Arena
    $("arena-mode-core").addEventListener("click", () => {
      extraState.arenaCoreOnly = true;
      $("arena-mode-core").classList.add("active");
      $("arena-mode-all").classList.remove("active");
      buildArenaPool();
      renderArenaQuestion();
    });
    $("arena-mode-all").addEventListener("click", () => {
      extraState.arenaCoreOnly = false;
      $("arena-mode-all").classList.add("active");
      $("arena-mode-core").classList.remove("active");
      buildArenaPool();
      renderArenaQuestion();
    });

    // Sự kiện Quiz Giới từ
    $("prep-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-prep-opt]");
      if (!btn) return;
      const q = window.TC_EXTRAS.prepositions.quiz[extraState.prepIdx];
      const chosen = Number(btn.dataset.prepOpt);
      const fb = $("prep-feedback");
      fb.hidden = false;

      document.querySelectorAll("#prep-options .option-btn").forEach((b, i) => {
        b.disabled = true;
        if (i === q.correct) b.classList.add("correct");
        else if (i === chosen) b.classList.add("wrong");
      });

      if (chosen === q.correct) {
        fb.className = "feedback-box ok";
        fb.textContent = `Chính xác! ${q.why}`;
        speakText(q.answerText);
      } else {
        fb.className = "feedback-box err";
        fb.textContent = `Chưa đúng. Đáp án: "${q.answerText}". ${q.why}`;
      }
      $("prep-next-btn").hidden = false;
    });

    $("prep-next-btn").addEventListener("click", () => {
      extraState.prepIdx++;
      renderPrepQuiz();
    });

    // Sự kiện Theme & Import/Export
    initTheme();
    $("theme-toggle-btn").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });
    $("export-json-btn").addEventListener("click", exportBackup);
    $("import-json-btn").addEventListener("click", () => $("import-json-input").click());
    $("import-json-input").addEventListener("change", (e) => importBackup(e.target.files[0]));

    // 6. Phím tắt toàn trang (1-4, Enter, Space)
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const activeList = ["#arena-options", "#prep-options", "#fix-options", "#vquiz-options"]
          .map((sel) => document.querySelector(sel))
          .find((el) => el && el.offsetParent !== null);
        if (activeList) {
          const btn = activeList.querySelectorAll(".option-btn")[idx];
          if (btn && !btn.disabled) btn.click();
        }
      } else if (e.key === "Enter") {
        const nextBtn = ["#arena-next-btn", "#prep-next-btn", "#build-next-btn", "#fix-next-btn", "#vquiz-next-btn"]
          .map((sel) => document.querySelector(sel))
          .find((el) => el && !el.hidden && el.offsetParent !== null);
        if (nextBtn) nextBtn.click();
      } else if (e.code === "Space") {
        const sbBtn = $("sb-speak-btn");
        if (sbBtn && sbBtn.offsetParent !== null) {
          e.preventDefault();
          sbBtn.click();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", mountExtras);
})();