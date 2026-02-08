# Countable — Technical Overview

## Overview
Countable is a multi-agent, autonomous audit system for UK property service charges. It parses documents, applies standards, requests and validates audit evidence, benchmarks costs, and produces a final audit report. Demo: https://countable-e8c6e.web.app/

> [!Note] The deployed demo streams mocked data generated from prior real Gemini interactions to save API costs. Clone the repo and run locally > with your own Gemini API key to execute the live Gemini 3 integration.

## Setup (Local Run)
- Prerequisites:
  - Node 22 and Firebase CLI installed and authenticated
  - Gemini API key from AI Studio
- Environment:
  - Functions: copy apps/functions/.env.example to apps/functions/.env and set `GEMINI_API_KEY`. Optionally set `ENFORCE_APP_CHECK=false` for local.
  - Web: create apps/web/.env with your Firebase config:
    
    VITE_FIREBASE_API_KEY=...
    VITE_FIREBASE_AUTH_DOMAIN=...
    VITE_FIREBASE_PROJECT_ID=...
    VITE_FIREBASE_STORAGE_BUCKET=...
    VITE_FIREBASE_MESSAGING_SENDER_ID=...
    VITE_FIREBASE_APP_ID=...
    
- Start locally with Turbo (ensures shared types compile):

```bash
# From repo root
npm install
npm run turbo dev
```

If needed, run individual apps:
```bash
# Functions (TypeScript watch + emulator)
cd apps/functions
npm install
npm run dev

# Web (Vite dev server)
cd ../web
npm install
npm run dev
```

## Architecture
- Client: React + TypeScript (Vite), IndexedDB via Dexie for local-first state, Firebase SDK for streaming callable functions.
- Backend: Firebase Cloud Functions (Node 22), async generator streaming, stateless payload-driven orchestration.
- Shared Types: Turborepo monorepo; DTOs and streaming types shared across frontend/backend.
- References: docs/technical-architecture.md, docs/Agent-flow.md.

## Gemini 3 Integration (Devpost Write-up)
This project uses the Gemini 3 Interactions API to power a stateful, multi-agent audit workflow. Each backend turn is created with `previous_interaction_id`, enabling server-side conversation continuity without resending full histories. The orchestrator coordinates specialized agents by leveraging function/tool calling with `zod`-validated parameters and structured outputs. The `DocumentParser` performs multimodal parsing of PDFs and images; the planning function evaluates thresholds; `StandardsAgent` determines ISA 500 audit evidence; `TestingAgent` validates uploaded evidence; `MarketResearch` grounds results with Google Search and ONS data; `ReportAgent` synthesizes a final audit report. Responses stream to the frontend via Firebase callable functions as async generator chunks for real-time UI updates. The system configures `thinking_level` per interaction to balance reasoning depth and cost, and uses shared TypeScript types to keep contracts strict across client/server. For the hackathon demo, the deployed site streams mocked events derived from prior real interactions to save API costs, while the local setup runs the live Gemini integration with a developer-provided API key.

## Agents & Orchestrator
- DocumentParser: Multimodal extraction of line items and metadata.
- PlanningAgent: Threshold checks; decides whether tests are needed.
- StandardsAgent: ISA 500 audit evidence requirements per flagged item.
- TestingAgent: Validates evidence against ISA 500; produces validation results.
- MarketResearch: Benchmarks against market/ONS data.
- ReportAgent: Final audit report synthesis.
- Orchestrator & Router: Two-phase pattern — Phase 1 selects/executes next agent; Phase 2 generates UI response and either waits for user action or auto-continues. See apps/functions/src/orchestrator.ts.

## API/Functions
- audit: Streaming callable function returning real-time agent updates; accepts base64 files and optional `interactionId` to resume sessions. See apps/functions/src/index.ts.
- auditMock: Streams phased mock events to demonstrate UI and flow.
- interaction: Retrieves interaction details from the Gemini API.
- healthCheck: Verifies environment/config from Firebase callable context.

## Data Flow & Streaming
- Flow: upload → parse → plan → standards → evidence request/upload → testing → market → report; resume with supplemental docs via `previous_interaction_id`.
- Chunk types: `agent_status`, `agent_result`, `final_report`, `error`.
- Local DB: IndexedDB stores session state and streamed updates for offline/historical viewing. See docs/technical-architecture.md.

## Security & Limitations
- API key loaded server-side from `.env` in functions; not exposed to the client.
- Local-first design: user data persists in browser IndexedDB; no server-side storage for the demo.
- Demo uses mocked events; live integration is available via local run with your key.
- Limitations: IndexedDB-only sessions (single device), session loss if browser storage is cleared.

## Roadmap
- Optional Firestore sync for durable, multi-device sessions.
- Granular test registry and incremental re-testing.
- Loop safeguards and session KPIs/cost tracking.
- Performance and cost optimizations (caching, dedup).

## License
Apache License 2.0.
