# Toán Thầy Vũ — Học liệu Toán 10 · 11 · 12

Trang web học liệu Toán THPT miễn phí (SGK Kết nối tri thức) của giáo viên Huỳnh Đức Vũ.

- Xem trang: https://huynhducvu.github.io/toan-thay-vu/
- Công nghệ: Astro, KaTeX, Pagefind (tìm kiếm). Mỗi lần đẩy lên nhánh `main`, GitHub Actions tự dựng và cập nhật trang.

## Sửa nội dung
- Chương, công thức trọng tâm, danh sách đề online: `src/data/chuongtrinh.js`
- Các trang: `src/pages/` · Giao diện chung: `src/layouts/Layout.astro`, `src/styles/global.css`

## Chạy trên máy
```
npm install
npm run dev      # xem thử tại http://localhost:4321/toan-thay-vu/
npm run build    # dựng bản đưa lên web vào thư mục dist/
```
