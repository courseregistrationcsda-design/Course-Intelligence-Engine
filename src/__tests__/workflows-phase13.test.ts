import { describe, expect, it } from "vitest";
import {
  createAuditEntry,
  evaluateAutomationExecution,
  INSTITUTIONAL_WORKFLOW_TEMPLATES,
} from "@/lib/domain/workflows";

describe("Phase 13 — Institutional Workflow Orchestration", () => {
  it("provides all 5 institutional workflow templates with required stage counts", () => {
    expect(INSTITUTIONAL_WORKFLOW_TEMPLATES).toHaveLength(5);
    const byCategory = new Map(
      INSTITUTIONAL_WORKFLOW_TEMPLATES.map((t) => [t.category, t.stages.length])
    );
    expect(byCategory.get("course_development")).toBe(9);
    expect(byCategory.get("campaign_production")).toBe(11);
    expect(byCategory.get("industry_partnership")).toBe(11);
    expect(byCategory.get("creative_production")).toBe(10);
    expect(byCategory.get("institutional_initiative")).toBe(10);
  });

  it("TEST F: enforces idempotency so duplicate triggers do not re-execute", () => {
    const seen = new Set<string>();
    const first = evaluateAutomationExecution(
      {
        idempotencyKey: "auto-001",
        level: "LEVEL_3_INTERNAL_OPERATIONAL",
        actionName: "create_review_task",
        humanAuthorized: false,
      },
      seen
    );
    const duplicate = evaluateAutomationExecution(
      {
        idempotencyKey: "auto-001",
        level: "LEVEL_3_INTERNAL_OPERATIONAL",
        actionName: "create_review_task",
        humanAuthorized: false,
      },
      seen
    );
    expect(first.allowed).toBe(true);
    expect(duplicate.allowed).toBe(false);
  });

  it("TEST G: blocks LEVEL_4 external/high-impact actions without explicit human authorization", () => {
    const seen = new Set<string>();
    const blocked = evaluateAutomationExecution(
      {
        idempotencyKey: "ext-001",
        level: "LEVEL_4_EXTERNAL_OR_HIGH_IMPACT",
        actionName: "send_partner_email",
        humanAuthorized: false,
      },
      seen
    );
    expect(blocked.allowed).toBe(false);
    expect(seen.has("ext-001")).toBe(false);

    const authorized = evaluateAutomationExecution(
      {
        idempotencyKey: "ext-001",
        level: "LEVEL_4_EXTERNAL_OR_HIGH_IMPACT",
        actionName: "send_partner_email",
        humanAuthorized: true,
      },
      seen
    );
    expect(authorized.allowed).toBe(true);
  });

  it("TEST K: records structured audit trail entries with previous and new state", () => {
    const entry = createAuditEntry(
      "Campaign Director",
      "APPROVE_VERSION",
      "WF-101",
      "AWAITING_APPROVAL",
      "APPROVED"
    );
    expect(entry.actor).toBe("Campaign Director");
    expect(entry.previousState).toBe("AWAITING_APPROVAL");
    expect(entry.newState).toBe("APPROVED");
    expect(entry.timestamp).toBeTruthy();
  });
});
