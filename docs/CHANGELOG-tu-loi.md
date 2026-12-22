# CHANGELOG — NativeCore Studio v2.1 (thanh ngang + kiểm soát dữ liệu)

## Thanh ngang (pill rail)
- Tab nhóm tự sinh từ dữ liệu: Tất cả | Giới từ | Động từ | Cụm động từ... | ★ Yêu thích | Gần đây (kèm số lượng).
- Ẩn thanh cuộn trắng; mờ dần ở hai mép; nút ‹ › (chỉ hiện trên máy có chuột); kéo chuột để cuộn; lăn chuột; pill đang chọn tự cuộn vào giữa.
- Nút "Mở rộng" mở bảng lưới chia nhóm (đóng bằng Esc hoặc chọn một mục).
- Đánh dấu "★ Yêu thích" và "✓ Đã học" ngay trên trang từ; lưu riêng trong localStorage (key nativecore_progress_v1) nên nạp JSON mới không mất tiến độ.
- Phím tắt: `/` tìm kiếm, `←` `→` đổi từ/khung/tình huống, `Esc` đóng bảng lưới.
- Nhãn "Giới từ lõi / Động từ lõi" không còn gán cứng, lấy từ `group` (hoặc `category` nếu thiếu).
- Tìm kiếm cũng khớp `tags`.

## Bản vá 2.1.1: Lắp ráp câu và Giao tiếp đi theo từ đang chọn
- Chọn từ ở "Nghĩa lõi" rồi sang "Lắp ráp câu" / "Giao tiếp": app tự chọn khung câu / tình huống đầu tiên của từ đó, không cần chọn lại.
- Thanh ngang ở hai chế độ này có tab `Của từ <TỪ>` (mặc định) và `Tất cả`; nếu từ chưa có nội dung sẽ báo rõ.
- Chọn một khung/tình huống trong `Tất cả` mà không thuộc từ hiện tại thì "từ đang học" chuyển sang từ liên quan.
- Thêm trường `word_ids` cho `sentence_frames` và `roleplay_scenarios` (đã điền cho dữ liệu hiện có). Nếu thiếu, app tự suy từ id/tên khung hoặc chunk trong lời thoại nên dữ liệu cũ vẫn chạy; validator sẽ nhắc nên điền.
- Prompt AI đã cập nhật yêu cầu `word_ids`.

## Bản vá 2.1.2: Sao lưu / chuyển máy
- Hộp "Nạp JSON" có khung "Sao lưu / chuyển máy":
  - "Xuất toàn bộ": mọi từ, khung câu, tình huống đang dùng (file nativecore-backup-<ngày>.json).
  - "Chỉ phần đã thêm": chỉ các mục mới hoặc đã sửa so với data/lessons.json (nativecore-added-<ngày>.json).
  - Ô "Kèm tiến độ": đính kèm danh sách đã học và yêu thích.
- Nạp file này ở máy khác bằng "Nạp JSON" → "Gộp & Lưu"; tiến độ được gộp thêm, không xóa tiến độ hiện có.
- Muốn thành dữ liệu mặc định: chép file "Xuất toàn bộ" đè lên data/lessons.json (trường progress sẽ bị app bỏ qua).

## Dữ liệu và kiểm soát
- Schema 2.1 tương thích ngược: thêm trường tùy chọn `group`, `order`, `level`, `tags`. Dữ liệu 2.0 cũ chạy bình thường.
- `js/data-validator.js`: kiểm tra cấu trúc, id, số lượng branches/options/lượt thoại, cloze khớp chunk, id trùng sẽ ghi đè...
- `js/svg-guard.js`: với `custom_svg`: loại thẻ/thuộc tính nguy hiểm (script, onload, foreignObject...), ép màu về biến CSS để hợp Sáng/Tối, ép viewBox 560×195, đo chữ tràn/đè, quá nhỏ/trống, cỡ chữ, độ nặng; chấm 0–100 và xếp Đạt / Cần xem / Bị loại.
- Hộp "Nạp JSON": thêm nút "Kiểm tra": báo lỗi/cảnh báo, xem trước từng SVG ở giao diện Sáng và Tối, tích chọn "Dùng SVG này". "Gộp & Lưu" chặn nếu còn lỗi dữ liệu.
- Khi hiển thị, app luôn lọc lại custom_svg; nếu bị loại sẽ dùng hình có sẵn (svg_type) hoặc hình mặc định.

## Khác
- `styles/main.css` là bản chạy chính; khối CSS mới đã được thêm vào `_components.scss` để đồng bộ.
- Thêm `docs/AI_PROMPT_TAO_DU_LIEU.md`: prompt cho AI khác sinh dữ liệu + hợp đồng SVG.

## Lưu ý
- Dữ liệu đã nạp được lưu trong localStorage (nativecore_lessons_v2) và ƯU TIÊN hơn data/lessons.json. Nếu bạn thay file lessons.json mà không thấy đổi, bấm "Khôi phục mặc định" trong hộp Nạp JSON.
- Mở bằng máy chủ cục bộ (ví dụ `python -m http.server`) để app đọc được data/lessons.json.
