import { describe, expect, it } from "vitest";
import {
  detectAnomaly,
  evaluateDataReadinessForForecasting,
} from "@/lib/domain/predictive";

describe("Phase 14 — Predictive Intelligence & Continuous Improvement", () => {
  it("blocks statistical forecasting when historical data is insufficient", () => {
    const notReady = evaluateDataReadinessForForecasting(2, 5);
    expect(notReady.ready).toBe(false);
    expect(notReady.recommendation).toContain("scenario analysis");

    const ready = evaluateDataReadinessForForecasting(6, 5);
    expect(ready.ready).toBe(true);
  });

  it("suppresses anomaly alerts on missing baseline and detects threshold breaches", () => {
    const noBaseline = detectAnomaly(10, 0, 0.25);
    expect(noBaseline.isAnomaly).toBe(false);
    expect(noBaseline.deviationRatio).toBeNull();

    const drop = detectAnomaly(60, 100, 0.25);
    expect(drop.isAnomaly).toBe(true);
    expect(drop.deviationRatio).toBe(-0.4);

    const normal = detectAnomaly(95, 100, 0.25);
    expect(normal.isAnomaly).toBe(false);
  });
});
