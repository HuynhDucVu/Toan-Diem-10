# Toán Thầy Vũ — hướng dẫn cho Claude Code

Trang học liệu Toán THPT (lớp 10, 11, 12, SGK Kết nối tri thức) của giáo viên Huỳnh Đức Vũ.
Người dùng gọi là "thầy", trả lời bằng tiếng Việt, hướng dẫn từng bước rõ ràng.

## Chạy và đưa lên
- `npm ci` rồi `npm run build` (= astro build && pagefind --site dist). Xem thử: `npx astro preview`.
- Đẩy lên nhánh `main` → GitHub Actions (.github/workflows/deploy.yml) tự dựng và cập nhật
  https://huynhducvu.github.io/Toan-diem-10/
- Commit với tên HuynhDucVu, email vutoanthptpvd@gmail.com.

## Cấu trúc
- Astro 7, base '/Toan-diem-10', trailingSlash 'always'. CSS thuần: src/styles/global.css (biến màu, chế độ tối html.toi).
- KaTeX: render lúc dựng qua src/components/Tex.astro, MoTa.astro (chữ có $...$); trang 5 câu render phía trình duyệt.
  Dùng `\overrightarrow{a}` thay cho `\vec a` (mũi tên \vec không hiện). Số thập phân dùng `{,}`.
- src/data/chuongtrinh.js: LOP (chương, mô tả, congThuc), DE_ONLINE (các bộ đề online), GV.
- src/data/namcau.js: "5 câu mỗi ngày" — MAU[lop][cb|vd|nc] là các hàm sinh câu (r) => {c, h, d},
  số ngẫu nhiên theo hạt giống ngày (cả lớp cùng ngày cùng bộ). Thêm mẫu mới thì kiểm tra toán thật kỹ
  và chạy thử nhiều hạt giống (không NaN, KaTeX không lỗi).
- src/data/thuthach.js: thử thách nhanh mỗi chương (h, p, d, g) + ggb {app, lenh, nhan} mở ve-hinh/?app=&lenh=.
- Trang: index (băng lớn kiểu Corbettmaths), 5-cau-moi-ngay, hoc-theo-bai/[lop] (mức làm chủ kiểu Khan, lưu
  localStorage 'tiendo:<lop>'), de-thi, the-on-tap (in được), ve-hinh (GeoGebra), tai-lieu, cong-cu, thay-co, 404.

## Nguyên tắc
- Toán phải đúng là ưu tiên số một: tự giải lại mọi đáp án.
- Không chép thương hiệu, nội dung của trang khác (Corbettmaths, Khan…), chỉ học cách bố trí.
- Không tạo dữ liệu học sinh giả, không gửi điểm giả lên các trạm điểm Google Apps Script.

## Việc tiếp theo có thể làm
- Thêm mẫu câu, thêm mức cho 5 câu mỗi ngày; thêm câu thử thách; video bài giảng YouTube theo chương.
- Nếu muốn có thu nhập: GitHub Pages không cho dùng làm trang kinh doanh → mua tên miền, chuyển sang Cloudflare Pages.

## Hệ thống liên quan
- Đề online: huynhducvu.github.io/toan10-ck1/, toan11-ck1/, toan12-ck1/, de-online/lop12/thi-thu-tn-2027/ (và -tron/).
- Bảng điểm: Google Apps Script + Google Sheets. Liên hệ: Zalo 0378828498.
