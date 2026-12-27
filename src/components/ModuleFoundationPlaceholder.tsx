import { Clock } from "lucide-react";
import { ModulePageHeader } from "@/components/ModulePageHeader";
import { APP_MODULES } from "@/lib/domain/modules";

export function ModuleFoundationPlaceholder({
  moduleId,
  highlights,
}: {
  moduleId: string;
  highlights: string[];
}) {
  const mod = APP_MODULES.find((m) => m.id === moduleId)!;

  return (
    <div className="space-y-6">
      <ModulePageHeader
        moduleNumber={mod.number}
        title={mod.name}
        description={mod.description}
        directorGuidance={mod.directorGuidance}
      />

      <div className="rounded-2xl border border-[#e7e5e0] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#244035]">
          <Clock className="h-4 w-4" />
          <span>Phase 1 Foundation Ready — Scheduled for Next Phase</span>
        </div>

        <h2 className="mt-3 font-editorial text-xl font-semibold text-[#18181b]">
          Planned Capabilities
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm text-[#44403c]">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-[#f3f1ec] bg-[#faf9f6] px-4 py-2.5"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
