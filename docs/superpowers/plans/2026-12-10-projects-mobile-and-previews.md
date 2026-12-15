# Kế hoạch sửa UI mobile và chuẩn hóa ảnh preview cho Projects

**Mục tiêu.** Hiển thị trọn tên ở thanh điều hướng trên mobile. Cho phép dự án mới có ảnh preview phù hợp màn hình nhỏ chỉ bằng cách khai báo dữ liệu trong `_projects/`.

**Hiện trạng.** Trang Projects và Research cùng bị cắt tên ở 390 px. Header và trang About của `al_folio_core` 1.0.11 đều đọc `site.title`. Mô phỏng đổi nhãn header sang tên đầy đủ trên trang đang chạy ở 320 px đưa mép phải của nhãn từ 440 px về 234 px. Nút menu nằm cùng hàng với tên trong lần mô phỏng này. Ảnh AskUIT hiện dành nhiều diện tích cho khung laptop, khiến chữ trong UI nhỏ ở chiều rộng ảnh 256–326 px.

## 1. Sửa tiêu đề dùng chung

- [ ] Đổi `title` trong `_config.yml` thành `Tran Phuoc Thanh Nhan`. Dùng tên đầy đủ theo đúng thứ tự hiện tại. Giữ thông tin chuyên môn NLP và AI ở phần giới thiệu, mô tả và từ khóa đã có.
- [ ] Rà những nơi theme dùng `site.title`. Đây là thay đổi tiêu đề website, nên tên ngắn cũng xuất hiện ở heading của About, tiêu đề tab và metadata do theme sinh. Dùng cấu hình sẵn có của theme cho cả site.
- [ ] Kiểm tra Projects, Research và một trang chi tiết ở 320, 390 và 1440 px. Ở hai kích thước mobile, tên và nút menu phải nằm trong viewport, cùng hàng, có thể dùng Tab để tới nút menu và mở được menu. Kiểm tra thêm heading About và tiêu đề tab.

## 2. Dùng một cấu trúc preview cho mọi dự án

- [ ] Mở rộng vòng lặp có sẵn trong `_pages/projects.md` và CSS riêng `assets/css/project-index.css`. Vẫn sắp theo `importance` và hiển thị ảnh của mục đầu tiên. Bố cục chia hai cột từ 768 px chỉ khi mục nổi bật có ảnh. Nếu mục đầu thiếu ảnh, nội dung chiếm toàn chiều rộng. Các mục còn lại tiếp tục hiển thị mô tả và liên kết.
- [ ] Dùng `<picture>` với `<img>` lấy từ `img` và một `<source media="(max-width: 767px)">` tùy chọn cho `image_mobile`. Dùng `image_alt` trên `<img>` để mô tả nội dung chung của hai ảnh. Đặt kích thước nội tại từ mỗi cặp chiều rộng và chiều cao để trình duyệt chừa chỗ đúng trước khi ảnh tải. Giữ `width: 100%`, `height: auto` và để ảnh nằm sau mô tả và liên kết trên mobile.
- [ ] Nếu có `img` nhưng thiếu biến thể mobile hoặc thiếu kích thước của biến thể đó, dùng ảnh gốc ở mọi chiều rộng. Nếu ảnh gốc thiếu kích thước, bỏ thuộc tính kích thước và vẫn hiển thị ảnh. Nếu không có `img`, không tạo khối ảnh. Dùng `relative_url` cho đường dẫn asset và liên kết nội bộ.
- [ ] Đặt tên truy cập của mỗi liên kết **Project details** theo tiêu đề dự án, ví dụ `Project details for AskUIT AI Academic Assistant`, để các liên kết cùng nhãn vẫn phân biệt được khi danh sách dài hơn.

| Trường trong front matter | Cách dùng |
| --- | --- |
| `title`, `description`, `importance` | Tên, mô tả ngắn và thứ tự của mục trong danh sách. |
| `img`, `image_alt`, `image_width`, `image_height` | Ảnh chính và kích thước ảnh. Khi thêm ảnh mới, điền alt và kích thước thật. |
| `image_mobile`, `image_mobile_width`, `image_mobile_height` | Tùy chọn. Dùng khi phần UI chính quá nhỏ trong ảnh gốc. Điền đủ ba trường nếu dùng. |
| `demo_url`, `repository_url`, `award`, `contribution` | Tùy chọn. Tiếp tục dùng cho các liên kết và thông tin trên thẻ. |

## 3. Áp dụng cho AskUIT

- [ ] Giữ ảnh bìa AskUIT làm ảnh chính. Tạo ảnh mobile từ ảnh hiện có bằng cách cắt sát vùng lời chào và ô nhập câu hỏi. Bỏ khung laptop và khoảng trống xung quanh, giữ nguyên nội dung giao diện gốc. Lưu ảnh WebP vào `assets/img/projects/`, rồi khai báo đường dẫn và kích thước thật trong `_projects/2_askuit.md`.
- [ ] Kiểm tra ảnh mobile ở kích thước 320 px. Câu chào và ô nhập cần nhận ra được ở tỷ lệ xem mặc định. Giữ thông tin quan trọng trong HTML và tiếp tục dùng **Watch demo** để người đọc có thể xem thao tác chi tiết.

## 4. Nghiệm thu

- [ ] Kiểm tra bản render bằng Playwright ở 320, 390, 767, 768 và 1440 px. Xem `currentSrc` để xác nhận chọn đúng ảnh, kiểm tra không tràn ngang và dùng Tab/Enter để mở các liên kết. Kiểm tra thêm giao diện tối ở 390 px.
- [ ] Dùng dữ liệu thử tạm thời cho một dự án mới có ảnh chính nhưng thiếu ảnh mobile và một dự án nổi bật không có ảnh. Xác nhận cả hai hiển thị đúng mà không cần sửa template hoặc CSS theo từng dự án.
- [ ] Giữ quy trình kiểm tra theo yêu cầu của phiên làm việc. Trước khi có bản deploy được phép, kiểm tra bố cục bằng bản xem trước dựa trên HTML live và mã mới, ghi rõ đó là bản mô phỏng. Kiểm tra lại đầu ra Jekyll khi có bản preview hoặc deploy phù hợp. Không build local hoặc push trong phạm vi kế hoạch này.
