# CoreEnglish Studio (v2.0 — Modular, Unified & Offline-Ready)

Bộ phần mềm học ngoại ngữ đa phân hệ được kiến trúc chuyên nghiệp theo chuẩn **Modular Offline-First**: mở trực tiếp `index.html` trên trình duyệt (Windows, macOS, Linux, Android) chạy mượt cả khi online lẫn offline 100%, không cần server hay bước build.

## Kiến trúc tổng thể

```text
CoreEnglish/
├── index.html                  # Hub trung tâm 2 không gian (Tiếng Anh | Tiếng Trung)
├── shared/                     # 1 Design System duy nhất + Core Runtime dùng chung
│   ├── css/                    # tokens.css, base.css, shell.css, tactile-shell.css, tactile-utils.css
│   └── js/                     # theme.js (đồng bộ Light/Dark không reload), speech.js, icons.js, svg-guard.js
│
├── en/                         # KHÔNG GIAN TIẾNG ANH (Độc lập 100%, không trộn chữ Hán)
│   ├── core-words.html         # 1. Từ lõi (33 từ lõi, 42 khung câu, 32 tình huống giao tiếp)
│   ├── word-roots.html         # 2. Gốc từ (10 họ gốc Latin/Hy Lạp, tiền-hậu tố, X-Ray, Xưởng từ, SRS)
│   ├── tenses.html             # 3. 12 Thì & Xưởng ghép câu, 5 khuôn câu, sổ tay lỗi sai
│   ├── flashcards.html         # 4. Flashcard 3D 255 từ A1–B2, mô phỏng SVG, luyện gõ LCS, danh sách phân trang
│   ├── css/                    # Style đặc thù từng module
│   ├── js/                     # Logic tách riêng theo từng module
│   └── data/                   # Dữ liệu chia shard nhỏ (15–75 KB/file) — giảm 80–95% token khi chỉnh sửa!
│       ├── core-words/         # prepositions-1.js, prepositions-2.js, verbs.js, sentence-frames.js, roleplay-1.js, roleplay-2.js
│       ├── word-roots/         # morphemes.js, roots.js, syntax.js
│       ├── tenses/             # present.js, past.js, future.js, tools.js, extras.js
│       └── flashcards/         # meta.js, group-life.js, group-lifestyle.js, group-world.js, group-core.js
│
├── zh/                         # KHÔNG GIAN TIẾNG TRUNG (Tách biệt hoàn toàn, chạy lẻ vẫn độc lập!)
│   ├── index.html              # HánNgữ Studio: Bộ thủ, Chiết tự, Tập viết Mễ tự cách, Xếp câu, Pinyin, SRS
│   ├── js/app.js               # Logic độc lập (namespace localStorage `ce_zh_*`)
│   └── data/                   # radicals.js, vocab.js, grammar.js
│
├── docs/                       # Tài liệu & Prompt AI chuẩn tạo dữ liệu
│   ├── PROMPTS_VOCAB.md        # Prompt tạo bộ từ vựng Flashcard chuẩn Cambridge v5.0
│   ├── AI_PROMPT_TAO_DU_LIEU.md
│   ├── CHANGELOG-tu-loi.md
│   └── README-goc-tu.md
│
└── archive/datasets/           # Kho file JSON thô tham khảo (có thể Import vào module Gốc từ)
```

## Điểm nổi bật của kiến trúc v2.0

1. **Hợp nhất 5 hệ thống CSS cũ → 1 Design System duy nhất (`shared/css/`):**
   - Dùng chung 1 bảng biến màu Sáng/Tối (`tokens.css`) và chuyển động mượt (`base.css`).
   - Cho phép tải Google Fonts (`Be Vietnam Pro`, `Bricolage Grotesque`, `JetBrains Mono`, `Noto Sans SC`) khi online kèm font hệ thống dự phòng sắc nét khi offline; loại bỏ hoàn toàn `cdn.tailwindcss.com` và `@phosphor-icons/web`.
   - Đổi **Sáng / Tối** trên Hub đồng bộ tức thì tới mọi phân hệ qua `postMessage` mà **không phải tải lại iframe**.
2. **Tách dữ liệu dạng Shard tối ưu token:**
   - Thay vì sửa file 5.500–7.083 dòng (~70K token), mỗi nhóm chủ đề / thì / bài học nằm trong một file `.js` nhỏ gọn trong `en/data/*` và `zh/data/*`.
   - Mở trực tiếp `file://` không bị lỗi CORS.
3. **Tách cứng Tiếng Anh (`en/`) và Tiếng Trung (`zh/`):**
   - Module Gốc từ Tiếng Anh sạch hoàn toàn chữ Hán; module Tiếng Trung có kho dữ liệu, bộ phát âm `zh-CN` và kho lưu tiến độ `ce_zh_*` độc lập (có thể mở riêng `zh/index.html` trực tiếp).
4. **Bảo toàn tiến độ học cũ:** Tự động đọc và tương thích ngược với các khóa `localStorage` cũ (`nativecore_*`, `linguamorph_*`, `tc_*`, `lexiflip_*`, `zh_*`).

## PWA (GitHub Pages: https://darkingvnx.github.io/CoreEnglish/)

- `manifest.json` + `icons/` — cài đặt app (standalone), màu `#2f45d8` / nền `#f3f5fb`.
- `sw.js` — Service Worker **Network-First**: online luôn lấy bản mới & cập nhật cache; offline tự lấy từ cache (pre-cache toàn bộ hub + 5 phân hệ).
- Khi thêm file mới: bổ sung vào `PRECACHE_URLS` trong `sw.js`; khi deploy thay đổi lớn: tăng `CACHE_NAME` (vd. `core-english-v2`) để dọn cache cũ.
- Mở trực tiếp qua `file://` vẫn chạy như cũ (SW chỉ hoạt động trên `http(s)`).
