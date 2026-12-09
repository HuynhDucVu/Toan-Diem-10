// Thử thách nhanh mỗi chương (kiểu Brilliant/Mathigon): h = đề, p = 4 phương án, d = chỉ số đáp án đúng, g = giải thích ngắn.
// ggb = phòng vẽ GeoGebra gợi ý cho chương: app (graphing | geometry | 3d), lenh (các lệnh GeoGebra), nhan.
export const THU_THACH = {
  'lop-10': {
    I: { cau: [
      { h: 'Cho $A=\\{1;2;3;4\\}$, $B=\\{3;4;5\\}$. Tập $A\\cap B$ là', p: ['$\\{3;4\\}$', '$\\{1;2\\}$', '$\\{1;2;3;4;5\\}$', '$\\{5\\}$'], d: 0, g: 'Giao gồm các phần tử thuộc cả hai tập: $3$ và $4$.' },
      { h: 'Lớp có 40 học sinh, 25 em thích Toán, 20 em thích Văn, 8 em thích cả hai. Số em không thích môn nào là', p: ['$3$', '$5$', '$13$', '$0$'], d: 0, g: '$n(A\\cup B)=25+20-8=37$, nên có $40-37=3$ em.' },
      { h: 'Phủ định của mệnh đề "$\\forall x\\in\\mathbb R,\\ x^2\\ge 0$" là', p: ['$\\exists x\\in\\mathbb R,\\ x^2<0$', '$\\forall x\\in\\mathbb R,\\ x^2<0$', '$\\exists x\\in\\mathbb R,\\ x^2\\ge 0$', '$\\forall x\\in\\mathbb R,\\ x^2\\le 0$'], d: 0, g: 'Đổi $\\forall$ thành $\\exists$ và phủ định $x^2\\ge0$ thành $x^2<0$.' },
      { h: 'Trong các mệnh đề sau, mệnh đề đúng là', p: ['$\\forall n\\in\\mathbb N,\\ n^2\\ge n$', '$\\exists x\\in\\mathbb R,\\ x^2<0$', '$\\forall x\\in\\mathbb R,\\ x>x^2$', '$\\exists n\\in\\mathbb N,\\ n^2=2$'], d: 0, g: 'Với mọi số tự nhiên $n$ thì $n^2-n=n(n-1)\\ge0$. Ba mệnh đề còn lại sai.' },
      { h: 'Cho $A=\\{x\\in\\mathbb Z:\\ |x|\\le2\\}$, $B=\\{0;1;2;3\\}$. Số phần tử của $A\\setminus B$ là', p: ['$2$', '$3$', '$5$', '$1$'], d: 0, g: '$A=\\{-2;-1;0;1;2\\}$, nên $A\\setminus B=\\{-2;-1\\}$.' },
    ] },
    II: { ggb: { app: 'graphing', lenh: ['x+2y<=4', 'x>=0', 'y>=0'], nhan: 'Vẽ miền nghiệm' }, cau: [
      { h: 'Điểm nào thuộc miền nghiệm của bất phương trình $x+2y\\le 4$?', p: ['$(0;0)$', '$(2;2)$', '$(4;1)$', '$(1;3)$'], d: 0, g: 'Thay $(0;0)$: $0\\le4$ đúng. Các điểm còn lại cho $6,\\ 6,\\ 7>4$.' },
      { h: 'Giá trị lớn nhất của $F=x+y$ trên tam giác $OAB$ với $O(0;0)$, $A(2;0)$, $B(0;3)$ là', p: ['$3$', '$2$', '$5$', '$0$'], d: 0, g: 'GTLN đạt tại một đỉnh: $F(O)=0$, $F(A)=2$, $F(B)=3$.' },
      { h: 'Bất phương trình nào là bất phương trình bậc nhất hai ẩn?', p: ['$2x-3y>1$', '$x^2+y<1$', '$xy\\ge 2$', '$x+y^2\\le 0$'], d: 0, g: 'Dạng $ax+by<c$ (hoặc $>,\\le,\\ge$) với $a^2+b^2>0$.' },
      { h: 'Điểm nào thuộc miền nghiệm của hệ $\\begin{cases}x\\ge0\\\\ y\\ge0\\\\ x+y\\le3\\end{cases}$?', p: ['$(1;1)$', '$(3;1)$', '$(-1;2)$', '$(2;2)$'], d: 0, g: 'Thay $(1;1)$: $1\\ge0$, $1\\ge0$, $2\\le3$ đều đúng. Các điểm khác vi phạm một bất phương trình.' },
      { h: 'Giá trị nhỏ nhất của $F=2x+y$ trên miền $\\{x\\ge0,\\ y\\ge0,\\ x+y\\ge1\\}$ là', p: ['$1$', '$2$', '$0$', '$3$'], d: 0, g: 'Vì $x\\ge0$ và $x+y\\ge1$ nên $F=2x+y\\ge x+y\\ge1$, dấu bằng tại $(0;1)$.' },
    ] },
    III: { ggb: { app: 'geometry', lenh: ['A=(0,0)', 'B=(5,0)', 'C=(1,3)', 'Polygon(A,B,C)', 'Angle(B,A,C)'], nhan: 'Vẽ tam giác, đo góc' }, cau: [
      { h: 'Tam giác $ABC$ có $b=3$, $c=5$, $\\widehat A=60^\\circ$. Cạnh $a$ bằng', p: ['$\\sqrt{19}$', '$7$', '$\\sqrt{34}$', '$4$'], d: 0, g: '$a^2=9+25-2\\cdot3\\cdot5\\cdot\\tfrac12=19$.' },
      { h: 'Diện tích tam giác có ba cạnh $5,\\ 6,\\ 7$ là', p: ['$6\\sqrt6$', '$12$', '$6\\sqrt5$', '$21$'], d: 0, g: '$p=9$, $S=\\sqrt{9\\cdot4\\cdot3\\cdot2}=\\sqrt{216}=6\\sqrt6$.' },
      { h: '$\\cos 120^\\circ$ bằng', p: ['$-\\dfrac12$', '$\\dfrac12$', '$-\\dfrac{\\sqrt3}{2}$', '$\\dfrac{\\sqrt3}{2}$'], d: 0, g: '$\\cos120^\\circ=-\\cos60^\\circ=-\\tfrac12$.' },
      { h: 'Tam giác $ABC$ có $a=4$, $b=6$, $\\widehat C=60^\\circ$. Diện tích tam giác bằng', p: ['$6\\sqrt3$', '$12$', '$3\\sqrt3$', '$6$'], d: 0, g: '$S=\\tfrac12ab\\sin C=\\tfrac12\\cdot4\\cdot6\\cdot\\tfrac{\\sqrt3}{2}=6\\sqrt3$.' },
      { h: 'Tam giác $ABC$ có $a=2$, $\\widehat A=30^\\circ$, $\\widehat B=45^\\circ$. Cạnh $b$ bằng', p: ['$2\\sqrt2$', '$\\sqrt2$', '$4$', '$2$'], d: 0, g: 'Định lí sin: $b=\\dfrac{a\\sin B}{\\sin A}=\\dfrac{2\\cdot\\frac{\\sqrt2}{2}}{\\frac12}=2\\sqrt2$.' },
    ] },
    IV: { ggb: { app: 'geometry', lenh: ['u=Vector((1,2))', 'v=Vector((3,-1))', 'Angle(u,v)'], nhan: 'Vẽ vectơ, đo góc' }, cau: [
      { h: 'Cho $\\overrightarrow{a}=(1;2)$, $\\overrightarrow{b}=(3;-1)$. Tích vô hướng $\\overrightarrow{a}\\cdot\\overrightarrow{b}$ bằng', p: ['$1$', '$5$', '$-1$', '$7$'], d: 0, g: '$1\\cdot3+2\\cdot(-1)=1$.' },
      { h: 'Độ dài của $\\overrightarrow{a}=(3;4)$ là', p: ['$5$', '$7$', '$25$', '$\\sqrt7$'], d: 0, g: '$|\\overrightarrow{a}|=\\sqrt{9+16}=5$.' },
      { h: 'Cho hình bình hành $ABCD$. Vectơ $\\overrightarrow{AB}+\\overrightarrow{AD}$ bằng', p: ['$\\overrightarrow{AC}$', '$\\overrightarrow{BD}$', '$\\overrightarrow{CA}$', '$\\overrightarrow{DB}$'], d: 0, g: 'Quy tắc hình bình hành.' },
      { h: 'Cho $\\overrightarrow{a}=(2;-1)$, $\\overrightarrow{b}=(1;3)$. Tọa độ của $\\overrightarrow{a}-2\\overrightarrow{b}$ là', p: ['$(0;-7)$', '$(0;5)$', '$(4;-7)$', '$(3;2)$'], d: 0, g: '$\\overrightarrow{a}-2\\overrightarrow{b}=(2-2;\\,-1-6)=(0;-7)$.' },
      { h: 'Cho $A(1;3)$, $B(5;-1)$. Tọa độ trung điểm $M$ của $AB$ là', p: ['$(3;1)$', '$(6;2)$', '$(2;2)$', '$(4;1)$'], d: 0, g: '$M=\\left(\\dfrac{1+5}{2};\\dfrac{3-1}{2}\\right)=(3;1)$.' },
    ] },
    V: { cau: [
      { h: 'Số trung bình của mẫu $2,\\ 4,\\ 6,\\ 8,\\ 10$ là', p: ['$6$', '$5$', '$30$', '$8$'], d: 0, g: '$\\bar x=30:5=6$.' },
      { h: 'Trung vị của mẫu $3,\\ 7,\\ 1,\\ 9,\\ 5,\\ 8$ là', p: ['$6$', '$5$', '$7$', '$5{,}5$'], d: 0, g: 'Sắp xếp: $1,3,5,7,8,9$; trung vị $=\\tfrac{5+7}{2}=6$.' },
      { h: 'Phương sai của mẫu $2,\\ 4,\\ 6$ là', p: ['$\\dfrac83$', '$4$', '$2$', '$8$'], d: 0, g: '$\\bar x=4$, $s^2=\\tfrac{4+0+4}{3}=\\tfrac83$.' },
      { h: 'Mẫu số liệu $5,\\ 7,\\ 7,\\ 9,\\ 12$ có khoảng biến thiên là', p: ['$7$', '$4$', '$5$', '$12$'], d: 0, g: '$R=\\max-\\min=12-5=7$.' },
      { h: 'Mẫu số liệu $1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8$ có khoảng tứ phân vị bằng', p: ['$4$', '$5$', '$2{,}5$', '$6{,}5$'], d: 0, g: 'Hai nửa $\\{1;2;3;4\\}$ và $\\{5;6;7;8\\}$ có trung vị $Q_1=2{,}5$, $Q_3=6{,}5$; $\\Delta Q=6{,}5-2{,}5=4$.' },
    ] },
    VI: { ggb: { app: 'graphing', lenh: ['f(x)=x^2-4x+3', 'Extremum(f)', 'Root(f)'], nhan: 'Vẽ parabol' }, cau: [
      { h: 'Đỉnh của parabol $y=x^2-4x+3$ là', p: ['$(2;-1)$', '$(-2;15)$', '$(1;0)$', '$(4;3)$'], d: 0, g: '$x=-\\tfrac{b}{2a}=2$, $y(2)=-1$.' },
      { h: 'Tập nghiệm của bất phương trình $x^2-5x+6<0$ là', p: ['$(2;3)$', '$(-\\infty;2)\\cup(3;+\\infty)$', '$[2;3]$', '$(-3;-2)$'], d: 0, g: 'Tam thức có nghiệm $2,3$, $a>0$ nên âm giữa hai nghiệm.' },
      { h: 'Tập xác định của $y=\\sqrt{x-1}$ là', p: ['$[1;+\\infty)$', '$(1;+\\infty)$', '$\\mathbb R$', '$(-\\infty;1]$'], d: 0, g: 'Cần $x-1\\ge0$.' },
      { h: 'Hàm số $y=-x^2+2x+3$ đồng biến trên khoảng', p: ['$(-\\infty;1)$', '$(1;+\\infty)$', '$(-1;3)$', '$(-\\infty;-1)$'], d: 0, g: 'Đỉnh có hoành độ $x=-\\tfrac{2}{2\\cdot(-1)}=1$; vì $a<0$ nên đồng biến trên $(-\\infty;1)$.' },
      { h: 'Giá trị nhỏ nhất của hàm số $y=x^2-6x+5$ là', p: ['$-4$', '$5$', '$-9$', '$4$'], d: 0, g: 'Hoành độ đỉnh $x=3$, $y(3)=9-18+5=-4$.' },
    ] },
    VII: { ggb: { app: 'graphing', lenh: ['c:(x-1)^2+(y+2)^2=9', 'd:3x+4y-1=0', 'M=(1,2)', 'Distance(M,d)'], nhan: 'Vẽ đường tròn, đường thẳng' }, cau: [
      { h: 'Khoảng cách từ $M(1;2)$ đến $\\Delta: 3x+4y-1=0$ là', p: ['$2$', '$10$', '$\\dfrac{11}{5}$', '$1$'], d: 0, g: '$d=\\tfrac{|3+8-1|}{5}=2$.' },
      { h: 'Đường tròn $(x-1)^2+(y+2)^2=9$ có tâm và bán kính', p: ['$I(1;-2),\\ R=3$', '$I(-1;2),\\ R=3$', '$I(1;-2),\\ R=9$', '$I(-1;2),\\ R=9$'], d: 0, g: 'So với $(x-a)^2+(y-b)^2=R^2$.' },
      { h: 'Đường thẳng qua $A(1;1)$, có vectơ pháp tuyến $\\overrightarrow{n}=(2;3)$ là', p: ['$2x+3y-5=0$', '$2x+3y+5=0$', '$3x+2y-5=0$', '$2x-3y+1=0$'], d: 0, g: '$2(x-1)+3(y-1)=0$.' },
      { h: 'Hai đường thẳng $d_1: x-2y+1=0$ và $d_2: 2x-4y+3=0$ có vị trí tương đối', p: ['Song song', 'Trùng nhau', 'Cắt nhau', 'Vuông góc'], d: 0, g: 'Các hệ số $(1;-2)$ tỉ lệ với $(2;-4)$, nhưng $\\tfrac11\\ne\\tfrac13$ nên hai đường song song phân biệt.' },
      { h: 'Đường tròn tâm $I(2;-1)$, bán kính $3$ có phương trình', p: ['$(x-2)^2+(y+1)^2=9$', '$(x+2)^2+(y-1)^2=9$', '$(x-2)^2+(y+1)^2=3$', '$(x-2)^2+(y-1)^2=9$'], d: 0, g: 'Dạng $(x-a)^2+(y-b)^2=R^2$ với $a=2$, $b=-1$, $R^2=9$.' },
    ] },
    VIII: { cau: [
      { h: '$C_5^2$ bằng', p: ['$10$', '$20$', '$5$', '$25$'], d: 0, g: '$C_5^2=\\tfrac{5\\cdot4}{2}=10$.' },
      { h: 'Số cách xếp 4 bạn thành một hàng ngang là', p: ['$24$', '$16$', '$4$', '$12$'], d: 0, g: '$P_4=4!=24$.' },
      { h: 'Hệ số của $x^2$ trong khai triển $(1+2x)^4$ là', p: ['$24$', '$6$', '$12$', '$48$'], d: 0, g: '$C_4^2\\cdot2^2=6\\cdot4=24$.' },
      { h: 'Số cách chọn và xếp 3 bạn khác nhau từ 6 bạn vào 3 vị trí khác nhau là', p: ['$120$', '$20$', '$60$', '$216$'], d: 0, g: 'Đây là chỉnh hợp: $A_6^3=6\\cdot5\\cdot4=120$.' },
      { h: 'Khai triển $(a+b)^5$ có bao nhiêu số hạng?', p: ['$6$', '$5$', '$32$', '$10$'], d: 0, g: 'Có $5+1=6$ số hạng ($k=0,1,\\dots,5$).' },
    ] },
    IX: { cau: [
      { h: 'Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt có số chấm chẵn là', p: ['$\\dfrac12$', '$\\dfrac13$', '$\\dfrac16$', '$\\dfrac23$'], d: 0, g: 'Có 3 mặt chẵn trong 6 mặt.' },
      { h: 'Gieo hai đồng xu cân đối. Xác suất có ít nhất một mặt ngửa là', p: ['$\\dfrac34$', '$\\dfrac12$', '$\\dfrac14$', '$1$'], d: 0, g: '$1-P(\\text{SS})=1-\\tfrac14$.' },
      { h: 'Hộp có 3 bi đỏ, 2 bi xanh. Lấy ngẫu nhiên 2 bi. Xác suất cả hai bi đỏ là', p: ['$\\dfrac{3}{10}$', '$\\dfrac35$', '$\\dfrac{1}{10}$', '$\\dfrac25$'], d: 0, g: '$\\tfrac{C_3^2}{C_5^2}=\\tfrac{3}{10}$.' },
      { h: 'Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt có số chấm lớn hơn $4$ là', p: ['$\\dfrac13$', '$\\dfrac12$', '$\\dfrac23$', '$\\dfrac16$'], d: 0, g: 'Biến cố $\\{5;6\\}$ có $2$ kết quả trong $6$: $P=\\tfrac26=\\tfrac13$.' },
      { h: 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $20$. Xác suất số được chọn chia hết cho $5$ là', p: ['$\\dfrac15$', '$\\dfrac14$', '$\\dfrac1{10}$', '$\\dfrac1{20}$'], d: 0, g: 'Các số $5,10,15,20$: $P=\\tfrac{4}{20}=\\tfrac15$.' },
    ] },
  },
  'lop-11': {
    I: { ggb: { app: 'graphing', lenh: ['f(x)=sin(2x)', 'g(x)=cos(x)'], nhan: 'Vẽ đồ thị lượng giác' }, cau: [
      { h: 'Chu kì tuần hoàn của hàm số $y=\\sin 2x$ là', p: ['$\\pi$', '$2\\pi$', '$\\dfrac{\\pi}{2}$', '$4\\pi$'], d: 0, g: '$T=\\tfrac{2\\pi}{2}=\\pi$.' },
      { h: 'Nghiệm của phương trình $\\cos x=0$ là', p: ['$x=\\dfrac{\\pi}{2}+k\\pi$', '$x=k\\pi$', '$x=k2\\pi$', '$x=\\dfrac{\\pi}{2}+k2\\pi$'], d: 0, g: '$\\cos x=0\\Leftrightarrow x=\\tfrac\\pi2+k\\pi,\\ k\\in\\mathbb Z$.' },
      { h: 'Góc $135^\\circ$ đổi ra radian là', p: ['$\\dfrac{3\\pi}{4}$', '$\\dfrac{2\\pi}{3}$', '$\\dfrac{5\\pi}{6}$', '$\\dfrac{3\\pi}{5}$'], d: 0, g: '$135\\cdot\\tfrac{\\pi}{180}=\\tfrac{3\\pi}{4}$.' },
    ] },
    II: { cau: [
      { h: 'Cấp số cộng có $u_1=2$, $d=3$. Số hạng $u_{10}$ là', p: ['$29$', '$32$', '$30$', '$27$'], d: 0, g: '$u_{10}=2+9\\cdot3=29$.' },
      { h: 'Cấp số nhân có $u_1=3$, $q=2$. Số hạng $u_5$ là', p: ['$48$', '$96$', '$24$', '$30$'], d: 0, g: '$u_5=3\\cdot2^4=48$.' },
      { h: 'Tổng 10 số hạng đầu của cấp số cộng $u_1=1$, $d=2$ là', p: ['$100$', '$110$', '$90$', '$19$'], d: 0, g: '$S_{10}=\\tfrac{10}{2}(2\\cdot1+9\\cdot2)=100$.' },
    ] },
    III: { cau: [
      { h: 'Mẫu ghép nhóm: $[0;10)$ tần số 2, $[10;20)$ tần số 5, $[20;30)$ tần số 3. Số trung bình là', p: ['$16$', '$15$', '$17$', '$18$'], d: 0, g: 'Giá trị đại diện $5,15,25$: $\\tfrac{10+75+75}{10}=16$.' },
      { h: 'Với mẫu trên, nhóm chứa mốt là', p: ['$[10;20)$', '$[0;10)$', '$[20;30)$', 'Không có'], d: 0, g: 'Nhóm có tần số lớn nhất (5).' },
      { h: 'Với mẫu trên, trung vị $M_e$ bằng', p: ['$16$', '$15$', '$14$', '$20$'], d: 0, g: '$\\tfrac n2=5$ rơi vào $[10;20)$: $M_e=10+\\tfrac{5-2}{5}\\cdot10=16$.' },
    ] },
    IV: { ggb: { app: '3d', lenh: ['A=(0,0,0)', 'B=(4,0,0)', 'C=(5,3,0)', 'D=(1,3,0)', 'S=(1,1,4)', 'Pyramid(A,B,C,D,S)', 'Line(S,Vector(A,B))'], nhan: 'Vẽ hình chóp, giao tuyến' }, cau: [
      { h: 'Hai đường thẳng phân biệt cùng song song với một mặt phẳng thì', p: ['có thể cắt nhau, song song hoặc chéo nhau', 'luôn song song', 'luôn cắt nhau', 'luôn chéo nhau'], d: 0, g: 'Cả ba vị trí tương đối đều có thể xảy ra.' },
      { h: 'Hình chóp $S.ABCD$ có đáy là hình bình hành. Giao tuyến của $(SAB)$ và $(SCD)$ là', p: ['đường thẳng qua $S$ song song với $AB$', 'đường thẳng $SA$', 'đường thẳng $SC$', 'đường thẳng qua $S$ song song với $AD$'], d: 0, g: 'Hai mặt chứa $AB\\parallel CD$ nên giao tuyến song song với chúng.' },
      { h: 'Hình lăng trụ tam giác có bao nhiêu mặt?', p: ['$5$', '$6$', '$9$', '$4$'], d: 0, g: '2 đáy và 3 mặt bên.' },
    ] },
    V: { ggb: { app: 'graphing', lenh: ['f(x)=(x^2-4)/(x-2)'], nhan: 'Xem giới hạn trên đồ thị' }, cau: [
      { h: '$\\lim\\dfrac{2n+1}{n+3}$ bằng', p: ['$2$', '$\\dfrac13$', '$1$', '$+\\infty$'], d: 0, g: 'Chia cả tử và mẫu cho $n$.' },
      { h: '$\\lim\\limits_{x\\to2}\\dfrac{x^2-4}{x-2}$ bằng', p: ['$4$', '$0$', '$2$', 'Không tồn tại'], d: 0, g: 'Rút gọn thành $x+2\\to4$.' },
      { h: '$\\lim\\limits_{x\\to+\\infty}\\dfrac{3x^2-x}{x^2+1}$ bằng', p: ['$3$', '$-1$', '$0$', '$+\\infty$'], d: 0, g: 'Chia cho $x^2$.' },
    ] },
    VI: { ggb: { app: 'graphing', lenh: ['f(x)=2^x', 'g(x)=log(2,x)', 'h(x)=x'], nhan: 'Vẽ hàm mũ, lôgarit' }, cau: [
      { h: '$\\log_2 8$ bằng', p: ['$3$', '$4$', '$2$', '$\\dfrac13$'], d: 0, g: '$2^3=8$.' },
      { h: 'Nghiệm của phương trình $2^x=16$ là', p: ['$x=4$', '$x=8$', '$x=3$', '$x=2$'], d: 0, g: '$16=2^4$.' },
      { h: 'Tập xác định của $y=\\log(x-3)$ là', p: ['$(3;+\\infty)$', '$[3;+\\infty)$', '$\\mathbb R$', '$(0;+\\infty)$'], d: 0, g: 'Cần $x-3>0$.' },
    ] },
    VII: { ggb: { app: '3d', lenh: ['Cube((0,0,0),(3,0,0))'], nhan: 'Vẽ hình lập phương' }, cau: [
      { h: 'Hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa $AB$ và $B\'C\'$ bằng', p: ['$90^\\circ$', '$45^\\circ$', '$60^\\circ$', '$0^\\circ$'], d: 0, g: '$B\'C\'\\parallel BC$ và $BC\\perp AB$.' },
      { h: 'Hình chóp $S.ABCD$ có $SA\\perp(ABCD)$, đáy là hình vuông. Khi đó $BC$ vuông góc với mặt phẳng', p: ['$(SAB)$', '$(SAD)$', '$(SCD)$', '$(SAC)$'], d: 0, g: '$BC\\perp AB$ và $BC\\perp SA$.' },
      { h: 'Hình lập phương cạnh $a$. Khoảng cách từ $A$ đến mặt phẳng $(BCC\'B\')$ là', p: ['$a$', '$a\\sqrt2$', '$\\dfrac a2$', '$a\\sqrt3$'], d: 0, g: '$AB\\perp(BCC\'B\')$ nên khoảng cách bằng $AB=a$.' },
    ] },
    VIII: { cau: [
      { h: '$A, B$ xung khắc, $P(A)=0{,}3$, $P(B)=0{,}4$. Khi đó $P(A\\cup B)$ bằng', p: ['$0{,}7$', '$0{,}12$', '$0{,}58$', '$0{,}1$'], d: 0, g: 'Xung khắc: $P(A\\cup B)=P(A)+P(B)$.' },
      { h: '$A, B$ độc lập, $P(A)=0{,}5$, $P(B)=0{,}6$. Khi đó $P(AB)$ bằng', p: ['$0{,}3$', '$1{,}1$', '$0{,}8$', '$0{,}1$'], d: 0, g: 'Độc lập: $P(AB)=P(A)P(B)$.' },
      { h: 'Hai xạ thủ bắn độc lập, xác suất trúng lần lượt $0{,}8$ và $0{,}7$. Xác suất có ít nhất một người trúng là', p: ['$0{,}94$', '$0{,}56$', '$1{,}5$', '$0{,}06$'], d: 0, g: '$1-0{,}2\\cdot0{,}3=0{,}94$.' },
    ] },
    IX: { ggb: { app: 'graphing', lenh: ['f(x)=x^2', 'Tangent(1,f)'], nhan: 'Vẽ tiếp tuyến' }, cau: [
      { h: 'Đạo hàm của $y=x^3$ là', p: ['$3x^2$', '$x^2$', '$3x$', '$\\dfrac{x^4}{4}$'], d: 0, g: '$(x^n)\'=nx^{n-1}$.' },
      { h: 'Đạo hàm của $y=\\sin x$ là', p: ['$\\cos x$', '$-\\cos x$', '$-\\sin x$', '$\\tan x$'], d: 0, g: 'Công thức cơ bản.' },
      { h: 'Tiếp tuyến của đồ thị $y=x^2$ tại điểm có hoành độ $x_0=1$ là', p: ['$y=2x-1$', '$y=2x+1$', '$y=x$', '$y=2x$'], d: 0, g: '$y\'(1)=2$, $y(1)=1$: $y=2(x-1)+1$.' },
    ] },
  },
  'lop-12': {
    I: { ggb: { app: 'graphing', lenh: ['f(x)=x^3-3x', 'Extremum(f)', 'g(x)=(2x+1)/(x-1)'], nhan: 'Khảo sát đồ thị' }, cau: [
      { h: 'Hàm số $y=x^3-3x$ nghịch biến trên khoảng', p: ['$(-1;1)$', '$(1;+\\infty)$', '$(-\\infty;-1)$', '$\\mathbb R$'], d: 0, g: '$y\'=3x^2-3<0\\Leftrightarrow -1<x<1$.' },
      { h: 'Tiệm cận đứng của đồ thị $y=\\dfrac{2x+1}{x-1}$ là', p: ['$x=1$', '$x=2$', '$y=2$', '$x=-1$'], d: 0, g: 'Mẫu bằng 0 tại $x=1$ còn tử khác 0 ($y=2$ là tiệm cận ngang).' },
      { h: 'Giá trị lớn nhất của $y=x^3-3x$ trên $[0;2]$ là', p: ['$2$', '$0$', '$-2$', '$1$'], d: 0, g: '$y(0)=0$, $y(1)=-2$, $y(2)=2$.' },
    ] },
    II: { ggb: { app: '3d', lenh: ['A=(1,2,3)', 'B=(3,0,1)', 'Vector(A,B)', 'Midpoint(A,B)'], nhan: 'Vẽ vectơ trong Oxyz' }, cau: [
      { h: 'Cho $\\overrightarrow{a}=(1;2;3)$, $\\overrightarrow{b}=(2;0;-1)$. Tích vô hướng $\\overrightarrow{a}\\cdot\\overrightarrow{b}$ bằng', p: ['$-1$', '$5$', '$1$', '$2$'], d: 0, g: '$2+0-3=-1$.' },
      { h: 'Độ dài của $\\overrightarrow{a}=(2;-1;2)$ là', p: ['$3$', '$9$', '$\\sqrt5$', '$5$'], d: 0, g: '$\\sqrt{4+1+4}=3$.' },
      { h: 'Trung điểm của đoạn $AB$ với $A(1;2;3)$, $B(3;0;1)$ là', p: ['$(2;1;2)$', '$(4;2;4)$', '$(1;-1;-1)$', '$(2;2;2)$'], d: 0, g: 'Lấy trung bình cộng từng toạ độ.' },
    ] },
    III: { cau: [
      { h: 'Mẫu ghép nhóm có các nhóm $[10;20)$, $[20;30)$, $[30;40)$ đều có tần số dương. Khoảng biến thiên là', p: ['$30$', '$20$', '$10$', '$40$'], d: 0, g: '$R=40-10=30$.' },
      { h: 'Mẫu ghép nhóm có giá trị đại diện $15,\\ 25,\\ 35$ với tần số $1,\\ 2,\\ 1$. Phương sai là', p: ['$50$', '$100$', '$25$', '$5\\sqrt2$'], d: 0, g: '$\\bar x=25$, $s^2=\\tfrac{100+0+100}{4}=50$.' },
      { h: 'Độ lệch chuẩn của mẫu ở câu trên là', p: ['$5\\sqrt2$', '$50$', '$25$', '$10$'], d: 0, g: '$s=\\sqrt{50}=5\\sqrt2$.' },
    ] },
    IV: { ggb: { app: 'graphing', lenh: ['f(x)=x', 'g(x)=x^2', 'IntegralBetween(f,g,0,1)'], nhan: 'Tô diện tích hình phẳng' }, cau: [
      { h: '$\\displaystyle\\int 2x\\,dx$ bằng', p: ['$x^2+C$', '$2x^2+C$', '$2+C$', '$\\dfrac{x^2}{2}+C$'], d: 0, g: 'Vì $(x^2)\'=2x$.' },
      { h: '$\\displaystyle\\int_0^1 3x^2\\,dx$ bằng', p: ['$1$', '$3$', '$\\dfrac13$', '$\\dfrac32$'], d: 0, g: '$\\left.x^3\\right|_0^1=1$.' },
      { h: 'Diện tích hình phẳng giới hạn bởi $y=x$ và $y=x^2$ là', p: ['$\\dfrac16$', '$\\dfrac13$', '$\\dfrac12$', '$\\dfrac56$'], d: 0, g: 'Giao tại $x=0,\\ x=1$: $\\int_0^1(x-x^2)\\,dx=\\tfrac12-\\tfrac13$.' },
    ] },
    V: { ggb: { app: '3d', lenh: ['P:2x-y+2z=3', 'S:(x-1)^2+y^2+(z+2)^2=4'], nhan: 'Vẽ mặt phẳng, mặt cầu' }, cau: [
      { h: 'Mặt phẳng $(P): 2x-y+2z-3=0$ có một vectơ pháp tuyến là', p: ['$(2;-1;2)$', '$(2;1;2)$', '$(-1;2;-3)$', '$(2;-1;-3)$'], d: 0, g: 'Hệ số của $x,y,z$.' },
      { h: 'Khoảng cách từ gốc toạ độ $O$ đến $(P): 2x-y+2z-3=0$ là', p: ['$1$', '$3$', '$\\dfrac13$', '$9$'], d: 0, g: '$\\tfrac{|-3|}{\\sqrt{4+1+4}}=1$.' },
      { h: 'Mặt cầu $(x-1)^2+y^2+(z+2)^2=4$ có tâm và bán kính', p: ['$I(1;0;-2),\\ R=2$', '$I(-1;0;2),\\ R=2$', '$I(1;0;-2),\\ R=4$', '$I(1;0;2),\\ R=2$'], d: 0, g: 'So với dạng $(x-a)^2+(y-b)^2+(z-c)^2=R^2$.' },
    ] },
    VI: { cau: [
      { h: '$P(A)=0{,}5$, $P(AB)=0{,}2$. Xác suất có điều kiện $P(B\\mid A)$ bằng', p: ['$0{,}4$', '$0{,}1$', '$0{,}25$', '$0{,}7$'], d: 0, g: '$P(B\\mid A)=\\tfrac{P(AB)}{P(A)}=0{,}4$.' },
      { h: '$P(B)=0{,}4$, $P(A\\mid B)=0{,}5$. Khi đó $P(AB)$ bằng', p: ['$0{,}2$', '$0{,}9$', '$0{,}8$', '$0{,}1$'], d: 0, g: '$P(AB)=P(B)\\,P(A\\mid B)$.' },
      { h: 'Máy I làm 60% sản phẩm (tỉ lệ lỗi 2%), máy II làm 40% (tỉ lệ lỗi 5%). Xác suất lấy ngẫu nhiên được sản phẩm lỗi là', p: ['$0{,}032$', '$0{,}035$', '$0{,}07$', '$0{,}0035$'], d: 0, g: 'Xác suất toàn phần: $0{,}6\\cdot0{,}02+0{,}4\\cdot0{,}05$.' },
    ] },
  },
};
