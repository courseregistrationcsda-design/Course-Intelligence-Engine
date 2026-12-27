# AI Workflow — Hybrid Intelligence Mode

## Operating Philosophy
The Engine operates in **Hybrid Intelligence Mode**:
- Automated analysis, extraction, and strategic recommendations run autonomously on the server.
- Human approval by the **Campaign Director** is required at strategic checkpoints.
- Every AI-generated claim must be tagged (`SOURCE_FACT`, `INFERENCE`, `RECOMMENDATION`, or `UNVERIFIED_CLAIM`).
- The system must never invent institutional facts, certifications, schedules, prices, instructor credentials, or outcomes.

## Provider-Agnostic Adapter Layer
Located in `src/lib/ai/`:
- `types.ts` — `AIProviderAdapter` interface
- `registry.ts` — Server-side factory selecting the configured provider via `AI_PROVIDER`
- `mock-adapter.ts` — Deterministic Phase 0/1 fallback when live credentials are not configured

Live AI intelligence workflows are intentionally **deferred** until Phase 1+ approval.
