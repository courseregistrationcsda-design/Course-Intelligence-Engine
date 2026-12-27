-- ============================================================================
-- CSDA Course Intelligence Engine
-- Migration: 0002_phase1_foundation.sql
-- Purpose: Phase 1 foundational tables, relationships, indexes, and RLS
--          for profiles, campaigns, campaign_documents, campaign_versions,
--          campaign_approvals, knowledge_sources, and activity_logs.
-- ============================================================================

-- 1. User Profiles (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'strategist' CHECK (role IN ('director', 'strategist', 'editor', 'viewer')),
  organization TEXT NOT NULL DEFAULT 'Cordillera School of Digital Arts',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Extend campaigns with Phase 1 workflow columns
ALTER TABLE campaigns
  ADD COLUMN IF NOT EXISTS campaign_name TEXT,
  ADD COLUMN IF NOT EXISTS campaign_type TEXT NOT NULL DEFAULT 'course_launch'
    CHECK (campaign_type IN ('course_launch', 'workshop_promo', 'enrollment_drive', 'brand_awareness', 'other')),
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS reference_materials TEXT,
  ADD COLUMN IF NOT EXISTS organization TEXT NOT NULL DEFAULT 'Cordillera School of Digital Arts';

-- 3. Campaign Documents
CREATE TABLE IF NOT EXISTS campaign_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_type TEXT,
  storage_path TEXT,
  source_notes TEXT,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_campaign_documents_campaign ON campaign_documents(campaign_id);

-- 4. Campaign Versions
CREATE TABLE IF NOT EXISTS campaign_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  change_summary TEXT,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (campaign_id, version_number)
);

CREATE INDEX IF NOT EXISTS idx_campaign_versions_campaign ON campaign_versions(campaign_id);

-- 5. Campaign Approvals
CREATE TABLE IF NOT EXISTS campaign_approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  stage TEXT NOT NULL,
  status approval_status NOT NULL DEFAULT 'pending_review',
  reviewer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  decision_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  decided_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_campaign_approvals_campaign ON campaign_approvals(campaign_id);

-- 6. Knowledge Sources
CREATE TABLE IF NOT EXISTS knowledge_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  knowledge_item_id TEXT NOT NULL REFERENCES knowledge_items(id) ON DELETE CASCADE,
  source_title TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('document', 'policy', 'campaign_lesson', 'director_input', 'external_reference')),
  reference_locator TEXT,
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_knowledge_sources_item ON knowledge_sources(knowledge_item_id);

-- 7. Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  campaign_id TEXT REFERENCES campaigns(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_campaign ON activity_logs(campaign_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON activity_logs(created_at DESC);

-- Enable RLS on all new tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies: User-scoped profile access
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- RLS Policies: Campaign isolation by owner (created_by)
CREATE POLICY "Users can view own campaigns"
  ON campaigns FOR SELECT
  USING (auth.uid() = created_by);

CREATE POLICY "Users can insert own campaigns"
  ON campaigns FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update own campaigns"
  ON campaigns FOR UPDATE
  USING (auth.uid() = created_by);

CREATE POLICY "Users can view own campaign documents"
  ON campaign_documents FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM campaigns c
      WHERE c.id = campaign_documents.campaign_id AND c.created_by = auth.uid()
    )
  );

CREATE POLICY "Users can insert own campaign documents"
  ON campaign_documents FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM campaigns c
      WHERE c.id = campaign_documents.campaign_id AND c.created_by = auth.uid()
    )
  );

CREATE POLICY "Users can view own campaign versions"
  ON campaign_versions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM campaigns c
      WHERE c.id = campaign_versions.campaign_id AND c.created_by = auth.uid()
    )
  );

CREATE POLICY "Users can view own campaign approvals"
  ON campaign_approvals FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM campaigns c
      WHERE c.id = campaign_approvals.campaign_id AND c.created_by = auth.uid()
    )
  );

CREATE POLICY "Authenticated users can read knowledge items"
  ON knowledge_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can read knowledge sources"
  ON knowledge_sources FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can view own activity logs"
  ON activity_logs FOR SELECT
  USING (auth.uid() = actor_id);
