-- ============================================================================
-- CSDA Course Intelligence Engine
-- Migration: 0003_phase11_institutional_intelligence.sql
-- Purpose: Non-destructive institutional intelligence domain model supporting
--          7 domains, 7 authority classifications, conflict/superseding links,
--          and institutional campaign portfolio metadata.
-- ============================================================================

CREATE TYPE institutional_domain AS ENUM (
  'institutional_identity',
  'brand_intelligence',
  'educational_philosophy',
  'academic_program_intelligence',
  'industry_technology_intelligence',
  'community_ecosystem_intelligence',
  'institutional_marketing_intelligence'
);

CREATE TYPE institutional_authority AS ENUM (
  'CANONICAL',
  'APPROVED_STANDARD',
  'VERIFIED_FACT',
  'PROPOSED',
  'HISTORICAL',
  'OBSERVATION',
  'UNVERIFIED'
);

CREATE TYPE institutional_campaign_type AS ENUM (
  'institutional_awareness',
  'program_campaign',
  'course_campaign',
  'microcredential_campaign',
  'industry_partnership',
  'community_creative_economy'
);

CREATE TABLE IF NOT EXISTS institutional_knowledge_records (
  id TEXT PRIMARY KEY,
  domain institutional_domain NOT NULL,
  topic_key TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  source TEXT NOT NULL,
  source_reference TEXT,
  authority institutional_authority NOT NULL DEFAULT 'PROPOSED',
  approval_status TEXT NOT NULL DEFAULT 'pending_review'
    CHECK (approval_status IN ('draft', 'pending_review', 'approved', 'rejected', 'superseded')),
  effective_date DATE,
  version TEXT NOT NULL DEFAULT '1.0.0',
  last_reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  responsible_reviewer TEXT,
  superseded_by_id TEXT REFERENCES institutional_knowledge_records(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inst_knowledge_domain ON institutional_knowledge_records(domain);
CREATE INDEX IF NOT EXISTS idx_inst_knowledge_topic ON institutional_knowledge_records(topic_key);

ALTER TABLE campaigns
  ADD COLUMN IF NOT EXISTS institutional_campaign_type institutional_campaign_type NOT NULL DEFAULT 'course_campaign';

ALTER TABLE institutional_knowledge_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read institutional knowledge"
  ON institutional_knowledge_records FOR SELECT
  TO authenticated
  USING (true);
