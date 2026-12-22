/**
 * LexiFlip Visualizer v5.0 — Bộ máy mô phỏng SVG ngữ nghĩa thông minh (100% Offline)
 * Hỗ trợ:
 * 1. SVG tùy chỉnh trong dữ liệu (hỗ trợ cả `visualSvg`, `visual`, `svg`) với bộ lọc bảo mật XSS & tương phản
 * 2. 40+ cảnh mô phỏng tĩnh sắc nét cho từ cốt lõi & cụm động từ thông dụng
 * 3. Bộ sinh đặc biệt: Màu sắc, Tần suất, Phương hướng & Vị trí không gian, Từ nối logic, Định lượng
 * 4. Bộ sinh Cụm động từ theo Tiểu từ (Phrasal Verb Particle Engine: up, down, in, out, on, off, back, away, over, through...)
 * 5. 28 nhóm ngữ nghĩa cho hành động, đời sống và khái niệm trừu tượng (khớp ranh giới từ chuẩn Unicode)
 * 6. Fallback đẹp theo đầy đủ từ loại (noun, verb, phrasal verb, adjective, adverb, preposition, conjunction, exclamation)
 */
window.VocabVisualizer = (function () {
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Unicode-safe whole-word / whole-phrase matcher (fixes "khỏi" matching "hỏi"!)
  function hasWord(text, keyword) {
    if (!text || !keyword) return false;
    const kw = keyword.toLowerCase().trim();
    const t = text.toLowerCase();
    try {
      const re = new RegExp("(^|[^\\p{L}\\p{N}])" + escapeRegex(kw) + "(?=$|[^\\p{L}\\p{N}])", "u");
      return re.test(t);
    } catch (e) {
      // Fallback for legacy browsers without Unicode property escapes
      const re = new RegExp("(^|[^a-z0-9\\u00C0-\\u1EF9])" + escapeRegex(kw) + "(?=$|[^a-z0-9\\u00C0-\\u1EF9])", "i");
      return re.test(t);
    }
  }

  function matchAny(text, keywords) {
    for (let i = 0; i < keywords.length; i++) {
      if (hasWord(text, keywords[i])) return true;
    }
    return false;
  }

  function svgFrame(bgColor, inner, opacity) {
    const op = typeof opacity === "number" ? opacity : 0.1;
    return `<svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid meet" class="w-full h-full"><rect x="8" y="8" width="304" height="104" rx="16" fill="${bgColor}" fill-opacity="${op}"/>${inner}</svg>`;
  }

  // === 1. DYNAMIC SPECIALIZED GENERATORS ===
  const COLOR_MAP = {
    red: { hex: "#ef4444", label: "Màu đỏ" },
    blue: { hex: "#3b82f6", label: "Màu xanh dương" },
    green: { hex: "#10b981", label: "Màu xanh lá" },
    yellow: { hex: "#eab308", label: "Màu vàng" },
    orange: { hex: "#f97316", label: "Màu cam" },
    purple: { hex: "#8b5cf6", label: "Màu tím" },
    violet: { hex: "#7c3aed", label: "Màu tím đậm" },
    pink: { hex: "#ec4899", label: "Màu hồng" },
    black: { hex: "#0f172a", label: "Màu đen" },
    white: { hex: "#f8fafc", label: "Màu trắng" },
    grey: { hex: "#64748b", label: "Màu xám" },
    gray: { hex: "#64748b", label: "Màu xám" },
    brown: { hex: "#92400e", label: "Màu nâu" },
    gold: { hex: "#f59e0b", label: "Màu vàng kim" },
    silver: { hex: "#94a3b8", label: "Màu bạc" }
  };

  const FREQUENCY_MAP = {
    always: { pct: 100, label: "100% — Luôn luôn" },
    usually: { pct: 80, label: "80% — Thường thường" },
    often: { pct: 70, label: "70% — Thường xuyên" },
    frequently: { pct: 75, label: "75% — Rất thường xuyên" },
    sometimes: { pct: 45, label: "45% — Thỉnh thoảng" },
    occasionally: { pct: 35, label: "35% — Đôi khi" },
    rarely: { pct: 15, label: "15% — Hiếm khi" },
    seldom: { pct: 15, label: "15% — Hiếm khi" },
    hardly: { pct: 10, label: "10% — Hầu như không" },
    never: { pct: 0, label: "0% — Không bao giờ" }
  };

  function trySpecialGenerators(card) {
    const w = String((card && card.word) || "").trim().toLowerCase();

    // A. Color swatch simulation
    if (COLOR_MAP[w]) {
      const c = COLOR_MAP[w];
      return {
        caption: "Mô phỏng màu sắc: " + c.label,
        svg: svgFrame(
          c.hex,
          `<g class="sim-pulse"><circle cx="160" cy="60" r="34" fill="${c.hex}" stroke="#cbd5e1" stroke-width="3"/><circle cx="148" cy="48" r="8" fill="#ffffff" fill-opacity="0.35"/></g>`,
          0.14
        )
      };
    }

    // B. Frequency bar chart simulation
    if (FREQUENCY_MAP[w]) {
      const f = FREQUENCY_MAP[w];
      const fillW = Math.max(8, Math.round((f.pct / 100) * 216));
      const color = f.pct >= 70 ? "#10b981" : f.pct >= 35 ? "#f59e0b" : "#ef4444";
      return {
        caption: "Mô phỏng tần suất: " + f.label,
        svg: svgFrame(
          color,
          `<text x="160" y="42" text-anchor="middle" fill="${color}" font-size="16" font-weight="700">${f.pct}%</text><rect x="52" y="56" width="216" height="18" rx="9" fill="#cbd5e1" fill-opacity="0.65"/>${f.pct > 0 ? `<rect x="52" y="56" width="${fillW}" height="18" rx="9" fill="${color}"/>` : ""}<text x="52" y="92" fill="#94a3b8" font-size="10" font-weight="600">0%</text><text x="160" y="92" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="600">50%</text><text x="268" y="92" text-anchor="end" fill="#94a3b8" font-size="10" font-weight="600">100%</text>`,
          0.09
        )
      };
    }

    // C. Directions & Spatial Prepositions
    const SPATIAL = {
      left: {
        caption: "Mô phỏng phương hướng: Rẽ sang bên trái (←)",
        svg: svgFrame("#4f46e5", `<g class="sim-pulse"><path d="M210 88 L210 56 L126 56" fill="none" stroke="#4f46e5" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polygon points="132,38 102,56 132,74" fill="#4f46e5"/></g>`)
      },
      right: {
        caption: "Mô phỏng phương hướng: Rẽ sang bên phải (→)",
        svg: svgFrame("#4f46e5", `<g class="sim-pulse"><path d="M110 88 L110 56 L194 56" fill="none" stroke="#4f46e5" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polygon points="188,38 218,56 188,74" fill="#4f46e5"/></g>`)
      },
      straight: {
        caption: "Mô phỏng phương hướng: Đi thẳng về phía trước (↑)",
        svg: svgFrame("#10b981", `<g class="sim-float"><line x1="160" y1="92" x2="160" y2="42" stroke="#10b981" stroke-width="10" stroke-linecap="round"/><polygon points="140,48 160,22 180,48" fill="#10b981"/></g>`)
      },
      opposite: {
        caption: "Mô phỏng vị trí: Hai bên đối diện nhau qua con đường",
        svg: svgFrame("#0ea5e9", `<rect x="48" y="34" width="60" height="52" rx="8" fill="#4f46e5"/><text x="78" y="65" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">A</text><line x1="160" y1="18" x2="160" y2="102" stroke="#94a3b8" stroke-width="4" stroke-dasharray="8 6"/><rect x="212" y="34" width="60" height="52" rx="8" fill="#10b981"/><text x="242" y="65" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">B</text>`)
      },
      crossroads: {
        caption: "Mô phỏng giao thông: Ngã tư hai con đường giao nhau",
        svg: svgFrame("#64748b", `<rect x="142" y="14" width="36" height="92" fill="#475569"/><rect x="44" y="42" width="232" height="36" fill="#475569"/><line x1="160" y1="18" x2="160" y2="102" stroke="#fde047" stroke-width="2" stroke-dasharray="6 5"/><line x1="50" y1="60" x2="270" y2="60" stroke="#fde047" stroke-width="2" stroke-dasharray="6 5"/>`)
      },
      near: {
        caption: "Mô phỏng khoảng cách: Rất gần nhau",
        svg: svgFrame("#10b981", `<circle cx="132" cy="60" r="18" fill="#4f46e5"/><circle cx="188" cy="60" r="18" fill="#10b981"/><line x1="152" y1="60" x2="168" y2="60" stroke="#64748b" stroke-width="3"/>`)
      },
      far: {
        caption: "Mô phỏng khoảng cách: Ở rất xa nhau",
        svg: svgFrame("#0ea5e9", `<circle cx="64" cy="60" r="15" fill="#4f46e5"/><line x1="88" y1="60" x2="232" y2="60" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 6"/><circle cx="256" cy="60" r="15" fill="#10b981"/>`)
      },
      between: {
        caption: "Mô phỏng vị trí: Nằm ở chính giữa hai vật",
        svg: svgFrame("#6366f1", `<rect x="58" y="36" width="44" height="48" rx="8" fill="#94a3b8"/><circle class="sim-pulse" cx="160" cy="60" r="18" fill="#4f46e5"/><rect x="218" y="36" width="44" height="48" rx="8" fill="#94a3b8"/>`)
      },
      above: {
        caption: "Mô phỏng vị trí: Ở phía trên cao hơn",
        svg: svgFrame("#0ea5e9", `<rect x="116" y="72" width="88" height="22" rx="6" fill="#94a3b8"/><circle class="sim-float" cx="160" cy="40" r="16" fill="#0ea5e9"/>`)
      },
      below: {
        caption: "Mô phỏng vị trí: Ở phía bên dưới",
        svg: svgFrame("#0ea5e9", `<rect x="116" y="26" width="88" height="22" rx="6" fill="#94a3b8"/><circle class="sim-float" cx="160" cy="80" r="16" fill="#4f46e5"/>`)
      },
      inside: {
        caption: "Mô phỏng vị trí: Ở bên trong không gian kín",
        svg: svgFrame("#4f46e5", `<rect x="108" y="24" width="104" height="72" rx="14" fill="none" stroke="#6366f1" stroke-width="4"/><circle class="sim-pulse" cx="160" cy="60" r="16" fill="#10b981"/>`)
      },
      outside: {
        caption: "Mô phỏng vị trí: Ở bên ngoài phạm vi",
        svg: svgFrame("#f59e0b", `<rect x="76" y="26" width="96" height="68" rx="14" fill="none" stroke="#94a3b8" stroke-width="4" stroke-dasharray="6 4"/><circle class="sim-float" cx="226" cy="60" r="16" fill="#f59e0b"/>`)
      }
    };
    if (SPATIAL[w]) return SPATIAL[w];

    // D. Linking words / Conjunctions
    const LINKING = {
      and: { op: "+", color: "#10b981", desc: "Kết hợp A + B" },
      but: { op: "≠", color: "#f59e0b", desc: "Tương phản A ≠ B" },
      however: { op: "≠", color: "#f59e0b", desc: "Tuy nhiên — đảo chiều ý" },
      or: { op: "A/B", color: "#0ea5e9", desc: "Lựa chọn A hoặc B" },
      because: { op: "←", color: "#6366f1", desc: "Nguyên nhân (Kết quả ← Lý do)" },
      so: { op: "→", color: "#4f46e5", desc: "Kết quả (Lý do → Kết quả)" },
      therefore: { op: "⇒", color: "#4f46e5", desc: "Do đó — suy ra kết quả" },
      if: { op: "?", color: "#8b5cf6", desc: "Điều kiện (Nếu A → thì B)" },
      although: { op: "⇄", color: "#f59e0b", desc: "Nhượng bộ (Mặc dù A, vẫn B)" },
      though: { op: "⇄", color: "#f59e0b", desc: "Dù A vẫn B" },
      unless: { op: "≠?", color: "#e11d48", desc: "Trừ khi (Nếu không A)" },
      whereas: { op: "VS", color: "#0ea5e9", desc: "Đối chiếu A trong khi B" },
      while: { op: "∥", color: "#0ea5e9", desc: "Song song diễn ra cùng lúc" }
    };
    if (LINKING[w]) {
      const sym = LINKING[w];
      return {
        caption: "Mô phỏng logic từ nối: " + sym.desc,
        svg: svgFrame(
          sym.color,
          `<rect x="44" y="38" width="70" height="44" rx="12" fill="#4f46e5"/><text x="79" y="65" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">A</text><g class="sim-pulse"><circle cx="160" cy="60" r="22" fill="${sym.color}"/><text x="160" y="65" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">${sym.op}</text></g><rect x="206" y="38" width="70" height="44" rx="12" fill="#10b981"/><text x="241" y="65" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">B</text>`
        )
      };
    }

    return null;
  }

  // === 2. EXACT BUILT-IN SCENES (High-precision bespoke SVG for core words & phrasal verbs) ===
  const SCENES = {
    "get up": {
      caption: "Mô phỏng: Rời khỏi giường thức dậy buổi sáng",
      svg: svgFrame("#f59e0b", `<rect x="64" y="68" width="124" height="22" rx="6" fill="#6366f1"/><rect x="70" y="58" width="34" height="12" rx="4" fill="#e0e7ff"/><rect x="64" y="86" width="8" height="14" rx="2" fill="#475569"/><rect x="180" y="86" width="8" height="14" rx="2" fill="#475569"/><g class="sim-float"><line x1="232" y1="84" x2="232" y2="38" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/><polygon points="218,44 232,22 246,44" fill="#f59e0b"/></g>`)
    },
    "wake up": {
      caption: "Mô phỏng: Đồng hồ báo thức reo & mở mắt thức giấc",
      svg: svgFrame("#fbbf24", `<g class="sim-pulse"><circle cx="160" cy="64" r="28" fill="#ffffff" stroke="#f59e0b" stroke-width="4"/><line x1="160" y1="64" x2="160" y2="48" stroke="#d97706" stroke-width="3" stroke-linecap="round"/><line x1="160" y1="64" x2="173" y2="64" stroke="#d97706" stroke-width="3" stroke-linecap="round"/><circle cx="136" cy="36" r="8" fill="#f59e0b"/><circle cx="184" cy="36" r="8" fill="#f59e0b"/></g>`, 0.12)
    },
    sleep: {
      caption: "Mô phỏng: Nhắm mắt nghỉ ngơi ban đêm (Zzz)",
      svg: svgFrame("#4f46e5", `<path d="M126 36 A26 26 0 1 0 156 84 A20 20 0 1 1 126 36 Z" fill="#6366f1"/><g class="sim-float"><text x="196" y="46" fill="#4f46e5" font-size="16" font-weight="700">Z</text><text x="214" y="34" fill="#818cf8" font-size="12" font-weight="700">z</text><text x="226" y="26" fill="#a5b4fc" font-size="10" font-weight="700">z</text></g>`, 0.12)
    },
    hello: {
      caption: "Mô phỏng: Vẫy tay chào hỏi thân thiện",
      svg: svgFrame("#6366f1", `<circle cx="96" cy="54" r="14" fill="#4f46e5"/><path d="M76 96 C76 78 116 78 116 96" fill="#6366f1"/><path class="sim-wave" d="M112 74 L130 54" stroke="#4f46e5" stroke-width="5" stroke-linecap="round"/><g class="sim-float"><rect x="148" y="32" width="96" height="36" rx="14" fill="#10b981"/><text x="196" y="55" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">Chào! 👋</text></g>`)
    },
    greeting: {
      caption: "Mô phỏng: Vẫy tay & gửi lời chào thân thiện",
      svg: svgFrame("#6366f1", `<circle cx="88" cy="54" r="14" fill="#4f46e5"/><path d="M68 96 C68 78 108 78 108 96" fill="#6366f1"/><path class="sim-wave" d="M104 74 L122 54" stroke="#4f46e5" stroke-width="5" stroke-linecap="round"/><circle cx="232" cy="54" r="14" fill="#10b981"/><path d="M212 96 C212 78 252 78 252 96" fill="#34d399"/><g class="sim-float"><rect x="124" y="20" width="72" height="28" rx="12" fill="#4f46e5"/><text x="160" y="38" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Chào! 👋</text></g>`)
    },
    apologize: {
      caption: "Mô phỏng: Bày tỏ sự hối lỗi & hàn gắn",
      svg: svgFrame("#f59e0b", `<circle cx="82" cy="60" r="22" fill="#ffffff" stroke="#f59e0b" stroke-width="3"/><line x1="82" y1="60" x2="82" y2="47" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="60" x2="93" y2="66" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/><g class="sim-pulse"><rect x="144" y="34" width="124" height="44" rx="14" fill="#f59e0b"/><text x="206" y="61" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Xin lỗi! 🙏</text></g>`)
    },
    introduce: {
      caption: "Mô phỏng: Thẻ tên giới thiệu bản thân lần đầu gặp",
      svg: svgFrame("#6366f1", `<g class="sim-float"><rect x="84" y="20" width="152" height="80" rx="12" fill="#ffffff" stroke="#6366f1" stroke-width="2.5"/><rect x="84" y="20" width="152" height="24" rx="10" fill="#4f46e5"/><circle cx="114" cy="70" r="14" fill="#e0e7ff"/><rect x="138" y="61" width="76" height="8" rx="4" fill="#334155"/><rect x="138" y="75" width="52" height="6" rx="3" fill="#94a3b8"/></g>`)
    },
    borrow: {
      caption: "Mô phỏng: Nhận vật từ người khác & trả lại sau",
      svg: svgFrame("#6366f1", `<circle cx="72" cy="60" r="20" fill="#6366f1"/><text x="72" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Bạn</text><circle cx="248" cy="60" r="20" fill="#10b981"/><text x="248" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Tôi</text><path d="M100 46 Q160 22 218 46" fill="none" stroke="#4f46e5" stroke-width="3"/><polygon points="214,40 225,48 212,51" fill="#4f46e5"/><path d="M220 74 Q160 98 102 74" fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5 4"/><polygon points="106,69 95,72 104,80" fill="#10b981"/>`, 0.09)
    },
    "turn on": {
      caption: "Mô phỏng: Gạt công tắc bật thiết bị sáng lên",
      svg: svgFrame("#10b981", `<rect x="108" y="38" width="104" height="44" rx="22" fill="#10b981"/><circle class="sim-pulse" cx="190" cy="60" r="16" fill="#ffffff"/><circle cx="142" cy="60" r="6" fill="none" stroke="#ffffff" stroke-width="3"/>`)
    },
    "turn off": {
      caption: "Mô phỏng: Gạt công tắc tắt thiết bị điện",
      svg: svgFrame("#64748b", `<rect x="108" y="38" width="104" height="44" rx="22" fill="#64748b"/><circle class="sim-pulse" cx="130" cy="60" r="16" fill="#ffffff"/><line x1="176" y1="52" x2="176" y2="68" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>`)
    },
    "look for": {
      caption: "Mô phỏng: Dùng kính lúp tìm kiếm đồ vật bị thất lạc",
      svg: svgFrame("#0ea5e9", `<g class="sim-float"><circle cx="148" cy="54" r="24" fill="#ffffff" stroke="#0284c7" stroke-width="5"/><line x1="166" y1="72" x2="192" y2="96" stroke="#0284c7" stroke-width="7" stroke-linecap="round"/></g>`)
    },
    "look after": {
      caption: "Mô phỏng: Che chở, chăm sóc người thân hoặc thú cưng",
      svg: svgFrame("#10b981", `<g class="sim-pulse"><circle cx="160" cy="46" r="16" fill="#10b981"/></g><path d="M104 74 Q160 104 216 74" fill="none" stroke="#047857" stroke-width="6" stroke-linecap="round"/>`)
    },
    "give up": {
      caption: "Mô phỏng: Dừng cố gắng, từ bỏ mục tiêu",
      svg: svgFrame("#94a3b8", `<line x1="124" y1="22" x2="124" y2="98" stroke="#475569" stroke-width="4" stroke-linecap="round"/><rect x="128" y="26" width="66" height="40" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>`)
    },
    "pick up": {
      caption: "Mô phỏng: Nhặt hoặc đón lên từ dưới thấp",
      svg: svgFrame("#4f46e5", `<rect x="116" y="76" width="88" height="18" rx="6" fill="#f59e0b"/><g class="sim-float"><line x1="160" y1="70" x2="160" y2="34" stroke="#4f46e5" stroke-width="6" stroke-linecap="round"/><polygon points="146,40 160,20 174,40" fill="#4f46e5"/></g>`)
    },
    "put on": {
      caption: "Mô phỏng: Khoác quần áo hoặc đeo phụ kiện lên người",
      svg: svgFrame("#6366f1", `<g class="sim-float"><path d="M126 28 L144 28 C148 38 172 38 176 28 L194 28 L216 48 L200 62 L188 54 L188 94 L132 94 L132 54 L120 62 L104 48 Z" fill="#4f46e5"/></g>`)
    },
    "take off": {
      caption: "Mô phỏng: Máy bay cất cánh rời mặt đất hoặc cởi bỏ trang phục",
      svg: svgFrame("#0ea5e9", `<line x1="48" y1="90" x2="272" y2="90" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><g class="sim-takeoff"><polygon points="154,60 218,30 186,68 174,58" fill="#0ea5e9"/></g>`)
    },
    "find out": {
      caption: "Mô phỏng: Khám phá, phát hiện ra sự thật mới",
      svg: svgFrame("#f59e0b", `<g class="sim-pulse"><circle cx="160" cy="52" r="24" fill="#fbbf24"/><rect x="148" y="78" width="24" height="12" rx="4" fill="#64748b"/><line x1="160" y1="16" x2="160" y2="24" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><line x1="124" y1="52" x2="116" y2="52" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><line x1="196" y1="52" x2="204" y2="52" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/></g>`)
    },
    "check in": {
      caption: "Mô phỏng: Làm thủ tục đăng ký nhận phòng hoặc lên máy bay",
      svg: svgFrame("#10b981", `<rect x="86" y="28" width="148" height="64" rx="12" fill="#ffffff" stroke="#10b981" stroke-width="2.5"/><g class="sim-pulse"><circle cx="160" cy="60" r="20" fill="#10b981"/><path d="M150 60 L157 67 L171 53" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`)
    },
    "check out": {
      caption: "Mô phỏng: Thanh toán trả phòng và rời đi",
      svg: svgFrame("#0ea5e9", `<rect x="74" y="28" width="90" height="64" rx="10" fill="#ffffff" stroke="#0ea5e9" stroke-width="2.5"/><g class="sim-float"><line x1="178" y1="60" x2="232" y2="60" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round"/><polygon points="224,48 246,60 224,72" fill="#0ea5e9"/></g>`)
    },
    "run out": {
      caption: "Mô phỏng: Mức dự trữ tụt về 0, cạn kiệt hoàn toàn",
      svg: svgFrame("#e11d48", `<rect x="84" y="42" width="140" height="36" rx="8" fill="none" stroke="#e11d48" stroke-width="3.5"/><rect x="224" y="52" width="10" height="16" rx="3" fill="#e11d48"/><rect class="sim-pulse" x="92" y="50" width="14" height="20" rx="3" fill="#e11d48"/>`)
    },
    "calm down": {
      caption: "Mô phỏng: Nhịp sóng lắng dịu trở lại trạng thái bình tĩnh",
      svg: svgFrame("#0ea5e9", `<path d="M36 60 Q58 24 80 60 T124 60 Q150 48 176 60 T284 60" fill="none" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round"/>`)
    },
    "sit down": {
      caption: "Mô phỏng: Ngồi xuống ghế nghỉ ngơi",
      svg: svgFrame("#6366f1", `<path d="M116 32 L116 74 L172 74 L172 96" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><line x1="116" y1="74" x2="116" y2="96" stroke="#475569" stroke-width="6" stroke-linecap="round"/><g class="sim-float"><line x1="216" y1="32" x2="216" y2="74" stroke="#6366f1" stroke-width="6" stroke-linecap="round"/><polygon points="204,68 216,88 228,68" fill="#6366f1"/></g>`)
    },
    "stand up": {
      caption: "Mô phỏng: Đứng thẳng người dậy",
      svg: svgFrame("#10b981", `<circle cx="136" cy="36" r="12" fill="#10b981"/><line x1="136" y1="50" x2="136" y2="94" stroke="#10b981" stroke-width="7" stroke-linecap="round"/><g class="sim-float"><line x1="204" y1="84" x2="204" y2="38" stroke="#4f46e5" stroke-width="6" stroke-linecap="round"/><polygon points="192,44 204,24 216,44" fill="#4f46e5"/></g>`)
    },
    umbrella: {
      caption: "Mô phỏng: Cái ô che mưa",
      svg: svgFrame("#0ea5e9", `<path d="M104 62 C104 28 216 28 216 62 Z" fill="#4f46e5"/><line x1="160" y1="62" x2="160" y2="92" stroke="#475569" stroke-width="4"/><path d="M160 92 C160 100 148 100 148 92" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>`)
    },
    dog: {
      caption: "Mô phỏng: Chú chó thú cưng thân thiện",
      svg: svgFrame("#f59e0b", `<g class="sim-float"><ellipse cx="122" cy="54" rx="12" ry="22" fill="#92400e"/><ellipse cx="198" cy="54" rx="12" ry="22" fill="#92400e"/><circle cx="160" cy="60" r="30" fill="#d97706"/><circle cx="149" cy="54" r="4" fill="#0f172a"/><circle cx="171" cy="54" r="4" fill="#0f172a"/><ellipse cx="160" cy="66" rx="7" ry="5" fill="#0f172a"/></g>`)
    },
    mountain: {
      caption: "Mô phỏng: Ngọn núi cao hùng vĩ",
      svg: svgFrame("#10b981", `<polygon points="74,98 144,28 214,98" fill="#475569"/><polygon points="154,98 208,42 262,98" fill="#64748b"/><polygon points="124,48 144,28 164,48 152,44 144,50 136,44" fill="#ffffff"/>`)
    },
    tree: {
      caption: "Mô phỏng: Cái cây xanh tỏa bóng mát",
      svg: svgFrame("#10b981", `<rect x="152" y="64" width="16" height="34" rx="3" fill="#92400e"/><circle class="sim-pulse" cx="160" cy="46" r="28" fill="#10b981"/>`)
    },
    river: {
      caption: "Mô phỏng: Dòng sông uốn lượn chảy dài",
      svg: svgFrame("#0ea5e9", `<path d="M24 72 Q90 36 160 66 T296 56" fill="none" stroke="#0ea5e9" stroke-width="14" stroke-linecap="round"/><path d="M24 72 Q90 36 160 66 T296 56" fill="none" stroke="#e0f2fe" stroke-width="3" stroke-dasharray="10 8" stroke-linecap="round"/>`)
    },
    deadline: {
      caption: "Mô phỏng: Thanh tiến độ chạy sát tới mốc Hạn chót",
      svg: svgFrame("#e11d48", `<rect x="44" y="54" width="204" height="16" rx="8" fill="#cbd5e1"/><rect x="44" y="54" width="168" height="16" rx="8" fill="#f59e0b"/><line x1="248" y1="30" x2="248" y2="90" stroke="#e11d48" stroke-width="3.5" stroke-linecap="round"/><polygon points="248,30 278,40 248,50" fill="#e11d48"/>`, 0.09)
    }
  };

  // === 3. PHRASAL VERB PARTICLE ENGINE (Directional Motion SVG for any new phrasal verb) ===
  const PARTICLE_VISUALS = {
    up: {
      color: "#10b981",
      caption: "Mô phỏng cụm động từ (↑ UP): Hành động hướng lên, tăng trưởng hoặc hoàn tất",
      inner: `<circle cx="110" cy="76" r="16" fill="#6366f1"/><g class="sim-float"><path d="M136 78 Q174 74 206 38" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round"/><polygon points="190,34 216,26 212,52" fill="#10b981"/></g>`
    },
    down: {
      color: "#f59e0b",
      caption: "Mô phỏng cụm động từ (↓ DOWN): Hành động hướng xuống, giảm nhẹ hoặc dừng lại",
      inner: `<circle cx="110" cy="40" r="16" fill="#6366f1"/><g class="sim-float"><path d="M136 42 Q174 46 206 82" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/><polygon points="190,86 216,94 212,68" fill="#f59e0b"/></g>`
    },
    in: {
      color: "#4f46e5",
      caption: "Mô phỏng cụm động từ (→[] IN): Di chuyển vào bên trong hoặc tham gia",
      inner: `<rect x="176" y="28" width="76" height="64" rx="12" fill="none" stroke="#4f46e5" stroke-width="4"/><g class="sim-pulse"><line x1="74" y1="60" x2="188" y2="60" stroke="#10b981" stroke-width="6" stroke-linecap="round"/><polygon points="180,48 202,60 180,72" fill="#10b981"/></g>`
    },
    into: {
      color: "#4f46e5",
      caption: "Mô phỏng cụm động từ (→[] INTO): Đi sâu vào trong hoặc chuyển hóa",
      inner: `<rect x="176" y="28" width="76" height="64" rx="12" fill="#4f46e5" fill-opacity="0.18" stroke="#4f46e5" stroke-width="3.5"/><g class="sim-pulse"><line x1="74" y1="60" x2="196" y2="60" stroke="#4f46e5" stroke-width="6" stroke-linecap="round"/><polygon points="188,48 210,60 188,72" fill="#4f46e5"/></g>`
    },
    out: {
      color: "#0ea5e9",
      caption: "Mô phỏng cụm động từ ([]→ OUT): Bước ra ngoài, bộc lộ hoặc giải quyết xong",
      inner: `<rect x="68" y="28" width="76" height="64" rx="12" fill="none" stroke="#64748b" stroke-width="4"/><g class="sim-pulse"><line x1="126" y1="60" x2="232" y2="60" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round"/><polygon points="224,48 246,60 224,72" fill="#0ea5e9"/></g>`
    },
    on: {
      color: "#10b981",
      caption: "Mô phỏng cụm động từ (● ON): Bật hoạt động, gắn lên hoặc tiếp tục duy trì",
      inner: `<rect x="76" y="72" width="168" height="16" rx="8" fill="#cbd5e1"/><g class="sim-pulse"><circle cx="160" cy="48" r="20" fill="#10b981"/><path d="M150 48 L158 56 L172 42" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>`
    },
    off: {
      color: "#e11d48",
      caption: "Mô phỏng cụm động từ (○ OFF): Ngắt kết nối, tách rời hoặc tạm hoãn",
      inner: `<circle cx="106" cy="60" r="18" fill="#64748b"/><line x1="130" y1="60" x2="164" y2="60" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 5"/><g class="sim-float"><circle cx="212" cy="60" r="18" fill="#e11d48"/><line x1="205" y1="53" x2="219" y2="67" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/><line x1="219" y1="53" x2="205" y2="67" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/></g>`
    },
    back: {
      color: "#6366f1",
      caption: "Mô phỏng cụm động từ (↩ BACK): Quay trở lại điểm ban đầu hoặc hoàn trả",
      inner: `<circle cx="96" cy="68" r="14" fill="#10b981"/><g class="sim-pulse"><path d="M224 72 C224 32 134 32 122 58" fill="none" stroke="#6366f1" stroke-width="6" stroke-linecap="round"/><polygon points="112,48 118,72 136,56" fill="#6366f1"/></g>`
    },
    away: {
      color: "#f59e0b",
      caption: "Mô phỏng cụm động từ (↗ AWAY): Di chuyển rời xa khỏi vị trí gốc",
      inner: `<circle cx="88" cy="72" r="15" fill="#94a3b8"/><g class="sim-takeoff"><path d="M112 66 L220 42" stroke="#f59e0b" stroke-width="5" stroke-dasharray="7 5" stroke-linecap="round"/><polygon points="212,30 238,38 218,54" fill="#f59e0b"/></g>`
    },
    over: {
      color: "#8b5cf6",
      caption: "Mô phỏng cụm động từ (↷ OVER): Vượt qua chướng ngại hoặc xem xét lại toàn bộ",
      inner: `<rect x="138" y="64" width="44" height="30" rx="6" fill="#94a3b8"/><g class="sim-pulse"><path d="M74 80 Q160 12 238 72" fill="none" stroke="#8b5cf6" stroke-width="5" stroke-linecap="round"/><polygon points="228,76 248,78 242,58" fill="#8b5cf6"/></g>`
    },
    through: {
      color: "#0ea5e9",
      caption: "Mô phỏng cụm động từ (⤏ THROUGH): Đi xuyên qua thử thách từ đầu đến cuối",
      inner: `<rect x="142" y="24" width="36" height="72" rx="8" fill="#6366f1" fill-opacity="0.28" stroke="#6366f1" stroke-width="3"/><g class="sim-pulse"><line x1="68" y1="60" x2="238" y2="60" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round"/><polygon points="230,48 252,60 230,72" fill="#0ea5e9"/></g>`
    }
  };

  function tryPhrasalGenerator(card) {
    const w = String((card && card.word) || "").trim().toLowerCase();
    const pos = String((card && card.pos) || "").toLowerCase();
    const parts = w.split(/\s+/).filter(Boolean);
    if (parts.length < 2) return null;

    // Look for known particle at end (or second token for 3-word phrasals like "run out of")
    const candidates = [parts[parts.length - 1], parts[1]].filter(Boolean);
    for (let i = 0; i < candidates.length; i++) {
      const p = candidates[i];
      if (PARTICLE_VISUALS[p] && (pos.includes("phrasal") || pos.includes("verb") || pos.includes("phrase") || parts.length <= 3)) {
        const pv = PARTICLE_VISUALS[p];
        return {
          caption: pv.caption,
          svg: svgFrame(pv.color, pv.inner)
        };
      }
    }
    return null;
  }

  // === 4. SEMANTIC ARCHETYPES (28 Whole-Word Categories: Concrete + Actions + Abstract) ===
  const SEMANTIC_ARCHETYPES = [
    {
      name: "clothes",
      keywords: ["shirt", "shoes", "jacket", "dress", "jeans", "outfit", "clothes", "wear", "size", "fashionable", "try on", "hat", "coat", "áo", "giày", "quần", "trang phục", "mặc", "kích cỡ"],
      caption: "Mô phỏng: Trang phục & quần áo",
      build: () => svgFrame("#6366f1", `<g class="sim-float"><path d="M126 28 L144 28 C148 38 172 38 176 28 L194 28 L216 48 L200 62 L188 54 L188 94 L132 94 L132 54 L120 62 L104 48 Z" fill="#4f46e5"/></g>`)
    },
    {
      name: "family",
      keywords: ["family", "parents", "mother", "father", "sister", "brother", "married", "relative", "upbringing", "friend", "neighbour", "neighbor", "child", "baby", "gia đình", "bố mẹ", "họ hàng", "kết hôn", "nuôi dạy", "bạn bè", "hàng xóm"],
      caption: "Mô phỏng: Gia đình & các mối quan hệ gần gũi",
      build: () => svgFrame("#f43f5e", `<circle cx="116" cy="48" r="14" fill="#4f46e5"/><path d="M96 92 C96 74 136 74 136 92" fill="#6366f1"/><circle cx="204" cy="48" r="14" fill="#10b981"/><path d="M184 92 C184 74 224 74 224 92" fill="#34d399"/><circle cx="160" cy="60" r="10" fill="#f59e0b"/><path d="M146 92 C146 80 174 80 174 92" fill="#fbbf24"/>`, 0.09)
    },
    {
      name: "health",
      keywords: ["health", "doctor", "hospital", "medicine", "headache", "fever", "injury", "symptom", "prescription", "recover", "sick", "tired", "allergic", "clinic", "vaccine", "sức khỏe", "bác sĩ", "bệnh viện", "thuốc", "đau đầu", "sốt", "chấn thương", "triệu chứng", "đơn thuốc", "hồi phục", "dị ứng"],
      caption: "Mô phỏng: Y tế, chăm sóc sức khỏe & phục hồi",
      build: () => svgFrame("#e11d48", `<g class="sim-pulse"><rect x="148" y="26" width="24" height="68" rx="6" fill="#e11d48"/><rect x="126" y="48" width="68" height="24" rx="6" fill="#e11d48"/></g>`, 0.09)
    },
    {
      name: "tech",
      keywords: ["phone", "laptop", "computer", "internet", "password", "charge", "download", "connection", "update", "privacy", "app", "software", "message", "email", "wifi", "screen", "camera", "điện thoại", "máy tính", "mật khẩu", "sạc pin", "tải xuống", "kết nối", "cập nhật", "quyền riêng tư", "tin nhắn"],
      caption: "Mô phỏng: Thiết bị số & kết nối Internet",
      build: () => svgFrame("#4f46e5", `<rect x="126" y="20" width="68" height="80" rx="12" fill="#1e293b" stroke="#6366f1" stroke-width="3"/><rect x="136" y="32" width="48" height="48" rx="4" fill="#38bdf8" fill-opacity="0.3"/><circle cx="160" cy="90" r="3.5" fill="#94a3b8"/>`)
    },
    {
      name: "money",
      keywords: ["money", "price", "cost", "pay", "bill", "salary", "refund", "discount", "receipt", "bank", "cash", "rent", "buy", "sell", "cheap", "expensive", "affordable", "shop", "store", "tiền", "giá", "hóa đơn", "lương", "hoàn tiền", "giảm giá", "thuê", "mua", "bán"],
      caption: "Mô phỏng: Tài chính, chi phí & thanh toán",
      build: () => svgFrame("#10b981", `<g class="sim-float"><rect x="86" y="32" width="148" height="56" rx="10" fill="#10b981"/><rect x="96" y="42" width="128" height="36" rx="6" fill="none" stroke="#ecfdf5" stroke-width="2" stroke-dasharray="4 3"/><text x="160" y="68" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="700">$</text></g>`)
    },
    {
      name: "food",
      keywords: ["food", "water", "hungry", "delicious", "menu", "order", "spicy", "portion", "breakfast", "lunch", "dinner", "beverage", "ingredient", "vegetarian", "recipe", "thirsty", "dessert", "cook", "eat", "drink", "coffee", "tea", "ăn", "uống", "nước", "đói", "ngon", "thực đơn", "cay", "khẩu phần", "bữa sáng", "nấu"],
      caption: "Mô phỏng: Ẩm thực, đồ ăn & thức uống",
      build: () => svgFrame("#f59e0b", `<path class="sim-steam" d="M140 46 Q134 34 142 24" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><path class="sim-steam-delay" d="M160 44 Q154 30 162 20" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><path d="M108 58 L212 58 C210 90 188 100 160 100 C132 100 110 90 108 58 Z" fill="#f59e0b"/><ellipse cx="160" cy="58" rx="52" ry="8" fill="#fef3c7"/>`)
    },
    {
      name: "travel",
      keywords: ["bus", "train", "flight", "ticket", "hotel", "airport", "luggage", "passport", "destination", "departure", "itinerary", "commute", "passenger", "sightseeing", "country", "landmark", "trip", "journey", "xe buýt", "vé", "khách sạn", "sân bay", "hành lý", "hộ chiếu", "điểm đến", "khởi hành", "du lịch", "chuyến đi"],
      caption: "Mô phỏng: Di chuyển, phương tiện & du lịch",
      build: () => svgFrame("#0ea5e9", `<circle cx="62" cy="82" r="8" fill="#6366f1"/><path d="M72 82 Q156 26 244 74" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="6 5"/><g class="sim-takeoff"><polygon points="154,48 192,34 172,60 166,52" fill="#0ea5e9"/></g><circle cx="254" cy="76" r="10" fill="#e11d48"/>`)
    },
    {
      name: "home",
      keywords: ["house", "home", "kitchen", "bedroom", "furniture", "landlord", "appliance", "renovate", "housework", "clean", "room", "apartment", "ngôi nhà", "nhà bếp", "phòng ngủ", "nội thất", "chủ nhà", "việc nhà", "dọn dẹp", "căn hộ"],
      caption: "Mô phỏng: Không gian nhà ở & tiện nghi",
      build: () => svgFrame("#f59e0b", `<polygon points="160,22 104,60 216,60" fill="#e11d48"/><rect x="118" y="60" width="84" height="40" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><rect x="148" y="72" width="24" height="28" rx="3" fill="#4f46e5"/>`)
    },
    {
      name: "weather",
      keywords: ["hot", "cold", "rain", "sunny", "storm", "forecast", "humid", "weather", "snow", "wind", "cloud", "nóng", "lạnh", "mưa", "nắng", "bão", "dự báo", "ẩm", "thời tiết", "gió"],
      caption: "Mô phỏng: Thời tiết & khí hậu",
      build: () => svgFrame("#0ea5e9", `<circle class="sim-pulse" cx="128" cy="46" r="18" fill="#fbbf24"/><g class="sim-float"><rect x="122" y="54" width="96" height="30" rx="15" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><circle cx="152" cy="54" r="16" fill="#ffffff"/><circle cx="180" cy="50" r="20" fill="#ffffff"/></g>`)
    },
    {
      name: "time",
      keywords: ["today", "tomorrow", "yesterday", "week", "month", "year", "late", "early", "half", "already", "schedule", "postpone", "punctual", "delay", "routine", "appointment", "hour", "minute", "hôm nay", "tuần", "muộn", "trễ", "sớm", "lịch trình", "hoãn", "đúng giờ", "thói quen", "cuộc hẹn", "thời gian"],
      caption: "Mô phỏng: Thời gian & lịch trình",
      build: () => svgFrame("#f59e0b", `<circle cx="160" cy="60" r="34" fill="#ffffff" stroke="#f59e0b" stroke-width="4"/><line x1="160" y1="60" x2="160" y2="38" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/><line class="sim-wave" x1="160" y1="60" x2="180" y2="60" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>`)
    },
    {
      name: "study",
      keywords: ["school", "homework", "exam", "study", "learn", "book", "teacher", "student", "read", "write", "university", "class", "lesson", "trường học", "bài tập", "kỳ thi", "học tập", "sách", "giáo viên", "đọc", "viết"],
      caption: "Mô phỏng: Học tập, thi cử & tri thức",
      build: () => svgFrame("#6366f1", `<g class="sim-float"><path d="M88 32 Q124 24 160 36 L160 92 Q124 80 88 88 Z" fill="#4f46e5"/><path d="M232 32 Q196 24 160 36 L160 92 Q196 80 232 88 Z" fill="#6366f1"/><line x1="160" y1="36" x2="160" y2="92" stroke="#ffffff" stroke-width="2.5"/></g>`)
    },
    {
      name: "leisure",
      keywords: ["music", "movie", "swim", "hobby", "relax", "unwind", "entertaining", "free", "invite", "party", "game", "sport", "exercise", "gym", "âm nhạc", "phim", "bơi", "sở thích", "thư giãn", "xả hơi", "giải trí", "thể thao"],
      caption: "Mô phỏng: Giải trí, âm nhạc & thư giãn",
      build: () => svgFrame("#ec4899", `<g class="sim-float"><circle cx="136" cy="78" r="12" fill="#ec4899"/><circle cx="184" cy="70" r="12" fill="#8b5cf6"/><line x1="146" y1="76" x2="146" y2="34" stroke="#ec4899" stroke-width="4"/><line x1="194" y1="68" x2="194" y2="26" stroke="#8b5cf6" stroke-width="4"/><line x1="144" y1="34" x2="196" y2="26" stroke="#6366f1" stroke-width="6" stroke-linecap="round"/></g>`)
    },
    {
      name: "problems",
      keywords: ["broken", "emergency", "complain", "lose", "repair", "fix", "problem", "misunderstanding", "danger", "warning", "accident", "mistake", "bị hỏng", "khẩn cấp", "phàn nàn", "làm mất", "sửa chữa", "sự cố", "hiểu lầm", "nguy hiểm", "lỗi"],
      caption: "Mô phỏng: Cảnh báo sự cố & xử lý vấn đề",
      build: () => svgFrame("#e11d48", `<g class="sim-pulse"><polygon points="160,24 202,94 118,94" fill="#f59e0b" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/><text x="160" y="82" text-anchor="middle" fill="#ffffff" font-size="26" font-weight="700">!</text></g>`)
    },
    {
      name: "nature",
      keywords: ["environment", "pollution", "wildlife", "pet", "nature", "animal", "plant", "flower", "forest", "ocean", "sea", "môi trường", "ô nhiễm", "hoang dã", "thú cưng", "thiên nhiên", "động vật", "hoa", "biển"],
      caption: "Mô phỏng: Thiên nhiên, hệ sinh thái & môi trường",
      build: () => svgFrame("#10b981", `<g class="sim-float"><path d="M160 92 C122 86 112 52 160 24 C208 52 198 86 160 92 Z" fill="#10b981"/><line x1="160" y1="34" x2="160" y2="96" stroke="#ecfdf5" stroke-width="3" stroke-linecap="round"/></g>`)
    },
    {
      name: "work",
      keywords: ["work", "job", "meeting", "colleague", "experience", "apply", "promotion", "project", "interview", "office", "career", "boss", "manager", "company", "công việc", "cuộc họp", "đồng nghiệp", "kinh nghiệm", "ứng tuyển", "thăng chức", "dự án", "văn phòng", "công ty"],
      caption: "Mô phỏng: Công sở, sự nghiệp & hợp tác",
      build: () => svgFrame("#4f46e5", `<rect x="112" y="38" width="96" height="58" rx="10" fill="#4f46e5"/><path d="M142 38 L142 26 L178 26 L178 38" fill="none" stroke="#4f46e5" stroke-width="4" stroke-linecap="round"/><rect x="150" y="58" width="20" height="12" rx="3" fill="#fbbf24"/>`)
    },
    {
      name: "thinking",
      keywords: ["think", "idea", "plan", "decide", "decision", "remember", "forget", "know", "understand", "realize", "believe", "imagine", "focus", "reason", "suy nghĩ", "ý tưởng", "kế hoạch", "quyết định", "nhớ", "quên", "hiểu", "nhận ra", "tin tưởng", "tập trung"],
      caption: "Mô phỏng tư duy: Ý tưởng sáng tỏ, suy nghĩ & quyết định",
      build: () => svgFrame("#8b5cf6", `<g class="sim-pulse"><circle cx="160" cy="50" r="24" fill="#fbbf24"/><rect x="148" y="76" width="24" height="14" rx="4" fill="#6366f1"/><line x1="160" y1="16" x2="160" y2="22" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><line x1="126" y1="50" x2="118" y2="50" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><line x1="194" y1="50" x2="202" y2="50" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/></g>`)
    },
    {
      name: "growth",
      keywords: ["grow", "increase", "improve", "develop", "progress", "rise", "succeed", "success", "achieve", "win", "goal", "target", "better", "tăng", "cải thiện", "phát triển", "tiến bộ", "thành công", "đạt được", "mục tiêu", "chiến thắng"],
      caption: "Mô phỏng phát triển: Đồ thị tăng trưởng & chinh phục mục tiêu",
      build: () => svgFrame("#10b981", `<rect x="74" y="70" width="28" height="24" rx="5" fill="#94a3b8"/><rect x="118" y="56" width="28" height="38" rx="5" fill="#6366f1"/><rect x="162" y="42" width="28" height="52" rx="5" fill="#0ea5e9"/><rect class="sim-pulse" x="206" y="24" width="28" height="70" rx="5" fill="#10b981"/>`)
    },
    {
      name: "decrease",
      keywords: ["decrease", "reduce", "drop", "fall", "cut", "less", "lower", "decline", "giảm", "cắt giảm", "rơi", "hạ xuống", "ít hơn"],
      caption: "Mô phỏng xu hướng: Giảm dần từ mức cao xuống thấp",
      build: () => svgFrame("#f59e0b", `<path d="M72 34 L144 54 L184 50 L236 84" fill="none" stroke="#e11d48" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polygon points="224,88 246,90 238,70" fill="#e11d48"/>`)
    },
    {
      name: "movement",
      keywords: ["go", "come", "walk", "run", "move", "jump", "climb", "drive", "arrive", "leave", "enter", "exit", "đi", "đến", "chạy", "di chuyển", "nhảy", "lái xe", "rời đi"],
      caption: "Mô phỏng vận động: Quỹ đạo chuyển động hướng tới phía trước",
      build: () => svgFrame("#0ea5e9", `<circle cx="96" cy="40" r="11" fill="#0ea5e9"/><path d="M96 54 L104 76 L124 88 M96 62 L76 74 M102 62 L124 58" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g class="sim-pulse"><line x1="152" y1="60" x2="228" y2="60" stroke="#10b981" stroke-width="6" stroke-linecap="round"/><polygon points="220,48 242,60 220,72" fill="#10b981"/></g>`)
    },
    {
      name: "exchange",
      keywords: ["give", "take", "get", "send", "receive", "share", "bring", "offer", "exchange", "trade", "đưa", "nhận", "gửi", "chia sẻ", "mang", "trao đổi"],
      caption: "Mô phỏng tương tác: Trao và nhận giữa hai phía",
      build: () => svgFrame("#6366f1", `<circle cx="80" cy="60" r="18" fill="#4f46e5"/><circle cx="240" cy="60" r="18" fill="#10b981"/><g class="sim-pulse"><path d="M108 46 L204 46" stroke="#4f46e5" stroke-width="4" stroke-linecap="round"/><polygon points="198,38 214,46 198,54" fill="#4f46e5"/><path d="M212 74 L116 74" stroke="#10b981" stroke-width="4" stroke-linecap="round"/><polygon points="122,66 106,74 122,82" fill="#10b981"/></g>`)
    },
    {
      name: "safety",
      keywords: ["safe", "safety", "protect", "rule", "law", "lock", "secure", "careful", "shield", "trust", "an toàn", "bảo vệ", "quy tắc", "luật", "khóa", "cẩn thận", "tin cậy"],
      caption: "Mô phỏng bảo vệ: Chiếc khiên an toàn & nguyên tắc",
      build: () => svgFrame("#10b981", `<g class="sim-pulse"><path d="M160 22 L204 38 L204 62 C204 82 184 94 160 100 C136 94 116 82 116 62 L116 38 Z" fill="#10b981"/><path d="M146 60 L156 70 L176 50" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>`)
    },
    {
      name: "create",
      keywords: ["make", "create", "build", "design", "draw", "paint", "prepare", "produce", "tạo ra", "xây dựng", "thiết kế", "vẽ", "chuẩn bị", "làm ra"],
      caption: "Mô phỏng sáng tạo: Lắp ghép và kiến tạo sản phẩm mới",
      build: () => svgFrame("#8b5cf6", `<g class="sim-float"><rect x="104" y="54" width="44" height="36" rx="6" fill="#4f46e5"/><rect x="156" y="54" width="44" height="36" rx="6" fill="#10b981"/><rect x="130" y="24" width="44" height="28" rx="6" fill="#f59e0b"/></g>`)
    },
    {
      name: "negative_emotion",
      keywords: ["sad", "angry", "worried", "afraid", "scared", "nervous", "stressed", "bored", "disappointed", "lonely", "upset", "buồn", "giận", "lo lắng", "sợ", "căng thẳng", "chán", "thất vọng", "cô đơn"],
      caption: "Mô phỏng cảm xúc: Tâm trạng lo âu, buồn hoặc căng thẳng",
      build: () => svgFrame("#6366f1", `<g class="sim-pulse"><circle cx="160" cy="60" r="32" fill="#94a3b8"/><circle cx="148" cy="52" r="4" fill="#1e293b"/><circle cx="172" cy="52" r="4" fill="#1e293b"/><path d="M146 76 Q160 66 174 76" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/></g>`)
    },
    {
      name: "emotion",
      keywords: ["happy", "excited", "proud", "kind", "funny", "shy", "friendly", "honest", "confident", "generous", "stubborn", "love", "like", "enjoy", "smile", "vui", "hào hứng", "tự hào", "tốt bụng", "vui tính", "nhút nhát", "thân thiện", "trung thực", "tự tin", "hào phóng", "yêu thích"],
      caption: "Mô phỏng: Cảm xúc tích cực & nét tính cách",
      build: () => svgFrame("#f59e0b", `<g class="sim-pulse"><circle cx="160" cy="60" r="32" fill="#fbbf24"/><circle cx="148" cy="52" r="4" fill="#78350f"/><circle cx="172" cy="52" r="4" fill="#78350f"/><path d="M144 68 Q160 82 176 68" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/></g>`)
    },
    {
      name: "talk",
      keywords: ["say", "tell", "ask", "explain", "opinion", "suggest", "agree", "disagree", "argue", "persuade", "conversation", "speak", "talk", "answer", "call", "discuss", "nói", "kể", "hỏi", "giải thích", "ý kiến", "đề nghị", "đồng ý", "cãi nhau", "thuyết phục", "thảo luận", "trả lời"],
      caption: "Mô phỏng: Trao đổi ý kiến & hội thoại",
      build: () => svgFrame("#0ea5e9", `<g class="sim-float"><rect x="64" y="24" width="110" height="32" rx="14" fill="#4f46e5"/><circle cx="96" cy="40" r="3.5" fill="#fff"/><circle cx="119" cy="40" r="3.5" fill="#fff"/><circle cx="142" cy="40" r="3.5" fill="#fff"/></g><g class="sim-float-delay"><rect x="146" y="64" width="110" height="32" rx="14" fill="#10b981"/><line x1="168" y1="80" x2="234" y2="80" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`)
    },
    {
      name: "help",
      keywords: ["help", "support", "care", "assist", "save", "guide", "encourage", "giúp đỡ", "hỗ trợ", "chăm sóc", "động viên", "hướng dẫn"],
      caption: "Mô phỏng: Sự hỗ trợ, giúp đỡ và đồng hành",
      build: () => svgFrame("#10b981", `<circle cx="112" cy="48" r="14" fill="#4f46e5"/><circle cx="208" cy="48" r="14" fill="#10b981"/><g class="sim-pulse"><path d="M128 66 Q160 88 192 66" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/><path d="M160 40 C154 32 142 36 147 46 L160 58 L173 46 C178 36 166 32 160 40 Z" fill="#e11d48"/></g>`)
    },
    {
      name: "compare",
      keywords: ["same", "different", "similar", "compare", "choice", "choose", "prefer", "balance", "fair", "equal", "giống", "khác", "so sánh", "lựa chọn", "cân bằng", "công bằng"],
      caption: "Mô phỏng so sánh: Cán cân đối chiếu và lựa chọn",
      build: () => svgFrame("#6366f1", `<line x1="160" y1="28" x2="160" y2="92" stroke="#64748b" stroke-width="4" stroke-linecap="round"/><rect x="132" y="90" width="56" height="8" rx="4" fill="#475569"/><g class="sim-float"><line x1="92" y1="42" x2="228" y2="42" stroke="#4f46e5" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="64" r="14" fill="#0ea5e9"/><circle cx="222" cy="64" r="14" fill="#10b981"/></g>`)
    },
    {
      name: "size_quality",
      keywords: ["big", "large", "small", "tiny", "huge", "fast", "slow", "strong", "weak", "heavy", "light", "new", "old", "important", "easy", "difficult", "hard", "lớn", "nhỏ", "nhanh", "chậm", "mạnh", "yếu", "nặng", "nhẹ", "quan trọng", "dễ", "khó"],
      caption: "Mô phỏng tính chất: So sánh kích thước, tốc độ & cường độ",
      build: () => svgFrame("#f59e0b", `<circle cx="104" cy="64" r="14" fill="#94a3b8"/><g class="sim-pulse"><circle cx="204" cy="58" r="28" fill="#f59e0b"/></g><line x1="128" y1="62" x2="164" y2="62" stroke="#64748b" stroke-width="3" stroke-dasharray="5 4"/>`)
    }
  ];

  // === 5. POS-AWARE FALLBACK (Covers every Cambridge part of speech cleanly) ===
  function buildPosSimulation(card, hideWord) {
    const pos = String((card && card.pos) || "noun").toLowerCase();
    const topicText = escapeHtml((card && (card.topicLabel || card.topic)) || "Từ vựng");
    const posLabel = escapeHtml(((card && card.pos) || "noun") + (card && card.grammar ? " " + card.grammar : ""));
    const centerText = hideWord ? "? ? ?" : escapeHtml((card && card.word) || "Word");

    if (pos.includes("phrasal")) {
      return {
        caption: "Mô phỏng cụm động từ: Động từ gốc + Tiểu từ chuyển nghĩa",
        svg: svgFrame(
          "#6366f1",
          `<rect x="34" y="40" width="84" height="40" rx="12" fill="#4f46e5"/><text x="76" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Verb</text><text x="132" y="66" text-anchor="middle" fill="#6366f1" font-size="18" font-weight="700">+</text><rect x="146" y="40" width="66" height="40" rx="12" fill="#f59e0b"/><text x="179" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Part.</text><text x="224" y="66" text-anchor="middle" fill="#10b981" font-size="16" font-weight="700">➔</text><g class="sim-pulse"><circle cx="262" cy="60" r="22" fill="#10b981"/><text x="262" y="65" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Nghĩa</text></g>`,
          0.09
        )
      };
    }

    if (pos.includes("verb") || pos === "v") {
      return {
        caption: "Mô phỏng động từ: Luồng hành động Chủ ngữ ➔ Hành động ➔ Đối tượng",
        svg: svgFrame(
          "#4f46e5",
          `<circle cx="58" cy="60" r="20" fill="#6366f1"/><text x="58" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text><path d="M84 60 L226 60" stroke="#4f46e5" stroke-width="3" stroke-dasharray="6 4"/><polygon points="222,53 236,60 222,67" fill="#4f46e5"/><g class="sim-pulse"><rect x="106" y="38" width="108" height="44" rx="14" fill="#4f46e5"/><text x="160" y="64" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${centerText.slice(0, 14)}</text></g><circle cx="262" cy="60" r="20" fill="#10b981"/><text x="262" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">O</text>`,
          0.09
        )
      };
    }

    if (pos.includes("adj")) {
      return {
        caption: "Mô phỏng tính từ: Thang đo đặc tính & mức độ miêu tả",
        svg: svgFrame(
          "#f59e0b",
          `<rect x="52" y="72" width="216" height="12" rx="6" fill="#cbd5e1"/><rect x="52" y="72" width="152" height="12" rx="6" fill="#f59e0b"/><circle class="sim-pulse" cx="204" cy="78" r="10" fill="#d97706" stroke="#ffffff" stroke-width="3"/><g class="sim-float"><rect x="98" y="24" width="124" height="32" rx="16" fill="#f59e0b"/><text x="160" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">${centerText.slice(0, 15)}</text></g>`
        )
      };
    }

    if (pos.includes("adv")) {
      return {
        caption: "Mô phỏng trạng từ: Bổ nghĩa cách thức, mức độ hoặc thời gian cho hành động",
        svg: svgFrame(
          "#8b5cf6",
          `<rect x="44" y="42" width="84" height="36" rx="12" fill="#4f46e5"/><text x="86" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Hành động</text><path d="M134 60 L166 60" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="5 3"/><g class="sim-pulse"><rect x="170" y="38" width="106" height="44" rx="22" fill="#8b5cf6"/><text x="223" y="64" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${centerText.slice(0, 13)}</text></g>`
        )
      };
    }

    if (pos.includes("prep")) {
      return {
        caption: "Mô phỏng giới từ: Mối quan hệ vị trí hoặc thời gian giữa hai đối tượng",
        svg: svgFrame(
          "#0ea5e9",
          `<rect x="52" y="40" width="54" height="40" rx="10" fill="#6366f1"/><g class="sim-float"><circle cx="160" cy="48" r="16" fill="#0ea5e9"/></g><path d="M112 60 Q160 88 208 60" fill="none" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="5 4"/><rect x="214" y="40" width="54" height="40" rx="10" fill="#10b981"/>`
        )
      };
    }

    if (pos.includes("conj")) {
      return {
        caption: "Mô phỏng liên từ: Nối hai mệnh đề theo quan hệ logic",
        svg: svgFrame(
          "#10b981",
          `<rect x="42" y="40" width="76" height="40" rx="10" fill="#4f46e5"/><text x="80" y="64" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Ý 1</text><g class="sim-pulse"><circle cx="160" cy="60" r="20" fill="#10b981"/><text x="160" y="65" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">⇄</text></g><rect x="202" y="40" width="76" height="40" rx="10" fill="#0ea5e9"/><text x="240" y="64" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Ý 2</text>`
        )
      };
    }

    if (pos.includes("excl")) {
      return {
        caption: "Mô phỏng thán từ: Biểu cảm cảm xúc trực tiếp trong giao tiếp",
        svg: svgFrame(
          "#ec4899",
          `<g class="sim-pulse"><rect x="92" y="28" width="136" height="54" rx="20" fill="#ec4899"/><polygon points="132,80 148,80 124,96" fill="#ec4899"/><text x="160" y="62" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="700">! ! !</text></g>`
        )
      };
    }

    return {
      caption: hideWord ? "Mô phỏng ngữ cảnh: Chủ đề & từ loại" : "Mô phỏng liên kết chủ đề & từ loại",
      svg: svgFrame(
        "#6366f1",
        `<line x1="160" y1="60" x2="72" y2="34" stroke="#818cf8" stroke-width="2" stroke-dasharray="4 3"/><line x1="160" y1="60" x2="248" y2="34" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3"/><rect x="20" y="20" width="104" height="24" rx="12" fill="#e0e7ff"/><text x="72" y="36" text-anchor="middle" fill="#4338ca" font-size="10" font-weight="700">${topicText.slice(0, 16)}</text><rect x="196" y="20" width="104" height="24" rx="12" fill="#d1fae5"/><text x="248" y="36" text-anchor="middle" fill="#047857" font-size="10" font-weight="700">${posLabel.slice(0, 16)}</text><g class="sim-pulse"><rect x="96" y="52" width="128" height="36" rx="18" fill="#4f46e5"/><text x="160" y="74" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">${centerText.slice(0, 16)}</text></g>`,
        0.08
      )
    };
  }

  function autoGenerate(card, hideWord) {
    const key = String((card && card.word) || "").trim().toLowerCase();
    // 1. Check exact bespoke scene first (fixes preview for "get up", "turn on", "look for"!)
    if (key && SCENES[key]) {
      return SCENES[key];
    }

    // 2. Specialized generators (color, frequency, spatial, linking)
    const special = trySpecialGenerators(card);
    if (special) return special;

    // 3. Semantic archetypes matched strictly against word + meaning + definitionEn
    const haystack = [card && card.word, card && card.meaning, card && card.definitionEn].filter(Boolean).join(" ");
    for (let i = 0; i < SEMANTIC_ARCHETYPES.length; i++) {
      const arch = SEMANTIC_ARCHETYPES[i];
      if (matchAny(haystack, arch.keywords)) {
        return { caption: arch.caption, svg: arch.build() };
      }
    }

    // 4. Particle-aware phrasal verb directional generator
    const phrasal = tryPhrasalGenerator(card);
    if (phrasal) return phrasal;

    // 5. POS-aware fallback
    return buildPosSimulation(card || {}, hideWord);
  }

  // Làm sạch SVG nhập từ ngoài bằng danh sách thẻ cho phép
  const ALLOWED_TAGS = new Set(
    "svg g defs title desc rect circle ellipse line polyline polygon path text tspan lineargradient radialgradient stop clippath mask pattern marker use animate animatetransform".split(" ")
  );

  function extractRawSvg(card) {
    if (!card || typeof card !== "object") return { svg: "", caption: "" };
    if (typeof card.visualSvg === "string" && card.visualSvg.trim()) {
      return { svg: card.visualSvg, caption: card.visualCaption || "" };
    }
    if (typeof card.visual === "string" && card.visual.trim().startsWith("<svg")) {
      return { svg: card.visual, caption: card.visualCaption || "" };
    }
    if (card.visual && typeof card.visual === "object") {
      return {
        svg: typeof card.visual.svg === "string" ? card.visual.svg : "",
        caption: card.visual.caption || card.visualCaption || ""
      };
    }
    if (typeof card.svg === "string" && card.svg.trim()) {
      return { svg: card.svg, caption: card.visualCaption || "" };
    }
    return { svg: "", caption: card.visualCaption || "" };
  }

  function sanitizeSvg(rawSvg) {
    let str = String(rawSvg || "").trim().replace(/^<\?xml[\s\S]*?\?>\s*/i, "");
    if (!/^<svg[\s>]/i.test(str)) return "";
    if (!/^<svg[^>]*\sxmlns=/i.test(str)) {
      str = str.replace(/^<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    try {
      const doc = new DOMParser().parseFromString(str, "image/svg+xml");
      if (doc.getElementsByTagName("parsererror").length) return "";
      const root = doc.documentElement;
      if (!root || root.localName.toLowerCase() !== "svg") return "";

      Array.from(root.getElementsByTagName("*")).forEach((el) => {
        if (!ALLOWED_TAGS.has(el.localName.toLowerCase())) el.remove();
      });

      [root, ...root.getElementsByTagName("*")].forEach((el) => {
        Array.from(el.attributes).forEach((at) => {
          const name = at.name.toLowerCase();
          const value = at.value.replace(/\s/g, "").toLowerCase();
          const badLink = /(^|:)href$/.test(name) && !value.startsWith("#");
          const badUrl = /url\((?!['"]?#)/.test(value);
          const badAnim = name === "attributename" && /href|^on/.test(value);
          if (name.startsWith("on") || badLink || badUrl || badAnim) el.removeAttribute(at.name);
        });

        // Hoạt ảnh CSS ghi đè thuộc tính transform -> tách ra nhóm bọc ngoài để hình không bị lệch
        if (el !== root && el.hasAttribute("transform") && /\bsim-/.test(el.getAttribute("class") || "")) {
          const wrap = doc.createElementNS(root.namespaceURI, "g");
          wrap.setAttribute("transform", el.getAttribute("transform"));
          el.removeAttribute("transform");
          el.replaceWith(wrap);
          wrap.appendChild(el);
        }
      });

      if (!root.getAttribute("viewBox")) root.setAttribute("viewBox", "0 0 320 120");
      root.setAttribute("preserveAspectRatio", "xMidYMid meet");
      root.setAttribute("class", "w-full h-full");
      return new XMLSerializer().serializeToString(root);
    } catch (e) {
      return "";
    }
  }

  // Chế độ Nhập từ: che chữ trong hình nếu làm lộ đáp án
  function maskAnswer(svg, word) {
    const key = String(word || "").trim();
    if (!key) return svg;
    const parts = key.split(/\s+/).filter((p) => p.length >= 3);
    return svg.replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/g, (all, open, body, close) => {
      const plain = body.replace(/<[^>]*>/g, "");
      if (hasWord(plain, key)) return open + "???" + close;
      for (let i = 0; i < parts.length; i++) {
        if (hasWord(plain, parts[i])) return open + "???" + close;
      }
      return all;
    });
  }

  function pickVisual(card, hideWord) {
    const extracted = extractRawSvg(card);
    if (extracted.svg) {
      const svg = sanitizeSvg(extracted.svg);
      if (svg) {
        return {
          caption: extracted.caption || "Mô phỏng trực quan cho từ vựng",
          svg
        };
      }
    }
    return autoGenerate(card || {}, hideWord);
  }

  function render(card, options) {
    const hideWord = !!(options && options.hideWord);
    const out = pickVisual(card, hideWord);
    return hideWord ? { caption: out.caption, svg: maskAnswer(out.svg, card && card.word) } : out;
  }

  return { render, autoGenerate, sanitizeSvg };
})();
