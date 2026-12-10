// Toán 9 và ôn thi vào lớp 10: nội dung tự viết, kiểm tra lại từng đáp án.
// Mỗi câu trắc nghiệm: h (đề), p (4 phương án), d (chỉ số đáp án đúng), g (lời giải ngắn), mang (mảng chương).

export const CHUONG9 = [
  {
    so: 'A1', ten: 'Căn bậc hai, căn thức', khoi: 'Đại số',
    congThuc: [
      ['Điều kiện có nghĩa', '\\sqrt{A}\\text{ có nghĩa} \\iff A\\ge 0'],
      ['Bình phương', '\\sqrt{A^2}=|A|'],
      ['Nhân, chia', '\\sqrt{AB}=\\sqrt A\\cdot\\sqrt B,\\quad \\sqrt{\\dfrac AB}=\\dfrac{\\sqrt A}{\\sqrt B}\\ (A,B\\ge0,\\ B\\ne0)'],
    ],
  },
  {
    so: 'A2', ten: 'Hệ hai phương trình bậc nhất hai ẩn', khoi: 'Đại số',
    congThuc: [
      ['Dạng', '\\begin{cases}a_1x+b_1y=c_1\\\\a_2x+b_2y=c_2\\end{cases}'],
      ['Phương pháp', 'Thế hoặc cộng đại số để khử một ẩn'],
    ],
  },
  {
    so: 'A3', ten: 'Hàm số y = ax² (a ≠ 0)', khoi: 'Đại số',
    congThuc: [
      ['Đồ thị', 'y=ax^2\\ \\text{là parabol đỉnh } O(0;0)'],
      ['Tính đồng biến', 'a>0: đồng biến khi x>0; a<0: đồng biến khi x<0'],
    ],
  },
  {
    so: 'A4', ten: 'Phương trình bậc hai một ẩn', khoi: 'Đại số',
    congThuc: [
      ['Biệt thức', '\\Delta=b^2-4ac'],
      ['Nghiệm', 'x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}\\ (\\Delta\\ge0)'],
    ],
  },
  {
    so: 'A5', ten: 'Hệ thức Vi-ét', khoi: 'Đại số',
    congThuc: [
      ['Tổng và tích nghiệm', 'x_1+x_2=-\\dfrac{b}{a},\\qquad x_1x_2=\\dfrac{c}{a}'],
    ],
  },
  {
    so: 'H1', ten: 'Hệ thức lượng trong tam giác vuông', khoi: 'Hình học',
    congThuc: [
      ['Cạnh góc vuông', "b^2=a\\cdot b',\\qquad c^2=a\\cdot c'"],
      ['Đường cao', "h^2=b'\\cdot c',\\qquad ah=bc"],
      ['Nghịch đảo', '\\dfrac{1}{h^2}=\\dfrac{1}{b^2}+\\dfrac{1}{c^2}'],
    ],
  },
  {
    so: 'H2', ten: 'Tỉ số lượng giác của góc nhọn', khoi: 'Hình học',
    congThuc: [
      ['Định nghĩa', '\\sin\\alpha=\\dfrac{\\text{đối}}{\\text{huyền}},\\ \\cos\\alpha=\\dfrac{\\text{kề}}{\\text{huyền}},\\ \\tan\\alpha=\\dfrac{\\text{đối}}{\\text{kề}}'],
      ['Liên hệ', '\\sin^2\\alpha+\\cos^2\\alpha=1'],
    ],
  },
  {
    so: 'H3', ten: 'Đường tròn', khoi: 'Hình học',
    congThuc: [
      ['Góc nội tiếp', '\\widehat{BAC}=\\tfrac12\\,\\text{sđ cung } BC'],
      ['Góc ở tâm', '\\widehat{BOC}=\\text{sđ cung } BC'],
      ['Tứ giác nội tiếp', '\\widehat A+\\widehat C=180^\\circ'],
    ],
  },
  {
    so: 'H4', ten: 'Hình trụ, hình nón, hình cầu', khoi: 'Hình học',
    congThuc: [
      ['Trụ', 'S_{xq}=2\\pi rh,\\quad V=\\pi r^2h'],
      ['Nón', 'S_{xq}=\\pi rl,\\quad V=\\tfrac13\\pi r^2h'],
      ['Cầu', 'S=4\\pi r^2,\\quad V=\\tfrac43\\pi r^3'],
    ],
  },
];

// Ngân hàng trắc nghiệm (câu tự viết). Đáp án được tính lại trong từng dòng ghi chú.
export const BANK9 = [
  { id: 'A1-1', mang: 'A1', h: 'Giá trị của $\\sqrt{16}$ bằng', p: ['$8$', '$4$', '$2$', '$16$'], d: 1, g: '$\\sqrt{16}=4$ vì $4^2=16$ và $4\\ge0$.' },
  { id: 'A1-2', mang: 'A1', h: 'Rút gọn $\\sqrt{12}$ ta được', p: ['$2\\sqrt3$', '$3\\sqrt2$', '$\\sqrt6$', '$4\\sqrt3$'], d: 0, g: '$\\sqrt{12}=\\sqrt{4\\cdot3}=2\\sqrt3$.' },
  { id: 'A1-3', mang: 'A1', h: 'Điều kiện xác định của $\\sqrt{x-3}$ là', p: ['$x\\ge3$', '$x>3$', '$x\\le3$', '$x\\ne3$'], d: 0, g: 'Cần $x-3\\ge0$.' },
  { id: 'A1-4', mang: 'A1', h: 'Giá trị của $(\\sqrt5-1)(\\sqrt5+1)$ bằng', p: ['$2\\sqrt5$', '$6$', '$4$', '$-4$'], d: 2, g: '$(\\sqrt5)^2-1^2=5-1=4$.' },
  { id: 'A1-5', mang: 'A1', h: 'Với $x=-3$, giá trị của $\\sqrt{x^2}$ bằng', p: ['$-3$', '$9$', '$-9$', '$3$'], d: 3, g: '$\\sqrt{x^2}=|x|=|-3|=3$.' },
  { id: 'A2-1', mang: 'A2', h: 'Nghiệm của hệ $\\begin{cases}x+y=5\\\\x-y=1\\end{cases}$ là', p: ['$(3;2)$', '$(2;3)$', '$(4;1)$', '$(5;0)$'], d: 0, g: 'Cộng hai phương trình: $2x=6$, $x=3$, suy ra $y=2$.' },
  { id: 'A2-2', mang: 'A2', h: 'Nghiệm của hệ $\\begin{cases}2x-y=3\\\\x+y=6\\end{cases}$ là', p: ['$(2;1)$', '$(3;3)$', '$(4;2)$', '$(1;4)$'], d: 1, g: 'Cộng hai phương trình: $3x=9$, $x=3$, suy ra $y=3$.' },
  { id: 'A3-1', mang: 'A3', h: 'Điểm nào thuộc parabol $y=x^2$?', p: ['$(3;6)$', '$(1;2)$', '$(-2;4)$', '$(2;-4)$'], d: 2, g: 'Thay $x=-2$: $y=4$. Các điểm khác không thỏa mãn.' },
  { id: 'A3-2', mang: 'A3', h: 'Hàm số $y=-2x^2$ đồng biến trên khoảng', p: ['$(0;+\\infty)$', '$(-\\infty;0)$', '$\\mathbb R$', '$(-1;1)$'], d: 1, g: 'Vì $a=-2<0$ nên hàm số đồng biến khi $x<0$.' },
  { id: 'A4-1', mang: 'A4', h: 'Biệt thức $\\Delta$ của phương trình $2x^2-3x+1=0$ bằng', p: ['$-1$', '$9$', '$1$', '$17$'], d: 2, g: '$\\Delta=(-3)^2-4\\cdot2\\cdot1=1$.' },
  { id: 'A4-2', mang: 'A4', h: 'Phương trình $x^2-4=0$ có tập nghiệm là', p: ['$\\{2\\}$', '$\\{\\pm2\\}$', '$\\{\\pm4\\}$', '$\\{\\pm\\sqrt2\\}$'], d: 1, g: '$x^2=4$ nên $x=\\pm2$.' },
  { id: 'A5-1', mang: 'A5', h: 'Tổng hai nghiệm của phương trình $x^2-7x+10=0$ bằng', p: ['$-7$', '$7$', '$10$', '$-10$'], d: 1, g: 'Theo Vi-ét, $x_1+x_2=-\\dfrac{b}{a}=7$.' },
  { id: 'A5-2', mang: 'A5', h: 'Tích hai nghiệm của phương trình $2x^2+5x-3=0$ bằng', p: ['$\\dfrac52$', '$-\\dfrac32$', '$\\dfrac32$', '$-\\dfrac52$'], d: 1, g: 'Theo Vi-ét, $x_1x_2=\\dfrac{c}{a}=\\dfrac{-3}{2}$.' },
  { id: 'H1-1', mang: 'H1', h: 'Tam giác vuông có hai cạnh góc vuông $3$ và $4$, cạnh huyền $5$. Đường cao ứng với cạnh huyền bằng', p: ['$2{,}5$', '$3{,}5$', '$1{,}2$', '$2{,}4$'], d: 3, g: '$h=\\dfrac{3\\cdot4}{5}=\\dfrac{12}{5}=2{,}4$.' },
  { id: 'H2-1', mang: 'H2', h: '$\\sin30^\\circ$ bằng', p: ['$\\dfrac{\\sqrt3}{2}$', '$\\dfrac{\\sqrt2}{2}$', '$1$', '$\\dfrac12$'], d: 3, g: 'Giá trị đặc biệt: $\\sin30^\\circ=\\dfrac12$.' },
  { id: 'H3-1', mang: 'H3', h: 'Một góc nội tiếp chắn cung $80^\\circ$ có số đo bằng', p: ['$80^\\circ$', '$160^\\circ$', '$40^\\circ$', '$20^\\circ$'], d: 2, g: 'Góc nội tiếp bằng nửa cung bị chắn: $\\dfrac{80^\\circ}{2}=40^\\circ$.' },
  { id: 'H3-2', mang: 'H3', h: 'Góc ở tâm $70^\\circ$ chắn một cung. Góc nội tiếp cùng chắn cung đó bằng', p: ['$70^\\circ$', '$35^\\circ$', '$110^\\circ$', '$140^\\circ$'], d: 1, g: 'Góc nội tiếp bằng nửa góc ở tâm cùng chắn cung: $35^\\circ$.' },
  { id: 'H3-3', mang: 'H3', h: 'Góc giữa tiếp tuyến và bán kính đi qua tiếp điểm bằng', p: ['$60^\\circ$', '$45^\\circ$', '$90^\\circ$', '$180^\\circ$'], d: 2, g: 'Tiếp tuyến vuông góc với bán kính tại tiếp điểm.' },
  { id: 'H3-4', mang: 'H3', h: 'Tứ giác $ABCD$ nội tiếp đường tròn. Tổng hai góc đối diện $\\widehat A$ và $\\widehat C$ bằng', p: ['$90^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'], d: 1, g: 'Tứ giác nội tiếp có tổng hai góc đối bằng $180^\\circ$.' },
  { id: 'H3-5', mang: 'H3', h: 'Đường tròn bán kính $3$ có diện tích bằng', p: ['$6\\pi$', '$3\\pi$', '$27\\pi$', '$9\\pi$'], d: 3, g: '$S=\\pi r^2=9\\pi$.' },
  { id: 'H4-1', mang: 'H4', h: 'Thể tích hình cầu bán kính $3$ bằng', p: ['$12\\pi$', '$27\\pi$', '$36\\pi$', '$108\\pi$'], d: 2, g: '$V=\\dfrac43\\pi r^3=\\dfrac43\\pi\\cdot27=36\\pi$.' },
  { id: 'H4-2', mang: 'H4', h: 'Hình trụ bán kính đáy $2$, chiều cao $5$ có diện tích xung quanh bằng', p: ['$10\\pi$', '$20\\pi$', '$28\\pi$', '$40\\pi$'], d: 1, g: '$S_{xq}=2\\pi rh=2\\pi\\cdot2\\cdot5=20\\pi$.' },
];
