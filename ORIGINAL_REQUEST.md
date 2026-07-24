# Original User Request

## 2026-07-23T16:33:31Z

# Teamwork Project Prompt — Draft

> Status: Launched

Xây dựng ứng dụng web SaaS "RICK LY PRO V3" (Giai đoạn 1: Frontend UI/UX). Nhóm AI được phép sử dụng bất kỳ Framework/Thư viện nào (React, Tailwind...) để đạt chất lượng cao nhất.
Slogan: "Chỉ cần ảnh và vài dòng mô tả bằng tiếng Việt. AI sẽ lo toàn bộ phần còn lại."
Nguyên tắc: Ít thao tác nhất -> Video đẹp nhất.

Working directory: `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3`
Integrity mode: demo

## Requirements

### R1. Layout Tối Giản Tuyệt Đối
Bố cục chia 2 cột: Input (35%) và Preview (65%).
Cột Input chỉ chứa 4 chức năng cốt lõi:
1. Upload Ảnh (Kéo thả, tối đa 5 ảnh).
2. Ô Text "Bạn muốn AI tạo video gì?" có placeholder ví dụ rõ ràng. Ngay dưới có 4 thẻ Video mẫu (Quảng cáo mỹ phẩm, Video TikTok, Review quán ăn, Bất động sản) bấm vào là tự điền. Có nút quyền lực "✨ Làm video đẹp hơn" bên cạnh để AI giả lập tự viết lại mô tả.
3. Chọn Tỷ lệ: Chỉ có 📱 9:16 và 🖥️ 16:9.
4. Nút 🚀 TẠO VIDEO AI siêu lớn.
Các tính năng nâng cao (Seed, CFG, Motion...) phải bị giấu kỹ trong nút "⚙ Chế độ nâng cao" (mặc định đóng).

### R2. Trải nghiệm người dùng (UX)
Màu sắc: Dark mode sang trọng, nền đồng nhất, không dùng quá nhiều hiệu ứng rườm rà. Viền ngoài có thể dùng chút không gian vũ trụ (#040714).
Từ vựng: Hoàn toàn không dùng từ chuyên môn (như Prompt, CFG), phải thuần Việt, cực kỳ dễ hiểu.

### R3. Logic mô phỏng AI Pipeline
Khi bấm "TẠO VIDEO", KHÔNG hiển thị 15 bước rườm rà. Chỉ hiển thị quá trình Loading đơn giản 4 giai đoạn nối tiếp nhau:
1. 🟢 Đang phân tích hình ảnh...
2. 🟢 Đang tối ưu mô tả...
3. 🟢 Đang tạo video...
4. 🟢 Đang hoàn thiện...
Sau khi hoàn thiện 4 bước, phát một video mẫu ở cột Preview 65% bên phải.

## Acceptance Criteria

### Giao diện & Trải nghiệm
- [ ] Giao diện sắc nét, dùng React/Tailwind, bố cục chia 35/65 chính xác.
- [ ] Không có từ "Prompt" trên giao diện mặc định.
- [ ] Có nút "Làm video đẹp hơn" ở khu vực mô tả.
- [ ] Có các thẻ Video mẫu để điền text nhanh.

### Logic xử lý
- [ ] Bấm nút "Tạo Video" sẽ chạy animation giả lập 4 bước tuần tự.
- [ ] Có thể kéo thả ảnh thành công.
- [ ] Bấm nút "Chế độ nâng cao" mới xổ ra các setting phức tạp.
