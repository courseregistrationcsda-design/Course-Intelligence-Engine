export interface PrioritizationWeights {
  strategicAlignment: number;
  educationalValue: number;
  industryRelevance: number;
  communityRelevance: number;
  learnerBenefit: number;
  operationalFeasibility: number;
  financialSustainability: number;
  riskAndComplexity: number;
}

/**
 * Configurable starting model (NOT an approved CSDA policy).
 */
export const DEFAULT_PRIORITIZATION_WEIGHTS: PrioritizationWeights = {
  strategicAlignment: 20,
  educationalValue: 15,
  industryRelevance: 15,
  communityRelevance: 10,
  learnerBenefit: 15,
  operationalFeasibility: 10,
  financialSustainability: 10,
  riskAndComplexity: 5,
};

export interface OpportunityScores {
  strategicAlignment: number; // 0-100
  educationalValue: number;
  industryRelevance: number;
  communityRelevance: number;
  learnerBenefit: number;
  operationalFeasibility: number;
  financialSustainability: number;
  riskAndComplexity: number;
}

export function scoreOpportunity(
  scores: OpportunityScores,
  weights: PrioritizationWeights = DEFAULT_PRIORITIZATION_WEIGHTS
): number {
  const totalWeight =
    weights.strategicAlignment +
    weights.educationalValue +
    weights.industryRelevance +
    weights.communityRelevance +
    weights.learnerBenefit +
    weights.operationalFeasibility +
    weights.financialSustainability +
    weights.riskAndComplexity;

  if (totalWeight <= 0) return 0;

  const weightedSum =
    scores.strategicAlignment * weights.strategicAlignment +
    scores.educationalValue * weights.educationalValue +
    scores.industryRelevance * weights.industryRelevance +
    scores.communityRelevance * weights.communityRelevance +
    scores.learnerBenefit * weights.learnerBenefit +
    scores.operationalFeasibility * weights.operationalFeasibility +
    scores.financialSustainability * weights.financialSustainability +
    scores.riskAndComplexity * weights.riskAndComplexity;

  return Math.round((weightedSum / totalWeight) * 100) / 100;
}

export const PORTFOLIO_RELATIONSHIP_TYPES = [
  "PREREQUISITE",
  "COMPLEMENTARY",
  "PROGRESSION",
  "SHARED_COMPETENCY",
  "POTENTIAL_MICROCREDENTIAL",
  "INDUSTRY_ALIGNMENT",
] as const;

export type PortfolioRelationshipType =
  (typeof PORTFOLIO_RELATIONSHIP_TYPES)[number];

export interface PortfolioRelationship {
  fromProgramId: string;
  toProgramId: string;
  type: PortfolioRelationshipType;
  isProposed: boolean;
  evidence?: string;
}

export type PartnershipStatus = "prospective" | "active" | "contracted";

export interface PartnershipRecord {
  id: string;
  partnerName: string;
  organizationType: string;
  status: PartnershipStatus;
  documentedConfirmation: boolean;
}

export type CostEvidenceType = "verified_quote" | "user_estimate" | "assumption";

export interface InvestmentScenario {
  tier: "minimum_viable" | "moderate" | "full_implementation";
  estimatedCost: number | null;
  costEvidenceType: CostEvidenceType;
  notes: string;
}

export const EXECUTIVE_BRIEFING_TYPES = [
  "strategic_opportunity",
  "program_development",
  "partnership",
  "investment",
  "campaign_performance",
  "institutional_growth",
] as const;

/**
 * Governance boundary: The Engine is an advisory system and may NEVER
 * independently approve policies, commit funds, sign agreements, publish
 * official claims, or launch campaigns.
 */
export function canSystemExecuteExecutiveDecision(): false {
  return false;
}
