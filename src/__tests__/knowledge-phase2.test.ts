import { describe, expect, it } from "vitest";
import {
  KNOWLEDGE_CATEGORIES,
  retrieveKnowledgeForAI,
  type KnowledgeItem,
} from "@/lib/domain/knowledge";

const SAMPLE_ITEMS: KnowledgeItem[] = [
  {
    id: "KB-1",
    category: "institutional_identity",
    title: "Canonical Rule",
    content: "Official rule.",
    source: "Charter",
    authority: "CANONICAL",
    approvalStatus: "approved",
    version: "1.0.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
    approvalOwner: "Director",
  },
  {
    id: "KB-2",
    category: "voice_and_tone",
    title: "Unapproved Proposal",
    content: "AI suggestion.",
    source: "AI Draft",
    authority: "PROPOSED",
    approvalStatus: "pending_review",
    version: "1.0.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
  },
  {
    id: "KB-3",
    category: "marketing_strategy",
    title: "Campaign-Specific Note",
    content: "Only for CMP-1.",
    source: "Brief",
    authority: "CAMPAIGN_SPECIFIC",
    approvalStatus: "approved",
    version: "1.0.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
    campaignId: "CMP-1",
  },
  {
    id: "KB-4",
    category: "campaign_learnings",
    title: "Historical Learning",
    content: "Past observation.",
    source: "Archive",
    authority: "HISTORICAL",
    approvalStatus: "approved",
    version: "1.0.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
  },
];

describe("Phase 2 Knowledge Base Governance", () => {
  it("defines all 12 required knowledge categories", () => {
    expect(KNOWLEDGE_CATEGORIES).toHaveLength(12);
  });

  it("prioritizes CANONICAL/APPROVED_STANDARD and excludes unapproved PROPOSED items", () => {
    const retrieved = retrieveKnowledgeForAI(SAMPLE_ITEMS, {
      campaignId: "CMP-1",
    });

    expect(retrieved.officialPolicy.map((i) => i.id)).toEqual(["KB-1"]);
    expect(retrieved.campaignSpecific.map((i) => i.id)).toEqual(["KB-3"]);
    expect(retrieved.informationalContext.map((i) => i.id)).toEqual(["KB-4"]);

    const otherCampaign = retrieveKnowledgeForAI(SAMPLE_ITEMS, {
      campaignId: "CMP-OTHER",
    });
    expect(otherCampaign.campaignSpecific).toHaveLength(0);
  });
});
