import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { getLocalCampaigns } from "@/lib/supabase/campaigns-repo";
import { getSupabaseEnvStatus } from "@/lib/supabase/status";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const campaigns = getLocalCampaigns();
  const supabaseStatus = getSupabaseEnvStatus();

  const activeCount = campaigns.filter(
    (c) => c.status === "analyzing" || c.status === "strategy_review"
  ).length;
  const draftCount = campaigns.filter((c) => c.status === "draft").length;
  const awaitingApprovalCount = campaigns.filter(
    (c) => c.status === "awaiting_approval"
  ).length;

  return (
    <div className="space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
            Overview
          </p>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[#18181b] sm:text-4xl">
            Campaign Director Dashboard
          </h1>
          <p className="text-sm leading-relaxed text-[#57534e]">
            Cordillera School of Digital Arts — Course Intelligence Engine. All
            metrics reflect live workspace records only.
          </p>
        </div>

        <Link
          href="/campaigns/new"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#244035] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1b3128]"
        >
          <Plus className="h-4 w-4" />
          New Campaign
        </Link>
      </div>

      {/* Live Metrics — Zero Fabricated Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#e7e5e0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#78716c]">
            Active Campaigns
          </p>
          <p className="mt-3 font-editorial text-3xl font-semibold text-[#18181b]">
            {activeCount}
          </p>
          <p className="mt-1 text-xs text-[#57534e]">
            {activeCount === 0
              ? "No active campaigns"
              : "In analysis or strategy review"}
          </p>
        </div>

        <div className="rounded-xl border border-[#e7e5e0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#78716c]">
            Draft Campaigns
          </p>
          <p className="mt-3 font-editorial text-3xl font-semibold text-[#18181b]">
            {draftCount}
          </p>
          <p className="mt-1 text-xs text-[#57534e]">
            {draftCount === 0
              ? "No drafts yet"
              : "Ready for document ingestion"}
          </p>
        </div>

        <div className="rounded-xl border border-[#e7e5e0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#78716c]">
            Awaiting Approval
          </p>
          <p className="mt-3 font-editorial text-3xl font-semibold text-[#18181b]">
            {awaitingApprovalCount}
          </p>
          <p className="mt-1 text-xs text-[#57534e]">
            {awaitingApprovalCount === 0
              ? "No pending approvals"
              : "Requires Director sign-off"}
          </p>
        </div>

        <div className="rounded-xl border border-[#e7e5e0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#78716c]">
            Knowledge Base
          </p>
          <p className="mt-3 font-editorial text-2xl font-semibold text-[#18181b]">
            {supabaseStatus.readyForLiveDb ? "Connected" : "Local Preview"}
          </p>
          <p className="mt-1 text-xs text-[#57534e]">
            {supabaseStatus.readyForLiveDb
              ? "Supabase configured"
              : "Awaiting Supabase env vars"}
          </p>
        </div>
      </section>

      {/* Main Workspace Panels */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Recently Analyzed Courses / Recent Campaigns */}
        <div className="rounded-xl border border-[#e7e5e0] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
              Recent Campaigns & Courses
            </h2>
            <Link
              href="/campaigns"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#244035] hover:underline"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {campaigns.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed border-[#d6d3cd] bg-[#faf9f6] p-8 text-center">
              <FileText className="mx-auto h-6 w-6 text-[#78716c]" />
              <p className="mt-3 text-sm font-medium text-[#18181b]">
                No campaigns created yet
              </p>
              <p className="mt-1 text-xs text-[#57534e]">
                Create your first campaign to start documenting a course or
                workshop.
              </p>
              <Link
                href="/campaigns/new"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#244035] px-3.5 py-2 text-xs font-medium text-[#244035] hover:bg-[#edf3f0]"
              >
                <Plus className="h-3.5 w-3.5" />
                Create Campaign
              </Link>
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {campaigns.slice(0, 5).map((campaign) => (
                <li key={campaign.id}>
                  <Link
                    href={`/campaigns/${campaign.id}`}
                    className="flex items-center justify-between rounded-lg border border-[#e7e5e0] bg-[#faf9f6] p-3.5 transition-colors hover:border-[#244035]/40"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#18181b]">
                        {campaign.campaignName}
                      </p>
                      <p className="text-xs text-[#57534e]">
                        {campaign.courseTitle}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#e7e5e0] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#44403c]">
                      {campaign.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Activity & Governance Status */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[#e7e5e0] bg-white p-6">
            <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
              Recent Activity
            </h2>
            {campaigns.length === 0 ? (
              <p className="mt-4 text-sm text-[#57534e]">
                No activity recorded yet. Activity logs will appear here as
                campaigns are created, analyzed, and approved.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5 text-sm text-[#44403c]">
                {campaigns.slice(0, 4).map((c) => (
                  <li
                    key={c.id}
                    className="flex items-center justify-between border-b border-[#f3f1ec] pb-2 last:border-0"
                  >
                    <span>
                      Created campaign <strong>{c.campaignName}</strong>
                    </span>
                    <span className="text-xs text-[#78716c]">
                      {c.createdAt.slice(0, 10)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/knowledge-base"
              className="rounded-xl border border-[#e7e5e0] bg-white p-5 transition-colors hover:border-[#244035]/40"
            >
              <BookOpen className="h-4 w-4 text-[#244035]" />
              <p className="mt-3 text-sm font-semibold text-[#18181b]">
                Knowledge Base
              </p>
              <p className="mt-1 text-xs text-[#57534e]">
                Authority classifications & institutional rules
              </p>
            </Link>

            <Link
              href="/approvals"
              className="rounded-xl border border-[#e7e5e0] bg-white p-5 transition-colors hover:border-[#244035]/40"
            >
              <ShieldCheck className="h-4 w-4 text-[#244035]" />
              <p className="mt-3 text-sm font-semibold text-[#18181b]">
                Approval Center
              </p>
              <p className="mt-1 text-xs text-[#57534e]">
                Human-in-the-loop campaign sign-off
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
