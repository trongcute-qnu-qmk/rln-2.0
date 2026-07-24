## 2026-07-23T16:37:42Z
You are the Worker assigned to Milestone 2 & 3 for RICK LY PRO V3.
Working directory: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\worker_m2_m3
Target project workspace: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3

Read `ORIGINAL_REQUEST.md` and `PROJECT.md` carefully.

Your tasks:
1. Implement the 35% Input Column components (`src/components/InputColumn/*`):
   - Image Uploader: Drag & drop image uploader (supports up to 5 images max). Allow removing images and show image count (e.g. "3/5 ảnh").
   - Video Description Textarea: Label "Bạn muốn AI tạo video gì?" with clear example placeholder in Vietnamese.
   - AI Prompt Enhancer Button: "✨ Làm video đẹp hơn" button right next to/below textarea. Clicking it simulates AI rewriting/enhancing the user's description into a rich detailed Vietnamese prompt.
   - 4 Quick Preset Cards (EXACT Vietnamese preset names):
     1. 💄 Quảng cáo mỹ phẩm
     2. 📱 Video TikTok
     3. 🍜 Review quán ăn
     4. 🏢 Bất động sản
     Clicking a preset card populates the text area with a pre-written, detailed Vietnamese video script description.
   - Aspect Ratio Selection:
     - 📱 9:16
     - 🖥️ 16:9
   - Advanced Toggle: "⚙ Chế độ nâng cao" button (closed by default). When opened, reveals advanced settings using clear Vietnamese terms (e.g., "Mã khởi tạo (Seed)", "Mức độ tuân thủ (CFG Scale)", "Mức độ chuyển động (Motion)"). Note: Default UI MUST NOT show technical terms like "Prompt" or raw "CFG" without Vietnamese explanation.
   - Large Action Button: 🚀 TẠO VIDEO AI button with glowing space dark styling.

2. Implement the 65% Preview Column & AI Pipeline Loading UX (`src/components/PreviewColumn/*` and `src/App.jsx`):
   - 35% / 65% split layout with dark space theme `#040714` background and cosmic glow styling.
   - 4-Stage Sequential Simulated Loading Animation:
     1. 🟢 Đang phân tích hình ảnh...
     2. 🟢 Đang tối ưu mô tả...
     3. 🟢 Đang tạo video...
     4. 🟢 Đang hoàn thiện...
     Displays progressive progress bar, step indicators, timer, and visual feedback during loading.
   - Video Player:
     - After all 4 stages finish, plays a high-definition sample video in the 65% column fitting the chosen aspect ratio (9:16 vertical or 16:9 widescreen).
     - Interactive controls: Play/Pause, Replay, Fullscreen, Download video button, Share button, reset to create new video.

3. Verify app building by building the project (`npx vite build` or `npm run build`).

4. Document all implemented features, code changes, and build test verification results in `C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\worker_m2_m3\handoff.md`. Send a message to parent when done.

MANDATORY INTEGRITY WARNING: DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A Forensic Auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
