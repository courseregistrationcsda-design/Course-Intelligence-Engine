# Institutional Intelligence & Campaign Scaling — Phase 11

## 1. Pre-Flight Verification Status
- **Phases 0–8 Codebase:** `VERIFIED` (typecheck, Vitest, ESLint, production build)
- **Phase 9 Production Audit:** `VERIFIED` (`docs/PRODUCTION_AUDIT_REPORT.md`)
- **Phase 10 Live Operational Pilot:** `BLOCKED` (awaiting real CSDA course documents from the Campaign Director — no institutional or course data fabricated)
- **Live Supabase / Vercel / AI Provider:** `IMPLEMENTED BUT UNVERIFIED` (migrations & env helpers ready; live credentials not connected inside sandbox)

## 2. Seven Institutional Domains
Defined in `src/lib/domain/institutional.ts` and `supabase/migrations/0003_phase11_institutional_intelligence.sql`:
1. `institutional_identity` — A. Institutional Identity
2. `brand_intelligence` — B. Brand Intelligence
3. `educational_philosophy` — C. Educational Philosophy
4. `academic_program_intelligence` — D. Academic & Program Intelligence
5. `industry_technology_intelligence` — E. Industry & Technology Intelligence
6. `community_ecosystem_intelligence` — F. Community & Ecosystem Intelligence
7. `institutional_marketing_intelligence` — G. Institutional Marketing Intelligence

## 3. Seven Authority Classifications
`CANONICAL`, `APPROVED_STANDARD`, `VERIFIED_FACT`, `PROPOSED`, `HISTORICAL`, `OBSERVATION`, `UNVERIFIED`.
- Only approved `CANONICAL`, `APPROVED_STANDARD`, and `VERIFIED_FACT` records are returned by `retrieveApprovedInstitutionalContext()`.
- Conflicting records sharing the same `domain` + `topicKey` are flagged via `detectInstitutionalConflicts()` instead of being silently overwritten.

## 4. Deployment & Rollback
- Apply `supabase/migrations/0003_phase11_institutional_intelligence.sql` after `0001` and `0002`.
- All changes are additive; rollback removes only `institutional_knowledge_records` and the `institutional_campaign_type` column on `campaigns`.
