# Happy Birthday — Trang chúc mừng sinh nhật tương tác

Một trang web sinh nhật dễ thương, làm theo ý tưởng "tự tay làm bánh":
người xem nhận lời chúc mở đầu, bấm **Mở tiệm bánh** rồi chọn lần lượt
hình bánh → cốt bánh → nhân kem → topping → hình dạng nến. Mỗi lựa chọn đều thay đổi chiếc
bánh vẽ trực tiếp trên trang (SVG thuần, không cần ảnh). Chọn xong, các lớp
bánh xếp chồng lên nhau thành một chiếc bánh hoàn chỉnh kèm lời chúc,
thêm hiệu ứng pháo giấy và thổi nến.

## Cách tái sử dụng cho người khác

Chỉ cần sửa file \`config.js\`:

| Thuộc tính | Ý nghĩa |
|---|---|
| \`celebrantName\` | Tên người được chúc (ví dụ: \`Vỹ Hạ\`) |
| \`senderName\` | Tên người gửi (để trống để ẩn chữ ký) |
| \`age\` | Tuổi mới tròn (để \`null\` nếu không muốn nhắc tuổi) |
| \`introText\` | Dòng giới thiệu ở màn hình đầu |
| \`letterTitle\` | Lời chào đầu thư |
| \`message\` | Các đoạn lời chúc (mỗi phần tử là một đoạn) |
| \`signature\` | Chữ ký cuối thư |

Hoặc không cần sửa file: thêm tham số lên URL, ví dụ
\`index.html?name=Khanh+Ly&from=Nhom+Ban\` (cũng hỗ trợ \`ten\`, \`tu\`).

Muốn thêm lựa chọn bánh mới? Thêm vào các bảng \`SHAPES\`, \`FLAVORS\`,
\`FILLINGS\`, \`TOPPINGS\`, \`CANDLES\` trong \`app.js\` — giao diện và bánh tự cập nhật.

## Chạy thử

Mở \`index.html\` trực tiếp bằng trình duyệt, hoặc chạy máy chủ tĩnh:

    python -m http.server 8000

rồi vào http://localhost:8000

## Công nghệ

- HTML + CSS thuần, JavaScript vanilla (không cần build)
- Bánh sinh nhật vẽ bằng SVG tự sinh từ dữ liệu lựa chọn
- Animation bằng GSAP (tự tắt khi người dùng bật reduced-motion)
- Nhạc sinh nhật phát bằng WebAudio (không cần file nhạc, bấm nút "Nhạc" ở góc phải)
- Pháo giấy tự vẽ trên canvas

## Cấu trúc

- \`index.html\` — giao diện 3 màn: lời chúc → chọn bánh → bánh + thư chúc
- \`styles.css\` — toàn bộ phong cách pastel dễ thương
- \`app.js\` — logic chọn bánh, vẽ bánh SVG, animation, nhạc, pháo giấy
- \`config.js\` — tên người nhận + lời chúc (chỗ duy nhất cần sửa khi tái sử dụng)

## Deploy

Thả cả thư mục lên GitHub Pages, Netlify, Vercel hoặc bất kỳ hosting tĩnh nào.
