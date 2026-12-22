# LinguaMorph Studio (Kiến trúc tách Module Data & SASS)

## Cấu trúc thư mục
- `index.html` — File chạy chính (mở trực tiếp bằng trình duyệt Chrome/Edge, không cần server).
- `data/` — Thư mục dữ liệu độc lập:
  - `morphemes.js`: Bộ giải nghĩa 3 mảnh đời thường (`on-`, `off-`, `in-`, `ex-`... và hậu tố).
  - `roots.js`: Kho gốc từ & gia đình từ (xuất từ web và chép đè vào đây để lưu vĩnh viễn).
  - `radicals.js`: Mạng lưới bộ thủ chữ Hán & Bác sĩ chữa lỗi phát âm.
  - `grammar.js`: Câu xếp khối, công thức ngữ pháp, thành ngữ & bài IPA.
- `sass/` — Thư mục giao diện SASS:
  - `_tokens.scss`: Bảng màu Dark/Light, Typography & 3 màu hình thái.
  - `_layout-tactile3d.scss`: Giao diện 1 — Khối phím 3D + Icon Rail 68px.
  - `_layout-dock.scss`: Giao diện 2 — Sân khấu 3D + Thanh Dock nổi (không Sidebar).
  - `_layout-focus.scss`: Giao diện 3 — Tập trung 2 cột + Sidebar Accordion thu gọn.
  - `_print-a4.scss`: Khung in Poster A4 độc lập.
  - `main.scss` & `main.css`: File nguồn tổng và bản CSS biên dịch sẵn.

## Cách sử dụng
1. Giải nén thư mục `LinguaMorph-Studio` và mở `index.html`.
2. Đổi nhanh 3 chế độ giao diện (**3D Rail**, **Dock 3D**, **Tập trung**) ngay trên thanh trên cùng.
3. Vào mục **Công cụ → Kho dữ liệu & SASS** để:
   - Copy Prompt tạo thêm **Data** hoặc xuất file `data/roots.js`.
   - Copy Prompt tạo **Giao diện SASS** mới và dán xem thử trực tiếp ngay trên web.
