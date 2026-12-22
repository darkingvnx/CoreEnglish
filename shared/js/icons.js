/**
 * CoreEnglish Studio v2.0 — Offline Inline SVG Icon Library
 * Thay thế hoàn toàn CDN @phosphor-icons/web để mọi trang chạy 100% Offline sắc nét.
 */
window.CEIcons = (function () {
  const PATHS = {
    "article": '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="13" x2="17" y2="13"/><line x1="7" y1="17" x2="13" y2="17"/>',
    "book-open": '<path d="M2 5.5C2 4.7 2.7 4 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H3.5A1.5 1.5 0 0 1 2 16V5.5Z"/><path d="M22 5.5C22 4.7 21.3 4 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5V5.5Z"/>',
    "caret-down": '<polyline points="6 9 12 15 18 9"/>',
    "caret-right": '<polyline points="9 6 15 12 9 18"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 15.8 9.5"/>',
    "circle-half": '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
    "columns": '<rect x="3" y="4" width="7.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.5"/>',
    "compass": '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
    "cube": '<path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"/><polyline points="4 7 12 11.5 20 7"/><line x1="12" y1="11.5" x2="12" y2="21.5"/>',
    "database": '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    "dock-bottom": '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="15" x2="21" y2="15"/>',
    "download-simple": '<path d="M12 3v12"/><polyline points="7 10 12 15 17 10"/><path d="M4 19h16"/>',
    "file-js": '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><polyline points="14 3 14 9 20 9"/><path d="M10 14v3a1.5 1.5 0 0 1-3 0"/><path d="M15.5 14h-1.8a1 1 0 0 0 0 2h1a1 1 0 0 1 0 2H13"/>',
    "flask": '<path d="M9 3h6"/><path d="M10 3v5.5L5.2 17.6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-2.9L14 8.5V3"/><line x1="7.5" y1="14.5" x2="16.5" y2="14.5"/>',
    "git-branch": '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M6 8.5v7"/><path d="M18 8.5c0 4-3 5-6 5H8.5"/>',
    "headphones": '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/>',
    "lightning": '<polygon points="13 2 4.5 13.5 11.5 13.5 10.5 22 19.5 10.5 12.5 10.5 13 2"/>',
    "magnifying-glass": '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>',
    "microphone": '<rect x="9" y="3" width="6" height="10" rx="3"/><path d="M6 11a6 6 0 0 0 12 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="9" y1="21" x2="15" y2="21"/>',
    "monitor": '<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/>',
    "moon": '<path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a7 7 0 0 0 9.7 9.7Z"/>',
    "paint-brush": '<path d="M18.5 3.5a2.1 2.1 0 0 1 3 3L12 16l-4 1 1-4 9.5-9.5Z"/><path d="M8 17c-1.5 0-3 1-3 3 2.5 0 4.5-1 5-3"/>',
    "pen-nib": '<path d="M12 19 19 12l2 2-7 7-2-2Z"/><path d="M18 13 16.5 5.5 3 3l2.5 13.5L13 18l5-5Z"/><circle cx="10.5" cy="10.5" r="1.5"/>',
    "play": '<polygon points="7 5 19 12 7 19 7 5" fill="currentColor" stroke="none"/>',
    "printer": '<polyline points="6 9 6 3 18 3 18 9"/><path d="M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/>',
    "radio": '<rect x="3" y="8" width="18" height="12" rx="2"/><line x1="6" y1="8" x2="17" y2="4"/><circle cx="16.5" cy="14" r="2.5"/><line x1="7" y1="12.5" x2="11" y2="12.5"/><line x1="7" y1="15.5" x2="11" y2="15.5"/>',
    "scan": '<path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M20 8V5a1 1 0 0 0-1-1h-3"/><path d="M4 16v3a1 1 0 0 0 1 1h3"/><path d="M20 16v3a1 1 0 0 1-1 1h-3"/><line x1="5" y1="12" x2="19" y2="12"/>',
    "share-network": '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><line x1="8.3" y1="10.8" x2="15.7" y2="6.7"/><line x1="8.3" y1="13.2" x2="15.7" y2="17.3"/>',
    "sidebar-simple": '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/>',
    "sliders-horizontal": '<line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2" fill="currentColor"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2" fill="currentColor"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="11" cy="17" r="2" fill="currentColor"/>',
    "speaker-high": '<polygon points="4 9 8.5 9 13 5 13 19 8.5 15 4 15 4 9"/><path d="M16.5 8.8a4.5 4.5 0 0 1 0 6.4"/><path d="M19 6.3a8 8 0 0 1 0 11.4"/>',
    "stack": '<polygon points="12 3 21 8 12 13 3 8 12 3"/><polyline points="3 12.5 12 17.5 21 12.5"/><polyline points="3 16.5 12 21.5 21 16.5"/>',
    "stethoscope": '<path d="M6 4v5a5 5 0 0 0 10 0V4"/><path d="M11 14v3a4 4 0 0 0 8 0v-2"/><circle cx="19" cy="13" r="2"/>',
    "stop": '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>',
    "television": '<rect x="3" y="6" width="18" height="13" rx="2"/><polyline points="8 3 12 6 16 3"/>',
    "tree-structure": '<rect x="3" y="9.5" width="5" height="5" rx="1"/><rect x="16" y="4" width="5" height="5" rx="1"/><rect x="16" y="15" width="5" height="5" rx="1"/><path d="M8 12h4V6.5h4M12 12v5.5h4"/>'
  };

  function svgFor(name) {
    const body = PATHS[name] || '<circle cx="12" cy="12" r="7"/>';
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function hydrateElement(el) {
    if (!el || el.dataset.ceIconDone === "1") return;
    const classes = Array.from(el.classList || []);
    const iconCls = classes.find((c) => c.startsWith("ph-") && c !== "ph-bold" && c !== "ph-fill" && c !== "ph-duotone");
    if (!iconCls) return;
    const name = iconCls.slice(3);
    el.classList.add("ce-icon");
    el.innerHTML = svgFor(name);
    el.dataset.ceIconDone = "1";
  }

  function hydrate(root) {
    const scope = root || document;
    if (scope.matches && scope.matches("i.ph, i[class*='ph-']")) {
      hydrateElement(scope);
    }
    if (scope.querySelectorAll) {
      scope.querySelectorAll("i.ph, i[class*='ph-']").forEach(hydrateElement);
    }
  }

  function startObserver() {
    hydrate(document);
    if (typeof MutationObserver !== "function" || !document.body) return;
    const obs = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const added = mutations[i].addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (n && n.nodeType === 1) hydrate(n);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObserver);
  } else {
    startObserver();
  }

  return { hydrate, svgFor };
})();
