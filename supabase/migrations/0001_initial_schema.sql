-- ============================================================================
-- CSDA Course Intelligence Engine
-- Migration: 0001_initial_schema.sql
-- Purpose: Core schema for campaigns, course documents, source claims,
--          document conflicts, CSDA knowledge base, blueprints, approvals,
--          and 3-Scroll Ad Studio handoffs.
-- ============================================================================

-- Enums
CREATE TYPE authority_classification AS ENUM (
  'CANONICAL',
  'APPROVED_STANDARD',
  'CAMPAIGN_SPECIFIC',
  'HISTORICAL',
  'OBSERVATION',
  'PROPOSED'
);

CREATE TYPE approval_status AS ENUM (
  'draft',
  'pending_review',
  'approved',
  'rejected',
  'archived'
);

CREATE TYPE claim_classification AS ENUM (
  'SOURCE_FACT',
  'INFERENCE',
  'RECOMMENDATION',
  'UNVERIFIED_CLAIM'
);

CREATE TYPE knowledge_category AS ENUM (
  'institutional_identity',
  'brand_identity',
  'voice_tone_terminology',
  'marketing_strategy_audience',
  'policies_compliance_claims',
  'campaign_history_lessons'
);

CREATE TYPE campaign_status AS ENUM (
  'draft',
  'analyzing',
  'strategy_review',
  'awaiting_approval',
  'approved_for_handoff',
  'archived'
);

-- 1. Campaigns
CREATE TABLE campaigns (
  id TEXT PRIMARY KEY,
  course_title TEXT NOT NULL,
  status campaign_status NOT NULL DEFAULT 'draft',
  summary TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Course Documents
CREATE TABLE course_documents (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  mime_type TEXT,
  page_count INTEGER,
  uploaded_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_course_documents_campaign ON course_documents(campaign_id);

-- 3. Source Claims (Source Integrity Layer)
CREATE TABLE source_claims (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  classification claim_classification NOT NULL,
  statement TEXT NOT NULL,
  confidence TEXT CHECK (confidence IN ('high', 'medium', 'low')),
  document_references JSONB NOT NULL DEFAULT '[]'::jsonb,
  reviewed_by_human BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_source_claims_campaign ON source_claims(campaign_id);
CREATE INDEX idx_source_claims_classification ON source_claims(classification);

-- 4. Document Conflicts
CREATE TABLE document_conflicts (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  description TEXT NOT NULL,
  claim_a JSONB NOT NULL,
  claim_b JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'unresolved' CHECK (status IN ('unresolved', 'resolved_by_human')),
  resolution_note TEXT,
  resolved_by UUID REFERENCES auth.users(id),
  detected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

CREATE INDEX idx_document_conflicts_campaign ON document_conflicts(campaign_id);

-- 5. CSDA Knowledge Base
CREATE TABLE knowledge_items (
  id TEXT PRIMARY KEY,
  category knowledge_category NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  source TEXT NOT NULL,
  authority authority_classification NOT NULL DEFAULT 'PROPOSED',
  approval_status approval_status NOT NULL DEFAULT 'pending_review',
  version TEXT NOT NULL DEFAULT '1.0.0',
  approval_owner TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_knowledge_items_category ON knowledge_items(category);
CREATE INDEX idx_knowledge_items_authority ON knowledge_items(authority);

-- 6. Campaign Blueprints (campaign_blueprint.json — Strategic Source of Truth)
CREATE TABLE campaign_blueprints (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  version TEXT NOT NULL DEFAULT '1.0.0',
  blueprint_json JSONB NOT NULL,
  human_approved BOOLEAN NOT NULL DEFAULT FALSE,
  approved_by TEXT,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_campaign_blueprints_campaign ON campaign_blueprints(campaign_id);

-- 7. Studio Handoffs (content.json — CSDA 3-Scroll Ad Studio Format)
CREATE TABLE studio_handoffs (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  blueprint_id TEXT NOT NULL REFERENCES campaign_blueprints(id) ON DELETE RESTRICT,
  studio_schema_version TEXT NOT NULL DEFAULT '1.0.0',
  content_json JSONB NOT NULL,
  generated_by TEXT NOT NULL,
  generated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Approval Records (Audit Trail)
CREATE TABLE approval_records (
  id TEXT PRIMARY KEY,
  target_type TEXT NOT NULL CHECK (target_type IN ('campaign_blueprint', 'knowledge_item', 'document_conflict')),
  target_id TEXT NOT NULL,
  decision TEXT NOT NULL CHECK (decision IN ('approved', 'rejected', 'changes_requested')),
  reviewer_name TEXT NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security on all tables
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE source_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_conflicts ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_blueprints ENABLE ROW LEVEL SECURITY;
ALTER TABLE studio_handoffs ENABLE ROW LEVEL SECURITY;
ALTER TABLE approval_records ENABLE ROW LEVEL SECURITY;
