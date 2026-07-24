# Execution Plan — RICK LY PRO V3 (Fullstack Architecture)

## Overview
Decompose RICK LY PRO V3 into 4 sequential & parallel milestones executed by dedicated worker and reviewer subagents:

### Milestone 1: NestJS Backend Setup (`backend/`)
- Initialize NestJS application with TypeScript in `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\backend`.
- Configure Prisma with schema for VideoJob (id, prompt, imageUrls, aspectRatio, status, currentStage, progress, resultUrl, createdAt).
- Configure BullMQ (mock/Redis compatible queue processor) for executing 4-step job pipeline:
  1. `Đang phân tích hình ảnh...` (25%)
  2. `Đang tối ưu mô tả...` (50%)
  3. `Đang tạo video...` (75%)
  4. `Đang hoàn thiện...` (100%)
- Implement SSE controller and RxJS/Subject streaming service emitting real-time stage progress to client.
- Endpoint POST `/api/video/generate` & GET `/api/video/sse/:jobId`.

### Milestone 2: React 19 Frontend Setup (`frontend/`)
- Initialize Vite + React 19 + Tailwind CSS + Framer Motion in `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\frontend`.
- Build 35% Input Column (Upload image drag-and-drop, Textbox description, Aspect ratio picker 9:16 vs 16:9, AI Prompt enhancer button "✨ Làm video đẹp hơn", Action button "🚀 TẠO VIDEO", hidden advanced settings by default).
- Build 65% Preview Column (Dynamic video canvas player, empty state, 4-step pipeline loading state UX).
- Dark mode theme `#040714` with cosmic styling.

### Milestone 3: Fullstack API & SSE Integration
- Connect Frontend `api.js` service to NestJS backend POST `/api/video/generate`.
- Connect EventSource / SSE client subscription to GET `/api/video/sse/:jobId`.
- Update live UI state according to SSE events emitted from BullMQ processor in real-time.
- Render final video player once SSE receives completed stage and video URL.

### Milestone 4: Verification & Forensic Integrity Audit
- Run static checks and build verifications for both `backend` and `frontend`.
- Dispatch independent Reviewers (`reviewer_1`, `reviewer_2`) for code quality & feature completeness.
- Dispatch Forensic Auditor (`auditor_1`) to verify authentic implementation (no facades or hardcoded cheating).
