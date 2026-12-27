"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  CAMPAIGN_TYPES,
  CAMPAIGN_TYPE_LABELS,
} from "@/lib/domain/campaign";

export default function NewCampaignPage() {
  const router = useRouter();
  const [campaignName, setCampaignName] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [campaignType, setCampaignType] = useState<
    (typeof CAMPAIGN_TYPES)[number]
  >("course_launch");
  const [description, setDescription] = useState("");
  const [referenceMaterials, setReferenceMaterials] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignName,
          courseTitle,
          campaignType,
          description,
          referenceMaterials,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to create campaign.");
        setSubmitting(false);
        return;
      }

      router.push(`/campaigns/${data.campaign.id}`);
    } catch {
      setError("Network error while creating campaign.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="space-y-3">
        <Link
          href="/campaigns"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534e] hover:text-[#18181b]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Campaigns
        </Link>
        <h1 className="font-editorial text-3xl font-semibold text-[#18181b]">
          New Campaign
        </h1>
        <p className="text-sm text-[#57534e]">
          Initialize a structured campaign workspace. Do not enter unverified
          claims—details can be attached and validated during document review.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-[#e7e5e0] bg-white p-6 sm:p-8"
      >
        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
            {error}
          </div>
        )}

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#44403c]">
            Campaign Name *
          </span>
          <input
            type="text"
            required
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            placeholder="e.g., Q1 Workshop Enrollment Campaign"
            className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] focus:border-[#244035] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#44403c]">
            Course or Workshop Name *
          </span>
          <input
            type="text"
            required
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            placeholder="e.g., Digital Illustration Fundamentals"
            className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] focus:border-[#244035] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#44403c]">
            Campaign Type *
          </span>
          <select
            value={campaignType}
            onChange={(e) =>
              setCampaignType(
                e.target.value as (typeof CAMPAIGN_TYPES)[number]
              )
            }
            className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] focus:border-[#244035] focus:outline-none"
          >
            {CAMPAIGN_TYPES.map((type) => (
              <option key={type} value={type}>
                {CAMPAIGN_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#44403c]">
            Initial Description
          </span>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief strategic context or objectives for this campaign..."
            className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] focus:border-[#244035] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#44403c]">
            Optional Reference Materials
          </span>
          <textarea
            rows={3}
            value={referenceMaterials}
            onChange={(e) => setReferenceMaterials(e.target.value)}
            placeholder="Document filenames, syllabus notes, or reference links..."
            className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#18181b] focus:border-[#244035] focus:outline-none"
          />
        </label>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/campaigns"
            className="rounded-lg border border-[#d6d3cd] px-4 py-2.5 text-sm font-medium text-[#44403c] hover:bg-[#f3f1ec]"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#244035] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1b3128] disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Create Campaign
          </button>
        </div>
      </form>
    </div>
  );
}
