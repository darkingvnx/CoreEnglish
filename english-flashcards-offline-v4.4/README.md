# LexiFlip Cambridge (v5.0 — 255 từ A1–B2 · 24 chủ đề · 100% Offline)

Ứng dụng học từ vựng tiếng Anh **100% Offline** (thuần HTML, CSS offline `tailwind-offline.css` + `custom.css`, Vanilla JS — không dùng CDN ngoài, không cần server), mở trực tiếp `index.html` trên Windows, macOS, Linux hoặc Android.

## Điểm nâng cấp ở bản v5.0

1. **Tích hợp trọn bộ 255 từ vựng chuẩn Cambridge (CEFR A1–B2) vào `js/vocab-data.js`:**
   - Gộp đầy đủ **232 từ** từ `tu_vung_giao_tiep_gop_dot1-4_visual.json`, **32 từ** mặc định cũ và **5 từ** từ `sample-shopping-vocab.json`.
   - Tự động khử **14 từ trùng lặp** (giữ định nghĩa & ví dụ Cambridge phong phú nhất), bổ sung **19 mô phỏng SVG mới** cho các từ cũ chưa có hình → **255 từ duy nhất thuộc 24 chủ đề**, **100% có hình SVG hợp lệ XML** và không lộ đáp án khi luyện gõ.
   - Phân bổ trình độ: **A1 (105 từ)** · **A2 (65 từ)** · **B1 (57 từ)** · **B2 (28 từ)**.

2. **Bộ lọc thông minh, Tìm kiếm & Danh sách từ phân trang:**
   - Thanh **Tìm kiếm tức thì** (từ tiếng Anh, nghĩa tiếng Việt có/không dấu, IPA, collocations).
   - **24 chủ đề gom thành 4 nhóm học tập** qua danh sách thả xuống + bảng chọn nhanh đóng/mở.
   - Bộ lọc kết hợp theo **Trình độ CEFR (`A1`–`B2`)** và **Trạng thái (`Chưa học`, `Ôn lại`, `Đã thuộc`)**.
   - Chế độ **Danh sách từ phân trang (20 từ/trang)** cho phép tra cứu, nghe phát âm và nhảy thẳng tới thẻ Flashcard bất kỳ.

3. **Nâng cấp Bộ máy Mô phỏng Trực quan (`js/visualizer.js` v5.0):**
   - Khắc phục lỗi xem trước Tab Tạo từ mới bỏ qua các cảnh có sẵn (`get up`, `turn on`, `look for`...).
   - Bổ sung **Phrasal Verb Particle Engine** tự động vẽ mô phỏng hướng chuyển động cho cụm động từ theo tiểu từ (`up`, `down`, `in`, `out`, `on`, `off`, `back`, `away`, `over`, `through`).
   - Mở rộng lên **28 nhóm ngữ nghĩa** (gồm cả động từ hành động & khái niệm trừu tượng) và fallback đầy đủ mọi từ loại (`noun`, `verb`, `phrasal verb`, `adjective`, `adverb`, `preposition`, `conjunction`, `exclamation`).
   - Hỗ trợ nhận diện cả trường `visualSvg`, `visual`, `svg` khi nhập JSON từ ngoài và đảm bảo vừa khung trên cả desktop lẫn mobile.

4. **Nâng cấp Trạng thái, Âm thanh & Chế độ luyện tập:**
   - **`js/storage.js`:** Tự động di chuyển tiến độ cũ từ v4.x (`VOCAB_LEGACY_ID_MAP`) tránh xung đột ID, bảo toàn ràng buộc loại trừ giữa *Đã thuộc* và *Cần ôn lại*, đồng bộ Dark/Light mode với CoreEnglish.
   - **`js/speech.js`:** Xếp hạng giọng UK/US chất lượng cao, xử lý chờ danh sách voice (`voiceschanged`), chống lỗi nuốt âm sau `cancel()` trên Chrome/Android.
   - **Luyện gõ (Typing Test):** So sánh ký tự bằng thuật toán **LCS** (không làm lệch cả từ khi gõ thiếu 1 chữ ở giữa), hiển thị rõ dấu cách `␣` cho cụm động từ, mở rộng danh sách chính tả UK/US tương đương.
   - **Thẻ 3D & Mobile:** Hỗ trợ phím tắt (`Space`, `←`, `→`, `S`, `1`, `2`, `Enter`), chống giật mặt sau khi chuyển thẻ và hỗ trợ **vuốt trái/phải** trên màn hình cảm ứng.

## Cách sử dụng Offline
1. Mở trực tiếp `english-flashcards-offline-v4.4/index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Safari, Firefox), hoặc mở qua hub chính `CoreEnglish/index.html` → tab **Từ vựng**.
2. Để thêm từ mới hàng loạt bằng AI, mở **Tạo từ & JSON → Tab 3 (Prompt AI)** hoặc xem hướng dẫn trong [PROMPTS_ADD_VOCAB.md](./PROMPTS_ADD_VOCAB.md).
