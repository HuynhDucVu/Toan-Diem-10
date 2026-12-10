# Dự án WEB Toán Điểm 10

Trang học liệu Toán THPT (lớp 10, 11, 12) của thầy Huỳnh Đức Vũ.
Địa chỉ: https://huynhducvu.github.io/Toan-Diem-10/ (deploy tự động từ nhánh `main`).

## Chạy và đưa lên

- Cài: `npm ci`. Dựng: `npm run build` (astro build + pagefind).
- Xem thử: `npx astro preview --port 4321`, mở `/Toan-Diem-10/`.
- Đẩy lên `main` là trang live được dựng lại qua GitHub Actions.
- Làm việc trên nhánh `feat/...`, gộp vào `main` khi đã kiểm tra.

## Các trang đã có (trên `main`)

| Đường dẫn | Nội dung |
|---|---|
| `/` | Trang chủ, chọn lớp và chương |
| `/5-cau-moi-ngay/` | Mỗi ngày một câu đúng sai; mỗi tuần một đề 22 câu theo cấu trúc THPT (đồng hồ 90 phút, ô nhập đáp số từng chữ số, tóm tắt điểm theo phần) |
| `/hoc-theo-bai/` | Học theo bài, mức làm chủ, lưu tiến độ trên trình duyệt |
| `/de-thi/`, `/the-on-tap/`, `/ve-hinh/` | Đề thi, thẻ ôn tập in được, vẽ hình GeoGebra |
| `/ngan-hang/` | Ngân hàng câu hỏi trắc nghiệm, lọc theo lớp và chương, tìm toàn văn |
| `/tron-de/` | Trộn đề theo ma trận, mã đề, chọn câu tay, câu tương tự, nạp/xuất danh sách mã câu, xuất `.tex` |
| `/do-thi/` | Đồ thị hàm bậc hai, bảng biến thiên, miền nghiệm bất phương trình bậc nhất hai ẩn |
| `/bang-xet-dau/` | Bảng xét dấu tích và thương các nhân tử bậc nhất |
| `/soan-thao/` | Soạn câu trắc nghiệm có công thức, xem trước, lưu trên trình duyệt, xuất `.tex` hoặc JSON |
| `/cong-cu/` | Tổ hợp, giải tam giác, thống kê, và liên kết đến các công cụ trên |
| `/tai-lieu/`, `/thay-co/` | Tài liệu và thông tin giáo viên |

Dữ liệu:
- `src/data/chuongtrinh.js`: chương trình, công thức trọng tâm.
- `src/data/thuthach.js`: câu trắc nghiệm theo lớp và chương (72 câu gốc, thêm 18 câu lớp 10 mới).
- `src/data/nganhang.js`: ghép các câu trên thành ngân hàng.
- `src/data/namcau.js`: mẫu sinh câu ngẫu nhiên có hạt giống (cho "mỗi ngày một câu").
- `src/data/de22.js`: sinh đề 22 câu (Phần I trắc nghiệm, Phần II đúng/sai, Phần III trả lời ngắn).

## Nguyên tắc làm việc

- Toán phải đúng: mọi đáp án được giải lại và kiểm tra trước khi đưa vào.
- Không chép nguyên văn câu hỏi, hình vẽ hay lời giải từ sách hoặc tài liệu của bên khác. Chỉ học cấu trúc, dạng bài và tự viết câu mới.
- Không tạo dữ liệu học sinh giả; không gửi dữ liệu lên dịch vụ bên ngoài.

## Việc còn lại

1. **Hình vẽ cho từng câu:** trang tham chiếu có khoảng 77 hình. Máy làm việc không có TikZ/LaTeX để biên dịch. Hướng làm: vẽ SVG gốc cho các câu do chính trang sinh ra.
2. **Bảng xét dấu:** mới xử lý nhân tử bậc nhất; cần thêm tam thức bậc hai.
3. **Ngân hàng:** tìm toàn văn chỉ trên kho của trang, chưa đọc kho câu hỏi riêng của thầy (file Access, khoảng 4,3 triệu dòng, cần lọc và rà soát bản quyền trước khi dùng).
4. **Mỗi tuần một đề:** chưa có nguồn bài tập thật từ sách; hiện lấy từ kho câu hỏi của trang. Cần thống nhất ma trận từng tuần theo PPCT đã nhận.
5. **Tính năng từ ứng dụng nganhangde-v10 chưa làm:** tab AI (chấm tự luận, OCR PDF), xuất Word/Excel, phiếu trả lời trắc nghiệm, trình chiếu.
6. **Thu nhập (nếu cần):** GitHub Pages không dùng cho mục đích kinh doanh; cân nhắc tên miền riêng và Cloudflare Pages.

## Nhánh và lịch sử gần đây

- `main`: đã có tất cả tính năng trên, gồm cả mục "Mỗi ngày một đề" và các công cụ mới.
- Các nhánh cũ `feat/hang-ngay-hang-tuan`, `feat/tien-ich-nganhangde-2` đã gộp vào `main`.
