// Đề 22 câu theo cấu trúc đề thi THPT: Phần I 12 câu trắc nghiệm, Phần II 4 câu đúng/sai (mỗi câu 4 mệnh đề), Phần III 6 câu trả lời ngắn.
// Cùng lớp và cùng ngày thì ra cùng một đề.
import { MAU, taoR } from './namcau.js';
import { NGAN_HANG } from './nganhang.js';

const xao = (ds, r) => { for (let k = ds.length - 1; k > 0; k--) { const j = Math.floor(r.f() * (k + 1)); [ds[k], ds[j]] = [ds[j], ds[k]]; } return ds; };
const nonzero = (r, a, b) => r.k(a, b);
const dau = (x) => (x < 0 ? '-' : '+');

// ---------- Phần I: 12 câu trắc nghiệm, rải đều các chương ----------
const phanI = (lop, r) => {
  const cacChuong = [...new Set(NGAN_HANG.filter((q) => q.lop === lop).map((q) => q.chuongSo))];
  xao(cacChuong, r);
  const theo = cacChuong.map((so) => xao(NGAN_HANG.filter((q) => q.lop === lop && q.chuongSo === so), r));
  const ra = [];
  for (let vong = 0; ra.length < 12 && vong < 3; vong++) for (const dsChuong of theo) if (dsChuong[vong] && ra.length < 12) ra.push(dsChuong[vong]);
  return ra.map((q) => ({ phan: 'I', chuong: q.chuong, h: q.h, p: q.p, d: q.d, g: q.g }));
};

// ---------- Phần II: câu đúng/sai (sinh tự động, đáp án tính trực tiếp) ----------
// Mỗi mệnh đề: { t: nội dung, dung: true|false }. Mệnh đề sai được tạo bằng cách đổi một số đúng.
const dsLop10 = (r) => { // hàm bậc hai y = a x^2 + b x + c có đỉnh hoành độ nguyên m
  const a = nonzero(r, -3, 3), m = r.i(-3, 3), c = r.i(-6, 6);
  const b = -2 * a * m, yI = c - a * m * m;
  const kw = a > 0 ? 'nhỏ nhất' : 'lớn nhất';
  const xShow = r.f() < 0.5 ? m : m + nonzero(r, -2, 2);
  const yShow = r.f() < 0.5 ? yI : yI + nonzero(r, -2, 2);
  const yc = r.f() < 0.5 ? yI : yI + nonzero(r, -2, 2);
  const kDong = r.f() < 0.5 ? 'đồng biến' : 'nghịch biến';
  const ys = [
    { t: `Đỉnh của parabol là $I(${xShow};${yShow})$`, dung: xShow === m && yShow === yI },
    { t: `Trục đối xứng của parabol là đường thẳng $x=${xShow}$`, dung: xShow === m },
    { t: `Hàm số đạt giá trị ${kw} bằng ${yc}`, dung: yc === yI },
    { t: `Hàm số ${kDong} trên khoảng $(${m};+\\infty)$`, dung: kDong === (a > 0 ? 'đồng biến' : 'nghịch biến') },
  ];
  const hsA = a === 1 ? '' : a === -1 ? '-' : String(a);
  const hsB = b === 0 ? '' : `${dau(b)}${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
  const hsC = c === 0 ? '' : `${dau(c)}${Math.abs(c)}`;
  return { h: `Cho hàm số $y=${hsA}x^2${hsB}${hsC}$. Các mệnh đề sau đúng hay sai?`, ys };
};

const dsLop11 = (r) => { // cấp số cộng
  const u1 = r.i(-5, 5), d = nonzero(r, -3, 3);
  const u5 = u1 + 4 * d, s5 = 5 * u1 + 10 * d, u10 = u1 + 9 * d;
  const sai = (v) => v + nonzero(r, -2, 2);
  const pick = (dung, v) => (dung ? v : sai(v));
  const a = pick(r.f() < 0.5, u5), dd = pick(r.f() < 0.5, d), s = pick(r.f() < 0.5, s5), u = pick(r.f() < 0.5, u10);
  return { h: `Cho cấp số cộng $(u_n)$ có $u_1=${u1}$ và $u_2=${u1 + d}$. Các mệnh đề sau đúng hay sai?`, ys: [
    { t: `$u_5=${a}$`, dung: a === u5 },
    { t: `Công sai của cấp số cộng là $${dd}$`, dung: dd === d },
    { t: `$S_5=${s}$`, dung: s === s5 },
    { t: `$u_{10}=${u}$`, dung: u === u10 },
  ] };
};

const dsLop12 = (r) => { // f(x) = x^3 - 3p^2 x + q, cực đại tại x = -p, cực tiểu tại x = p
  const p = r.i(1, 3), q = r.k(-5, 5);
  const fCT = q - 2 * p * p * p;
  const xCT = r.f() < 0.5 ? p : -p;
  const yCT = r.f() < 0.5 ? fCT : fCT + nonzero(r, -2, 2);
  const f0 = r.f() < 0.5 ? -3 * p * p : -3 * p * p + nonzero(r, -2, 2);
  const qua = r.f() < 0.5;
  const yGiao = qua ? q : q + nonzero(r, -2, 2);
  return { h: `Cho hàm số $y=x^3-${3 * p * p}x${dau(q)}${Math.abs(q)}$ có đồ thị $(C)$. Các mệnh đề sau đúng hay sai?`, ys: [
    { t: `$y'(0)=${f0}$`, dung: f0 === -3 * p * p },
    { t: `Hàm số đạt cực tiểu tại $x=${xCT}$`, dung: xCT === p },
    { t: `Giá trị cực tiểu của hàm số bằng ${yCT}`, dung: yCT === fCT },
    { t: `Đồ thị $(C)$ đi qua điểm $(0;${yGiao})$`, dung: qua },
  ] };
};

const phanII = (lop, r) => {
  const sinh = lop === 10 ? dsLop10 : lop === 11 ? dsLop11 : dsLop12;
  const ds = [];
  for (let k = 0; k < 4; k++) ds.push({ phan: 'II', ...sinh(r) });
  return ds;
};

// ---------- Phần III: 6 câu trả lời ngắn (đáp án là số) lấy từ kho mẫu câu ----------
const soNguyen = (d) => { const m = d.match(/(-?\d+)\s*$/); return m && /^(\w+=)?-?\d+$/.test(d.trim()) ? m[1] : null; };
const phanIII = (lop, r) => {
  const pool = [];
  for (const muc of ['cb', 'vd', 'nc']) MAU[lop][muc].forEach((g, idx) => pool.push({ g, muc, idx }));
  xao(pool, r);
  const dau_ = new Set(), ra = [];
  for (const uuTien of [true, false]) for (const it of pool) {
    if (ra.length >= 6) break;
    const q = it.g(r);
    const so = soNguyen(q.d);
    if (so === null) continue;
    if (uuTien && dau_.has(q.c)) continue;
    dau_.add(q.c);
    ra.push({ phan: 'III', c: q.c, h: q.h, dapSo: so, d: q.d, muc: it.muc });
  }
  return ra;
};

export const TEN_MUC = { cb: 'Cơ bản', vd: 'Vận dụng', nc: 'Nâng cao' };
export const boDe22 = (lop, ngay) => {
  const r = taoR(`de22|${ngay}|${lop}`);
  return { lop, ngay, I: phanI(lop, r), II: phanII(lop, r), III: phanIII(lop, r) };
};

// Chuyên mục 1: mỗi ngày một câu đúng/sai (một câu, 4 mệnh đề). Cùng lớp cùng ngày thì ra cùng một câu.
export const dungSaiNgay = (lop, ngay) => {
  const r = taoR(`ds|${ngay}|${lop}`);
  return { ...phanII(lop, r)[0], phan: 'II' };
};

// Chuyên mục 2: mỗi tuần một đề (22 câu). Khóa tuần dạng "2026-W50"; cùng lớp cùng tuần thì ra cùng một đề.
export const boDeTuan = (lop, khoaTuan) => boDe22(lop, `tuan|${khoaTuan}`);
