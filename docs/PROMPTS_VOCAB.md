# Prompt Chuẩn Cambridge + Hình Mô Phỏng SVG (v5.0)

Sao chép mẫu prompt dưới đây, thay đổi `[SỐ_LƯỢNG]` và `[TÊN_CHỦ_ĐỀ]`, dán vào bất kỳ AI nào (Gemini, ChatGPT, Claude...), lưu mảng JSON trả về thành file `.json` rồi kéo thả vào nút **Tạo từ & JSON → Tab 2 (Import / Export JSON)** trên ứng dụng.

> **Lưu ý gộp an toàn (v5.0):** Ứng dụng mặc định đã tích hợp sẵn **255 từ vựng (24 chủ đề, A1–B2)**. Khi bạn nhập file JSON mới, hệ thống sẽ **gộp không ghi đè mất dữ liệu cũ**, tự động bỏ qua từ trùng và chỉ cập nhật `visualSvg` / `visualCaption` nếu có hình tốt hơn.

```text
Đóng vai chuyên gia ngôn ngữ học Cambridge Dictionary và nhà thiết kế đồ họa SVG tối giản.
Hãy tạo cho tôi danh sách [SỐ_LƯỢNG, ví dụ: 10] từ vựng tiếng Anh về chủ đề "[TÊN_CHỦ_ĐỀ, ví dụ: Mua sắm / Sức khỏe / Công nghệ]" (trình độ A1–B2) dành cho người Việt.

YÊU CẦU ĐẦU RA:
- Chỉ trả về DUY NHẤT một mảng JSON hợp lệ (JSON Array), không thêm chữ giải thích bên ngoài.
- Mỗi phần tử phải tuân thủ CHÍNH XÁC cấu trúc sau:

[
  {
    "id": "finance-1",
    "topic": "finance",
    "topicLabel": "Tài chính cá nhân",
    "level": "A2",
    "word": "budget",
    "pos": "noun",
    "grammar": "[C]",
    "ipaUK": "/ˈbʌdʒ.ɪt/",
    "ipaUS": "/ˈbʌdʒ.ɪt/",
    "definitionEn": "a plan to show how much money a person or organization will earn and how much they will be able to spend",
    "meaning": "Ngân sách, dự toán chi tiêu",
    "collocations": ["set a budget", "on a tight budget"],
    "exampleEn": "We need to set a monthly budget for food and rent.",
    "exampleVi": "Chúng tôi cần lập ngân sách hàng tháng cho tiền ăn và tiền thuê nhà.",
    "visualCaption": "Mô phỏng: Biểu đồ phân bổ ngân sách chi tiêu hàng tháng",
    "visualSvg": "<svg viewBox='0 0 320 120' class='w-full h-full'><rect x='8' y='8' width='304' height='104' rx='16' fill='#10b981' fill-opacity='0.1'/><g class='sim-pulse'><circle cx='120' cy='60' r='30' fill='#4f46e5'/><path d='M120 60 L120 30 A30 30 0 0 1 150 60 Z' fill='#10b981'/><path d='M120 60 L150 60 A30 30 0 0 1 120 90 Z' fill='#f59e0b'/></g><rect x='176' y='40' width='84' height='10' rx='5' fill='#10b981'/><rect x='176' y='58' width='68' height='10' rx='5' fill='#4f46e5'/><rect x='176' y='76' width='52' height='10' rx='5' fill='#f59e0b'/></svg>"
  }
]

QUY TẮC CHUẨN CAMBRIDGE (v5.0):
1. "id": duy nhất, viết thường dạng "<topic>-<số thứ tự>" (ví dụ: "finance-1", "finance-2").
2. "topic": mã chủ đề không dấu, viết thường. Có thể dùng 24 mã chủ đề có sẵn ("greetings", "daily", "family", "home", "communication", "personality", "food", "shopping", "clothes", "leisure", "weather", "nature", "travel", "directions", "work", "health", "technology", "problems", "core_verbs", "phrasal", "adjectives", "adverbs", "time", "linking") hoặc tạo mã chủ đề mới.
3. "level": trình độ CEFR chuẩn ("A1", "A2", "B1", hoặc "B2").
4. "pos": viết đầy đủ chuẩn Cambridge ("noun", "verb", "phrasal verb", "adjective", "adverb", "preposition", "conjunction", "exclamation", "phrase").
5. "grammar": ký hiệu ngữ pháp Cambridge ("[C]", "[U]", "[C/U]", "[I]", "[T]", "[I/T]", hoặc "" với tính từ/cụm động từ).
6. "ipaUK" & "ipaUS": phiên âm IPA chuẩn Cambridge Dictionary (có dấu phân âm tiết "." và trọng âm "ˈ", "ˌ").
7. "definitionEn": định nghĩa tiếng Anh ngắn gọn theo phong cách Cambridge Learner's Dictionary.
8. "collocations": mảng gồm 2–3 cụm từ tự nhiên hay đi kèm nhất.
9. "exampleEn" & "exampleVi": câu ví dụ thực tế đúng trình độ kèm bản dịch tiếng Việt tự nhiên.

QUY TẮC VẼ HÌNH MÔ PHỎNG ("visualSvg" & "visualCaption"):
1. "visualCaption": 1 câu tiếng Việt ngắn gọn (dưới 12 từ) mô tả ý nghĩa của hình mô phỏng.
2. "visualSvg": 1 chuỗi SVG hợp lệ XML trên 1 dòng, dùng dấu nháy đơn (') cho các thuộc tính bên trong để không làm hỏng cú pháp JSON (nếu bỏ trống, LexiFlip v5.0 sẽ tự sinh mô phỏng SVG theo nghĩa, tiểu từ cụm động từ hoặc từ loại).
3. Khung hình bắt buộc: viewBox='0 0 320 120' class='w-full h-full', có nền bo góc <rect x='8' y='8' width='304' height='104' rx='16' ... fill-opacity='0.1'/>.
4. KHÔNG chứa mặt chữ tiếng Anh của từ vựng bên trong hình SVG (để dùng được cho cả chế độ Nhập từ kiểm tra mà không bị lộ đáp án).
5. Bảng màu hiện đại: dùng các mã màu #4f46e5 (indigo), #10b981 (emerald), #f59e0b (amber), #e11d48 (rose), #0ea5e9 (sky).
6. Chuyển động offline: gắn 1 trong các class hoạt ảnh có sẵn vào nhóm <g> hoặc hình chính: "sim-float", "sim-pulse", "sim-wave", "sim-steam", "sim-takeoff".
```
