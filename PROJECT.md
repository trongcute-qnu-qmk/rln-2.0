# Project: RICK LY PRO V3 (Fullstack SaaS Architecture)

## Architecture
Fullstack Enterprise Architecture with decoupled NestJS backend and React 19 frontend:
- Backend (`/backend`): NestJS + TypeScript + Prisma (PostgreSQL schema) + BullMQ (Redis job queue & event emitter) + SSE (Server-Sent Events) controller & RxJS Subject for live client streaming.
- Frontend (`/frontend`): React 19 + Vite + Tailwind CSS + Framer Motion + Lucide Icons.
- Design: Dark Mode (`#040714` cosmic theme), minimalist UI split 35% Input / 65% Preview.

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Backend Infrastructure (NestJS) | NestJS application in `backend/`, Prisma schema/service, BullMQ queue/processor, SSE controller & service | None | IN_PROGRESS |
| 2 | Frontend Application (React 19) | Vite + React 19 app in `frontend/`, Tailwind CSS, Framer Motion, 35/65 layout, Image Uploader, Prompt Enhancer button, Aspect Ratio controls, Hidden advanced settings toggle | None | IN_PROGRESS |
| 3 | Fullstack API & SSE Integration | Connect Frontend POST endpoint to NestJS API, initiate job queue in BullMQ, handle SSE stream, render live 4-stage step progress, and display final output | M1, M2 | PLANNED |
| 4 | Verification & Forensic Audit | E2E Build verification, reviewer approvals, and forensic integrity audit | M1, M2, M3 | PLANNED |

## Interface Contracts & Layout
### API Endpoints
- `POST /api/video/generate`
  - Body: `{ prompt: string, imageUrls?: string[], aspectRatio: '9:16' | '16:9', options?: any }`
  - Response: `{ jobId: string, status: 'QUEUED', message: string }`
- `GET /api/video/sse/:jobId` (Server-Sent Events stream)
  - Stream events format: `data: { stage: number, stageName: string, progress: number, videoUrl?: string, error?: string }`
  - Stages:
    1. `Đang phân tích hình ảnh...` (25%)
    2. `Đang tối ưu mô tả...` (50%)
    3. `Đang tạo video...` (75%)
    4. `Đang hoàn thiện...` (100%) -> Emits `videoUrl`

## Code Layout
`C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\`
├── backend/
│   ├── src/
│   │   ├── app.module.ts
│   │   ├── main.ts
│   │   ├── prisma/
│   │   │   ├── prisma.service.ts
│   │   │   └── schema.prisma
│   │   ├── video/
│   │   │   ├── video.module.ts
│   │   │   ├── video.controller.ts
│   │   │   ├── video.service.ts
│   │   │   ├── video.processor.ts (BullMQ worker)
│   │   │   └── dto/
│   │   │       └── create-video-job.dto.ts
│   │   └── sse/
│   │       └── sse.service.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   ├── tsconfig.json
│   └── nest-cli.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── InputColumn/
│   │   │   │   ├── ImageUploader.jsx
│   │   │   │   ├── PromptSection.jsx
│   │   │   │   ├── AspectRatioPicker.jsx
│   │   │   │   └── GenerateButton.jsx
│   │   │   ├── PreviewColumn/
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   ├── PipelineProgress.jsx
│   │   │   │   └── VideoPlayer.jsx
│   │   │   └── Common/
│   │   ├── services/
│   │   │   └── api.js (Axios / fetch + EventSource SSE wrapper)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── .agents/
