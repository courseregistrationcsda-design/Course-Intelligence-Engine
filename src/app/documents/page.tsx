"use client";

import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import {
  AlertTriangle,
  FileText,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import { ClaimBadge } from "@/components/ui/Badges";
import {
  SUPPORTED_EXTENSIONS,
  type CourseDocumentRecord,
  type CourseInterpretationResult,
} from "@/lib/domain/documents";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<CourseDocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<CourseInterpretationResult | null>(null);

  const loadDocuments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/documents");
      if (!res.ok) throw new Error("Failed to load documents.");
      const data = (await res.json()) as { documents: CourseDocumentRecord[] };
      setDocuments(data.documents);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to fetch documents.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("campaignId", "UNASSIGNED");

        const res = await fetch("/api/documents", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? `Failed to upload ${file.name}.`);
        }
      }
      await loadDocuments();
    } catch {
      setError("Network error while uploading documents.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleAnalyze() {
    setAnalyzing(true);
    setError(null);
    try {
      const res = await fetch("/api/documents/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ campaignId: "UNASSIGNED" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to analyze documents.");
        return;
      }
      setReport(data as CourseInterpretationResult);
    } catch {
      setError("Network error while running course interpretation.");
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716c]">
            Course Intelligence
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#18181b]">
            Document Intelligence Workspace
          </h1>
          <p className="mt-1 text-sm text-[#57534e]">
            Upload course syllabi and materials ({SUPPORTED_EXTENSIONS.join(", ")}) to extract traceable facts, surface ambiguities, and generate{" "}
            <code className="font-mono text-xs">course_facts.json</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={analyzing || documents.length === 0}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#244035] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1b3128] disabled:opacity-50"
        >
          {analyzing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Run Course Interpretation
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          {error}
        </div>
      )}

      {/* Upload Dropzone */}
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#c8dad2] bg-white px-6 py-10 text-center transition-colors hover:border-[#244035] hover:bg-[#edf3f0]/30">
        {uploading ? (
          <Loader2 className="h-6 w-6 animate-spin text-[#244035]" />
        ) : (
          <Upload className="h-6 w-6 text-[#244035]" />
        )}
        <p className="mt-3 text-sm font-semibold text-[#18181b]">
          Upload Course Documents
        </p>
        <p className="mt-1 text-xs text-[#57534e]">
          Supports PDF, DOCX, DOC, PPTX, TXT, Markdown, and XLSX (max 15 MB per file)
        </p>
        <input
          type="file"
          multiple
          accept={SUPPORTED_EXTENSIONS.join(",")}
          onChange={handleFileUpload}
          className="hidden"
        />
      </label>

      {/* Document Library */}
      <section className="space-y-3">
        <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
          Document Library ({documents.length})
        </h2>

        {loading ? (
          <div className="flex items-center justify-center gap-2 rounded-xl border border-[#e7e5e0] bg-white p-8 text-sm text-[#57534e]">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading documents...
          </div>
        ) : documents.length === 0 ? (
          <div className="rounded-xl border border-[#e7e5e0] bg-white p-8 text-center text-sm text-[#57534e]">
            No course documents uploaded yet. Original files are preserved unchanged.
          </div>
        ) : (
          <div className="space-y-2.5">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e7e5e0] bg-white px-5 py-4"
              >
                <div className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-5 w-5 text-[#244035]" />
                  <div>
                    <p className="text-sm font-semibold text-[#18181b]">
                      {doc.fileName}
                    </p>
                    <p className="text-xs text-[#78716c]">
                      {doc.id} · {(doc.sizeBytes / 1024).toFixed(1)} KB ·{" "}
                      {doc.extension}
                    </p>
                    {doc.errorMessage && (
                      <p className="mt-1 text-xs text-[#9a5b13]">
                        {doc.errorMessage}
                      </p>
                    )}
                  </div>
                </div>
                <span className="rounded-full border border-[#e7e5e0] bg-[#faf9f6] px-2.5 py-0.5 text-[11px] font-medium uppercase text-[#44403c]">
                  {doc.extractionStatus}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Course Interpretation Report */}
      {report && (
        <section className="space-y-6 rounded-xl border border-[#e7e5e0] bg-white p-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#18181b]">
            Course Interpretation Report
          </h2>

          {/* Conflicts */}
          {report.conflicts.length > 0 && (
            <div className="rounded-lg border border-amber-200 bg-[#fcf4e8] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#9a5b13]">
                <AlertTriangle className="h-4 w-4" />
                Contradictions Detected ({report.conflicts.length})
              </div>
              <ul className="mt-2 space-y-2 text-sm text-[#78350f]">
                {report.conflicts.map((c) => (
                  <li key={c.id}>
                    <strong>{c.topic}:</strong> {c.description}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Missing or Ambiguous Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
              Missing or Ambiguous Information ({report.facts.missingOrAmbiguous.length})
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#44403c]">
              {report.facts.missingOrAmbiguous.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>

          {/* Extracted Source Claims */}
          {report.claims.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
                Traceable Source Claims ({report.claims.length})
              </h3>
              <ul className="mt-2 space-y-2">
                {report.claims.map((claim) => (
                  <li
                    key={claim.id}
                    className="rounded-lg border border-[#e7e5e0] bg-[#faf9f6] p-3 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <ClaimBadge classification={claim.classification} />
                      <span className="font-mono text-xs text-[#78716c]">
                        {claim.references[0]?.documentName} ·{" "}
                        {claim.references[0]?.sectionRef}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[#292524]">{claim.statement}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Raw course_facts.json */}
          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold text-[#18181b]">
              course_facts.json
            </h3>
            <pre className="max-h-96 overflow-auto rounded-lg bg-[#18181b] p-4 text-xs text-stone-100">
              {JSON.stringify(report.facts, null, 2)}
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}
