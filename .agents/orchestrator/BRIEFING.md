# BRIEFING — 2026-07-23T23:49:20+07:00

## Mission
Build and verify fullstack SaaS web application "RICK LY PRO V3" (NestJS + Prisma + BullMQ + SSE backend in `backend/`; React 19 + Vite + Tailwind + Framer Motion 35/65 split frontend in `frontend/`; complete API POST -> BullMQ background worker -> SSE stream -> live 4-step loading integration).

## 🔒 My Identity
- Archetype: orchestrator
- Roles: orchestrator, user_liaison, human_reporter, successor
- Working directory: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\orchestrator
- Original parent: parent
- Original parent conversation ID: 4108fb44-3fb8-406c-9df2-7242ca5ec0f6

## 🔒 My Workflow
- **Pattern**: Project Orchestrator
- **Scope document**: C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\PROJECT.md
1. **Decompose**:
   - Milestone 1: NestJS Backend Setup (`backend/`) - NestJS structure, Prisma schema & service, BullMQ queue & worker, SSE controller & service (`/api/video/generate` POST and `/api/video/sse/:jobId` GET SSE stream). (DONE)
   - Milestone 2: React 19 Frontend Setup (`frontend/`) - Vite + React 19 + Tailwind CSS + Framer Motion, 35% Input / 65% Preview layout, Upload image, Textbox description, Aspect ratio buttons 9:16 / 16:9, "✨ Làm video đẹp hơn", "🚀 TẠO VIDEO", hidden advanced settings by default. (IN_PROGRESS)
   - Milestone 3: Fullstack API & SSE Integration - Frontend connects to Backend API POST `/api/video/generate`, subscribes to SSE stream `/api/video/sse/:jobId`, updates live 4-step UI progress based on real-time SSE events emitted by BullMQ worker, and displays result video upon completion.
   - Milestone 4: Verification, Review, and Forensic Audit - E2E verification of build, API flow, SSE streaming, reviewer approvals, and forensic audit.
2. **Dispatch & Execute**: Delegate work items to subagents (Explorer, Worker, Reviewer, Auditor).
3. **On failure**: Retry -> Replace -> Skip -> Redistribute -> Redesign.
4. **Succession**: Threshold 16 subagents.

## 🔒 Key Constraints
- Never write, modify, or create source code files directly — delegate ALL work to subagents via invoke_subagent.
- Pure Vietnamese UI terminology on default UI.
- Background tone `#040714`.
- Split layout exact 35% Input / 65% Preview.
- Must have distinct `backend` (NestJS) and `frontend` (React 19) subdirectories.

## Current Parent
- Conversation ID: 4108fb44-3fb8-406c-9df2-7242ca5ec0f6
- Updated: not yet

## Key Decisions Made
- Architecture: NestJS backend + React 19 frontend.
- Milestone 1 (Backend) completed successfully by worker_m1_backend.

## Team Roster
| Agent | Type | Work Item | Status | Conv ID |
|-------|------|-----------|--------|---------|
| worker_m1_backend | teamwork_preview_worker | NestJS + Prisma + BullMQ + SSE Backend | completed | cab24d78-2d66-48e1-aaa8-7934f929d7d1 |
| worker_m2_frontend | teamwork_preview_worker | React 19 + Vite + Tailwind + Framer Motion Frontend | in-progress | 00d2d587-4a49-46dd-b5a8-5b2662dd9576 |

## Succession Status
- Succession required: no
- Spawn count: 2 / 16
- Pending subagents: 00d2d587-4a49-46dd-b5a8-5b2662dd9576
- Predecessor: none
- Successor: not yet spawned

## Active Timers
- Heartbeat cron: task-29
- Safety timer: none

## Artifact Index
- C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\PROJECT.md — Main project plan & layout specification
- C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\orchestrator\plan.md — Orchestrator plan
- C:\Users\TRONG\.gemini\antigravity\scratch\rick-ly-pro-v3\.agents\orchestrator\progress.md — Progress log
