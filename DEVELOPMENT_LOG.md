# CSDA Course Intelligence Engine — Development Log

## Phase 1: Foundation, Domain Architecture, Database Schema & App Shell
**Date:** 2026-12-27
**Branch:** `arena/d04d0217-course-intelligence-engine`

### Summary
Established the standalone Next.js (App Router) + TypeScript + Tailwind CSS v4 + Zod + Vitest architecture for the Cordillera School of Digital Arts (CSDA) Course Intelligence Engine.

### Key Architectural Decisions
- **System Fonts:** Used clean editorial system serif/sans font stacks in `globals.css` so builds stay deterministic without external font network calls.
- **Separation of Formats:** `campaign_blueprint.json` (strategic source of truth) and `content.json` (CSDA 3-Scroll Ad Studio handoff) are strictly separated and connected solely via `mapBlueprintToStudioContent()`.
- **Source Integrity & Governance:** Zod schemas enforce `SOURCE_FACT` / `INFERENCE` / `RECOMMENDATION` / `UNVERIFIED_CLAIM` and knowledge authority classifications (`CANONICAL` through `PROPOSED`). Auto-promotion to permanent institutional rules is disabled.
- **Modular AI Adapter:** `src/lib/ai/` defines a provider-agnostic interface with a deterministic mock fallback when server-side credentials are absent.
- **Database Migrations:** Added `supabase/migrations/0001_initial_schema.sql` with RLS enabled on all core tables.

### Next Phase Plan (Phase 2)
- Connect Supabase client/server persistence and authentication.
- Implement Campaign Workspace CRUD and Course Document Intelligence upload/parsing.
- Add interactive conflict resolution and human approval workflows.
