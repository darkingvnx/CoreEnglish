/**
 * CoreEnglish Studio v2.0 — Dual-Space Hub Controller
 * Điều phối rõ ràng 2 không gian độc lập: Tiếng Anh (en/*) & Tiếng Trung (zh/*)
 * Đồng bộ Light/Dark tức thì qua CETheme + postMessage (không reload iframe!)
 */
(function () {
  const EN_MODULES = [
    {
      id: "tu-loi",
      space: "en",
      name: "Từ lõi",
      c: "#2f45d8",
      big: "in, at, take",
      d: "Nghĩa lõi, lắp ráp câu & phòng luyện giao tiếp",
      src: "en/core-words.html"
    },
    {
      id: "goc-tu",
      space: "en",
      name: "Gốc từ",
      c: "#07705c",
      big: "port, form, spect",
      d: "Gia đình từ Latin/Hy Lạp, tiền–hậu tố, X-Ray & SRS",
      src: "en/word-roots.html"
    },
    {
      id: "cac-thi",
      space: "en",
      name: "12 Thì",
      c: "#a34a0a",
      big: "do, did, done",
      d: "12 thì tiếng Anh, 5 khuôn câu & xưởng biến hình câu",
      src: "en/tenses.html"
    },
    {
      id: "tu-vung",
      space: "en",
      name: "Từ vựng 3D",
      c: "#6d28d9",
      big: "255 từ, A1–B2",
      d: "Flashcard 3D, mô phỏng SVG, luyện gõ LCS & danh sách từ",
      src: "en/flashcards.html"
    }
  ];

  const ZH_MODULE = {
    id: "tieng-trung",
    space: "zh",
    name: "HánNgữ Studio",
    c: "#b3203a",
    big: "心, 扌, 讠",
    d: "Bộ thủ chữ Hán, chiết tự Hán-Việt, tập viết Mễ tự cách & Pinyin",
    src: "zh/index.html"
  };

  const ALL_MODULES = [...EN_MODULES, ZH_MODULE];
  const $ = (s) => document.querySelector(s);
  const frames = {};
  const getLS = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const setLS = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.textContent = ""; }, 3000);
  }

  // Render English module tabs in Header + Cards on Home
  const elTabs = $("#tabs");
  const elList = $("#list");
  EN_MODULES.forEach((m) => {
    elTabs.insertAdjacentHTML("beforeend", `<button type="button" data-go="${m.id}" style="--c:${m.c}">${m.name}</button>`);
    elList.insertAdjacentHTML(
      "beforeend",
      `<button type="button" class="panel" data-go="${m.id}" style="--c:${m.c}">
        <b>${m.name}</b>
        <strong>${m.big.split(", ").join("<br>")}</strong>
        <span>${m.d}</span>
      </button>`
    );
  });

  function updateSpaceButtons(activeSpace) {
    $("#btn-space-en")?.setAttribute("aria-pressed", activeSpace === "en" ? "true" : "false");
    $("#btn-space-zh")?.setAttribute("aria-pressed", activeSpace === "zh" ? "true" : "false");
    elTabs.hidden = activeSpace === "zh";
  }

  function show() {
    const hashId = location.hash.slice(1);
    const mod = ALL_MODULES.find((m) => m.id === hashId);

    const activeSpace = mod ? mod.space : "en";
    updateSpaceButtons(activeSpace);

    $("#home").hidden = !!mod;
    $("#home").style.display = mod ? "none" : "";
    $("#full").hidden = !mod;

    if (mod && !frames[mod.id]) {
      const f = document.createElement("iframe");
      f.className = "hub-frame";
      f.src = mod.src;
      f.title = mod.name;
      f.allow = "microphone; autoplay; clipboard-write; fullscreen";
      f.addEventListener("load", () => {
        // Sync current theme immediately into newly loaded iframe
        window.CETheme?.broadcastToFrames({ [mod.id]: f }, window.CETheme.current());
      });
      $("main").append(f);
      frames[mod.id] = f;
    }

    for (const id in frames) {
      frames[id].classList.toggle("on", id === mod?.id);
    }

    document.querySelectorAll(".hub-tabs [data-go]").forEach((b) => b.removeAttribute("aria-current"));
    if (mod) {
      const tabBtn = $(`.hub-tabs [data-go="${mod.id}"]`);
      if (tabBtn) tabBtn.setAttribute("aria-current", "page");
      setLS("ce_last", mod.id);
      frames[mod.id]?.focus();
    }

    const last = ALL_MODULES.find((x) => x.id === getLS("ce_last"));
    if (last) {
      const r = $("#resume");
      r.hidden = false;
      r.textContent = "Học tiếp: " + last.name;
      r.dataset.go = last.id;
    }

    document.title = (mod ? mod.name + " | " : "") + "CoreEnglish Studio";
  }

  // Click delegation
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]");
    if (!g) return;
    location.hash = g.dataset.go;
  });

  $("#btn-space-en")?.addEventListener("click", () => {
    if (location.hash === "#tieng-trung") location.hash = "";
    else updateSpaceButtons("en");
  });

  $("#btn-space-zh")?.addEventListener("click", () => {
    location.hash = "tieng-trung";
  });

  window.addEventListener("hashchange", show);

  // Instant Zero-Reload Theme Toggle across Hub & ALL active iframes!
  $("#theme")?.addEventListener("click", () => {
    const next = window.CETheme ? window.CETheme.toggle() : "light";
    window.CETheme?.broadcastToFrames(frames, next);
    toast(next === "dark" ? "Đã chuyển chế độ Tối" : "Đã chuyển chế độ Sáng");
  });

  // Also broadcast if any child iframe initiates a theme toggle!
  window.CETheme?.onChange((t) => {
    window.CETheme.broadcastToFrames(frames, t);
  });

  // Unified Safe Backup / Restore (Covers both new ce_en_*/ce_zh_* and legacy keys)
  const isBackupKey = (k) =>
    /^(ce_|nativecore_|linguamorph_|tc_|lexiflip_|zh_)/.test(k) && !/key|token/i.test(k);

  $("#save")?.addEventListener("click", () => {
    const data = {};
    Object.keys(localStorage)
      .filter(isBackupKey)
      .forEach((k) => { data[k] = getLS(k); });
    const blob = new Blob([JSON.stringify({ app: "CoreEnglish", version: 2, data }, null, 2)], {
      type: "application/json"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "coreenglish-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Đã tải file sao lưu tiến độ");
  });

  $("#load")?.addEventListener("click", () => $("#file").click());
  $("#file")?.addEventListener("change", async (e) => {
    try {
      const j = JSON.parse(await e.target.files[0].text());
      if (j.app !== "CoreEnglish" || !j.data) throw new Error("invalid");
      if (confirm("Khôi phục tiến độ từ file sao lưu này?")) {
        Object.entries(j.data)
          .filter(([k]) => isBackupKey(k))
          .forEach(([k, v]) => setLS(k, v));
        location.reload();
      }
    } catch {
      toast("Không khôi phục được. Hãy chọn đúng file coreenglish-backup.");
    }
    e.target.value = "";
  });

  $("#full")?.addEventListener("click", () => frames[location.hash.slice(1)]?.requestFullscreen?.());

  show();
})();
