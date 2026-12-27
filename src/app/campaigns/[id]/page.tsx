import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CAMPAIGN_TYPE_LABELS } from "@/lib/domain/campaign";
import { findLocalCampaign } from "@/lib/supabase/campaigns-repo";

export const dynamic = "force-dynamic";

export default async function CampaignWorkspacePage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const campaign = findLocalCampaign(id);

  if (!campaign) {
    notFound();
  }

  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[#78716c]"
      >
        <Link href="/" className="hover:text-[#18181b]">
          Overview
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/campaigns" className="hover:text-[#18181b]">
          Campaigns
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#18181b]">{campaign.id}</span>
      </nav>

      {/* Header */}
      <div className="space-y-2 border-b border-[#e7e5e0] pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-[#78716c]">
            {campaign.id}
          </span>
          <span className="rounded-full border border-[#e7e5e0] bg-white px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-[#44403c]">
            {campaign.status}
          </span>
          <span className="rounded-full border border-[#c8dad2] bg-[#edf3f0] px-2.5 py-0.5 text-[11px] font-medium text-[#1f3b30]">
            {campaign.persistence === "supabase"
              ? "Supabase"
              : "Local Preview"}
          </span>
        </div>

        <h1 className="font-editorial text-3xl font-semibold text-[#18181b]">
          {campaign.campaignName}
        </h1>
        <p className="text-sm text-[#57534e]">
          {campaign.courseTitle} · {CAMPAIGN_TYPE_LABELS[campaign.campaignType]}
        </p>
      </div>

      {/* Contextual Navigation */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Documents", href: "/documents", note: "Ingest course files" },
          { label: "Blueprint", href: "/blueprint", note: "Strategic source" },
          { label: "Approvals", href: "/approvals", note: "Director sign-off" },
          { label: "Studio Handoff", href: "/studio-handoff", note: "content.json" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-[#e7e5e0] bg-white p-4 transition-colors hover:border-[#244035]/40"
          >
            <p className="text-sm font-semibold text-[#18181b]">{item.label}</p>
            <p className="mt-1 text-xs text-[#78716c]">{item.note}</p>
          </Link>
        ))}
      </div>

      {/* Details */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[#e7e5e0] bg-white p-6">
          <h2 className="font-editorial text-lg font-semibold text-[#18181b]">
            Initial Description
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#44403c]">
            {campaign.description || "No description provided yet."}
          </p>
        </div>

        <div className="rounded-xl border border-[#e7e5e0] bg-white p-6">
          <h2 className="font-editorial text-lg font-semibold text-[#18181b]">
            Reference Materials
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#44403c]">
            {campaign.referenceMaterials || "No reference materials listed yet."}
          </p>
        </div>
      </div>
    </div>
  );
}
