import { describe, expect, it } from "vitest";
import {
  computeDomainCompleteness,
  detectInstitutionalConflicts,
  INSTITUTIONAL_AUTHORITIES,
  INSTITUTIONAL_DOMAINS,
  retrieveApprovedInstitutionalContext,
  type InstitutionalKnowledgeRecord,
} from "@/lib/domain/institutional";

const BASE_RECORDS: InstitutionalKnowledgeRecord[] = [
  {
    id: "INST-1",
    domain: "institutional_identity",
    topicKey: "official_name",
    title: "Official Name",
    content: "Cordillera School of Digital Arts",
    source: "Charter",
    authority: "CANONICAL",
    approvalStatus: "approved",
    version: "1.0.0",
    lastReviewedAt: "2026-12-27",
    responsibleReviewer: "Campaign Director",
  },
  {
    id: "INST-2",
    domain: "educational_philosophy",
    topicKey: "ai_use",
    title: "Proposed AI Guideline",
    content: "Unapproved draft principle.",
    source: "AI Draft",
    authority: "PROPOSED",
    approvalStatus: "pending_review",
    version: "0.1.0",
    lastReviewedAt: "2026-12-27",
  },
];

describe("Phase 11 — Institutional Intelligence & Governance", () => {
  it("defines all 7 domains and 7 authority classifications", () => {
    expect(INSTITUTIONAL_DOMAINS).toHaveLength(7);
    expect(INSTITUTIONAL_AUTHORITIES).toHaveLength(7);
  });

  it("TEST A & C: retrieves approved context and excludes PROPOSED items", () => {
    const context = retrieveApprovedInstitutionalContext(BASE_RECORDS);
    expect(context.map((r) => r.id)).toEqual(["INST-1"]);
  });

  it("TEST B: flags conflicting institutional records instead of choosing silently", () => {
    const conflicting: InstitutionalKnowledgeRecord[] = [
      ...BASE_RECORDS,
      {
        id: "INST-3",
        domain: "institutional_identity",
        topicKey: "official_name",
        title: "Conflicting Name",
        content: "Cordillera Digital Arts Institute",
        source: "Old Brochure",
        authority: "HISTORICAL",
        approvalStatus: "approved",
        version: "0.9.0",
        lastReviewedAt: "2026-12-27",
      },
    ];
    const conflicts = detectInstitutionalConflicts(conflicting);
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0].topicKey).toBe("official_name");
  });

  it("computes domain completeness accurately", () => {
    const summary = computeDomainCompleteness(BASE_RECORDS);
    expect(summary.institutional_identity.status).toBe("complete");
    expect(summary.educational_philosophy.status).toBe("awaiting_verification");
    expect(summary.brand_intelligence.status).toBe("missing");
  });
});
