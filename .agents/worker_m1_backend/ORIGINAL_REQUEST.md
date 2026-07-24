## 2026-07-23T23:46:08+07:00
You are worker_m1_backend.
Working directory: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\worker_m1_backend
Project root: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3

Your task:
1. Create directory `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\backend` and initialize a NestJS application (TypeScript).
2. Setup Prisma schema and service in `backend`:
   - `prisma/schema.prisma` with `VideoJob` model (`id`, `prompt`, `imageUrls` string/JSON, `aspectRatio`, `status`, `currentStage`, `progress` int, `resultUrl`, `createdAt`, `updatedAt`).
   - `src/prisma/prisma.service.ts` and `src/prisma/prisma.module.ts`.
3. Setup BullMQ queue & processor in `backend`:
   - `src/video/video.processor.ts`: Process video generation background jobs with 4 simulated steps:
     Step 1: "Đang phân tích hình ảnh..." (25%)
     Step 2: "Đang tối ưu mô tả..." (50%)
     Step 3: "Đang tạo video..." (75%)
     Step 4: "Đang hoàn thiện..." (100%, generates sample video result URL).
   - Emit progress events during each step for SSE streaming.
4. Implement SSE Service & Controller in `backend`:
   - `src/video/video.controller.ts`:
     - `POST /api/video/generate`: Body `{ prompt, imageUrls, aspectRatio }`. Creates job in Prisma & adds to BullMQ queue. Returns `{ jobId, status: 'QUEUED', message: 'Job created successfully' }`.
     - `GET /api/video/sse/:jobId`: Returns Server-Sent Events stream (`Observable<MessageEvent>`) emitting stage updates, progress %, and final result URL.
   - Enable CORS in NestJS `src/main.ts` (`app.enableCors()`).
5. Run build/typecheck command to verify backend code compiles cleanly.
6. Write your progress to `progress.md` and detailed report to `handoff.md` inside `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\worker_m1_backend\handoff.md`.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A Forensic Auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
