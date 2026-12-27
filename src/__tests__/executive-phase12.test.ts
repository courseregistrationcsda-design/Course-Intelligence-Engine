import { describe, expect, it } from "vitest";
import {
  canSystemExecuteExecutiveDecision,
  DEFAULT_PRIORITIZATION_WEIGHTS,
  scoreOpportunity,
} from "@/lib/domain/executive";

describe("Phase 12 — Executive Intelligence & Governance", () => {
  it("recalculates opportunity scores cleanly when leadership adjusts weights", () => {
    const scores = {
      strategicAlignment: 100,
      educationalValue: 50,
      industryRelevance: 50,
      communityRelevance: 50,
      learnerBenefit: 50,
      operationalFeasibility: 50,
      financialSustainability: 50,
      riskAndComplexity: 50,
    };

    const defaultScore = scoreOpportunity(scores, DEFAULT_PRIORITIZATION_WEIGHTS);
    const alignmentHeavyScore = scoreOpportunity(scores, {
      ...DEFAULT_PRIORITIZATION_WEIGHTS,
      strategicAlignment: 80,
    });

    expect(alignmentHeavyScore).toBeGreaterThan(defaultScore);
  });

  it("prevents AI from independently executing executive decisions", () => {
    expect(canSystemExecuteExecutiveDecision()).toBe(false);
  });
});
