/**
 * CoreEnglish Studio v2.0 — Unified Instant Theme Manager
 * Đồng bộ Light/Dark tức thì giữa Hub và tất cả các trang con qua postMessage + localStorage (không cần reload iframe!)
 */
window.CETheme = (function () {
  const THEME_KEY = "ce_theme";
  const LEGACY_KEYS = ["nativecore_theme_v1", "tc_theme_v2", "linguamorph_theme", "zh_theme"];
  const listeners = [];

  function detectInitialTheme(preferredKey) {
    try {
      const saved =
        localStorage.getItem(THEME_KEY) ||
        (preferredKey ? localStorage.getItem(preferredKey) : null);
      if (saved === "dark" || saved === "light") return saved;
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
    } catch (e) {}
    return "light";
  }

  function apply(theme, options) {
    const t = theme === "dark" ? "dark" : "light";
    const root = document.documentElement;
    root.setAttribute("data-theme", t);
    root.classList.toggle("dark", t === "dark");

    if (!options || options.persist !== false) {
      try {
        localStorage.setItem(THEME_KEY, t);
        LEGACY_KEYS.forEach((k) => localStorage.setItem(k, t));
      } catch (e) {}
    }

    listeners.forEach((fn) => {
      try {
        fn(t);
      } catch (e) {}
    });

    return t;
  }

  function current() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function toggle() {
    const next = current() === "dark" ? "light" : "dark";
    apply(next, { persist: true });
    // Notify parent shell if embedded inside Hub iframe
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "ce-theme-sync", theme: next }, "*");
      }
    } catch (e) {}
    return next;
  }

  function broadcastToFrames(framesMap, theme) {
    Object.values(framesMap || {}).forEach((iframe) => {
      try {
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.postMessage({ type: "ce-theme-sync", theme }, "*");
        }
      } catch (e) {}
    });
  }

  function onChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }

  // Listen for instant postMessage from Hub or child iframe
  window.addEventListener("message", (ev) => {
    const data = ev && ev.data;
    if (data && data.type === "ce-theme-sync" && (data.theme === "dark" || data.theme === "light")) {
      if (current() !== data.theme) {
        apply(data.theme, { persist: false });
      }
    }
  });

  // Listen for cross-tab localStorage updates
  window.addEventListener("storage", (ev) => {
    if (ev.key === THEME_KEY && (ev.newValue === "dark" || ev.newValue === "light")) {
      apply(ev.newValue, { persist: false });
    }
  });

  // Auto-apply immediately before first paint
  apply(detectInitialTheme(), { persist: false });

  return { THEME_KEY, detectInitialTheme, apply, current, toggle, broadcastToFrames, onChange };
})();
