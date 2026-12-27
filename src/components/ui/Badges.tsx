import { cn } from "@/lib/utils";
import type { AuthorityClassification } from "@/lib/domain/knowledge";
import type { ClaimClassification } from "@/lib/domain/claims";

const AUTHORITY_STYLES: Record<AuthorityClassification, string> = {
  CANONICAL: "bg-[#edf3f0] text-[#1f3b30] border-[#c8dad2]",
  APPROVED_STANDARD: "bg-sky-50 text-sky-900 border-sky-200",
  CAMPAIGN_SPECIFIC: "bg-violet-50 text-violet-900 border-violet-200",
  HISTORICAL: "bg-stone-100 text-stone-700 border-stone-300",
  OBSERVATION: "bg-amber-50 text-amber-900 border-amber-200",
  PROPOSED: "bg-rose-50 text-rose-900 border-rose-200",
};

export function AuthorityBadge({
  authority,
}: {
  authority: AuthorityClassification;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        AUTHORITY_STYLES[authority]
      )}
    >
      {authority}
    </span>
  );
}

const CLAIM_STYLES: Record<ClaimClassification, string> = {
  SOURCE_FACT: "bg-[#edf3f0] text-[#1f3b30] border-[#c8dad2]",
  INFERENCE: "bg-sky-50 text-sky-900 border-sky-200",
  RECOMMENDATION: "bg-violet-50 text-violet-900 border-violet-200",
  UNVERIFIED_CLAIM: "bg-amber-50 text-amber-900 border-amber-200",
};

export function ClaimBadge({
  classification,
}: {
  classification: ClaimClassification;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        CLAIM_STYLES[classification]
      )}
    >
      {classification}
    </span>
  );
}

export function DemoDataBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-200 bg-[#fcf4e8] px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#9a5b13]">
      DEMO SEED DATA
    </span>
  );
}
