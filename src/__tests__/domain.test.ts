import { describe, expect, it } from "vitest";
import {
  canAutoPromoteToPermanentRule,
  requiresHumanApprovalForPromotion,
} from "@/lib/domain/knowledge";
import { APP_MODULES } from "@/lib/domain/modules";
import { mapBlueprintToStudioContent } from "@/lib/domain/studio-handoff";
import { DEMO_BLUEPRINT } from "@/lib/seed/demo-data";

describe("CSDA Domain Architecture", () => {
  it("registers all 15 required core modules with unique routes", () => {
    expect(APP_MODULES).toHaveLength(15);
    const uniqueHrefs = new Set(APP_MODULES.map((m) => m.href));
    expect(uniqueHrefs.size).toBe(15);
  });

  it("never allows automatic promotion to permanent institutional rules", () => {
    expect(canAutoPromoteToPermanentRule()).toBe(false);
    expect(
      requiresHumanApprovalForPromotion("PROPOSED", "CANONICAL")
    ).toBe(true);
    expect(
      requiresHumanApprovalForPromotion("CAMPAIGN_SPECIFIC", "APPROVED_STANDARD")
    ).toBe(true);
  });

  it("blocks Studio handoff when human approval is missing or conflicts exist", () => {
    const result = mapBlueprintToStudioContent(DEMO_BLUEPRINT);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.reasons.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("maps an approved conflict-free blueprint into valid content.json", () => {
    const approvedBlueprint = {
      ...DEMO_BLUEPRINT,
      campaignStatus: "approved_for_handoff" as const,
      approval: {
        humanApproved: true,
        approvedBy: "Campaign Director",
        approvedAt: "2026-12-27T12:00:00.000Z",
        unresolvedConflictsCount: 0,
      },
      conflicts: DEMO_BLUEPRINT.conflicts.map((c) => ({
        ...c,
        status: "resolved_by_human" as const,
        resolutionNote: "Confirmed 8-week schedule with registrar.",
      })),
    };

    const result = mapBlueprintToStudioContent(approvedBlueprint);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.schemaType).toBe("csda_3scroll_studio_content");
      expect(result.data.scrolls.scroll1.id).toBe(
        "hook-and-value-proposition"
      );
      expect(result.data.scrolls.scroll2.id).toBe(
        "curriculum-and-visual-gallery"
      );
      expect(result.data.scrolls.scroll3.id).toBe(
        "schedule-and-registration"
      );
    }
  });
});
