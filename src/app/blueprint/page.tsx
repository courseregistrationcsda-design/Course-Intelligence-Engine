import { ModulePageHeader } from "@/components/ModulePageHeader";
import { APP_MODULES } from "@/lib/domain/modules";
import { DEMO_BLUEPRINT } from "@/lib/seed/demo-data";

export default function BlueprintPage() {
  const mod = APP_MODULES.find((m) => m.id === "campaign-blueprint")!;

  return (
    <div className="space-y-6">
      <ModulePageHeader
        moduleNumber={mod.number}
        title={mod.name}
        description={mod.description}
        directorGuidance={mod.directorGuidance}
        showDemoBadge
      />

      <div className="rounded-2xl border border-[#e7e5e0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <h2 className="font-mono text-sm font-semibold text-[#18181b]">
            campaign_blueprint.json (v{DEMO_BLUEPRINT.schemaVersion})
          </h2>
          <span className="rounded-full border border-amber-200 bg-[#fcf4e8] px-3 py-0.5 text-xs font-medium text-[#9a5b13]">
            Status: {DEMO_BLUEPRINT.campaignStatus}
          </span>
        </div>

        <pre className="max-h-[34rem] overflow-auto rounded-xl bg-[#18181b] p-4 text-xs leading-relaxed text-stone-100">
          {JSON.stringify(DEMO_BLUEPRINT, null, 2)}
        </pre>
      </div>
    </div>
  );
}
