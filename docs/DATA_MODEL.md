# Data Model — CSDA Course Intelligence Engine

## Core Entities (PostgreSQL / Supabase)
Defined in `supabase/migrations/0001_initial_schema.sql` with Row Level Security (RLS) enabled on all tables.

1. **`campaigns`** — Isolated campaign workspaces with status lifecycle (`draft`, `analyzing`, `strategy_review`, `awaiting_approval`, `approved_for_handoff`, `archived`).
2. **`course_documents`** — Uploaded syllabi, brochures, and PDFs linked to a campaign and Supabase Storage path.
3. **`source_claims`** — Extracted course claims classified as:
   - `SOURCE_FACT`
   - `INFERENCE`
   - `RECOMMENDATION`
   - `UNVERIFIED_CLAIM`
   Each claim preserves `document_references` (document ID, file name, page number, section reference).
4. **`document_conflicts`** — Contradictions detected between two source documents. Reported explicitly; never silently resolved.
5. **`knowledge_items`** — Persistent CSDA Knowledge Base items organized into 6 categories, tagged with authority classifications:
   - `CANONICAL`
   - `APPROVED_STANDARD`
   - `CAMPAIGN_SPECIFIC`
   - `HISTORICAL`
   - `OBSERVATION`
   - `PROPOSED`
6. **`campaign_blueprints`** — Versioned `campaign_blueprint.json` snapshots (strategic source of truth).
7. **`studio_handoffs`** — Approved `content.json` exports for the separate CSDA 3-Scroll Ad Studio.
8. **`approval_records`** — Audit trail of human approvals, rejections, and conflict resolutions.
