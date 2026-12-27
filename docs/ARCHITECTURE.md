# Architecture — CSDA Course Intelligence Engine

## Overview
The **CSDA Course Intelligence Engine** is a standalone AI-powered marketing intelligence and campaign strategy workspace built for the **Cordillera School of Digital Arts (CSDA)**.

It operates upstream of the existing, separate **CSDA 3-Scroll Ad Studio** application.

## Technology Stack
- **Framework:** Next.js 15 (App Router) with React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (editorial creative-technology palette & system serif/sans typography)
- **Validation:** Zod schemas for domain integrity
- **Database / Auth / Storage:** Supabase (PostgreSQL with Row Level Security)
- **Testing:** Vitest
- **Deployment:** Vercel

## Directory Structure
- `src/app/` — App Router pages and API routes (`/`, `/dashboard`, `/campaigns`, `/documents`, `/interpretation`, `/audience`, `/positioning`, `/creative-direction`, `/funnel-seo`, `/three-scroll`, `/blueprint`, `/approvals`, `/studio-handoff`, `/knowledge-base`, `/archive`, `/settings`, `/api/health`)
- `src/components/` — Reusable layout, UI badge, and module components
- `src/lib/domain/` — Canonical domain types, Zod schemas, and governance guards
- `src/lib/ai/` — Provider-agnostic server-side AI adapter interface & registry
- `src/lib/supabase/` — Server-side environment readiness helpers
- `src/lib/seed/` — Explicitly labeled Phase 0/1 demo seed data (not institutional facts)
- `src/services/` — Reserved service layer for documents, intelligence, knowledge, campaigns, and integrations
- `src/types/` — Shared application TypeScript types
- `supabase/migrations/` — PostgreSQL schema migrations (`0001_initial_schema.sql`)
- `docs/` — Technical documentation

## Key Architectural Guardrails
1. **Format Separation:** `campaign_blueprint.json` (strategic source of truth) and `content.json` (3-Scroll Ad Studio handoff format) are strictly separated and mapped only through `src/lib/domain/studio-handoff.ts`.
2. **Human-in-the-Loop Governance:** No campaign becomes production-ready and no proposed knowledge item becomes a permanent institutional rule without explicit Campaign Director approval.
3. **Secret Isolation:** API keys, Supabase service-role keys, and AI credentials are strictly server-side and never exposed to browser code.
