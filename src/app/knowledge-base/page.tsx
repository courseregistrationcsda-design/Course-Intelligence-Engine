"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  Plus,
  Search,
  ShieldAlert,
  Upload,
} from "lucide-react";
import { AuthorityBadge } from "@/components/ui/Badges";
import {
  APPROVAL_STATUSES,
  AUTHORITY_CLASSIFICATIONS,
  KNOWLEDGE_CATEGORIES,
  KNOWLEDGE_CATEGORY_LABELS,
  type ApprovalStatus,
  type AuthorityClassification,
  type KnowledgeCategory,
  type KnowledgeItem,
} from "@/lib/domain/knowledge";

export default function KnowledgeBasePage() {
  const [items, setItems] = useState<KnowledgeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [categoryFilter, setCategoryFilter] = useState<KnowledgeCategory | "all">("all");
  const [authorityFilter, setAuthorityFilter] = useState<AuthorityClassification | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ApprovalStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [showCreate, setShowCreate] = useState(false);
  const [selectedItem, setSelectedItem] = useState<KnowledgeItem | null>(null);

  // Create form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<KnowledgeCategory>("institutional_identity");
  const [authority, setAuthority] = useState<AuthorityClassification>("PROPOSED");
  const [source, setSource] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  // Approval state
  const [reviewerName, setReviewerName] = useState("");
  const [targetAuthority, setTargetAuthority] =
    useState<AuthorityClassification>("APPROVED_STANDARD");
  const [approving, setApproving] = useState(false);

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoryFilter !== "all") params.set("category", categoryFilter);
      if (authorityFilter !== "all") params.set("authority", authorityFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());

      const res = await fetch(`/api/knowledge?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load knowledge items.");
      const data = (await res.json()) as { items: KnowledgeItem[] };
      setItems(data.items);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load data.");
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, authorityFilter, statusFilter, searchQuery]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          content,
          category,
          authority,
          source,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to create knowledge item.");
        setSaving(false);
        return;
      }
      setTitle("");
      setContent("");
      setSource("");
      setNotes("");
      setShowCreate(false);
      await loadItems();
    } catch {
      setError("Network error while saving knowledge item.");
    } finally {
      setSaving(false);
    }
  }

  async function handleApprove(
    itemId: string,
    decision: "approved" | "rejected"
  ) {
    if (!reviewerName.trim()) {
      setError("Please enter a reviewer name before recording a decision.");
      return;
    }
    setApproving(true);
    try {
      const res = await fetch(`/api/knowledge/${itemId}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewer: reviewerName.trim(),
          decision,
          targetAuthority: decision === "approved" ? targetAuthority : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to update approval status.");
        return;
      }
      setSelectedItem(data.item);
      await loadItems();
    } finally {
      setApproving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
            Knowledge Base
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#18181b]">
            CSDA Knowledge Base
          </h1>
          <p className="mt-1 text-sm text-[#57534e]">
            Persistent institutional memory across 12 governed categories. No
            institutional data is invented or pre-populated.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#244035] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1b3128]"
        >
          <Plus className="h-4 w-4" />
          Add Knowledge Item
        </button>
      </div>

      {/* Governance Banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[#c8dad2] bg-[#edf3f0] px-4 py-3 text-sm text-[#1f3b30]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Governance Policy:</strong> AI-generated entries always enter
          as <code>PROPOSED</code>. Only an authorized human reviewer can
          promote items to <code>CANONICAL</code> or{" "}
          <code>APPROVED_STANDARD</code>.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          {error}
        </div>
      )}

      {/* Create Form */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="space-y-4 rounded-xl border border-[#e7e5e0] bg-white p-6"
        >
          <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
            New Knowledge Item
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1 text-xs font-medium text-[#57534e]">
              Title *
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
                placeholder="Official CSDA Brand Guideline"
              />
            </label>
            <label className="space-y-1 text-xs font-medium text-[#57534e]">
              Source Document or Reference *
              <input
                required
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
                placeholder="e.g., CSDA Brand Manual v2, page 4"
              />
            </label>
            <label className="space-y-1 text-xs font-medium text-[#57534e]">
              Category *
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as KnowledgeCategory)
                }
                className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
              >
                {KNOWLEDGE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {KNOWLEDGE_CATEGORY_LABELS[c]}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-xs font-medium text-[#57534e]">
              Initial Authority Classification
              <select
                value={authority}
                onChange={(e) =>
                  setAuthority(e.target.value as AuthorityClassification)
                }
                className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
              >
                {AUTHORITY_CLASSIFICATIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block space-y-1 text-xs font-medium text-[#57534e]">
            Content *
            <textarea
              required
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
              placeholder="Documented institutional rule, guideline, or approved claim..."
            />
          </label>
          <label className="block space-y-1 text-xs font-medium text-[#57534e]">
            Notes (Optional)
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
              placeholder="Context for reviewers..."
            />
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-lg border border-[#d6d3cd] px-4 py-2 text-sm text-[#44403c]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#244035] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Save as Pending Review
            </button>
          </div>
        </form>
      )}

      {/* Search & Filters */}
      <div className="grid gap-3 rounded-xl border border-[#e7e5e0] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#78716c]" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title, content, source..."
            className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] py-2 pl-9 pr-3 text-sm text-[#18181b]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as KnowledgeCategory | "all")
          }
          className="rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
        >
          <option value="all">All 12 Categories</option>
          {KNOWLEDGE_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {KNOWLEDGE_CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>

        <select
          value={authorityFilter}
          onChange={(e) =>
            setAuthorityFilter(
              e.target.value as AuthorityClassification | "all"
            )
          }
          className="rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
        >
          <option value="all">All Authorities</option>
          {AUTHORITY_CLASSIFICATIONS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as ApprovalStatus | "all")
          }
          className="rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm text-[#18181b]"
        >
          <option value="all">All Statuses</option>
          {APPROVAL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Onboarding Empty State */}
      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-[#e7e5e0] bg-white p-12 text-sm text-[#57534e]">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading knowledge base...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#d6d3cd] bg-white p-10 text-center">
          <Upload className="mx-auto h-7 w-7 text-[#78716c]" />
          <h2 className="mt-3 font-editorial text-xl font-semibold text-[#18181b]">
            Initial Knowledge Onboarding
          </h2>
          <p className="mx-auto mt-1 max-w-lg text-sm text-[#57534e]">
            No CSDA knowledge items have been added yet. Submit verified
            institutional identity, brand guidelines, approved terminology, and
            compliance policies using the button above. Every entry starts in{" "}
            <code>pending_review</code>.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedItem(item);
                  setTargetAuthority(item.authority);
                }}
                className={`w-full rounded-xl border p-5 text-left transition-colors ${
                  selectedItem?.id === item.id
                    ? "border-[#244035] bg-[#edf3f0]/40"
                    : "border-[#e7e5e0] bg-white hover:border-[#244035]/40"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#78716c]">
                      {item.id}
                    </span>
                    <AuthorityBadge authority={item.authority} />
                    <span className="rounded-full bg-[#f3f1ec] px-2.5 py-0.5 text-[11px] font-medium text-[#44403c]">
                      {item.approvalStatus}
                    </span>
                  </div>
                  <span className="text-xs text-[#78716c]">
                    v{item.version}
                  </span>
                </div>
                <h3 className="mt-2 font-editorial text-lg font-semibold text-[#18181b]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-[#57534e]">
                  {item.content}
                </p>
                <p className="mt-2 text-xs text-[#78716c]">
                  {KNOWLEDGE_CATEGORY_LABELS[item.category]} · Source:{" "}
                  {item.source}
                </p>
              </button>
            ))}
          </div>

          {/* Detail & Approval Panel */}
          <aside className="rounded-xl border border-[#e7e5e0] bg-white p-5">
            {selectedItem ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#78716c]">
                    {selectedItem.id} · v{selectedItem.version}
                  </span>
                  <AuthorityBadge authority={selectedItem.authority} />
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#18181b]">
                  {selectedItem.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#44403c]">
                  {selectedItem.content}
                </p>
                <div className="space-y-1 border-t border-[#f3f1ec] pt-3 text-xs text-[#57534e]">
                  <p>
                    <strong>Source:</strong> {selectedItem.source}
                  </p>
                  <p>
                    <strong>Status:</strong> {selectedItem.approvalStatus}
                  </p>
                  <p>
                    <strong>Reviewer:</strong>{" "}
                    {selectedItem.reviewer ?? "Pending"}
                  </p>
                  {selectedItem.notes && (
                    <p>
                      <strong>Notes:</strong> {selectedItem.notes}
                    </p>
                  )}
                </div>

                {/* Human Approval Controls */}
                <div className="space-y-3 border-t border-[#f3f1ec] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#44403c]">
                    Director Approval Control
                  </p>
                  <input
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="Reviewer name (required)"
                    className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm"
                  />
                  <select
                    value={targetAuthority}
                    onChange={(e) =>
                      setTargetAuthority(
                        e.target.value as AuthorityClassification
                      )
                    }
                    className="w-full rounded-lg border border-[#d6d3cd] bg-[#faf9f6] px-3 py-2 text-sm"
                  >
                    {AUTHORITY_CLASSIFICATIONS.map((a) => (
                      <option key={a} value={a}>
                        Promote to: {a}
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={approving}
                      onClick={() => handleApprove(selectedItem.id, "approved")}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#244035] px-3 py-2 text-xs font-medium text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={approving}
                      onClick={() => handleApprove(selectedItem.id, "rejected")}
                      className="flex-1 rounded-lg border border-rose-200 px-3 py-2 text-xs font-medium text-rose-800 hover:bg-rose-50"
                    >
                      Reject
                    </button>
                  </div>
                </div>

                {/* Version History */}
                <div className="space-y-2 border-t border-[#f3f1ec] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#44403c]">
                    Version History
                  </p>
                  <ul className="space-y-2 text-xs text-[#57534e]">
                    {(selectedItem.versionHistory ?? []).map((v, i) => (
                      <li
                        key={`${v.version}-${i}`}
                        className="rounded-lg bg-[#faf9f6] p-2.5"
                      >
                        <p className="font-medium text-[#18181b]">
                          v{v.version} · {v.authority} · {v.approvalStatus}
                        </p>
                        <p className="mt-0.5">{v.changeNote}</p>
                        <p className="mt-0.5 text-[11px] text-[#78716c]">
                          {v.changedBy}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="py-12 text-center text-sm text-[#78716c]">
                Select a knowledge item to inspect details, version history, and
                approval controls.
              </p>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
