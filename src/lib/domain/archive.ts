export interface ActualCampaignMetrics {
  pageViews?: number;
  scrollEngagementRate?: number;
  ctaClicks?: number;
  formStarts?: number;
  formSubmissions?: number;
  completedEnrolments?: number;
  paidConversions?: number;
}

export interface CampaignArchiveEntry {
  id: string;
  campaignId: string;
  campaignName: string;
  courseTitle: string;
  blueprintVersion: string;
  campaignStartDate: string;
  campaignEndDate: string;
  audienceSegments: string[];
  creativeDirectionSummary: string;
  metrics?: ActualCampaignMetrics;
  archivedAt: string;
}

export interface LearningReport {
  campaignId: string;
  measuredOutcomes: string[];
  hypotheses: string[];
  recommendations: string[];
  proposedKnowledgeCount: number;
  generatedAt: string;
}

/**
 * Generates a learning report from ACTUAL provided metrics only.
 * Never fabricates missing analytics. Prioritizes completed enrolments
 * and paid conversions over vanity metrics.
 */
export function generateLearningReport(
  entry: CampaignArchiveEntry
): LearningReport {
  const measuredOutcomes: string[] = [];
  const hypotheses: string[] = [];
  const recommendations: string[] = [];
  const m = entry.metrics;

  if (!m) {
    measuredOutcomes.push(
      "No actual performance analytics provided for this campaign."
    );
    hypotheses.push(
      "HYPOTHESIS: Connect verified analytics before drawing performance conclusions."
    );
  } else {
    if (typeof m.completedEnrolments === "number") {
      measuredOutcomes.push(
        `MEASURED (Primary): ${m.completedEnrolments} completed enrolment(s).`
      );
    }
    if (typeof m.paidConversions === "number") {
      measuredOutcomes.push(
        `MEASURED (Primary): ${m.paidConversions} paid conversion(s).`
      );
    }
    if (typeof m.formSubmissions === "number") {
      measuredOutcomes.push(
        `MEASURED: ${m.formSubmissions} form submission(s).`
      );
    }
    if (typeof m.ctaClicks === "number") {
      measuredOutcomes.push(`MEASURED: ${m.ctaClicks} CTA click(s).`);
    }
    if (typeof m.pageViews === "number") {
      measuredOutcomes.push(
        `MEASURED (Secondary): ${m.pageViews} page view(s).`
      );
    }

    hypotheses.push(
      "HYPOTHESIS: Review drop-off between form starts and completed enrolments to identify schedule or pricing friction."
    );
    recommendations.push(
      "RECOMMENDATION: Propose verified audience or objection insights as PROPOSED items in the CSDA Knowledge Base for Director review."
    );
  }

  return {
    campaignId: entry.campaignId,
    measuredOutcomes,
    hypotheses,
    recommendations,
    proposedKnowledgeCount: 0,
    generatedAt: new Date().toISOString(),
  };
}
