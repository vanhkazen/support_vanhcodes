# VanhCodes Support Hub

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000000)
![Status](https://img.shields.io/badge/status-live-brightgreen)

**VanhCodes Support Hub** là một website tĩnh, phản hồi linh hoạt trên nhiều kích thước màn hình, giới thiệu Trần Việt Anh (VanhCodes), hướng dẫn sử dụng kho source code tự động của Vanh Love IT và cung cấp thông tin hỗ trợ khách hàng, xử lý sự cố cũng như liên hệ trực tiếp.

**Live demo:** [https://vanhloveit.netlify.app/](https://vanhloveit.netlify.app/)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng](#tính-năng)
- [Xem trước](#xem-trước)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Cài đặt và thiết lập](#cài-đặt-và-thiết-lập)
- [Hướng dẫn sử dụng](#hướng-dẫn-sử-dụng)
- [Cấu hình và tùy chỉnh](#cấu-hình-và-tùy-chỉnh)
- [Kiến trúc và tổng quan kỹ thuật](#kiến-trúc-và-tổng-quan-kỹ-thuật)
- [Triển khai](#triển-khai)
- [Xử lý sự cố](#xử-lý-sự-cố)
- [Hướng dẫn phát triển](#hướng-dẫn-phát-triển)
- [Cải tiến trong tương lai](#cải-tiến-trong-tương-lai)
- [Tác giả](#tác-giả)
- [Giấy phép](#giấy-phép)
- [Lời cảm ơn](#lời-cảm-ơn)

## Giới thiệu

Dự án này là một landing page và cổng hỗ trợ bằng tiếng Việt dành cho VanhCodes. Trang giúp khách truy cập hiểu về:

- Các dịch vụ source code và thiết kế web hiện có.
- Cách mua và tải code thông qua kho hàng tự động.
- Cách khôi phục đơn hàng hoặc xử lý sự cố thanh toán và tải file.
- Cách liên hệ Trần Việt Anh qua Zalo, Telegram hoặc các hồ sơ VanhCodes.

Đối tượng hướng tới của dự án là khách hàng quan tâm đến source code VanhCodes, template web, hiệu ứng hình ảnh, công cụ Python và các dự án web tùy chỉnh. Dự án này là tài nguyên trình bày và hỗ trợ giao diện người dùng; nó không triển khai các hệ thống thanh toán, SePay, quản lý đơn hàng hoặc tải file được mô tả trong nội dung. Các dịch vụ này được cung cấp bởi cửa hàng có liên kết riêng và không nằm trong repository này.

## Tính năng

### Thông tin và dịch vụ

- Trình bày kho source code Vanh Love IT và các dịch vụ thiết kế web tùy chỉnh.
- Liệt kê code miễn phí và VIP, nội dung gói ZIP, tùy chọn tùy chỉnh và cam kết hỗ trợ đơn hàng.
- Cung cấp quy trình mua hàng tự động gồm bốn bước.
- Giải thích các tình huống phổ biến liên quan đến thanh toán, mã PIN, giới hạn tải và khôi phục đơn hàng.

### Giao diện phản hồi

- Sử dụng bố cục căn giữa với chiều rộng cố định, có khả năng thích ứng từ máy tính để bàn đến thiết bị di động.
- Chuyển đổi lưới quy trình sang một hoặc hai cột tùy theo chiều rộng viewport.
- Hỗ trợ `prefers-reduced-motion` cho người dùng bật chế độ giảm chuyển động.
- Cung cấp kiểu focus bằng bàn phím dễ nhìn cho liên kết và nút.

### Quick Search Command Palette

- Mở bằng nút **Tìm nhanh** hoặc tổ hợp **Ctrl+K** / **Command+K**.
- Lọc các mục lệnh khi người dùng nhập.
- Hỗ trợ Arrow Up, Arrow Down, Enter và Escape.
- Điều hướng đến các section trong trang hoặc mở website bên ngoài trong tab mới.
- Đóng khi người dùng nhấp bên ngoài bảng palette.

### Footer động

- Tự động thiết lập năm bản quyền trong `script.js` bằng năm hiện tại của người dùng.

### Liên kết trực tiếp

- Liên kết đến kho source code tự động.
- Liên kết đến Zalo, Telegram và trang hồ sơ VanhCodes.
- Sử dụng hành vi `noopener` và `noreferrer` cho liên kết bên ngoài.

## Xem trước

Phiên bản live đã được xác minh tại [https://vanhloveit.netlify.app/](https://vanhloveit.netlify.app/).

Hiện repository chưa lưu bất kỳ ảnh chụp màn hình nào. Trang tham chiếu `avatar.jpg` làm favicon và ảnh Open Graph, nhưng file này không tồn tại trong thư mục dự án hiện tại.

## Công nghệ sử dụng

| Lĩnh vực | Công nghệ | Vai trò |
|---|---|---|
| Markup | HTML5 | Cấu trúc trang, metadata, section, liên kết và markup của command palette |
| Styling | CSS3 | Biến giao diện, layout, thẻ, khả năng phản hồi, overlay, chuyển động và hành vi reduced-motion |
| Behavior | Vanilla JavaScript | Command palette, điều hướng bằng bàn phím, lọc dữ liệu, cuộn trang và cập nhật năm bản quyền |
| Icons | Font Awesome 6.5.0 | Icon giao diện và liên hệ được tải qua CDN |
| Typography | Google Fonts | Font Inter và JetBrains Mono được tải qua CDN |
| Hosting | Netlify | Triển khai live đã được xác minh cho trang hỗ trợ |
| External shop | Vercel | Kho source code tự động được liên kết |

Dự án không sử dụng build tool, package manifest, application framework, database hoặc backend server.

## Cấu trúc dự án

```text
support_vanhcodes/
├── index.html
├── style.css
├── script.js
└── README.md
```

### Các file quan trọng

- [`index.html`](index.html) là entry point của ứng dụng. File chứa toàn bộ nội dung, SEO metadata, thanh điều hướng, thẻ dịch vụ, hướng dẫn, liên kết liên hệ, command palette và phần tham chiếu style/script.
- [`style.css`](style.css) triển khai giao diện tối của VanhCodes, responsive breakpoint, trạng thái thẻ và nút, styling của command palette và các tùy chọn accessibility.
- [`script.js`](script.js) khởi tạo command palette sau khi DOM được tải, xử lý tương tác bằng chuột và bàn phím, đồng thời cập nhật năm ở footer.
- [`README.md`](README.md) chứa tài liệu dự án.

Thư mục gốc hiện không có thư mục asset, package manifest, test suite hoặc file license.

## Cài đặt và thiết lập

### Điều kiện tiên quyết

- Một trình duyệt web hiện đại.
- Khuyến nghị sử dụng local static-file server.
- Cần có kết nối internet để tải Google Fonts và Font Awesome icons.

Không yêu cầu phiên bản Node.js, Python hoặc package-manager cụ thể vì dự án không có bước build hoặc cài đặt dependency.

### Chạy local

Clone hoặc tải repository, sau đó vào thư mục dự án:

```bash
cd support_vanhcodes
```

Khởi động bất kỳ static server nào. Ví dụ, sử dụng Python 3:

```bash
python -m http.server 8080
```

Mở [http://localhost:8080](http://localhost:8080) trong trình duyệt.

Trang cũng có thể mở trực tiếp từ `index.html`, nhưng khuyến nghị sử dụng local HTTP server để có hành vi ổn định hơn với tài nguyên tương đối và trình duyệt.

## Hướng dẫn sử dụng

1. Mở `index.html` hoặc website đã triển khai.
2. Đọc phần tổng quan dịch vụ, quy trình mua hàng tự động hoặc phần xử lý sự cố.
3. Sử dụng nút **Mở Kho Code Tự Động** để mở kho source code bên ngoài.
4. Sử dụng **Nhắn Zalo Hỗ Trợ** hoặc phần liên hệ để đến kênh hỗ trợ.
5. Mở quick command palette:
   - Chọn **Tìm nhanh** trên thanh điều hướng.
   - Hoặc nhấn **Ctrl+K** trên Windows/Linux hoặc **Command+K** trên macOS.
6. Nhập nội dung để lọc các lệnh.
7. Sử dụng Arrow Up hoặc Arrow Down để thay đổi mục được chọn và Enter để thực thi.
8. Nhấn Escape hoặc nhấp vào vùng bên ngoài overlay để đóng palette.

Command palette có thể cuộn đến `#guide` hoặc `#troubleshoot`, hoặc mở kho hàng, Zalo, Telegram và trang hồ sơ VanhCodes.

## Cấu hình và tùy chỉnh

### Nội dung trang

- Nội dung chính và cấu trúc section được định nghĩa trong [`index.html`](index.html).
- Cập nhật trực tiếp văn bản hiển thị, liên kết, dịch vụ, thông tin liên hệ và metadata trong các phần tử HTML tương ứng.

### Giao diện và bố cục

Giao diện được tập trung trong khối `:root` ở đầu [`style.css`](style.css). Khối này bao gồm các biến cho:

- Màu nền, thẻ, viền và chữ.
- Màu primary và accent.
- Font chính và monospace.
- Gradient và các giá trị giao diện dùng chung.

Hành vi responsive được kiểm soát bởi media query trong [`style.css`](style.css), bao gồm breakpoint tại 768 px và 480 px.

### Tài nguyên bên ngoài

Các tài nguyên bên ngoài sau được tham chiếu từ HTML:

- Google Fonts.
- Font Awesome CDN.
- Hỗ trợ Zalo.
- Hỗ trợ Telegram.
- Kho hàng Vanh Love IT.
- Trang hồ sơ VanhCodes.

Trang cũng tham chiếu `avatar.jpg` làm favicon và ảnh Open Graph. Vì file này không tồn tại, dự án cần bổ sung một hình ảnh JPEG hợp lệ tại đường dẫn này hoặc cập nhật favicon và metadata liên quan.

## Kiến trúc và tổng quan kỹ thuật

Repository sử dụng kiến trúc trang tĩnh trực tiếp:

```mermaid
flowchart TD
  A[Browser] --> B[index.html]
  B --> C[style.css]
  B --> D[script.js]
  B --> E[Google Fonts CDN]
  B --> F[Font Awesome CDN]
  D --> G[Command Palette]
  G --> H[In-page Navigation]
  G --> I[External Shop]
  G --> J[Zalo / Telegram / Profile]
```

`index.html` cung cấp cấu trúc DOM và tải `style.css` cùng `script.js`. `script.js` khởi tạo một tính năng duy nhất: command palette. Palette lọc các phần tử DOM hiện có thay vì lấy dữ liệu lệnh từ API. Liên kết trang ngoài được xử lý bằng điều hướng trình duyệt thông thường hoặc `window.open(...)`.

Repository không có local state persistence, database, API request hoặc xử lý phía server.

## Triển khai

Phiên bản live đã được xác minh đang được Netlify host tại [https://vanhloveit.netlify.app/](https://vanhloveit.netlify.app/).

Để triển khai bằng Netlify:

1. Tạo hoặc sử dụng một Netlify site.
2. Kết nối repository hoặc tải thư mục dự án lên.
3. Cấu hình build command là none.
4. Thiết lập publish directory là thư mục gốc của repository.
5. Triển khai.

Các thiết lập Netlify này phù hợp vì repository chỉ chứa static HTML, CSS và JavaScript. Cấu hình Netlify cụ thể của tài khoản/site không được lưu trong repository.

Dự án cũng có thể triển khai trên bất kỳ static host nào phục vụ file từ thư mục gốc của repository.

## Xử lý sự cố

### Icon hoặc font không tải

Kiểm tra khả năng truy cập Google Fonts và Font Awesome CDN. Trang lõi vẫn có thể hoạt động như HTML/CSS nếu tài nguyên icon và font tùy chỉnh không tải được, tuy nhiên giao diện có thể thay đổi.

### `avatar.jpg` bị thiếu

HTML hiện đang trỏ đến `avatar.jpg` cho favicon và social image. Thêm một file JPEG hợp lệ tên `avatar.jpg` vào thư mục gốc repository hoặc cập nhật metadata và favicon trong [`index.html`](index.html).

### Command palette không mở

- Xác nhận [`script.js`](script.js) đang được tải thành công.
- Mở developer console của trình duyệt và kiểm tra JavaScript errors.
- Xác minh rằng `#cmdOverlay`, `#cmdTriggerBtn`, `#cmdSearchInput` và `#cmdList` tồn tại trong DOM.
- Nhấn Escape, Ctrl+K hoặc Command+K để kiểm tra hành vi bàn phím.

### Liên kết kho hàng hoặc liên hệ không hoạt động

Kho hàng, Zalo, Telegram và trang hồ sơ được liên kết là các website hoặc dịch vụ riêng. Hãy xác nhận người truy cập có kết nối internet và dịch vụ bên ngoài đang hoạt động.

### Bố cục trang bị lỗi

- Xác nhận [`style.css`](style.css) được tải từ thư mục gốc repository.
- Phục vụ thư mục thông qua HTTP server thay vì chỉ dựa vào ngữ cảnh file-system không xác định.
- Kiểm tra tab Network và Console của trình duyệt để tìm tài nguyên bị chặn hoặc tải thất bại.

## Hướng dẫn phát triển

1. Giữ thay đổi chỉ trong [`index.html`](index.html), [`style.css`](style.css) và [`script.js`](script.js), trừ khi chủ ý bổ sung asset hoặc cấu hình triển khai.
2. Giữ nguyên các ID mà JavaScript đang sử dụng, đặc biệt là `cmdOverlay`, `cmdTriggerBtn`, `cmdSearchInput`, `cmdList` và `copyrightYear`.
3. Khi thêm mục command palette, dùng thuộc tính `data-action` và `data-target` nhất quán với implementation hiện có.
4. Giữ liên kết section trong trang đồng bộ với element ID tương ứng.
5. Kiểm tra bố cục desktop và mobile sau khi thay đổi CSS.
6. Kiểm tra palette bằng chuột và bàn phím.
7. Xác minh liên kết ngoài và tình trạng tài nguyên của bên thứ ba.
8. Kiểm tra HTML và thuộc tính accessibility bằng developer tools của trình duyệt.

Repository không cung cấp linting, formatting, test runner hoặc build pipeline.

## Cải tiến trong tương lai

Các mục sau là đề xuất, không phải tính năng đã triển khai:

- Thêm file `avatar.jpg` hoặc thay thế bằng asset lưu trong thư mục `assets/` chuyên dụng.
- Thêm ảnh chụp màn hình hoặc GIF preview của trang hỗ trợ.
- Thêm kiểm tra tự động cho HTML, CSS và JavaScript.
- Tách các phần nội dung hoặc điều hướng lặp lại thành template hoặc trình tạo nhẹ.
- Bổ sung focus trapping và thông báo trạng thái cho screen reader trong command palette.
- Thay thế dependency icon/font qua CDN bằng asset lưu local nếu yêu cầu sử dụng offline xuất hiện.
- Thêm file `LICENSE` và tài liệu hóa giấy phép open-source dự kiến.
- Thêm issue và pull-request template dành riêng cho dự án nếu cho phép cộng tác.

## Tác giả

**Trần Việt Anh (VanhCodes)**

- Live support hub: [https://vanhloveit.netlify.app/](https://vanhloveit.netlify.app/)
- Kho source code tự động: [https://shopcodevanh.vercel.app](https://shopcodevanh.vercel.app)
- Hồ sơ VanhCodes: [https://vanhcodes.vercel.app](https://vanhcodes.vercel.app)
- Zalo: [0388.838.940](https://zalo.me/0388838940)
- Telegram: [@vietanhtran](https://t.me/vietanhtran)

## Giấy phép

Repository hiện không có file license hoặc điều khoản cấp phép rõ ràng. Vì vậy, quyền sở hữu bản quyền và phạm vi cho phép tái sử dụng không được quy định trong tài liệu này.

## Lời cảm ơn

- **Google Fonts** cung cấp Inter và JetBrains Mono.
- **Font Awesome** cung cấp icon giao diện và thương hiệu.
- **Netlify** host phiên bản công khai đã được xác minh.
- **Vercel** cung cấp các dịch vụ VanhCodes và source code được liên kết.
