// 5 câu mỗi ngày: mỗi mẫu câu sinh đề + đáp án với số liệu ngẫu nhiên (theo hạt giống ngày).
// Mỗi mẫu: (r) => ({ h: 'đề có $...$', d: 'đáp án LaTeX', c: 'chủ đề' })
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
// phân số tối giản → LaTeX
const ps = (p, q) => {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q); p /= g; q /= g;
  if (q === 1) return String(p);
  return (p < 0 ? '-' : '') + `\\dfrac{${Math.abs(p)}}{${q}}`;
};
// phân số → số thập phân dấu phẩy (nếu hữu hạn), ngược lại phân số
const tp = (p, q) => {
  const g = gcd(p, q); p /= g; q /= g; let t = q;
  while (t % 2 === 0) t /= 2; while (t % 5 === 0) t /= 5;
  if (t !== 1) return ps(p, q);
  return String(+(p / q).toFixed(6)).replace('.', '{,}');
};
const so = (x) => String(x).replace('.', '{,}');
// hệ số trước biến: 1 → '', -1 → '-'
const hs = (a, bien, dau) => {
  if (a === 0) return '';
  const s = a < 0 ? '-' : dau ? '+' : '';
  const v = Math.abs(a);
  return s + (v === 1 && bien ? '' : v) + bien;
};
// đa thức từ danh sách [hệ số, biến]
const dt = (ds) => { let s = ''; for (const [a, b] of ds) { if (a === 0) continue; s += hs(a, b, s !== ''); } return s || '0'; };
const tru = (x, a) => (a === 0 ? x : a > 0 ? `(${x}-${a})` : `(${x}+${-a})`);
const can = (n) => { // căn bậc hai rút gọn
  let a = 1, b = n;
  for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) if (b % (k * k) === 0) { a *= k; b /= k * k; break; }
  return b === 1 ? String(a) : (a === 1 ? '' : a) + `\\sqrt{${b}}`;
};

export const MUC = [
  { id: 'cb', ten: 'Cơ bản', mo: 'Nhận biết – thông hiểu' },
  { id: 'vd', ten: 'Vận dụng', mo: 'Vận dụng một, hai bước' },
  { id: 'nc', ten: 'Nâng cao', mo: 'Vận dụng cao, nhiều bước' },
];

export const MAU = {
  10: {
    cb: [
      (r) => { const a = r.i(-5, 0), c = r.i(a + 1, a + 4), b = r.i(c + 1, c + 4), d = r.i(b + 1, b + 5); return { c: 'Tập hợp', h: `Cho $A=[${a};${b}]$ và $B=(${c};${d})$. Tìm $A\\cap B$.`, d: `A\\cap B=(${c};${b}]` }; },
      (r) => { const b = r.i(2, 8), c = r.i(2, 8); return { c: 'Hệ thức lượng', h: `Tam giác $ABC$ có $b=${b}$, $c=${c}$, $\\widehat A=60^\\circ$. Tính $a^2$.`, d: `a^2=${b * b + c * c - b * c}` }; },
      (r) => { const [x1, y1, x2, y2] = [r.i(-5, 5), r.i(-5, 5), r.i(-5, 5), r.i(-5, 5)]; return { c: 'Vectơ', h: `Cho $\\overrightarrow{a}=(${x1};${y1})$, $\\overrightarrow{b}=(${x2};${y2})$. Tính $\\overrightarrow{a}\\cdot\\overrightarrow{b}$.`, d: String(x1 * x2 + y1 * y2) }; },
      (r) => { const h = r.k(-4, 4), k = r.i(-6, 6); const b = -2 * h, c = h * h + k; return { c: 'Hàm số bậc hai', h: `Tìm toạ độ đỉnh của parabol $y=${dt([[1, 'x^2'], [b, 'x'], [c, '']])}$.`, d: `I(${h};${k})` }; },
      (r) => { const n = r.i(5, 12), k = r.i(2, 3); return { c: 'Tổ hợp', h: `Một nhóm có ${n} học sinh. Có bao nhiêu cách chọn ra ${k} học sinh?`, d: `C_{${n}}^{${k}}=${C(n, k)}` }; },
      (r) => { const k = r.i(2, 6); return { c: 'Xác suất', h: `Gieo một con xúc xắc cân đối. Tính xác suất xuất hiện mặt có số chấm không nhỏ hơn ${k}.`, d: ps(7 - k, 6) }; },
      (r) => { const a = r.k(-6, 6), x0 = r.i(-5, 5), b = -a * x0; return { c: 'Phương trình bậc nhất', h: `Giải phương trình $${dt([[a, 'x'], [b, '']])}=0$.`, d: `x=${x0}` }; },
      (r) => { const c = r.i(-5, 5), t = c === 0 ? 'x' : c > 0 ? `x-${c}` : `x+${-c}`; return { c: 'Tập xác định', h: `Tìm tập xác định của hàm số $y=\\sqrt{${t}}$.`, d: `D=[${c};+\\infty)` }; },
      (r) => { const n = r.i(2, 6); return { c: 'Tập hợp', h: `Tập hợp $A$ có ${n} phần tử. Hỏi $A$ có bao nhiêu tập con?`, d: String(2 ** n) }; },
      (r) => { const [a, b, L] = r.p([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); const x = r.p([a, -a]), y = r.p([b, -b]); return { c: 'Vectơ', h: `Cho $\\overrightarrow{u}=(${x};${y})$. Tính độ dài vectơ $\\overrightarrow{u}$.`, d: `|\\overrightarrow{u}|=${L}` }; },
    ],
    vd: [
      (r) => { const x = r.i(-4, 5), y = r.i(-4, 5), c = r.i(-9, 9); return { c: 'Toạ độ phẳng', h: `Tính khoảng cách từ $M(${x};${y})$ đến đường thẳng $\\Delta: ${dt([[3, 'x'], [4, 'y'], [c, '']])}=0$.`, d: ps(Math.abs(3 * x + 4 * y + c), 5) }; },
      (r) => { const [a, b, c, s] = r.p([[3, 4, 5, 6], [5, 5, 6, 12], [5, 5, 8, 12], [13, 14, 15, 84], [6, 8, 10, 24], [10, 13, 13, 60], [9, 10, 17, 36]]); return { c: 'Hệ thức lượng', h: `Tính diện tích tam giác có độ dài ba cạnh là $${a}$, $${b}$, $${c}$.`, d: `S=${s}` }; },
      (r) => { const p = r.i(-5, 3), q = r.i(p + 1, p + 6); return { c: 'Dấu tam thức', h: `Giải bất phương trình $${dt([[1, 'x^2'], [-(p + q), 'x'], [p * q, '']])}<0$.`, d: `S=(${p};${q})` }; },
      (r) => { const a = r.k(-4, 4), b = r.k(-4, 4), R = r.i(1, 6); const c = a * a + b * b - R * R; return { c: 'Đường tròn', h: `Tìm tâm và bán kính của đường tròn $x^2+y^2${dt([[-2 * a, 'x'], [-2 * b, 'y'], [c, '']]).replace(/^(?!-)/, '+')}=0$.`, d: `I(${a};${b}),\\ R=${R}` }; },
      (r) => { const d = r.i(3, 6), x = r.i(2, 5); return { c: 'Xác suất', h: `Hộp có ${d} bi đỏ và ${x} bi xanh. Lấy ngẫu nhiên 2 bi. Tính xác suất lấy được 2 bi đỏ.`, d: ps(C(d, 2), C(d + x, 2)) }; },
      (r) => { const n = r.i(4, 7), k = r.i(2, 3), m = r.p([2, 3, -2]); return { c: 'Nhị thức Newton', h: `Tìm hệ số của $x^{${k}}$ trong khai triển $(1${m > 0 ? '+' : ''}${m}x)^{${n}}$.`, d: String(C(n, k) * m ** k) }; },
      (r) => { let s, p; do { s = r.i(-5, 5); p = r.i(-5, 5); } while (s * s - 4 * p < 0); return { c: 'Hệ thức Viète', h: `Gọi $x_1, x_2$ là hai nghiệm của phương trình $${dt([[1, 'x^2'], [-s, 'x'], [p, '']])}=0$. Tính $x_1^2+x_2^2$.`, d: String(s * s - 2 * p) }; },
      (r) => { const [p, q, L] = r.p([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); const x = r.i(-4, 4), y = r.i(-4, 4); const bx = x + r.p([p, -p]), by = y + r.p([q, -q]); return { c: 'Khoảng cách', h: `Trong mặt phẳng $Oxy$ cho $A(${x};${y})$ và $B(${bx};${by})$. Tính độ dài đoạn thẳng $AB$.`, d: `AB=${L}` }; },
      (r) => { const k = r.p([3, 4, 5, 6]); return { c: 'Xác suất', h: `Chọn ngẫu nhiên một số nguyên từ $1$ đến $20$. Tính xác suất để số được chọn chia hết cho ${k}.`, d: ps(Math.floor(20 / k), 20) }; },
      (r) => { const p = r.i(-5, 5), q = r.i(-5, 5); return { c: 'Hàm bậc hai', h: `Tìm giá trị nhỏ nhất của hàm số $y=${dt([[1, 'x^2'], [-2 * p, 'x'], [p * p + q, '']])}$.`, d: String(q) }; },
    ],
    nc: [
      (r) => { const a = r.i(1, 5), b = r.i(1, 5), p = r.i(2, 8), q = r.i(2, 8); return { c: 'Hệ bất phương trình', h: `Tìm giá trị lớn nhất của $F=${dt([[a, 'x'], [b, 'y']])}$ trên miền tam giác với các đỉnh $O(0;0)$, $A(${p};0)$, $B(0;${q})$.`, d: String(Math.max(a * p, b * q)) }; },
      (r) => { const n = r.i(4, 8), m = r.i(3, 7); return { c: 'Tổ hợp', h: `Một tổ có ${n} nam và ${m} nữ. Có bao nhiêu cách chọn 3 người sao cho có cả nam và nữ?`, d: String(C(n + m, 3) - C(n, 3) - C(m, 3)) }; },
      (r) => { const p = r.k(-4, 4); return { c: 'Dấu tam thức', h: `Tìm $m$ để $x^2${dt([[-2 * p, 'x']]).replace(/^(?!-)/, '+')}+m>0$ với mọi $x\\in\\mathbb R$.`, d: `m>${p * p}` }; },
      (r) => { const q = r.p([1, 2, 3, 4, -1, -2]), p = r.k(-5, 5), k = r.k(-4, 4); const rr = q * k; const m = -(p * rr) / q; return { c: 'Vectơ', h: `Cho $\\overrightarrow{a}=(m;${p})$, $\\overrightarrow{b}=(${q};${rr})$. Tìm $m$ để $\\overrightarrow{a}\\perp\\overrightarrow{b}$.`, d: `m=${m}` }; },
      (r) => { const [a, b, c] = r.p([[5, 4, 3], [5, 3, 4], [13, 12, 5], [13, 5, 12], [10, 8, 6], [10, 6, 8], [17, 15, 8]]); return { c: 'Elip', h: `Tính tiêu cự của elip $\\dfrac{x^2}{${a * a}}+\\dfrac{y^2}{${b * b}}=1$.`, d: `2c=${2 * c}` }; },
      (r) => { const s = r.i(3, 11); return { c: 'Xác suất', h: `Gieo hai con xúc xắc cân đối. Tính xác suất tổng số chấm bằng ${s}.`, d: ps(6 - Math.abs(s - 7), 36) }; },
      (r) => { const b = r.i(1, 4), t = r.i(1, 4), a = b * t * t; return { c: 'Bất đẳng thức Côsi', h: `Tìm giá trị nhỏ nhất của $P=\\dfrac{${a}}{x}+${b === 1 ? '' : b}x$ với $x>0$.`, d: String(2 * b * t) }; },
      (r) => { const a1 = r.i(-5, 5), a2 = r.i(-5, 5), b1 = a1 + r.k(-5, 5), b2 = r.i(-5, 5); const num = b1 * b1 + b2 * b2 - a1 * a1 - a2 * a2, den = 2 * (b1 - a1); return { c: 'Toạ độ Oxy', h: `Trong mặt phẳng $Oxy$ cho $A(${a1};${a2})$ và $B(${b1};${b2})$. Tìm hoành độ điểm $M$ thuộc trục $Ox$ sao cho $MA=MB$.`, d: `x_M=${ps(num, den)}` }; },
      (r) => { const n = r.i(5, 10), o = Math.floor((n + 1) / 2); return { c: 'Xác suất', h: `Chọn ngẫu nhiên hai số khác nhau từ tập $\\{1;2;\\dots;${n}\\}$. Tính xác suất để tích hai số đó là số chẵn.`, d: ps(C(n, 2) - C(o, 2), C(n, 2)) }; },
      (r) => { const m = r.i(1, 6); return { c: 'GTLN hàm căn', h: `Tìm giá trị lớn nhất của $y=x\\sqrt{${2 * m}-x^2}$.`, d: String(m) }; },
    ],
  },
  11: {
    cb: [
      (r) => { const u = r.i(-5, 9), d = r.k(-4, 5), n = r.i(8, 20); return { c: 'Cấp số cộng', h: `Cấp số cộng có $u_1=${u}$, $d=${d}$. Tính $u_{${n}}$.`, d: `u_{${n}}=${u + (n - 1) * d}` }; },
      (r) => { const u = r.k(-3, 4), q = r.p([2, 3, -2]), n = r.i(4, 6); return { c: 'Cấp số nhân', h: `Cấp số nhân có $u_1=${u}$, $q=${q}$. Tính $u_{${n}}$.`, d: `u_{${n}}=${u * q ** (n - 1)}` }; },
      (r) => { const a = r.p([2, 3, 5]), k = r.i(2, a === 5 ? 3 : 5); return { c: 'Lôgarit', h: `Tính $\\log_{${a}}${a ** k}$.`, d: String(k) }; },
      (r) => { const a = r.k(-3, 3), b = r.i(-4, 4), c = r.i(-5, 5), x = r.i(-2, 2); return { c: 'Đạo hàm', h: `Cho $f(x)=${dt([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [r.i(-5, 5), '']])}$. Tính $f'(${x})$.`, d: `f'(${x})=${3 * a * x * x + 2 * b * x + c}` }; },
      (r) => { const a = r.k(-6, 6), b = r.i(-5, 5), c = r.i(1, 5), d = r.i(-5, 5); return { c: 'Giới hạn', h: `Tính $\\lim\\dfrac{${dt([[a, 'n'], [b, '']])}}{${dt([[c, 'n'], [d, '']])}}$.`, d: ps(a, c) }; },
      (r) => { const g = r.p([30, 45, 60, 120, 135, 150, 210, 240, 270, 300, 315]), t = gcd(g, 180), p = g / t, q = 180 / t; return { c: 'Lượng giác', h: `Đổi số đo góc $${g}^\\circ$ sang radian.`, d: q === 1 ? `${p === 1 ? '' : p}\\pi` : `\\dfrac{${p === 1 ? '' : p}\\pi}{${q}}` }; },
      (r) => { const a = r.i(-5, 5), d = r.k(-4, 4); return { c: 'Cấp số cộng', h: `Cấp số cộng có $u_3=${a}$, $u_7=${a + 4 * d}$. Tính công sai $d$.`, d: `d=${d}` }; },
      (r) => { const u1 = r.k(-3, 3), q = r.p([2, 3, -2]); return { c: 'Cấp số nhân', h: `Cấp số nhân có $u_1=${u1}$, $u_4=${u1 * q ** 3}$. Tính công bội $q$.`, d: `q=${q}` }; },
      (r) => { const g = r.p([30, 45, 60, 90]); const S = { 30: '\\dfrac{1}{2}', 45: '\\dfrac{\\sqrt2}{2}', 60: '\\dfrac{\\sqrt3}{2}', 90: '1' }; return { c: 'Giá trị lượng giác', h: `Tính $\\sin ${g}^\\circ$.`, d: S[g] }; },
      (r) => { const a = r.k(-4, 4), b = r.i(-5, 5), x0 = r.i(-3, 3); return { c: 'Đạo hàm', h: `Cho $f(x)=\\left(${dt([[a, 'x'], [b, '']])}\\right)^2$. Tính $f'(${x0})$.`, d: `f'(${x0})=${2 * a * (a * x0 + b)}` }; },
    ],
    vd: [
      (r) => { const u = r.i(-5, 9), d = r.k(-3, 5), n = r.i(8, 20); return { c: 'Cấp số cộng', h: `Tính tổng ${n} số hạng đầu của cấp số cộng có $u_1=${u}$, $d=${d}$.`, d: `S_{${n}}=${(n * (2 * u + (n - 1) * d)) / 2}` }; },
      (r) => { const a = r.i(-4, 4), b = r.i(1, 3); return { c: 'Phương trình mũ', h: `Giải phương trình $3^{${tru('x', a).replace(/[()]/g, '')}}=9^{${b}}$.`, d: `x=${a + 2 * b}` }; },
      (r) => { const a = r.k(-5, 5), b = r.i(-5, 5); return { c: 'Giới hạn', h: `Tính $\\lim\\limits_{x\\to ${a}}\\dfrac{${dt([[1, 'x^2'], [-(a + b), 'x'], [a * b, '']])}}{${dt([[1, 'x'], [-a, '']])}}$.`, d: String(a - b) }; },
      (r) => { const b = r.i(-4, 4), c = r.i(-4, 4), x = r.i(-2, 3); const k = 2 * x + b, y = x * x + b * x + c, m = y - k * x; return { c: 'Tiếp tuyến', h: `Viết phương trình tiếp tuyến của đồ thị $y=${dt([[1, 'x^2'], [b, 'x'], [c, '']])}$ tại điểm có hoành độ $x_0=${x}$.`, d: `y=${dt([[k, 'x'], [m, '']])}` }; },
      (r) => { const p = r.i(3, 9), q = r.i(3, 9); return { c: 'Quy tắc xác suất', h: `Hai biến cố $A, B$ độc lập, $P(A)=${so(p / 10)}$, $P(B)=${so(q / 10)}$. Tính $P(A\\cup B)$.`, d: tp(100 - (10 - p) * (10 - q), 100) }; },
      (r) => { const f = [r.i(1, 9), r.i(1, 9), r.i(1, 9)], m = [5, 15, 25]; const n = f[0] + f[1] + f[2], s = f[0] * 5 + f[1] * 15 + f[2] * 25; return { c: 'Mẫu ghép nhóm', h: `Mẫu số liệu ghép nhóm: $[0;10)$ có tần số ${f[0]}, $[10;20)$ có tần số ${f[1]}, $[20;30)$ có tần số ${f[2]}. Tính số trung bình (để dạng phân số nếu không hữu hạn).`, d: `\\bar x=${tp(s, n)}` }; },
      (r) => { const n = r.i(5, 15), u = r.i(-5, 5), d = r.k(-3, 3), v = u + (n - 1) * d; return { c: 'Cấp số cộng', h: `Cấp số cộng có $u_1=${u}$, $d=${d}$. Số $${v}$ là số hạng thứ mấy của cấp số cộng?`, d: `n=${n}` }; },
      (r) => { const a = r.i(-5, 5), b = r.i(1, 4); return { c: 'Phương trình lôgarit', h: `Giải phương trình $\\log_2(x${a === 0 ? '' : a > 0 ? '+' + a : a})=${b}$.`, d: `x=${2 ** b - a}` }; },
      (r) => { const a = r.k(-4, 4); return { c: 'Giới hạn', h: `Tính $\\lim\\limits_{x\\to ${a}}\\dfrac{${dt([[1, 'x^2'], [-(a * a), '']])}}{${tru('x', a)}}$.`, d: String(2 * a) }; },
      (r) => { const a = r.k(-4, 4), b = r.i(-5, 5), c = r.i(1, 4), x0 = r.i(0, 4); return { c: 'Đạo hàm', h: `Cho hàm số $y=\\dfrac{${dt([[a, 'x'], [b, '']])}}{x+${c}}$. Tính $y'(${x0})$.`, d: `y'(${x0})=${ps(a * c - b, (x0 + c) ** 2)}` }; },
    ],
    nc: [
      (r) => { const u = r.k(-3, 5), n = r.i(5, 10); return { c: 'Cấp số nhân', h: `Cấp số nhân có $u_1=${u}$, $q=2$. Tính tổng ${n} số hạng đầu.`, d: `S_{${n}}=${u * (2 ** n - 1)}` }; },
      (r) => { const k = r.i(2, 6); return { c: 'Phương trình lượng giác', h: `Phương trình $\\sin x=\\dfrac12$ có bao nhiêu nghiệm thuộc đoạn $[0;${k}\\pi]$?`, d: String(k % 2 === 0 ? k : k + 1) }; },
      (r) => { const a = r.k(-6, 6); return { c: 'Giới hạn', h: `Tính $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2${dt([[a, 'x']]).replace(/^(?!-)/, '+')}}-x\\right)$.`, d: ps(a, 2) }; },
      (r) => { const e = r.i(1, 6) * (r.i(0, 1) ? 3 : 1); return { c: 'Khoảng cách', h: `Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $${e}$. Tính khoảng cách từ $A$ đến mặt phẳng $(A'BD)$.`, d: e % 3 === 0 ? `${e / 3 === 1 ? '' : e / 3}\\sqrt3` : `\\dfrac{${e}\\sqrt3}{3}` }; },
      (r) => { const m = r.i(2, 4), n = r.i(0, m - 1); const x0 = 2 ** m, a = 2 ** m - 2 ** n; return { c: 'Phương trình lôgarit', h: `Giải phương trình $\\log_2 x+\\log_2${tru('x', a)}=${m + n}$.`, d: `x=${x0}` }; },
      (r) => { const p = r.i(5, 9), q = r.i(4, 9); return { c: 'Quy tắc xác suất', h: `Hai xạ thủ bắn độc lập, xác suất trúng đích lần lượt là $${so(p / 10)}$ và $${so(q / 10)}$. Tính xác suất có đúng một người bắn trúng.`, d: tp(p * (10 - q) + q * (10 - p), 100) }; },
      (r) => { const u1 = r.k(-6, 6), [n, d] = r.p([[1, 2], [1, 3], [-1, 2], [2, 3]]); return { c: 'Cấp số nhân lùi vô hạn', h: `Cấp số nhân lùi vô hạn có $u_1=${u1}$ và công bội $q=\\dfrac{${n}}{${d}}$. Tính tổng $S=u_1+u_2+u_3+\\dots$.`, d: `S=${ps(u1 * d, d - n)}` }; },
      (r) => { const k = r.i(2, 6); return { c: 'Phương trình lượng giác', h: `Tìm nghiệm dương nhỏ nhất của phương trình $\\cos ${k}x=0$.`, d: `x=\\dfrac{\\pi}{${2 * k}}` }; },
      (r) => { const t = r.k(-3, 3), c = r.i(-5, 5); return { c: 'Hệ số góc tiếp tuyến', h: `Tìm hệ số góc nhỏ nhất của các tiếp tuyến của đồ thị hàm số $y=${dt([[1, 'x^3'], [3 * t, 'x^2'], [c, 'x']])}$.`, d: String(c - 3 * t * t) }; },
      (r) => { const k = r.i(1, 6); return { c: 'Tích phân', h: `Tính $\\displaystyle\\int_0^{${k}}\\dfrac{dx}{(x+1)^2}$.`, d: ps(k, k + 1) }; },
    ],
  },
  12: {
    cb: [
      (r) => { let a, b, c; do { a = r.k(-4, 4); b = r.i(-5, 5); c = r.k(-4, 4); } while (a * c + b === 0); return { c: 'Tiệm cận', h: `Tìm tiệm cận đứng và tiệm cận ngang của đồ thị $y=\\dfrac{${dt([[a, 'x'], [b, '']])}}{${dt([[1, 'x'], [-c, '']])}}$.`, d: `x=${c},\\ y=${a}` }; },
      (r) => { const v = Array.from({ length: 6 }, () => r.i(-4, 4)); return { c: 'Vectơ Oxyz', h: `Cho $\\overrightarrow{a}=(${v[0]};${v[1]};${v[2]})$, $\\overrightarrow{b}=(${v[3]};${v[4]};${v[5]})$. Tính $\\overrightarrow{a}\\cdot\\overrightarrow{b}$.`, d: String(v[0] * v[3] + v[1] * v[4] + v[2] * v[5]) }; },
      (r) => { const a = 2 * r.k(-3, 3), b = r.i(-5, 5), k = r.i(1, 4); return { c: 'Tích phân', h: `Tính $\\displaystyle\\int_0^{${k}}(${dt([[a, 'x'], [b, '']])})\\,dx$.`, d: String((a * k * k) / 2 + b * k) }; },
      (r) => { const A = [r.i(-4, 4), r.i(-4, 4), r.i(-4, 4)], B = A.map((x) => x + 2 * r.i(-3, 3)); return { c: 'Toạ độ Oxyz', h: `Cho $A(${A.join(';')})$, $B(${B.join(';')})$. Tìm toạ độ trung điểm $I$ của $AB$.`, d: `I(${A.map((x, i) => (x + B[i]) / 2).join(';')})` }; },
      (r) => { const [a, b, c] = [r.i(-4, 4), r.i(-4, 4), r.i(-4, 4)], R = r.i(1, 5); const t = (v, x) => (v === 0 ? `${x}^2` : `${tru(x, v)}^2`); return { c: 'Mặt cầu', h: `Tìm tâm và bán kính mặt cầu $${t(a, 'x')}+${t(b, 'y')}+${t(c, 'z')}=${R * R}$.`, d: `I(${a};${b};${c}),\\ R=${R}` }; },
      (r) => { const a = r.p([4, 5, 8]), k = r.i(1, a - 1); return { c: 'Xác suất có điều kiện', h: `Cho $P(A)=${so(a / 10)}$, $P(AB)=${so(k / 10)}$. Tính $P(B\\mid A)$.`, d: tp(k, a) }; },
      (r) => { const a = r.i(1, 4), x0 = r.i(0, 3), b = r.i(1, 4); return { c: 'Đạo hàm', h: `Tính đạo hàm của hàm số $y=\\ln(${dt([[a, 'x'], [b, '']])})$ tại $x=${x0}$.`, d: `y'(${x0})=${ps(a, a * x0 + b)}` }; },
      (r) => { const a = r.i(1, 4); return { c: 'Tích phân', h: `Tính $\\displaystyle\\int_0^1 e^{${a}x}\\,dx$.`, d: a === 1 ? 'e-1' : `\\dfrac{e^{${a}}-1}{${a}}` }; },
      (r) => { const a = r.p([2, 3, 5]), m = r.i(-3, 3), k = r.i(1, 5); const mu = m === 0 ? '' : m > 0 ? '+' + m : String(m); return { c: 'Phương trình mũ', h: `Giải phương trình $${a}^{x${mu}}=${a}^{${k}}$.`, d: `x=${k - m}` }; },
      (r) => { const [a, b, L] = r.p([[3, 4, 5], [5, 12, 13], [6, 8, 10]]), z = r.i(-5, 5); const x = r.p([a, -a]), y = r.p([b, -b]); return { c: 'Toạ độ Oxyz', h: `Tính khoảng cách từ $M(${x};${y};${z})$ đến trục $Oz$.`, d: String(L) }; },
    ],
    vd: [
      (r) => { const p = r.i(1, 3), lon = r.i(0, 1); return { c: 'GTLN – GTNN', h: `Tìm giá trị ${lon ? 'lớn' : 'nhỏ'} nhất của $y=${dt([[1, 'x^3'], [-3 * p * p, 'x']])}$ trên đoạn $[0;${2 * p}]$.`, d: String(lon ? 2 * p ** 3 : -2 * p ** 3) }; },
      (r) => { const [a, b, c] = r.p([[1, 2, 2], [2, 1, 2], [2, -1, 2], [1, -2, 2], [2, 2, -1]]), d = r.i(-9, 9), M = [r.i(-3, 3), r.i(-3, 3), r.i(-3, 3)]; return { c: 'Phương trình mặt phẳng', h: `Tính khoảng cách từ $M(${M.join(';')})$ đến mặt phẳng $(P): ${dt([[a, 'x'], [b, 'y'], [c, 'z'], [d, '']])}=0$.`, d: ps(Math.abs(a * M[0] + b * M[1] + c * M[2] + d), 3) }; },
      (r) => { const k = r.i(1, 4); return { c: 'Ứng dụng tích phân', h: `Tính diện tích hình phẳng giới hạn bởi $y=x^2$ và $y=${k === 1 ? '' : k}x$.`, d: ps(k ** 3, 6) }; },
      (r) => { const f = r.i(1, 5), g = r.i(1, 6); return { c: 'Độ phân tán', h: `Mẫu ghép nhóm có giá trị đại diện $10,\\ 20,\\ 30$ với tần số lần lượt $${f},\\ ${g},\\ ${f}$. Tính phương sai.`, d: `s^2=${tp(200 * f, 2 * f + g)}` }; },
      (r) => { const a = r.p([40, 50, 60, 70]), p = r.i(1, 5), q = r.i(1, 5); return { c: 'Xác suất toàn phần', h: `Máy I sản xuất ${a}% sản phẩm (tỉ lệ lỗi ${p}%), máy II sản xuất phần còn lại (tỉ lệ lỗi ${q}%). Tính xác suất lấy ngẫu nhiên được một sản phẩm lỗi.`, d: tp(a * p + (100 - a) * q, 10000) }; },
      (r) => { const A = [r.i(-3, 3), r.i(-3, 3), r.i(-3, 3)], n = [r.k(-3, 3), r.i(-3, 3), r.k(-3, 3)]; return { c: 'Phương trình mặt phẳng', h: `Viết phương trình mặt phẳng đi qua $A(${A.join(';')})$ và có vectơ pháp tuyến $\\overrightarrow{n}=(${n.join(';')})$.`, d: `${dt([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [-(n[0] * A[0] + n[1] * A[1] + n[2] * A[2]), '']])}=0` }; },
      (r) => { const p = r.i(1, 3); return { c: 'Cực trị', h: `Tính giá trị cực tiểu của hàm số $y=x^3-${3 * p * p}x$.`, d: String(-2 * p ** 3) }; },
      (r) => { const a = r.i(1, 6), b = r.i(1, 6); return { c: 'Thể tích khối chóp', h: `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $${a}$, $SA$ vuông góc với đáy và $SA=${b}$. Tính thể tích khối chóp.`, d: `V=${ps(a * a * b, 3)}` }; },
      (r) => { const a = r.i(1, 4); return { c: 'Bất phương trình lôgarit', h: `Giải bất phương trình $\\log_2 x>${a}$.`, d: `S=(${2 ** a};+\\infty)` }; },
      (r) => { const a = r.i(-3, 3), k = r.i(1, 4); return { c: 'Tích phân', h: `Tính $\\displaystyle\\int_0^{${k}}(${dt([[1, 'x'], [a, '']])})^2\\,dx$.`, d: ps((k + a) ** 3 - a ** 3, 3) }; },
    ],
    nc: [
      (r) => { const a = r.k(-2, 2); return { c: 'Tính đơn điệu', h: `Tìm $m$ để hàm số $y=${dt([[1, 'x^3'], [-3 * a, 'x^2']])}+mx$ đồng biến trên $\\mathbb R$.`, d: `m\\ge ${3 * a * a}` }; },
      (r) => { const a = r.p([40, 50, 60, 70]), p = r.i(1, 5), q = r.i(1, 5); return { c: 'Công thức Bayes', h: `Máy I sản xuất ${a}% sản phẩm (tỉ lệ lỗi ${p}%), máy II sản xuất phần còn lại (tỉ lệ lỗi ${q}%). Lấy được một sản phẩm lỗi, tính xác suất nó do máy I sản xuất.`, d: ps(a * p, a * p + (100 - a) * q) }; },
      (r) => { const k = r.i(1, 6); return { c: 'Thể tích tròn xoay', h: `Tính thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y=\\sqrt x$, $y=0$, $x=${k}$ quanh trục $Ox$.`, d: k % 2 === 0 ? `V=${k * k / 2}\\pi` : `V=\\dfrac{${k * k}\\pi}{2}` }; },
      (r) => { const [a, b, c] = r.p([[1, 2, 2], [2, 1, 2], [2, -1, 2], [1, -2, 2]]), d1 = r.i(-9, 9); let d2; do { d2 = r.i(-9, 9); } while (d2 === d1); return { c: 'Mặt phẳng song song', h: `Tính khoảng cách giữa hai mặt phẳng $${dt([[a, 'x'], [b, 'y'], [c, 'z'], [d1, '']])}=0$ và $${dt([[a, 'x'], [b, 'y'], [c, 'z'], [d2, '']])}=0$.`, d: ps(Math.abs(d1 - d2), 3) }; },
      (r) => { const a = r.k(-3, 3), b = r.k(-4, 4); return { c: 'Tích phân', h: `Tính $\\displaystyle\\int_1^{2}\\left(${dt([[a, 'x^2']])}${b > 0 ? '+' : '-'}\\dfrac{${Math.abs(b)}}{x^2}\\right)dx$.`, d: ps(14 * a + 3 * b, 6) }; },
      (r) => { const a = r.p([2, 4, 6]), b = r.i(1, 10), T = r.i(2, 10); return { c: 'Tích phân thực tế', h: `Một vật chuyển động với vận tốc $v(t)=${dt([[a, 't'], [b, '']])}$ (m/s). Tính quãng đường vật đi được trong ${T} giây đầu.`, d: `${(a * T * T) / 2 + b * T}\\ \\text{m}` }; },
      (r) => { const p = r.i(1, 3), q = r.i(-5, 5); return { c: 'Số nghiệm', h: `Tìm $m$ để phương trình $${dt([[1, 'x^3'], [-3 * p * p, 'x'], [q, '']])}=m$ có ba nghiệm phân biệt.`, d: `${q - 2 * p ** 3}<m<${q + 2 * p ** 3}` }; },
      (r) => { const c = r.i(-5, 5); return { c: 'Giá trị nhỏ nhất', h: `Tìm $m$ để giá trị nhỏ nhất của hàm số $y=x^3-3x+m$ trên đoạn $[0;2]$ bằng ${c}.`, d: `m=${c + 2}` }; },
      (r) => { const p = r.i(0, 2), q = r.i(p + 1, 3); const s = 2 ** p + 2 ** q, pr = 2 ** (p + q); return { c: 'Phương trình mũ', h: `Giải phương trình $4^x-${s}\\cdot 2^x+${pr}=0$.`, d: `S=\\{${p};${q}\\}` }; },
      (r) => { const m = r.i(1, 4); return { c: 'Diện tích hình phẳng', h: `Tính diện tích hình phẳng giới hạn bởi parabol $y=x^2$ và đường thẳng $y=${m * m}$.`, d: `S=${ps(4 * m ** 3, 3)}` }; },
    ],
  },
};

// Bộ sinh số ngẫu nhiên theo hạt giống (mulberry32)
export const taoR = (chuoi) => {
  let h = 1779033703 ^ chuoi.length;
  for (let i = 0; i < chuoi.length; i++) { h = Math.imul(h ^ chuoi.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let s = h >>> 0;
  const f = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = { f };
  r.i = (a, b) => a + Math.floor(f() * (b - a + 1));
  r.k = (a, b) => { let x; do { x = r.i(a, b); } while (x === 0); return x; }; // khác 0
  r.p = (ds) => ds[Math.floor(f() * ds.length)];
  return r;
};

export const boCau = (lop, muc, ngay) => {
  const r = taoR(`${ngay}|${lop}|${muc}`);
  const ds = [...MAU[lop][muc]];
  for (let i = ds.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [ds[i], ds[j]] = [ds[j], ds[i]]; }
  return ds.slice(0, 5).map((g) => g(r));
};

// ===== Mỗi ngày một đề =====
// Ma trận của một đề: số câu theo từng mức độ (tổng 5 câu).
export const MA_TRAN = [{ muc: 'cb', so: 2 }, { muc: 'vd', so: 2 }, { muc: 'nc', so: 1 }];
const TEN_MUC = Object.fromEntries(MUC.map((m) => [m.id, m.ten]));

// Rút một đề từ kho theo ma trận. Cùng lớp và cùng ngày thì ra cùng một đề.
// Ưu tiên không trùng chủ đề trong cùng một đề; nếu kho không đủ chủ đề thì cho phép trùng.
export const boDe = (lop, ngay) => {
  const r = taoR(`de|${ngay}|${lop}`);
  const dau = new Set(); // chủ đề đã dùng trong đề
  const de = [];
  for (const { muc, so } of MA_TRAN) {
    const pool = [...MAU[lop][muc]];
    for (let k = pool.length - 1; k > 0; k--) { const j = Math.floor(r.f() * (k + 1)); [pool[k], pool[j]] = [pool[j], pool[k]]; }
    const dung = new Set(); let lay = 0;
    for (const uuTien of [true, false]) {
      pool.forEach((g, idx) => {
        if (lay >= so || dung.has(idx)) return;
        const q = g(r);
        if (uuTien && dau.has(q.c)) return;
        dung.add(idx); dau.add(q.c); lay++;
        de.push({ ...q, muc, tenMuc: TEN_MUC[muc] });
      });
    }
  }
  return de;
};
