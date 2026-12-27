import { Compass } from "lucide-react";
import { DemoDataBadge } from "@/components/ui/Badges";

interface ModulePageHeaderProps {
  moduleNumber: number;
  title: string;
  description: string;
  directorGuidance: string;
  showDemoBadge?: boolean;
}

export function ModulePageHeader({
  moduleNumber,
  title,
  description,
  directorGuidance,
  showDemoBadge = false,
}: ModulePageHeaderProps) {
  return (
    <div className="mb-8 space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
          Module {String(moduleNumber).padStart(2, "0")}
        </span>
        {showDemoBadge && <DemoDataBadge />}
      </div>

      <div className="max-w-3xl space-y-2">
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[#18181b] sm:text-4xl">
          {title}
        </h1>
        <p className="text-base leading-relaxed text-[#57534e]">
          {description}
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#e7e5e0] bg-[#f3f1ec]/70 px-4 py-3.5 text-sm text-[#44403c]">
        <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#244035]" />
        <div>
          <span className="font-semibold text-[#18181b]">
            Campaign Director Guidance:{" "}
          </span>
          {directorGuidance}
        </div>
      </div>
    </div>
  );
}
