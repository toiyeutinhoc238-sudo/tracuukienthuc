const knowledgeData = [
    {
        id: "gt1-daoham",
        subject: "calculus",
        category: "Khái niệm",
        title: "Đạo hàm",
        preview: "Đạo hàm của một hàm số biểu thị sự thay đổi của hàm số đó tại một điểm.",
        content: `
            <h2 class="modal-title">Đạo hàm (Derivative)</h2>
            <div class="content-section">
                <span class="content-label">Định nghĩa</span>
                <p>Đạo hàm của hàm số y = f(x) tại điểm x₀ là giới hạn (nếu có) của tỉ số giữa số gia của hàm số và số gia của đối số khi số gia của đối số tiến dần tới 0.</p>
                <div class="formula">f'(x₀) = lim (Δx → 0) [f(x₀ + Δx) - f(x₀)] / Δx</div>
            </div>
            <div class="content-section">
                <span class="content-label">Ý nghĩa hình học</span>
                <p>Đạo hàm f'(x₀) là hệ số góc của tiếp tuyến của đồ thị hàm số y = f(x) tại điểm M(x₀; f(x₀)).</p>
            </div>
            <div class="content-section">
                <span class="content-label">Các quy tắc cơ bản</span>
                <ul>
                    <li>(u + v)' = u' + v'</li>
                    <li>(uv)' = u'v + uv'</li>
                    <li>(u/v)' = (u'v - uv') / v²</li>
                    <li>(f(g(x)))' = f'(g(x)) * g'(x)</li>
                </ul>
            </div>
        `
    },
    {
        id: "gt1-tichphan",
        subject: "calculus",
        category: "Khái niệm",
        title: "Tích phân xác định",
        preview: "Tích phân xác định dùng để tính diện tích hình phẳng, thể tích vật thể tròn xoay.",
        content: `
            <h2 class="modal-title">Tích phân xác định</h2>
            <div class="content-section">
                <span class="content-label">Định nghĩa</span>
                <p>Cho hàm số f(x) liên tục trên đoạn [a, b]. Giả sử F(x) là một nguyên hàm của f(x) trên [a, b]. Khi đó:</p>
                <div class="formula">∫[a→b] f(x)dx = F(b) - F(a)</div>
            </div>
            <div class="content-section">
                <span class="content-label">Tính chất</span>
                <ul>
                    <li>∫[a→b] k.f(x)dx = k ∫[a→b] f(x)dx</li>
                    <li>∫[a→b] [f(x) ± g(x)]dx = ∫[a→b] f(x)dx ± ∫[a→b] g(x)dx</li>
                    <li>∫[a→b] f(x)dx = ∫[a→c] f(x)dx + ∫[c→b] f(x)dx</li>
                </ul>
            </div>
        `
    },
    {
        id: "dstt-matran",
        subject: "algebra",
        category: "Khái niệm",
        title: "Ma trận",
        preview: "Ma trận là một bảng chữ nhật gồm các số, được sắp xếp thành hàng và cột.",
        content: `
            <h2 class="modal-title">Ma trận (Matrix)</h2>
            <div class="content-section">
                <span class="content-label">Định nghĩa</span>
                <p>Một ma trận cỡ m x n là một bảng gồm m x n số được sắp thành m hàng và n cột.</p>
            </div>
            <div class="content-section">
                <span class="content-label">Các loại ma trận đặc biệt</span>
                <ul>
                    <li><strong>Ma trận vuông:</strong> Số hàng bằng số cột (m = n).</li>
                    <li><strong>Ma trận không:</strong> Tất cả các phần tử đều bằng 0.</li>
                    <li><strong>Ma trận đơn vị (I):</strong> Ma trận vuông có các phần tử trên đường chéo chính bằng 1, các phần tử khác bằng 0.</li>
                </ul>
            </div>
            <div class="content-section">
                <span class="content-label">Phép toán</span>
                <p>Cộng hai ma trận cùng cỡ, nhân ma trận với một số, nhân hai ma trận (số cột ma trận trước bằng số hàng ma trận sau).</p>
            </div>
        `
    },
    {
        id: "dstt-dinhthuc",
        subject: "algebra",
        category: "Tính chất",
        title: "Định thức",
        preview: "Định thức là một giá trị vô hướng được tính từ các phần tử của một ma trận vuông.",
        content: `
            <h2 class="modal-title">Định thức (Determinant)</h2>
            <div class="content-section">
                <span class="content-label">Ký hiệu</span>
                <p>Định thức của ma trận vuông A ký hiệu là det(A) hoặc |A|.</p>
            </div>
            <div class="content-section">
                <span class="content-label">Tính chất quan trọng</span>
                <ul>
                    <li>det(A) = det(Aᵀ)</li>
                    <li>Nếu một hàng (cột) của A toàn số 0 thì det(A) = 0.</li>
                    <li>Nếu hoán vị hai hàng (cột) cho nhau thì định thức đổi dấu.</li>
                    <li>det(AB) = det(A)det(B).</li>
                </ul>
            </div>
            <div class="content-section">
                <span class="content-label">Ý nghĩa</span>
                <p>Ma trận vuông A khả nghịch khi và chỉ khi det(A) ≠ 0.</p>
            </div>
        `
    },
    {
        id: "gt1-gioihan",
        subject: "calculus",
        category: "Khái niệm",
        title: "Giới hạn hàm số",
        preview: "Giới hạn mô tả giá trị mà hàm số tiến tới khi biến số tiến tới một giá trị nhất định.",
        content: `
            <h2 class="modal-title">Giới hạn hàm số (Limits)</h2>
            <div class="content-section">
                <span class="content-label">Định nghĩa (theo ngôn ngữ ε-δ)</span>
                <p>Hàm số f(x) có giới hạn là L khi x tiến tới x₀ nếu với mọi ε > 0, tồn tại δ > 0 sao cho 0 < |x - x₀| < δ thì |f(x) - L| < ε.</p>
                <div class="formula">lim (x → x₀) f(x) = L</div>
            </div>
            <div class="content-section">
                <span class="content-label">Các giới hạn cơ bản</span>
                <ul>
                    <li>lim (x→0) (sin x)/x = 1</li>
                    <li>lim (x→0) (eˣ - 1)/x = 1</li>
                    <li>lim (x→∞) (1 + 1/x)ˣ = e</li>
                </ul>
            </div>
        `
    },
    {
        id: "dstt-khonggian-vector",
        subject: "algebra",
        category: "Khái niệm",
        title: "Không gian Vector",
        preview: "Tập hợp các vector cùng với hai phép toán cộng vector và nhân vector với một số.",
        content: `
            <h2 class="modal-title">Không gian Vector</h2>
            <div class="content-section">
                <span class="content-label">Định nghĩa</span>
                <p>Một tập hợp V khác rỗng được gọi là không gian vector trên trường số thực R nếu nó thỏa mãn 8 tiên đề về phép cộng và phép nhân vô hướng.</p>
            </div>
            <div class="content-section">
                <span class="content-label">Cơ sở và Số chiều</span>
                <ul>
                    <li><strong>Hệ độc lập tuyến tính:</strong> Không có vector nào là tổ hợp tuyến tính của các vector còn lại.</li>
                    <li><strong>Hệ sinh:</strong> Mọi vector trong V đều biểu diễn được qua hệ đó.</li>
                    <li><strong>Cơ sở:</strong> Một hệ vừa độc lập tuyến tính vừa là hệ sinh.</li>
                    <li><strong>Số chiều (dim):</strong> Số vector trong một cơ sở của V.</li>
                </ul>
            </div>
        `
    }
];
