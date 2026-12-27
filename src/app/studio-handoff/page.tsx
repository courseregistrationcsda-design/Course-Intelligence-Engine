"use client";

import { useState } from "react";
import { AlertTriangle, Download, Layers, ShieldCheck } from "lucide-react";
import { buildAssetManifest } from "@/lib/domain/asset-manifest";
import { mapBlueprintToStudioContent } from "@/lib/domain/studio-handoff";
import { DEMO_BLUEPRINT } from "@/lib/seed/demo-data";

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function StudioHandoffPage() {
  const [confirmExport, setConfirmExport] = useState(false);
  const adapterResult = mapBlueprintToStudioContent(DEMO_BLUEPRINT);
  const manifest = buildAssetManifest(
    DEMO_BLUEPRINT.campaignId,
    DEMO_BLUEPRINT.schemaVersion,
    DEMO_BLUEPRINT.courseTitle
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
          Phase 6 · Production Handoff
        </p>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#18181b]">
          CSDA 3-Scroll Ad Studio Handoff
        </h1>
        <p className="mt-1 text-sm text-[#57534e]">
          Converts approved <code>campaign_blueprint.json</code> into importable{" "}
          <code>content.json</code> and <code>asset_manifest.json</code>. The
          separate Ad Studio editor remains untouched.
        </p>
      </div>

      {/* Format Separation */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#e7e5e0] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
            Strategic Source of Truth
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#18181b]">
            campaign_blueprint.json (v{DEMO_BLUEPRINT.schemaVersion})
          </p>
          <p className="mt-1 text-xs text-[#57534e]">
            Source Campaign ID: {DEMO_BLUEPRINT.campaignId}
          </p>
        </div>

        <div className="rounded-xl border border-[#e7e5e0] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
            Studio Production Format
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#18181b]">
            content.json
          </p>
          <p className="mt-1 text-xs text-[#57534e]">
            Mapped exclusively via <code>mapBlueprintToStudioContent()</code>.
          </p>
        </div>
      </div>

      {/* Approval Gate */}
      <section className="rounded-xl border border-[#e7e5e0] bg-white p-6">
        <div className="flex items-center gap-2.5">
          {adapterResult.ok ? (
            <ShieldCheck className="h-5 w-5 text-[#244035]" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-[#9a5b13]" />
          )}
          <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
            Adapter Validation Gate ({DEMO_BLUEPRINT.campaignId})
          </h2>
        </div>

        {!adapterResult.ok ? (
          <div className="mt-4 rounded-lg border border-amber-200 bg-[#fcf4e8] p-4">
            <p className="text-sm font-semibold text-[#9a5b13]">
              content.json export is blocked until approved:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#78350f]">
              {adapterResult.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-3 text-sm text-[#244035]">
            All approvals and validation checks passed.
          </p>
        )}

        {/* Export Protection Confirmation */}
        <label className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#e7e5e0] bg-[#faf9f6] p-3.5 text-sm text-[#44403c]">
          <input
            type="checkbox"
            checked={confirmExport}
            onChange={(e) => setConfirmExport(e.target.checked)}
            className="mt-1"
          />
          <span>
            I confirm this export will not overwrite manually edited Studio
            content without explicit review in the separate CSDA 3-Scroll Ad
            Studio application.
          </span>
        </label>

        {/* Export Buttons */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={!confirmExport}
            onClick={() =>
              downloadTextFile(
                "campaign_blueprint.json",
                JSON.stringify(DEMO_BLUEPRINT, null, 2),
                "application/json"
              )
            }
            className="inline-flex items-center gap-2 rounded-lg border border-[#244035] px-3.5 py-2 text-xs font-medium text-[#244035] hover:bg-[#edf3f0] disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            campaign_blueprint.json
          </button>

          <button
            type="button"
            disabled={!confirmExport || !adapterResult.ok}
            onClick={() =>
              adapterResult.ok &&
              downloadTextFile(
                "content.json",
                JSON.stringify(adapterResult.data, null, 2),
                "application/json"
              )
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#244035] px-3.5 py-2 text-xs font-medium text-white disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            content.json
          </button>

          <button
            type="button"
            disabled={!confirmExport}
            onClick={() =>
              downloadTextFile(
                "asset_manifest.json",
                JSON.stringify(manifest, null, 2),
                "application/json"
              )
            }
            className="inline-flex items-center gap-2 rounded-lg border border-[#d6d3cd] bg-white px-3.5 py-2 text-xs font-medium text-[#18181b] hover:bg-[#f3f1ec] disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            asset_manifest.json
          </button>

          <button
            type="button"
            disabled={!confirmExport}
            onClick={() =>
              downloadTextFile(
                "campaign_strategy.md",
                `# Campaign Strategy — ${DEMO_BLUEPRINT.campaignId}\n\n- Course: ${DEMO_BLUEPRINT.courseTitle}\n- Blueprint Version: ${DEMO_BLUEPRINT.schemaVersion}\n- Status: ${DEMO_BLUEPRINT.campaignStatus}\n`,
                "text/markdown"
              )
            }
            className="inline-flex items-center gap-2 rounded-lg border border-[#d6d3cd] bg-white px-3.5 py-2 text-xs font-medium text-[#18181b] hover:bg-[#f3f1ec] disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            campaign_strategy.md
          </button>

          <button
            type="button"
            disabled={!confirmExport}
            onClick={() =>
              downloadTextFile(
                "creative_direction.md",
                `# Creative Direction — ${DEMO_BLUEPRINT.campaignId}\n\n- Direction: ${DEMO_BLUEPRINT.strategy.creativeDirection ?? "Pending"}\n- Blueprint Version: ${DEMO_BLUEPRINT.schemaVersion}\n`,
                "text/markdown"
              )
            }
            className="inline-flex items-center gap-2 rounded-lg border border-[#d6d3cd] bg-white px-3.5 py-2 text-xs font-medium text-[#18181b] hover:bg-[#f3f1ec] disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            creative_direction.md
          </button>
        </div>
      </section>

      {/* Asset Manifest Preview */}
      <section className="rounded-xl border border-[#e7e5e0] bg-white p-6">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#244035]" />
          <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
            Visual Asset Manifest ({manifest.assets.length} slots)
          </h2>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {manifest.assets.map((asset) => (
            <div
              key={asset.assetName}
              className="rounded-lg border border-[#e7e5e0] bg-[#faf9f6] p-4 text-xs"
            >
              <p className="font-mono font-semibold text-[#18181b]">
                {asset.assetName}
              </p>
              <p className="mt-1 text-[#57534e]">{asset.purpose}</p>
              <p className="mt-2 text-[#78716c]">
                {asset.recommendedDimensions} · {asset.aspectRatio} ·{" "}
                <span className="uppercase">{asset.status}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
