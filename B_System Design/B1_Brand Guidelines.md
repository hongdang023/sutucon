# B1. Brand Guidelines (SUTUCON)

Dựa trên phân tích thiết kế giao diện (từ thiết kế ban đầu) kết hợp với **Triết lý Thiết kế của ứng dụng Brilliant**, dưới đây là các hướng dẫn thương hiệu (Brand Guidelines) và hệ thống thiết kế (Design System) cho dự án SUTUCON. Mục tiêu là tạo ra một trải nghiệm học tập "ưu tiên kỹ thuật số", biến các khái niệm phức tạp thành các thử thách tương tác trực quan.

## 1. Logo & Nhận Diện Cốt Lõi
- **Symbol (Biểu tượng)**: Hình ảnh cách điệu khuôn mặt sư tử màu sáng đặt trên nền hình tròn màu cam. Biểu tượng cần mang tính hình học, gọn gàng để phản ánh tư duy logic.
- **Wordmark (Chữ thương hiệu)**: Chữ "SUTUCON" in hoa, sử dụng font chữ Sans-serif, in đậm (Bold), màu xám đậm/đen.
- **Bố cục Logo**: Biểu tượng nằm bên trái, Wordmark nằm bên phải, căn giữa theo chiều dọc.

## 2. Màu Sắc (Color Palette)
Màu sắc thiết kế mang phong cách hiện đại, chuyên nghiệp, kết hợp sự "vui nhộn nhưng tập trung" (fun but focused) của Brilliant, tránh vẻ ngoài khô khan, "lâm sàng".

- **Primary Brand Color (Màu thương hiệu chính)**:
  - **Orange/Yellow (Cam/Vàng)**: Sử dụng cho các điểm nhấn quan trọng, nút bấm chính (Call-to-Action), biểu tượng, và logo. Mang lại cảm giác năng lượng, sáng tạo và thu hút.
- **Neutral & Background Colors (Màu trung tính & Nền)**:
  - **Background (Nền trang)**: Trắng kem hoặc xám rất nhạt (Off-white / Light Gray), giúp nội dung nổi bật và dễ đọc.
  - **Surface (Nền thẻ/Card)**: Trắng tinh (#FFFFFF) để tạo độ tương phản với nền trang.
  - **Dark Accent (Màu tối nhấn)**: Xanh navy đậm hoặc xám đen (Dark Slate). Sử dụng cho các banner nổi bật để tạo chiều sâu.
- **Feedback & Gamification Colors (Màu Phản hồi & Trò chơi hóa)**:
  - Cần bổ sung các màu sắc tươi sáng mang tính "Game Feel" (như Xanh lá cho sự chính xác/thành tựu, Đỏ/Cam cho lỗi sai cần sửa) để cung cấp phản hồi tức thì và thỏa mãn.

## 3. Nghệ Thuật Chữ (Typography)
- **Font Family**: Khuyến nghị sử dụng các font chữ Sans-serif hiện đại, nhẹ nhàng và thân thiện (như `Inter`, `Roboto`, `SF Pro Display`, hoặc tương tự `CoFo Sans` của Brilliant).
- **Heading (Tiêu đề)**: In đậm (Bold / Extra Bold), kích thước lớn, rõ ràng.
- **Body Text (Nội dung)**: Trọng lượng thường (Regular / Medium), ưu tiên khả năng đọc hiểu nhanh, không dùng các khối văn bản quá lớn (chunking).

## 4. Thành Phần Giao Diện (UI Components)
- **Buttons (Nút bấm)**:
  - Hình dáng: Pill-shaped (bo góc tròn hoàn toàn - `border-radius: 9999px`).
  - Phản hồi tương tác: Cần có hiệu ứng hover/active rõ ràng, tạo cảm giác "nhấn" thỏa mãn (Gamification).
- **Cards (Thẻ nội dung)**:
  - Hình dáng: Bo góc vừa phải (12px - 16px), nền trắng, đổ bóng mờ rất nhẹ (Subtle Drop Shadow).
  - Nội dung trong thẻ: Biến các khái niệm trừu tượng thành trực quan, chia nhỏ thông tin (scaffolding).
- **Badges / Tags (Nhãn dán)**:
  - Pill-shaped, sử dụng để phân loại kỹ năng hoặc mức độ hoàn thành.
- **Trạng thái tải (Loading States)**: Thay vì dùng spinner chung chung, nên thiết kế các hoạt ảnh tải mang tính chủ đề (như các khối hình học, tangram đang lắp ráp) để củng cố bản sắc giải quyết vấn đề.

## 5. Bố Cục & Không Gian (Layout & Spacing)
- **Tính Cụ thể (Tangibility)**: Bố cục cần tạo không gian cho các thành phần tương tác, tránh việc chỉ hiển thị văn bản tĩnh.
- **Khoảng trắng (Whitespace)**: Rộng rãi, giúp giảm tải nhận thức (cognitive load).
- **Luồng Học tập (Learning Flow)**: Giao diện phải hướng người dùng hành động (Learn by Doing) ngay lập tức, ví dụ như đưa ra các thử thách nhỏ ngay trên trang chủ thay vì chỉ có các nút đọc thêm.

## 6. Phong Cách Hình Ảnh, Hoạt Ảnh & Icon (Iconography & Animation)
- **Hệ thống Minh họa (Illustration System)**: Kế thừa phong cách hình học, có cấu trúc của Brilliant (các đoạn thẳng có góc cạnh). Phản ánh sự tập trung vào tư duy hệ thống và logic.
- **Hoạt ảnh Động (Dynamic Animation)**:
  - Sử dụng các hoạt ảnh hiệu suất cao (có thể dùng Rive hoặc Lottie) cho mục đích chức năng và ăn mừng sự tiến bộ (ví dụ: hoàn thành một bài học, đạt chuỗi streak).
  - Hoạt ảnh cần tạo ra cảm giác "Game Feel", thỏa mãn về mặt thị giác.
- **Icons**: Nét mảnh hoặc duotone, liên quan mật thiết đến nội dung giáo dục STEM/AI.

## 7. Trải Nghiệm Người Dùng Cốt Lõi (UX Principles)
- **Tương tác ngay lập tức**: Ưu tiên thao tác kéo thả, chọn, hoặc điền thay vì chỉ đọc.
- **Phản hồi thời gian thực (Real-time Feedback)**: Hiển thị ngay lý do đúng/sai qua các giải thích tương tác trực quan ngay trên giao diện.
- **Onboarding qua Hành động**: Thay vì các màn hình hướng dẫn dài dòng, để người dùng thử giải quyết một vấn đề đơn giản để tự khám phá giao diện.
