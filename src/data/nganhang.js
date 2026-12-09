// Ngân hàng câu hỏi trắc nghiệm, ghép từ thuthach.js (mỗi câu có 4 phương án, đáp án ở chỉ số d).
// Mỗi câu được gắn lớp và chương (tên lấy từ chuongtrinh.js). Chưa có dữ liệu mức độ cho từng câu.
import { THU_THACH } from './thuthach.js';
import { LOP } from './chuongtrinh.js';

export const NGAN_HANG = Object.entries(THU_THACH).flatMap(([slug, cacChuong]) => {
  const lop = LOP.find((l) => l.slug === slug);
  return Object.entries(cacChuong).flatMap(([so, ch]) => {
    const chuong = lop.chuong.find((c) => c.so === so);
    const ten = chuong ? `Chương ${so}: ${chuong.ten}` : `Chương ${so}`;
    return (ch.cau || []).map((c, i) => ({
      id: `${slug}-${so}-${i}`, lop: lop.so, chuongSo: so, chuong: ten,
      h: c.h, p: c.p, d: c.d, g: c.g,
    }));
  });
});

export const CHUONG_THEO_LOP = (so) => LOP.find((l) => l.so === so).chuong.map((c) => ({ so: c.so, ten: `Chương ${c.so}: ${c.ten}` }));
