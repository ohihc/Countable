# Countable

## Overview
Countable is a multi-agent, autonomous audit system for UK property service charges. It parses documents, applies standards, requests and validates audit evidence, benchmarks costs, and produces a final audit report. Demo: https://countable-e8c6e.web.app/

> [!Note] 
> The deployed demo streams mocked data generated from prior real Gemini interactions to save API costs. 
> Clone the repo and run locally with your own `Gemini API key` to execute the live Gemini 3 integration.

## Setup - Running the Apps Locally
### Prerequisites
  - Node 22 and Firebase CLI installed and authenticated
  - Gemini API key from AI Studio
### Environment Steup
  - **Functions**
    - Copy `apps/functions/.env.example` to `apps/functions/.env`
    - Set `GEMINI_API_KEY`. Optionally set `ENFORCE_APP_CHECK=false` to disable reCaptcha check
  - **Web**
    - Copy `apps/web/.env.example` to `apps/web/.env` with your Firebase config:
    ```
    VITE_FIREBASE_API_KEY=...
    VITE_FIREBASE_AUTH_DOMAIN=...
    VITE_FIREBASE_PROJECT_ID=...
    VITE_FIREBASE_STORAGE_BUCKET=...
    VITE_FIREBASE_MESSAGING_SENDER_ID=...
    VITE_FIREBASE_APP_ID=...
    ```
    
### Start locally with Turbo (Ensures shared types compile)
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

## Gemini 3 Integration
This project uses the Gemini 3 Interactions API to power a stateful, multi-agent audit workflow. 

Each backend turn is created with `previous_interaction_id`, enabling server-side conversation continuity without resending full histories. 

The orchestrator coordinates specialized agents by leveraging function/tool calling with `zod`-validated parameters and structured outputs.

Responses stream to the frontend via Firebase callable functions as async generator chunks for real-time UI updates. 

The system configures `thinking_level` per interaction to balance reasoning depth and cost, and uses shared TypeScript types to keep contracts strict across client/server. 

## Orchestrator & Agents

### Orchestration Flow
```mermaid
sequenceDiagram
  participant UI as Web UI (React)
  participant Functions as Firebase Functions (audit)
  participant P1 as Phase 1 Router
  participant Agent as Agent (compute/tool call)
  participant P2 as Phase 2 Router

  UI->>Functions: call audit(...)
  Functions->>P1: route next step
  P1->>Agent: function/tool call
  Agent-->>Functions: result
  Functions->>P2: build decision
  alt auto_continue
    P2-->>Functions: auto_continue
    Functions->>P1: route next step
  else render_ui
    P2-->>UI: render update
  end
  note over Functions,UI: Responses stream incrementally
```

### Orchestrator
Two-phase pattern enforced by prompts.
   - **Phase 1 Router**
   Tool-only agent that advances the state machine (ingestion → planning → per-item listing/standards/evidence/testing loop → market → report) with compute-first priority; never requests evidence before standards; manages status per flagged item. See `src/agents/prompts/router_phase1.md`.
   - **Phase 2 Router**
   UI-only agent that emits structured JSON decisions (`render_ui` vs `auto_continue`), includes a fixed 5-step `progress` tracker, preserves verbatim request letter content, and always includes full DocumentParser line items when rendering. See `src/agents/prompts/router_phase2.md`.

### DocumentParser
Multimodal extraction powered by Gemini 3 (Flash), returns zod-enforced JSON for line items, totals, metadata; `systemInstruction` loaded from `src/agents/prompts/document-parser.md`, `thinkingLevel: MEDIUM`.

### PlanningFunction
Demo uses 21% materiality to flag one high-value path; production aligns with ISA (UK) 320 ranges. Produces one consolidated detailed listing request per flagged item with ISA 315 mapping and scaling notes. Prompt in `src/agents/prompts/planning-agent.md`.

### StandardsAgent
Applies ISA (UK) 500/530 to set sample size, select samples, and enumerate exact evidence requirements per item (with ISA 315 assertions and RICS references). Prompt in `src/agents/prompts/standards-agent.md`.

### LegalDocumentAgent
Generates Section 22 Landlord & Tenant Act 1985 request letters: Type A (single consolidated letter for all detailed listings) and Type B (focused evidence letter for one sampled item). Prompt in `src/agents/prompts/legal-document-agent.md`.

### TestingAgent
Performs substantive testing in incremental rounds; counts unique evidence types from `metadata.evidenceTypes` (not upload count). Concludes PASS/FAIL only when minimum category requirements are met; otherwise INCONCLUSIVE with constrained `missingEvidence` per demo. Prompt in `src/agents/prompts/testing-agent.md`.

### MarketResearchAgent
Compares claimed costs to local UK benchmarks loaded from `src/mocks/uk-market-benchmarks.json`; normalizes per-unit vs total, computes variance and market opinion; cites benchmark `dataSource`. Prompt in `src/agents/prompts/market-research-agent.md`.

### ReportAgent
Synthesizes final audit report JSON from planning, standards, testing, and market outputs; no hallucinations—relies strictly on provided inputs. Prompt in `src/agents/prompts/report-agent.md`.


## API/Functions
- audit: Streaming callable function returning real-time agent updates; accepts base64 files and optional `interactionId` to resume sessions. See apps/functions/src/index.ts.
- auditMock: Streams phased mock events to demonstrate UI and flow.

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
