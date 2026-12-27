# Release & Deployment Guide — CSDA Course Intelligence Engine

## 1. Installation Guide
```bash
npm install
cp .env.example .env.local
npm run dev
```

## 2. Deployment Guide (Vercel + Supabase)
1. Provision a Supabase project and apply both SQL migrations in order:
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_phase1_foundation.sql`
2. Verify Row Level Security (RLS) is enabled on all tables.
3. Connect the repository to **Vercel** (`vercel.json` is pre-configured for Next.js).
4. Set all environment variables documented in `docs/ENVIRONMENT.md` in Vercel Project Settings.
5. Deploy and confirm `GET /api/health` returns `status: "ok"`.

## 3. User Guide
- **Dashboard (`/`):** Review live counts (zero fabricated statistics) and create campaigns.
- **Campaigns (`/campaigns`):** Create isolated campaign workspaces via **New Campaign**.
- **Documents (`/documents`):** Upload course files, inspect extraction status, and generate `course_facts.json`.
- **Marketing & Creative Intelligence (`/interpretation`):** Run the 7-role orchestrator to generate 5 recommendation-tagged JSON artifacts.
- **Knowledge Base (`/knowledge-base`):** Manage the 12 institutional categories, version history, and human approvals.
- **Studio Handoff (`/studio-handoff`):** Review approval gates, confirm export protection, and download `campaign_blueprint.json`, `content.json`, `asset_manifest.json`, `campaign_strategy.md`, and `creative_direction.md`.

## 4. Administrator Guide
- Only authorized human reviewers should promote `PROPOSED` knowledge items to `CANONICAL` or `APPROVED_STANDARD`.
- Keep `SUPABASE_SERVICE_ROLE_KEY` and `AI_API_KEY` strictly server-side.
- Treat uploaded course documents as untrusted input.

## 5. Known Limitations (Honest Production Readiness Status)
- **Supabase Live Persistence:** SQL migrations and RLS policies are complete and ready, but live Supabase auth/DB queries are not yet wired in the local sandbox. Local preview stores start empty and reset on server restart.
- **Binary Document Parsers:** `.txt` and `.md` are extracted live; `.pdf`, `.docx`, `.doc`, `.pptx`, and `.xlsx` are validated and queued (`pending`) pending server-side parser integration.
- **External Ad Studio Schema:** The separate CSDA 3-Scroll Ad Studio repository is not inside this sandbox. Verify field names in `src/lib/domain/studio-handoff.ts` before importing `content.json` into production.
- **Live AI Provider:** `src/lib/ai/registry.ts` currently uses `MockAIProviderAdapter` until live vendor keys and adapters are wired.
- **Rate Limiting & Error Monitoring:** Configure Vercel/edge rate limiting and Sentry/monitoring before exposing publicly.
