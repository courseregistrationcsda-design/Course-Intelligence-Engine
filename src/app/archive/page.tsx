"use client";

import { useState } from "react";
import { Archive, Search, ShieldCheck } from "lucide-react";

export default function ArchivePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
          Phase 8 · Campaign Learning & Intelligence
        </p>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#18181b]">
          Campaign Archive
        </h1>
        <p className="mt-1 text-sm text-[#57534e]">
          Searchable historical record of approved blueprints, asset manifests,
          actual performance data, and Director-reviewed learning reports.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#c8dad2] bg-[#edf3f0] px-4 py-3 text-sm text-[#1f3b30]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Knowledge Integrity:</strong> Campaign learnings never
          automatically rewrite the CSDA Knowledge Base. All proposals enter as{" "}
          <code>PROPOSED</code> and require explicit human approval.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#78716c]" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search archived campaigns..."
          className="w-full rounded-lg border border-[#d6d3cd] bg-white py-2 pl-9 pr-3 text-sm text-[#18181b]"
        />
      </div>

      <div className="rounded-xl border border-dashed border-[#d6d3cd] bg-white p-12 text-center">
        <Archive className="mx-auto h-7 w-7 text-[#78716c]" />
        <h2 className="mt-3 font-editorial text-xl font-semibold text-[#18181b]">
          No archived campaigns yet
        </h2>
        <p className="mx-auto mt-1 max-w-lg text-sm text-[#57534e]">
          Completed campaigns will appear here with their approved blueprints,
          actual performance metrics (prioritizing completed enrolments and paid
          conversions), and reviewable learning reports. No analytics are
          fabricated.
        </p>
      </div>
    </div>
  );
}
