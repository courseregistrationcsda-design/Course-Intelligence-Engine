"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { ClaimBadge } from "@/components/ui/Badges";
import type { StrategyBundle } from "@/services/intelligence/orchestrator";

export default function InterpretationPage() {
  const [bundle, setBundle] = useState<StrategyBundle | null>(null);
  const [activeTab, setActiveTab] = useState<
    | "product_interpretation"
    | "audience_strategy"
    | "creative_direction"
    | "campaign_strategy"
    | "seo_strategy"
  >("product_interpretation");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRun() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to run strategy orchestrator.");
        return;
      }
      setBundle(data.bundle as StrategyBundle);
    } catch {
      setError("Network error while running intelligence orchestrator.");
    } finally {
      setLoading(false);
    }
  }

  const tabs = [
    { key: "product_interpretation", label: "product_interpretation.json" },
    { key: "audience_strategy", label: "audience_strategy.json" },
    { key: "creative_direction", label: "creative_direction.json" },
    { key: "campaign_strategy", label: "campaign_strategy.json" },
    { key: "seo_strategy", label: "seo_strategy.json" },
  ] as const;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
            Phase 4 · Strategic Intelligence
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#18181b]">
            Marketing & Creative Intelligence
          </h1>
          <p className="mt-1 text-sm text-[#57534e]">
            Orchestrates 7 specialist roles using extracted course facts and
            authority-filtered CSDA Knowledge Base items.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRun}
          disabled={loading}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#244035] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1b3128] disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Run Strategy Orchestrator
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          {error}
        </div>
      )}

      {!bundle ? (
        <div className="rounded-xl border border-dashed border-[#d6d3cd] bg-white p-12 text-center">
          <Sparkles className="mx-auto h-7 w-7 text-[#78716c]" />
          <h2 className="mt-3 font-editorial text-xl font-semibold text-[#18181b]">
            Ready to Generate Strategy Artifacts
          </h2>
          <p className="mx-auto mt-1 max-w-lg text-sm text-[#57534e]">
            Click <strong>Run Strategy Orchestrator</strong> to produce{" "}
            <code>product_interpretation.json</code>,{" "}
            <code>audience_strategy.json</code>,{" "}
            <code>creative_direction.json</code>,{" "}
            <code>campaign_strategy.json</code>, and{" "}
            <code>seo_strategy.json</code>. All outputs are explicitly labeled as{" "}
            <code>RECOMMENDATION</code>.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Compliance Review Banner */}
          <div className="rounded-xl border border-[#c8dad2] bg-[#edf3f0] px-4 py-3 text-sm text-[#1f3b30]">
            <strong>Compliance & Quality Reviewer:</strong> Applied{" "}
            <strong>{bundle.complianceReview.appliedOfficialPolicyCount}</strong>{" "}
            approved institutional policy item(s) · Flagged{" "}
            <strong>{bundle.complianceReview.unverifiedFlags.length}</strong>{" "}
            unverified item(s) requiring human confirmation.
          </div>

          {/* Artifact Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-[#e7e5e0] pb-3">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeTab === tab.key
                    ? "bg-[#244035] font-medium text-white"
                    : "border border-[#e7e5e0] bg-white text-[#44403c] hover:bg-[#f3f1ec]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Artifact */}
          <div className="space-y-4 rounded-xl border border-[#e7e5e0] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClaimBadge classification={bundle[activeTab].classification} />
                <span className="text-sm font-semibold text-[#18181b]">
                  {bundle[activeTab].role}
                </span>
              </div>
              <span className="text-xs text-[#78716c]">
                {bundle[activeTab].disclaimer}
              </span>
            </div>

            <pre className="max-h-[32rem] overflow-auto rounded-lg bg-[#18181b] p-4 text-xs text-stone-100">
              {JSON.stringify(bundle[activeTab], null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
