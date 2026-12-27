"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus, Loader2, FolderOpen } from "lucide-react";
import {
  CAMPAIGN_TYPE_LABELS,
  type CampaignRecord,
} from "@/lib/domain/campaign";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/campaigns");
        if (!res.ok) throw new Error("Failed to load campaigns.");
        const data = (await res.json()) as { campaigns: CampaignRecord[] };
        if (active) {
          setCampaigns(data.campaigns);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to fetch campaigns."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
            Campaigns
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#18181b]">
            Campaign Workspace
          </h1>
          <p className="mt-1 text-sm text-[#57534e]">
            Create and manage isolated course marketing campaigns.
          </p>
        </div>

        <Link
          href="/campaigns/new"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#244035] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1b3128]"
        >
          <Plus className="h-4 w-4" />
          New Campaign
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-[#e7e5e0] bg-white p-12 text-sm text-[#57534e]">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading campaigns...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-900">
          {error}
        </div>
      ) : campaigns.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#d6d3cd] bg-white p-12 text-center">
          <FolderOpen className="mx-auto h-8 w-8 text-[#78716c]" />
          <h2 className="mt-3 font-editorial text-xl font-semibold text-[#18181b]">
            No campaigns yet
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#57534e]">
            Start a new campaign by defining the course or workshop name,
            campaign type, and optional reference materials.
          </p>
          <Link
            href="/campaigns/new"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#244035] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1b3128]"
          >
            <Plus className="h-4 w-4" />
            Create Your First Campaign
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {campaigns.map((campaign) => (
            <Link
              key={campaign.id}
              href={`/campaigns/${campaign.id}`}
              className="rounded-xl border border-[#e7e5e0] bg-white p-6 transition-colors hover:border-[#244035]/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#78716c]">
                  {campaign.id}
                </span>
                <span className="rounded-full border border-[#e7e5e0] bg-[#faf9f6] px-2.5 py-0.5 text-[11px] font-medium text-[#44403c]">
                  {campaign.status}
                </span>
              </div>
              <h2 className="mt-2 font-editorial text-xl font-semibold text-[#18181b]">
                {campaign.campaignName}
              </h2>
              <p className="mt-1 text-sm text-[#57534e]">
                {campaign.courseTitle} ·{" "}
                {CAMPAIGN_TYPE_LABELS[campaign.campaignType]}
              </p>
              {campaign.description && (
                <p className="mt-3 line-clamp-2 text-xs text-[#78716c]">
                  {campaign.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
