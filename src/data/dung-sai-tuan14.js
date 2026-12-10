// Mỗi ngày một câu đúng sai — tuần 14 (PPCT 2026–2027), mỗi lớp 4 câu, mỗi câu 4 mệnh đề, theo 4 mức độ.
// Ghi chú: tuần 14 được tính từ tuần 1 bắt đầu thứ Hai 07/09/2026 (PPCT không ghi ngày cụ thể; cần xác nhận lại).
// Mọi đáp án số đã được kiểm tra bằng tính toán lại (bảng tần số, Vi-ét, giới hạn, tổng chuỗi, tứ phân vị).
// Câu VDC lấy ý tưởng từ dạng bài tối ưu và tổng chuỗi trong các đề học sinh giỏi, viết lại hoàn toàn.

export const DUNG_SAI_TUAN14 = [
  // ---------- LỚP 10: Bài 13 — Các số đặc trưng đo xu thế trung tâm ----------
  {
    id: 'L10-NB', lop: 10, tuan: 14, chuDe: 'Số trung bình, trung vị, mốt của mẫu số liệu không ghép nhóm', mucDo: 'Nhận biết',
    de: 'Cho mẫu số liệu: $2;\\ 3;\\ 3;\\ 5;\\ 7;\\ 8;\\ 8;\\ 8;\\ 10$. Xét tính đúng sai của các mệnh đề sau.',
    menh: [
      { t: 'Số trung bình của mẫu bằng $6$.', dung: true },
      { t: 'Trung vị của mẫu bằng $6$.', dung: false },
      { t: 'Mốt của mẫu là $8$.', dung: true },
      { t: 'Mốt của mẫu là $3$.', dung: false },
    ],
    loiGiai: [
      'Số phần tử $n=9$. Tổng các số: $2+3+3+5+7+8+8+8+10=54$, nên $\\bar x=\\dfrac{54}{9}=6$. Mệnh đề a đúng.',
      'Mẫu đã sắp xếp sẵn, số thứ 5 là $7$, nên trung vị $M_e=7$ (không phải $6$). Mệnh đề b sai.',
      'Số $8$ xuất hiện $3$ lần, nhiều nhất, nên mốt là $8$. Mệnh đề c đúng.',
      'Số $3$ chỉ xuất hiện $2$ lần, không phải số xuất hiện nhiều nhất. Mệnh đề d sai.',
    ],
  },
  {
    id: 'L10-TH', lop: 10, tuan: 14, chuDe: 'Số đặc trưng của mẫu cho dưới dạng bảng tần số', mucDo: 'Thông hiểu',
    de: 'Điều tra số con của $10$ gia đình, kết quả cho ở bảng tần số: số con $1$ có $2$ gia đình; số con $2$ có $5$ gia đình; số con $3$ có $2$ gia đình; số con $4$ có $1$ gia đình. Xét tính đúng sai.',
    menh: [
      { t: 'Số trung bình của mẫu là $2{,}2$.', dung: true },
      { t: 'Trung vị của mẫu là $2{,}5$.', dung: false },
      { t: 'Mốt của mẫu là $2$.', dung: true },
      { t: 'Số trung bình lớn hơn trung vị.', dung: true },
    ],
    loiGiai: [
      'Tổng số con: $1\\cdot2+2\\cdot5+3\\cdot2+4\\cdot1=22$, chia cho $n=10$ được $\\bar x=2{,}2$. Mệnh đề a đúng.',
      'Sắp xếp $10$ giá trị: $1;1;2;2;2;2;2;3;3;4$. Trung vị là trung bình của số thứ 5 và thứ 6, đều bằng $2$, nên $M_e=2$ (không phải $2{,}5$). Mệnh đề b sai.',
      'Giá trị $2$ có tần số $5$ là lớn nhất, nên mốt là $2$. Mệnh đề c đúng.',
      'Ta có $2{,}2>2=M_e$. Mệnh đề d đúng.',
    ],
  },
  {
    id: 'L10-VD', lop: 10, tuan: 14, chuDe: 'Tìm dữ liệu chưa biết từ số trung bình', mucDo: 'Vận dụng',
    de: 'Mẫu số liệu gồm $6$ số: $4;\\ 7;\\ x;\\ 9;\\ 10;\\ 6$, biết số trung bình của mẫu bằng $7$. Xét tính đúng sai.',
    menh: [
      { t: '$x=6$.', dung: true },
      { t: 'Trung vị của mẫu bằng $6{,}5$.', dung: true },
      { t: 'Khoảng biến thiên của mẫu bằng $6$.', dung: true },
      { t: 'Nếu thay $x$ bằng $8$ thì số trung bình tăng thêm $1$.', dung: false },
    ],
    loiGiai: [
      'Từ $\\dfrac{4+7+x+9+10+6}{6}=7$ suy ra $36+x=42$, nên $x=6$. Mệnh đề a đúng.',
      'Với $x=6$, mẫu sắp xếp là $4;6;6;7;9;10$. Trung vị là $\\dfrac{6+7}{2}=6{,}5$. Mệnh đề b đúng.',
      'Khoảng biến thiên $R=\\max-\\min=10-4=6$. Mệnh đề c đúng.',
      'Thay $x=8$: tổng là $44$, trung bình là $\\dfrac{44}{6}=7+\\dfrac13$, tăng $\\dfrac13$ chứ không phải $1$. Mệnh đề d sai.',
    ],
  },
  {
    id: 'L10-VDC', lop: 10, tuan: 14, chuDe: 'Số trung bình là điểm cực tiểu của tổng bình phương độ lệch (tư duy tối ưu)', mucDo: 'Vận dụng cao',
    de: 'Cho mẫu $x_1,x_2,\\dots,x_n$ có số trung bình $\\bar x$. Xét hàm $f(c)=\\sum_{i=1}^{n}(x_i-c)^2$ với $c$ là số thực. Xét tính đúng sai.',
    menh: [
      { t: '$f(c)$ đạt giá trị nhỏ nhất khi $c=\\bar x$.', dung: true },
      { t: 'Giá trị nhỏ nhất của $f(c)$ bằng $\\sum_{i=1}^{n}(x_i-\\bar x)^2$.', dung: true },
      { t: 'Tồn tại mẫu có số trung bình nằm ngoài đoạn $[\\min x_i;\\ \\max x_i]$.', dung: false },
      { t: 'Nếu cộng cùng một số $k$ vào mọi $x_i$ thì số trung bình tăng $k$ và trung vị tăng $k$.', dung: true },
    ],
    loiGiai: [
      'Viết $x_i-c=(x_i-\\bar x)+(\\bar x-c)$ rồi khai triển. Vì $\\sum(x_i-\\bar x)=0$ nên $f(c)=\\sum(x_i-\\bar x)^2+n(\\bar x-c)^2$. Số hạng thứ hai không âm và bằng $0$ khi $c=\\bar x$. Mệnh đề a đúng.',
      'Từ biểu thức trên, khi $c=\\bar x$ thì $f(\\bar x)=\\sum(x_i-\\bar x)^2$. Mệnh đề b đúng.',
      'Số trung bình luôn nằm giữa $\\min x_i$ và $\\max x_i$, vì $\\bar x=\\dfrac1n\\sum x_i$ là trung bình cộng của các số đó. Mệnh đề c sai.',
      'Khi cộng $k$ vào mọi số, tổng tăng $nk$, trung bình tăng $k$. Thứ tự các số không đổi nên trung vị cũng tăng $k$. Mệnh đề d đúng.',
    ],
  },

  // ---------- LỚP 11: Bài 15 — Giới hạn của dãy số; Bài 16 — Giới hạn của hàm số (tuần 14) ----------
  {
    id: 'L11-NB', lop: 11, tuan: 14, chuDe: 'Giới hạn dãy số cơ bản', mucDo: 'Nhận biết',
    de: 'Xét tính đúng sai của các mệnh đề sau.',
    menh: [
      { t: '$\\lim\\dfrac{1}{n^2}=0$.', dung: true },
      { t: '$\\lim\\dfrac{3n-1}{n+2}=3$.', dung: true },
      { t: '$\\lim(-2)^n=0$.', dung: false },
      { t: '$\\lim n=0$.', dung: false },
    ],
    loiGiai: [
      '$\\dfrac1{n^2}\\to0$ vì $\\dfrac1n\\to0$. Mệnh đề a đúng.',
      'Chia tử và mẫu cho $n$: $\\dfrac{3n-1}{n+2}=\\dfrac{3-\\frac1n}{1+\\frac2n}\\to3$. Mệnh đề b đúng.',
      '$(-2)^n$ có độ lớn tăng không giới hạn nên không có giới hạn hữu hạn; không thể bằng $0$. Mệnh đề c sai.',
      '$n\\to+\\infty$, không hội tụ về $0$. Mệnh đề d sai.',
    ],
  },
  {
    id: 'L11-TH', lop: 11, tuan: 14, chuDe: 'Giới hạn dạng phân thức và dạng căn; nguyên lí kẹp', mucDo: 'Thông hiểu',
    de: 'Xét tính đúng sai của các mệnh đề sau.',
    menh: [
      { t: '$\\lim\\dfrac{2n^2+n}{3n^2-1}=\\dfrac23$.', dung: true },
      { t: '$\\lim\\left(\\sqrt{n^2+n}-n\\right)=\\dfrac12$.', dung: true },
      { t: '$\\lim\\dfrac{n+1}{n^2+1}=1$.', dung: false },
      { t: '$\\lim\\dfrac{\\sin n}{n}=0$.', dung: true },
    ],
    loiGiai: [
      'Chia tử và mẫu cho $n^2$: $\\dfrac{2+\\frac1n}{3-\\frac1{n^2}}\\to\\dfrac23$. Mệnh đề a đúng.',
      'Nhân liên hợp: $\\sqrt{n^2+n}-n=\\dfrac{n}{\\sqrt{n^2+n}+n}=\\dfrac{1}{\\sqrt{1+\\frac1n}+1}\\to\\dfrac12$. Mệnh đề b đúng.',
      'Chia cho $n^2$: $\\dfrac{\\frac1n+\\frac1{n^2}}{1+\\frac1{n^2}}\\to0$, không phải $1$. Mệnh đề c sai.',
      'Vì $|\\sin n|\\le1$ nên $\\left|\\dfrac{\\sin n}{n}\\right|\\le\\dfrac1n\\to0$; theo nguyên lí kẹp, giới hạn bằng $0$. Mệnh đề d đúng.',
    ],
  },
  {
    id: 'L11-VD', lop: 11, tuan: 14, chuDe: 'Tổng của cấp số nhân lùi vô hạn và số thập phân vô hạn tuần hoàn', mucDo: 'Vận dụng',
    de: 'Xét tính đúng sai của các mệnh đề sau.',
    menh: [
      { t: '$\\displaystyle\\sum_{n=1}^{\\infty}\\left(\\dfrac12\\right)^n=1$.', dung: true },
      { t: '$\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\dfrac13\\right)^n=\\dfrac34$.', dung: true },
      { t: 'Số thập phân vô hạn tuần hoàn $0{,}(45)$ bằng $\\dfrac{5}{11}$.', dung: true },
      { t: '$\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n(n+1)}=\\dfrac12$.', dung: false },
    ],
    loiGiai: [
      'Cấp số nhân lùi vô hạn có $u_1=\\dfrac12$, $q=\\dfrac12$, tổng $S=\\dfrac{u_1}{1-q}=1$. Mệnh đề a đúng.',
      'Chuỗi bắt đầu từ $n=0$ với $u_0=1$, $q=-\\dfrac13$: $S=\\dfrac{1}{1+\\frac13}=\\dfrac34$. Mệnh đề b đúng.',
      '$0{,}(45)=\\dfrac{45}{99}=\\dfrac{5}{11}$. Mệnh đề c đúng.',
      'Dùng $\\dfrac1{n(n+1)}=\\dfrac1n-\\dfrac1{n+1}$, tổng rút gọn bằng $\\lim\\left(1-\\dfrac1{N+1}\\right)=1$, không phải $\\dfrac12$. Mệnh đề d sai.',
    ],
  },
  {
    id: 'L11-VDC', lop: 11, tuan: 14, chuDe: 'Dãy truy hồi tuyến tính: tìm công thức số hạng tổng quát và giới hạn', mucDo: 'Vận dụng cao',
    de: 'Cho dãy số $(u_n)$ xác định bởi $u_1=0$ và $u_{n+1}=\\dfrac{u_n+2}{3}$ với mọi $n\\ge1$. Xét tính đúng sai.',
    menh: [
      { t: '$u_n=1-\\left(\\dfrac13\\right)^{n-1}$ với mọi $n\\ge1$.', dung: true },
      { t: 'Dãy $(u_n)$ có giới hạn bằng $1$.', dung: true },
      { t: 'Mọi số hạng của dãy đều lớn hơn hoặc bằng $1$.', dung: false },
      { t: 'Dãy $(u_n)$ là dãy tăng.', dung: true },
    ],
    loiGiai: [
      'Đặt $v_n=u_n-1$. Từ công thức truy hồi: $v_{n+1}=\\dfrac{v_n}{3}$, $v_1=-1$, nên $v_n=-\\left(\\dfrac13\\right)^{n-1}$, suy ra $u_n=1-\\left(\\dfrac13\\right)^{n-1}$. Mệnh đề a đúng. (Kiểm tra: $u_1=0$, $u_2=\\dfrac23$, $u_3=\\dfrac89$.)',
      'Từ công thức trên, $\\left(\\dfrac13\\right)^{n-1}\\to0$ nên $u_n\\to1$. Mệnh đề b đúng.',
      'Vì $\\left(\\dfrac13\\right)^{n-1}>0$ nên $u_n<1$ với mọi $n$. Mệnh đề c sai.',
      '$u_{n+1}-u_n=\\left(\\dfrac13\\right)^{n-1}-\\left(\\dfrac13\\right)^{n}=\\dfrac23\\left(\\dfrac13\\right)^{n-1}>0$. Dãy tăng. Mệnh đề d đúng.',
    ],
  },

  // ---------- LỚP 12: Chương III — Khoảng biến thiên và khoảng tứ phân vị (Bài 9, tuần 14) ----------
  {
    id: 'L12-NB', lop: 12, tuan: 14, chuDe: 'Khoảng biến thiên và tứ phân vị của mẫu không ghép nhóm', mucDo: 'Nhận biết',
    de: 'Cho mẫu số liệu: $2;\\ 4;\\ 5;\\ 7;\\ 9;\\ 10;\\ 12$. Xét tính đúng sai.',
    menh: [
      { t: 'Khoảng biến thiên của mẫu bằng $10$.', dung: true },
      { t: 'Tứ phân vị thứ hai $Q_2$ bằng $7$.', dung: true },
      { t: 'Tứ phân vị thứ nhất $Q_1$ bằng $4$.', dung: true },
      { t: 'Tứ phân vị thứ ba $Q_3$ bằng $9$.', dung: false },
    ],
    loiGiai: [
      'Khoảng biến thiên $R=12-2=10$. Mệnh đề a đúng.',
      'Mẫu có $n=7$ giá trị, số ở giữa là $7$, nên $Q_2=7$. Mệnh đề b đúng.',
      'Nửa dưới (không tính $Q_2$): $2;4;5$, trung vị là $4$, nên $Q_1=4$. Mệnh đề c đúng.',
      'Nửa trên: $9;10;12$, trung vị là $10$, nên $Q_3=10$ (không phải $9$). Mệnh đề d sai.',
    ],
  },
  {
    id: 'L12-TH', lop: 12, tuan: 14, chuDe: 'Tứ phân vị khi số phần tử chẵn', mucDo: 'Thông hiểu',
    de: 'Cho mẫu số liệu: $3;\\ 5;\\ 6;\\ 8;\\ 10;\\ 11;\\ 13;\\ 17$. Xét tính đúng sai.',
    menh: [
      { t: 'Tứ phân vị thứ hai $Q_2$ bằng $9$.', dung: true },
      { t: 'Tứ phân vị thứ nhất $Q_1$ bằng $5{,}5$.', dung: true },
      { t: 'Tứ phân vị thứ ba $Q_3$ bằng $11$.', dung: false },
      { t: 'Khoảng tứ phân vị bằng $6{,}5$.', dung: true },
    ],
    loiGiai: [
      '$n=8$ là số chẵn, $Q_2=\\dfrac{8+10}{2}=9$. Mệnh đề a đúng.',
      'Nửa dưới: $3;5;6;8$, trung vị là $\\dfrac{5+6}{2}=5{,}5$. Mệnh đề b đúng.',
      'Nửa trên: $10;11;13;17$, trung vị là $\\dfrac{11+13}{2}=12$, không phải $11$. Mệnh đề c sai.',
      '$\\Delta Q=Q_3-Q_1=12-5{,}5=6{,}5$. Mệnh đề d đúng.',
    ],
  },
  {
    id: 'L12-VD', lop: 12, tuan: 14, chuDe: 'Nhận diện tác động của giá trị bất thường lên khoảng biến thiên và khoảng tứ phân vị', mucDo: 'Vận dụng',
    de: 'Cho mẫu số liệu: $2;\\ 3;\\ 5;\\ 6;\\ 8;\\ 9;\\ 10;\\ 12;\\ 13$. Xét tính đúng sai.',
    menh: [
      { t: '$Q_1=4$.', dung: true },
      { t: 'Khoảng tứ phân vị bằng $7$.', dung: true },
      { t: 'Khoảng biến thiên bằng $11$.', dung: true },
      { t: 'Nếu bỏ số $13$ khỏi mẫu thì khoảng tứ phân vị vẫn bằng $7$.', dung: false },
    ],
    loiGiai: [
      '$n=9$, $Q_2=8$. Nửa dưới $2;3;5;6$ có trung vị $\\dfrac{3+5}{2}=4$, nên $Q_1=4$. Mệnh đề a đúng.',
      'Nửa trên $9;10;12;13$ có trung vị $\\dfrac{10+12}{2}=11$, nên $Q_3=11$ và $\\Delta Q=11-4=7$. Mệnh đề b đúng.',
      '$R=13-2=11$. Mệnh đề c đúng.',
      'Bỏ $13$, mẫu còn $8$ số: $Q_2=\\dfrac{6+8}{2}=7$; nửa dưới $2;3;5;6$ có $Q_1=4$; nửa trên $8;9;10;12$ có $Q_3=\\dfrac{9+10}{2}=9{,}5$. Khoảng tứ phân vị là $5{,}5$, không phải $7$. Mệnh đề d sai.',
    ],
  },
  {
    id: 'L12-VDC', lop: 12, tuan: 14, chuDe: 'Giá trị ngoại lệ theo quy tắc $1{,}5\\,\\Delta Q$ (tư duy phân tích dữ liệu)', mucDo: 'Vận dụng cao',
    de: 'Cho mẫu số liệu gồm $11$ giá trị: $1;2;3;4;5;6;7;8;9;10;20$. Quy ước: giá trị $x$ được coi là ngoại lệ nếu $x>Q_3+1{,}5\\,\\Delta Q$ hoặc $x<Q_1-1{,}5\\,\\Delta Q$. Xét tính đúng sai.',
    menh: [
      { t: 'Khoảng biến thiên của mẫu bằng $19$.', dung: true },
      { t: 'Khoảng tứ phân vị của mẫu bằng $6$.', dung: true },
      { t: 'Giá trị $20$ là ngoại lệ của mẫu.', dung: true },
      { t: 'Nếu thay $20$ bằng $30$ thì khoảng tứ phân vị tăng.', dung: false },
    ],
    loiGiai: [
      '$R=20-1=19$. Mệnh đề a đúng.',
      '$n=11$, $Q_2=6$. Nửa dưới $1;2;3;4;5$ có $Q_1=3$. Nửa trên $7;8;9;10;20$ có $Q_3=9$. $\\Delta Q=9-3=6$. Mệnh đề b đúng.',
      'Ngưỡng trên là $Q_3+1{,}5\\,\\Delta Q=9+9=18$. Vì $20>18$ nên $20$ là ngoại lệ. Mệnh đề c đúng.',
      'Thay $20$ bằng $30$ thì nửa trên vẫn là $7;8;9;10;30$, $Q_3=9$ không đổi, và $Q_1$ cũng không đổi, nên khoảng tứ phân vị vẫn bằng $6$. Mệnh đề d sai: giá trị bất thường không làm thay đổi khoảng tứ phân vị.',
    ],
  },
];
