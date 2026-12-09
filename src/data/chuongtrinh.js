// Chương trình Toán THPT – SGK Kết nối tri thức với cuộc sống
// Mỗi chương: tên, mô tả ngắn, công thức trọng tâm (LaTeX, hiển thị bằng KaTeX)
export const LOP = [
  {
    so: 10, slug: 'lop-10', mau: '#2563eb', nen: '#dbeafe',
    gioiThieu: 'Mệnh đề, tập hợp, bất phương trình, hệ thức lượng, vectơ, thống kê, hàm số, toạ độ phẳng, tổ hợp và xác suất cổ điển.',
    chuong: [
      { so: 'I', ten: 'Mệnh đề và tập hợp', moTa: 'Mệnh đề, điều kiện cần và đủ; tập hợp và các phép toán trên tập hợp.',
        congThuc: [['Phần bù', 'C_E A = E \\setminus A'], ['Mệnh đề kéo theo', 'P \\Rightarrow Q'], ['Số phần tử hợp hai tập', 'n(A\\cup B)=n(A)+n(B)-n(A\\cap B)']] },
      { so: 'II', ten: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', moTa: 'Miền nghiệm, ứng dụng tìm giá trị lớn nhất, nhỏ nhất của biểu thức $F=ax+by$.',
        congThuc: [['Dạng tổng quát', 'ax+by\\le c \\;\\; (a^2+b^2>0)'], ['Biểu thức cần tối ưu', 'F(x;y)=ax+by']] },
      { so: 'III', ten: 'Hệ thức lượng trong tam giác', moTa: 'Giá trị lượng giác của góc từ 0° đến 180°, định lí côsin, định lí sin, giải tam giác.',
        congThuc: [['Định lí côsin', 'a^2=b^2+c^2-2bc\\cos A'], ['Định lí sin', '\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}=2R'], ['Diện tích', 'S=\\tfrac12 bc\\sin A=\\sqrt{p(p-a)(p-b)(p-c)}']] },
      { so: 'IV', ten: 'Vectơ', moTa: 'Các phép toán vectơ, tích của vectơ với một số, vectơ trong mặt phẳng toạ độ, tích vô hướng.',
        congThuc: [['Quy tắc ba điểm', '\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}'], ['Tích vô hướng', '\\overrightarrow{a}\\cdot\\overrightarrow{b}=|\\overrightarrow{a}|\\,|\\overrightarrow{b}|\\cos(\\overrightarrow{a},\\overrightarrow{b})'], ['Theo toạ độ', '\\overrightarrow{a}\\cdot\\overrightarrow{b}=x_1x_2+y_1y_2']] },
      { so: 'V', ten: 'Các số đặc trưng của mẫu số liệu không ghép nhóm', moTa: 'Số gần đúng, sai số; số trung bình, trung vị, tứ phân vị, mốt; khoảng biến thiên, phương sai, độ lệch chuẩn.',
        congThuc: [['Số trung bình', '\\bar x=\\dfrac{x_1+x_2+\\dots+x_n}{n}'], ['Phương sai', 's^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar x)^2'], ['Khoảng tứ phân vị', '\\Delta_Q=Q_3-Q_1']] },
      { so: 'VI', ten: 'Hàm số, đồ thị và ứng dụng', moTa: 'Hàm số, hàm số bậc hai và đồ thị, dấu tam thức bậc hai, phương trình quy về bậc hai.',
        congThuc: [['Đỉnh parabol', 'I\\left(-\\dfrac{b}{2a};-\\dfrac{\\Delta}{4a}\\right)'], ['Biệt thức', '\\Delta=b^2-4ac']] },
      { so: 'VII', ten: 'Phương pháp toạ độ trong mặt phẳng', moTa: 'Phương trình đường thẳng, vị trí tương đối, góc, khoảng cách; đường tròn; ba đường conic.',
        congThuc: [['Khoảng cách điểm – đường thẳng', 'd=\\dfrac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}'], ['Đường tròn', '(x-a)^2+(y-b)^2=R^2'], ['Elip', '\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1\\;(a>b>0)']] },
      { so: 'VIII', ten: 'Đại số tổ hợp', moTa: 'Quy tắc cộng, quy tắc nhân; hoán vị, chỉnh hợp, tổ hợp; nhị thức Newton.',
        congThuc: [['Hoán vị', 'P_n=n!'], ['Chỉnh hợp', 'A_n^k=\\dfrac{n!}{(n-k)!}'], ['Tổ hợp', 'C_n^k=\\dfrac{n!}{k!\\,(n-k)!}']] },
      { so: 'IX', ten: 'Tính xác suất theo định nghĩa cổ điển', moTa: 'Biến cố, định nghĩa cổ điển của xác suất, thực hành tính xác suất.',
        congThuc: [['Định nghĩa cổ điển', 'P(A)=\\dfrac{n(A)}{n(\\Omega)}'], ['Biến cố đối', 'P(\\overline A)=1-P(A)']] },
    ],
  },
  {
    so: 11, slug: 'lop-11', mau: '#7c3aed', nen: '#ede9fe',
    gioiThieu: 'Lượng giác, dãy số, thống kê ghép nhóm, quan hệ song song và vuông góc, giới hạn, mũ – lôgarit, xác suất, đạo hàm.',
    chuong: [
      { so: 'I', ten: 'Hàm số lượng giác và phương trình lượng giác', moTa: 'Góc lượng giác, giá trị lượng giác, công thức lượng giác, hàm số lượng giác, phương trình lượng giác cơ bản.',
        congThuc: [['Công thức cộng', '\\cos(a-b)=\\cos a\\cos b+\\sin a\\sin b'], ['Nhân đôi', '\\sin 2a=2\\sin a\\cos a'], ['Phương trình cơ bản', '\\sin x=\\sin\\alpha\\Leftrightarrow x=\\alpha+k2\\pi \\;\\vee\\; x=\\pi-\\alpha+k2\\pi']] },
      { so: 'II', ten: 'Dãy số. Cấp số cộng và cấp số nhân', moTa: 'Dãy số, cấp số cộng, cấp số nhân.',
        congThuc: [['Cấp số cộng', 'u_n=u_1+(n-1)d,\\quad S_n=\\dfrac{n(u_1+u_n)}{2}'], ['Cấp số nhân', 'u_n=u_1q^{n-1},\\quad S_n=\\dfrac{u_1(1-q^n)}{1-q}\\;(q\\ne1)']] },
      { so: 'III', ten: 'Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm', moTa: 'Mẫu số liệu ghép nhóm; số trung bình, trung vị, tứ phân vị, mốt.',
        congThuc: [['Số trung bình', '\\bar x=\\dfrac{m_1x_1+\\dots+m_kx_k}{n}'], ['Trung vị', 'M_e=u_m+\\dfrac{\\frac n2-(m_1+\\dots+m_{m-1})}{m_m}(u_{m+1}-u_m)']] },
      { so: 'IV', ten: 'Quan hệ song song trong không gian', moTa: 'Đường thẳng và mặt phẳng, hai đường thẳng song song, đường thẳng song song với mặt phẳng, hai mặt phẳng song song, phép chiếu song song.',
        congThuc: [['Điều kiện', 'a\\parallel b,\\; b\\subset(P),\\; a\\not\\subset(P)\\Rightarrow a\\parallel(P)']] },
      { so: 'V', ten: 'Giới hạn. Hàm số liên tục', moTa: 'Giới hạn của dãy số, giới hạn của hàm số, hàm số liên tục.',
        congThuc: [['Cấp số nhân lùi vô hạn', 'S=\\dfrac{u_1}{1-q}\\;(|q|<1)'], ['Giới hạn cơ bản', '\\lim\\limits_{n\\to+\\infty}\\dfrac1{n^k}=0\\;(k>0)']] },
      { so: 'VI', ten: 'Hàm số mũ và hàm số lôgarit', moTa: 'Phép tính luỹ thừa, lôgarit; hàm số mũ, hàm số lôgarit; phương trình, bất phương trình mũ và lôgarit.',
        congThuc: [['Lôgarit của tích', '\\log_a(bc)=\\log_a b+\\log_a c'], ['Đổi cơ số', '\\log_a b=\\dfrac{\\log_c b}{\\log_c a}'], ['Phương trình mũ', 'a^x=b\\Leftrightarrow x=\\log_a b\\;(b>0)']] },
      { so: 'VII', ten: 'Quan hệ vuông góc trong không gian', moTa: 'Hai đường thẳng vuông góc, đường thẳng vuông góc với mặt phẳng, hai mặt phẳng vuông góc, khoảng cách, góc, thể tích.',
        congThuc: [['Thể tích khối chóp', 'V=\\tfrac13 Bh'], ['Thể tích khối lăng trụ', 'V=Bh'], ['Khối chóp cụt đều', 'V=\\tfrac13h\\left(S+S\'+\\sqrt{SS\'}\\right)']] },
      { so: 'VIII', ten: 'Các quy tắc tính xác suất', moTa: 'Biến cố hợp, biến cố giao, biến cố độc lập; công thức cộng, công thức nhân xác suất.',
        congThuc: [['Công thức cộng', 'P(A\\cup B)=P(A)+P(B)-P(AB)'], ['Hai biến cố độc lập', 'P(AB)=P(A)\\,P(B)']] },
      { so: 'IX', ten: 'Đạo hàm', moTa: 'Định nghĩa và ý nghĩa đạo hàm, các quy tắc tính đạo hàm, đạo hàm cấp hai.',
        congThuc: [['Tiếp tuyến', 'y=f\'(x_0)(x-x_0)+f(x_0)'], ['Đạo hàm thương', '\\left(\\dfrac uv\\right)\'=\\dfrac{u\'v-uv\'}{v^2}'], ['Hàm hợp', '\\big(f(u)\\big)\'=f\'(u)\\,u\'']] },
    ],
  },
  {
    so: 12, slug: 'lop-12', mau: '#db2777', nen: '#fce7f3',
    gioiThieu: 'Ứng dụng đạo hàm, vectơ và toạ độ không gian, thống kê ghép nhóm, nguyên hàm – tích phân, phương trình trong Oxyz, xác suất có điều kiện.',
    chuong: [
      { so: 'I', ten: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số', moTa: 'Tính đơn điệu, cực trị, giá trị lớn nhất – nhỏ nhất, tiệm cận, khảo sát hàm số, bài toán thực tế.',
        congThuc: [['Tiệm cận đứng', '\\lim\\limits_{x\\to x_0^{\\pm}}f(x)=\\pm\\infty\\Rightarrow x=x_0'], ['Tiệm cận xiên', 'a=\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{f(x)}{x},\\; b=\\lim\\limits_{x\\to\\pm\\infty}\\big(f(x)-ax\\big)']] },
      { so: 'II', ten: 'Vectơ và hệ trục toạ độ trong không gian', moTa: 'Vectơ trong không gian, hệ trục toạ độ, biểu thức toạ độ của các phép toán vectơ.',
        congThuc: [['Độ dài vectơ', '|\\overrightarrow{a}|=\\sqrt{x^2+y^2+z^2}'], ['Tích vô hướng', '\\overrightarrow{a}\\cdot\\overrightarrow{b}=x_1x_2+y_1y_2+z_1z_2'], ['Tích có hướng', '[\\overrightarrow{a},\\overrightarrow{b}]=\\big(y_1z_2-y_2z_1;\\,z_1x_2-z_2x_1;\\,x_1y_2-x_2y_1\\big)']] },
      { so: 'III', ten: 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm', moTa: 'Khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm.',
        congThuc: [['Phương sai', 's^2=\\dfrac{1}{n}\\left(m_1x_1^2+\\dots+m_kx_k^2\\right)-\\bar x^2'], ['Độ lệch chuẩn', 's=\\sqrt{s^2}']] },
      { so: 'IV', ten: 'Nguyên hàm và tích phân', moTa: 'Nguyên hàm, tích phân, ứng dụng tích phân tính diện tích và thể tích.',
        congThuc: [['Newton – Leibniz', '\\displaystyle\\int\\limits_a^b f(x)\\,dx=F(b)-F(a)'], ['Diện tích', 'S=\\displaystyle\\int\\limits_a^b |f(x)-g(x)|\\,dx'], ['Thể tích tròn xoay', 'V=\\pi\\displaystyle\\int\\limits_a^b f^2(x)\\,dx']] },
      { so: 'V', ten: 'Phương pháp toạ độ trong không gian', moTa: 'Phương trình mặt phẳng, phương trình đường thẳng, phương trình mặt cầu; góc và khoảng cách.',
        congThuc: [['Mặt phẳng', 'a(x-x_0)+b(y-y_0)+c(z-z_0)=0'], ['Khoảng cách điểm – mặt phẳng', 'd=\\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}'], ['Mặt cầu', '(x-a)^2+(y-b)^2+(z-c)^2=R^2']] },
      { so: 'VI', ten: 'Xác suất có điều kiện', moTa: 'Xác suất có điều kiện, công thức xác suất toàn phần, công thức Bayes.',
        congThuc: [['Xác suất có điều kiện', 'P(A\\mid B)=\\dfrac{P(AB)}{P(B)}'], ['Toàn phần', 'P(A)=P(B)P(A\\mid B)+P(\\overline B)P(A\\mid\\overline B)'], ['Bayes', 'P(B\\mid A)=\\dfrac{P(B)P(A\\mid B)}{P(A)}']] },
    ],
  },
];

// Các bộ đề làm online đang chạy
export const DE_ONLINE = [
  { lop: 12, ten: 'Thi thử tốt nghiệp THPT 2027 – Toán 12', so: 76, phut: 90, kieu: 'Bản cứng', moTa: 'Cùng đề với bản in phát cho học sinh, làm trên web để chấm điểm ngay.', url: 'https://huynhducvu.github.io/de-online/lop12/thi-thu-tn-2027/', moi: true },
  { lop: 12, ten: 'Thi thử tốt nghiệp THPT 2027 – Trộn đề', so: 76, phut: 90, kieu: 'Trộn đề', moTa: 'Mỗi lượt làm tự đảo thứ tự câu và phương án — luyện như thi thật.', url: 'https://huynhducvu.github.io/de-online/lop12/thi-thu-tn-2027-tron/', moi: true },
  { lop: 12, ten: 'Ôn tập cuối học kì 1 – Toán 12', so: 60, phut: 90, kieu: 'Cuối kì', moTa: 'Đề ôn cuối HK1 theo cấu trúc mới, có lời giải chi tiết sau khi nộp.', url: 'https://huynhducvu.github.io/toan12-ck1/' },
  { lop: 11, ten: 'Ôn tập cuối học kì 1 – Toán 11', so: 35, phut: 90, kieu: 'Cuối kì', moTa: 'Đề ôn cuối HK1 theo cấu trúc mới, có lời giải chi tiết sau khi nộp.', url: 'https://huynhducvu.github.io/toan11-ck1/' },
  { lop: 10, ten: 'Ôn tập cuối học kì 1 – Toán 10', so: 60, phut: 90, kieu: 'Cuối kì', moTa: 'Đề ôn cuối HK1 theo cấu trúc mới, có lời giải chi tiết sau khi nộp.', url: 'https://huynhducvu.github.io/toan10-ck1/' },
];

export const GV = { ten: 'Huỳnh Đức Vũ', zalo: '0378828498', web: 'Toán Điểm 10' };
