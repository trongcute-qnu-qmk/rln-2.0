## 2026-07-23T16:46:08Z
<USER_REQUEST>
You are worker_m2_frontend.
Working directory: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\worker_m2_frontend
Project root: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3

Your task:
1. Create directory `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\frontend` and setup Vite + React 19 + Tailwind CSS + Framer Motion + Lucide Icons.
2. Implement split grid layout (35% Input Column / 65% Preview Column) with dark space background `#040714`:
   - Input Column (35%):
     - Upload image drag-and-drop (preview thumbnails, deletion, max 5 counter "X/5 ảnh").
     - Textbox description.
     - Button "✨ Làm video đẹp hơn" (AI prompt enhancer).
     - Aspect ratio picker: "📱 9:16" and "🖥️ 16:9".
     - Hidden advanced settings toggle by default (expandable "⚙ Chế độ nâng cao").
     - Prominent action button "🚀 TẠO VIDEO".
   - Preview Column (65%):
     - Empty state graphic when idle.
     - 4-stage pipeline loading indicator (displays live active stage, status text, and progress bar received via SSE from NestJS backend).
     - Video player component with play/pause, seek, aspect ratio support, download, share toast, and reset.
3. Implement API & SSE service client (`src/services/api.js`):
   - `createVideoJob({ prompt, imageUrls, aspectRatio })`: Calls `POST http://localhost:3000/api/video/generate`.
   - `subscribeToJobSSE(jobId, onMessage, onError)`: Opens `EventSource` to `http://localhost:3000/api/video/sse/:jobId`, listens for live stage/progress updates, and updates UI state dynamically.
4. Run build check to verify frontend builds cleanly without errors.
5. Write your progress to `progress.md` and detailed report to `handoff.md` inside `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\worker_m2_frontend\handoff.md`.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A Forensic Auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
</USER_REQUEST>
