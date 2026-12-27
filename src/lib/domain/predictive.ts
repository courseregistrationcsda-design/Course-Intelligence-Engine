export type AnalyticalCategory =
  | "DESCRIPTIVE"
  | "DIAGNOSTIC"
  | "PREDICTIVE"
  | "PRESCRIPTIVE";

export type DataSourceReadiness =
  | "VERIFIED"
  | "PARTIALLY_VERIFIED"
  | "INCOMPLETE"
  | "UNVERIFIED"
  | "UNAVAILABLE";

export interface PredictionRecord {
  id: string;
  subject: string;
  category: AnalyticalCategory;
  dataSources: string[];
  observationPeriod: string;
  predictionHorizon: string;
  method: string;
  assumptions: string[];
  predictedResult: string;
  uncertaintyRange?: string;
  limitations: string[];
  generatedAt: string;
  reviewDate: string;
  actualOutcome?: string;
}

/**
 * Guard: Refuses to run statistical forecasting when historical sample size
 * is insufficient, recommending scenario analysis instead.
 */
export function evaluateDataReadinessForForecasting(
  sampleSize: number,
  minRequired = 5
): { ready: boolean; recommendation: string } {
  if (sampleSize < minRequired) {
    return {
      ready: false,
      recommendation: `Insufficient historical data (${sampleSize}/${minRequired} records). Use hypothetical scenario analysis instead of statistical forecasting.`,
    };
  }
  return {
    ready: true,
    recommendation:
      "Minimum historical sample met. Disclose assumptions, sample size, and uncertainty range alongside every forecast.",
  };
}

/**
 * Configurable anomaly detection helper.
 * Avoids noisy alerts when baseline data is missing or non-positive.
 */
export function detectAnomaly(
  actual: number,
  baseline: number,
  thresholdRatio = 0.25
): { isAnomaly: boolean; deviationRatio: number | null; reason: string } {
  if (baseline <= 0) {
    return {
      isAnomaly: false,
      deviationRatio: null,
      reason: "Insufficient baseline data — anomaly alert suppressed.",
    };
  }
  const deviationRatio = Math.round(((actual - baseline) / baseline) * 1000) / 1000;
  const isAnomaly = Math.abs(deviationRatio) >= thresholdRatio;
  return {
    isAnomaly,
    deviationRatio,
    reason: isAnomaly
      ? `Observed value deviates by ${(deviationRatio * 100).toFixed(1)}% from baseline (threshold: ${(thresholdRatio * 100).toFixed(0)}%).`
      : "Within normal fluctuation range.",
  };
}

export interface InstitutionalRiskRecord {
  id: string;
  area: "academic" | "marketing" | "operational" | "partnership" | "technology";
  kind: "detected_issue" | "predicted_risk";
  description: string;
  evidence: string;
  severity: "low" | "medium" | "high" | "critical";
  recommendedResponse: string;
  responsibleRole: string;
  reviewStatus: "open" | "investigating" | "dismissed" | "resolved";
}
