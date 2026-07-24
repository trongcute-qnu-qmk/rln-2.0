# Original User Request

## 2026-07-23T23:45:35+07:00

<USER_REQUEST>
# Teamwork Project Prompt — Fullstack System

> Status: Launched

Xây dựng hệ thống SaaS "RICK LY PRO V3" (Kiến trúc Fullstack Enterprise). Nhóm AI được phép sử dụng bất kỳ Framework/Thư viện nào.

Working directory: `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3`
Integrity mode: demo

## Requirements
### R1. Backend (NestJS)
Khởi tạo NestJS (Node.js + TS) trong thư mục `backend`.
Thiết lập API Endpoint cơ bản, cấu hình Prisma (cho PostgreSQL) và BullMQ (chạy cùng Redis) để xử lý logic Job Queue mô phỏng. Viết logic bắn sự kiện (SSE - Server-Sent Events) về client.

### R2. Frontend (React + Vite)
Khởi tạo Vite + React 19 trong thư mục `frontend` (Dùng Tailwind, Framer Motion).
Xây dựng giao diện Tối giản tuyệt đối: Cột Input (35%) - Cột Preview (65%).
Cột Input: Upload ảnh, Textbox mô tả, Nút Tỷ lệ (9:16, 16:9), Nút "✨ Làm video đẹp hơn", Nút 🚀 TẠO VIDEO. Ẩn toàn bộ cài đặt nâng cao.

### R3. Luồng xử lý (API Integration)
Bấm TẠO VIDEO ở Frontend -> Bắn API sang NestJS -> NestJS thêm Job vào BullMQ -> Xử lý ngầm 4 bước -> Bắn SSE trả về trạng thái (Đang phân tích, Tối ưu, Tạo video, Hoàn thiện) -> Frontend nhận SSE và hiển thị Loading theo đúng 4 bước.

## Acceptance Criteria
- [ ] Có thư mục `backend` (NestJS) và `frontend` (React).
- [ ] Backend có tích hợp BullMQ và Prisma.
- [ ] Frontend có giao diện đúng tỷ lệ 35/65 và 4 chức năng cốt lõi.
- [ ] Có luồng kết nối API và SSE giả lập giữa Frontend và Backend hoạt động thành công.
</USER_REQUEST>
