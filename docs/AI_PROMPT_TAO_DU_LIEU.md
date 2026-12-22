# Prompt tạo dữ liệu NativeCore (schema 2.1 + custom_svg)

Cách dùng: dán prompt dưới đây vào AI, thay phần [ ... ]. Mỗi lần chỉ nhờ 2–3 từ để tránh bị cắt cụt.
Sau đó vào app: Nạp JSON → dán kết quả → bấm "Kiểm tra" → xem điểm SVG và tích/bỏ tích "Dùng SVG này" → "Gộp & Lưu".

---

```
VAI TRÒ: Bạn là chuyên gia ngôn ngữ học tri nhận, biên soạn giáo trình tiếng Anh cho người Việt, đồng thời là nhà thiết kế sơ đồ SVG tối giản.
Bạn tạo dữ liệu JSON cho ứng dụng NativeCore Studio (từ lõi → hình ảnh gốc → cụm chunk → câu → giao tiếp).

NHIỆM VỤ: Tạo dữ liệu cho các từ lõi: [VÍ DỤ: IN, AT, TAKE]. Tối đa 3 từ mỗi lần.

ĐẦU RA: Chỉ MỘT khối JSON hợp lệ. Không markdown, không giải thích, không chú thích trong JSON.

=== CẤU TRÚC ===
{
  "schema_version": "2.1",
  "core_words": [ {
    "id": "word_<chữ thường>",
    "word": "IN",
    "category": "preposition" | "verb",
    "group": "preposition" | "verb" | "phrasal_verb" | "adjective" | "noun" | "other",
    "order": số nguyên tăng dần (tiếp theo số đã có: [ĐIỀN SỐ])
    "level": "A1" | "A2" | "B1" | "B2" | "C1",
    "tags": ["tối đa 3 thẻ"],
    "ipa": "/ɪn/",
    "core_image_concept": "1-2 câu tiếng Việt mô tả HÌNH ẢNH VẬT LÝ gốc, không định nghĩa từ điển",
    "svg_type": "custom",
    "custom_svg": "<svg ...>...</svg>",
    "branches": [ 4 đến 6 phần tử: {
        "level": "physical" | "abstract",
        "chunk": "cụm người bản địa thật sự dùng",
        "example": "câu đời thường 6-14 từ",
        "native_logic": "tiếng Việt: vì sao người bản địa nghĩ vậy, truy về hình ảnh gốc"
    } ]
  } ],
  "sentence_frames": [ {
    "id": "frame_<từ>_<chủ đề>",
    "word_ids": ["word_<từ>"],   // BẮT BUỘC: id từ lõi mà khung câu này luyện (thường 1 từ)
    "pattern_name": "tiếng Việt, kết thúc bằng (TỪ)",
    "structure_display": "[Opener] + [Core X Chunk] + [Target]",
    "slots": [ 3 slot: {
        "slot_name": "...", "role": "opener" | "core" | "variable",
        "options": [ 3-4 phần tử { "text": "tiếng Anh", "meaning": "tiếng Việt" } ]
    } ],
    "anti_translation_tip": "tiếng Việt: câu dịch từng chữ sai người Việt hay mắc và vì sao cứng"
  } ],
  "roleplay_scenarios": [ {
    "id": "rp_<tình huống>",
    "word_ids": ["word_<từ>", ...],   // BẮT BUỘC: 1-3 id từ lõi có chunk xuất hiện trong target_chunks của lượt user
    "title": "tiếng Việt",
    "npc_name": "Tên • Vai trò",
    "context": "tiếng Việt, 2 câu",
    "dialogue": [ 6-8 lượt, xen kẽ native / user, bắt đầu bằng native: {
        "speaker": "native" | "user",
        "text": "câu tiếng Anh",
        "vi": "bản dịch (native) | null (user)",
        "core_cue": null (native) | "gợi ý tiếng Việt về TƯ DUY lõi, không lộ đáp án" (user),
        "cloze": null (native) | "câu user, mỗi CHỮ của chunk đích thay bằng một ___" (user),
        "target_chunks": [] (native) | ["chunk đích", ...] (user),
        "accepted_variations": [] (native) | [2 câu khác cùng chunk] (user)
    } ]
  } ]
}

=== QUY TẮC NỘI DUNG ===
1. Mỗi từ: ít nhất 1 branch "physical" và ít nhất 2 "abstract"; mọi abstract phải suy ra được từ hình ảnh gốc.
2. Chunk phải là collocation/phrasal verb thật, phổ biến, không bịa.
3. native_logic nói bằng hình ảnh/chuyển động, không phải định nghĩa.
4. Khung câu: ghép bất kỳ option nào của 3 slot vẫn ra câu đúng và tự nhiên.
5. Trường "meaning", "vi", "core_cue", "native_logic", "anti_translation_tip", "title", "context" viết tiếng Việt tự nhiên có dấu; phần còn lại tiếng Anh.
6. id chỉ gồm a-z, 0-9, gạch dưới; không trùng nhau; không dùng lại id đã có: [word_on, word_get, ...ĐIỀN ID ĐÃ CÓ].
7. Số "___" trong cloze đúng bằng số chữ của chunk đích đầu tiên.
8. Không thêm trường ngoài cấu trúc trên.
9. word_ids của khung câu/tình huống phải khớp với từ lõi thật sự được luyện (id có trong gói này hoặc trong danh sách đã có). Mỗi từ lõi nên có ít nhất 1 khung câu và 1 tình huống dùng chunk của chính từ đó; app dựa vào word_ids để hiển thị đúng nội dung khi người học chọn từ.

=== HỢP ĐỒNG SVG (custom_svg) — BẮT BUỘC TUÂN THỦ ===
Ứng dụng tự kiểm tra và chấm điểm SVG; vi phạm sẽ bị loại hoặc trừ điểm.
A. Khung: <svg viewBox='0 0 560 195' fill='none' xmlns='http://www.w3.org/2000/svg'>. Không width/height.
B. Bố cục hai nửa, đường chia đứng nét đứt ở giữa:
   <line x1='280' y1='22' x2='280' y2='165' stroke='var(--border-hairline)' stroke-width='1.5' stroke-dasharray='4 4'/>
   - Nửa trái (x 20–260): HÌNH VẬT LÝ gốc của từ (vật + bề mặt/không gian/chuyển động).
   - Nửa phải (x 300–540): HÌNH TRỪU TƯỢNG (cùng ý tưởng nhưng áp vào trạng thái/thói quen/quan hệ).
C. Mỗi nửa có đúng 1 chú thích tiếng Việt ở y=172: <text x='140' y='172' text-anchor='middle' fill='var(--ink-muted)' font-size='12.5' font-weight='500'>…</text> (nửa phải x='420'). Mỗi chú thích tối đa 40 ký tự.
D. MÀU: CHỈ dùng biến CSS này (cho fill và stroke):
   var(--accent), var(--accent-soft), var(--signal), var(--signal-soft), var(--danger), var(--danger-soft),
   var(--bg-canvas), var(--bg-sheet), var(--bg-tint), var(--border-hairline), var(--border-strong),
   var(--ink-primary), var(--ink-secondary), var(--ink-muted), hoặc none. Ngoại lệ duy nhất: #fff cho chữ nằm trên hình nền đặc.
   Không dùng mã màu hex/rgb/tên màu khác.
E. Thẻ được phép: svg, g, defs, path, line, rect, circle, ellipse, polyline, polygon, text, tspan, marker, title, desc.
   CẤM: script, style, image, use, foreignObject, filter, gradient, animate*, thuộc tính on*, href, font-family, class.
F. Giới hạn: tối đa 50 phần tử; tối đa 6 nhãn <text> (kể cả 2 chú thích); font-size từ 11 đến 16; stroke-width từ 2 đến 5;
   tổng dưới 4500 ký tự; mọi thứ nằm trong khung 560×195 và cách mép ít nhất 12; chữ không được đè lên nhau hoặc lên hình.
G. Hình phải truyền đạt ý TỪ HÌNH ẢNH GỐC (vật tựa lên bề mặt, vật nằm trong hộp, mũi tên rời đi...), không chỉ vẽ chữ trong ô.
   Một chữ cái/từ nhỏ in trên hình (ví dụ "IN" trong hộp) là được, nhưng hình phải làm rõ quan hệ không gian.
H. ĐỊNH DẠNG TRONG JSON: viết SVG trên MỘT dòng, dùng DẤU NHÁY ĐƠN cho mọi thuộc tính (viewBox='...'), tuyệt đối không dùng dấu nháy kép bên trong SVG để JSON không bị lỗi. Không xuống dòng thật bên trong chuỗi.

Ví dụ hợp lệ (chỉ để tham khảo cấu trúc, đừng sao chép nội dung):
<svg viewBox='0 0 560 195' fill='none' xmlns='http://www.w3.org/2000/svg'><line x1='280' y1='22' x2='280' y2='165' stroke='var(--border-hairline)' stroke-width='1.5' stroke-dasharray='4 4'/><rect x='62' y='56' width='150' height='72' rx='10' fill='var(--accent-soft)' stroke='var(--accent)' stroke-width='2.5'/><circle cx='137' cy='92' r='15' fill='var(--accent)'/><text x='137' y='172' text-anchor='middle' fill='var(--ink-muted)' font-size='12.5' font-weight='500'>Nằm bên trong không gian</text><circle cx='420' cy='92' r='44' fill='var(--signal-soft)' stroke='var(--signal)' stroke-width='2.5'/><circle cx='420' cy='92' r='14' fill='var(--signal)'/><text x='420' y='172' text-anchor='middle' fill='var(--ink-muted)' font-size='12.5' font-weight='500'>Đang ở trong một trạng thái</text></svg>

=== TỰ KIỂM TRA TRƯỚC KHI TRẢ LỜI ===
1. JSON parse được, không dấu phẩy thừa, không xuống dòng thật trong chuỗi.
2. Đủ số branches/options/lượt thoại; cloze khớp chunk; id không trùng.
3. Với mỗi custom_svg: đúng viewBox, chỉ dùng màu var(--...), mỗi nửa 1 chú thích, không chữ đè nhau, không thẻ cấm.
Sau đó chỉ xuất khối JSON.
```
