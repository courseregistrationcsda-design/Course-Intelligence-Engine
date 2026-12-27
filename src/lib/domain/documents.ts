import { z } from "zod";
import { type DocumentConflict, type SourceClaim } from "./claims";

export const SUPPORTED_EXTENSIONS = [
  ".pdf",
  ".docx",
  ".doc",
  ".pptx",
  ".txt",
  ".md",
  ".xlsx",
] as const;

export const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export type ExtractionStatus = "pending" | "extracting" | "extracted" | "error";

export interface CourseDocumentRecord {
  id: string;
  campaignId: string;
  fileName: string;
  extension: string;
  mimeType: string;
  sizeBytes: number;
  extractionStatus: ExtractionStatus;
  extractedText?: string;
  pageCount?: number;
  errorMessage?: string;
  uploadedAt: string;
}

export function getFileExtension(fileName: string): string {
  const idx = fileName.lastIndexOf(".");
  return idx >= 0 ? fileName.slice(idx).toLowerCase() : "";
}

export function validateCourseDocumentFile(fileName: string, sizeBytes: number): {
  valid: boolean;
  error?: string;
} {
  const ext = getFileExtension(fileName);
  if (
    !SUPPORTED_EXTENSIONS.includes(
      ext as (typeof SUPPORTED_EXTENSIONS)[number]
    )
  ) {
    return {
      valid: false,
      error: `Unsupported file type "${ext || "unknown"}". Supported: ${SUPPORTED_EXTENSIONS.join(", ")}.`,
    };
  }
  if (sizeBytes <= 0) {
    return { valid: false, error: "File is empty." };
  }
  if (sizeBytes > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: "File exceeds maximum size limit of 15 MB.",
    };
  }
  return { valid: true };
}

export const CourseFactsJsonSchema = z.object({
  schemaType: z.literal("course_facts"),
  schemaVersion: z.string().default("1.0.0"),
  campaignId: z.string(),
  generatedAt: z.string(),
  sourceDocumentCount: z.number().int().nonnegative(),
  courseIdentity: z.string(),
  courseDescription: z.string(),
  educationalObjectives: z.array(z.string()),
  competencies: z.array(z.string()),
  learningOutcomes: z.array(z.string()),
  modulesAndLessons: z.array(z.string()),
  practicalActivities: z.array(z.string()),
  expectedLearnerOutputs: z.array(z.string()),
  toolsAndTechnologies: z.array(z.string()),
  deliveryFormat: z.string(),
  duration: z.string(),
  prerequisites: z.string(),
  instructorInformation: z.string(),
  certificationInformation: z.string(),
  missingOrAmbiguous: z.array(z.string()),
});

export type CourseFactsJson = z.infer<typeof CourseFactsJsonSchema>;

export interface CourseInterpretationResult {
  facts: CourseFactsJson;
  claims: SourceClaim[];
  conflicts: DocumentConflict[];
}

/**
 * Deterministic fact extractor for uploaded text/markdown documents.
 * Preserves document provenance, detects missing critical fields, and
 * surfaces conflicting durations across documents. Never invents facts.
 */
export function interpretCourseDocuments(
  campaignId: string,
  documents: CourseDocumentRecord[]
): CourseInterpretationResult {
  const now = new Date().toISOString();
  const claims: SourceClaim[] = [];
  const conflicts: DocumentConflict[] = [];
  const missingOrAmbiguous: string[] = [];

  const durationFindings: { value: string; doc: CourseDocumentRecord }[] = [];
  let hasPricing = false;
  let hasSchedule = false;
  let hasInstructor = false;
  let hasCertification = false;

  const objectives: string[] = [];
  const competencies: string[] = [];
  const outcomes: string[] = [];
  const modules: string[] = [];
  const tools: string[] = [];

  for (const doc of documents) {
    const text = doc.extractedText ?? "";
    const lines = text.split(/\r?\n/);

    lines.forEach((rawLine, idx) => {
      const line = rawLine.trim();
      if (!line) return;
      const lower = line.toLowerCase();
      const ref = {
        documentId: doc.id,
        documentName: doc.fileName,
        pageNumber: 1,
        sectionRef: `Line ${idx + 1}`,
        excerpt: line.slice(0, 160),
      };

      const durationMatch = line.match(/(\d+\s*(?:week|weeks|day|days|hour|hours|month|months))/i);
      if (durationMatch) {
        durationFindings.push({ value: durationMatch[1].toLowerCase(), doc });
      }

      if (lower.includes("price") || lower.includes("tuition") || lower.includes("fee") || line.includes("₱") || line.includes("$")) {
        hasPricing = true;
      }
      if (lower.includes("schedule") || lower.includes("batch") || lower.includes("start date")) {
        hasSchedule = true;
      }
      if (lower.includes("instructor") || lower.includes("facilitator") || lower.includes("mentor")) {
        hasInstructor = true;
      }
      if (lower.includes("certif") || lower.includes("accredit")) {
        hasCertification = true;
      }

      if (lower.startsWith("objective") || lower.includes("goal:")) {
        objectives.push(line);
        claims.push({
          id: `CLM-${claims.length + 1}`,
          campaignId,
          classification: "SOURCE_FACT",
          statement: line,
          confidence: "high",
          references: [ref],
          createdAt: now,
          reviewedByHuman: false,
        });
      } else if (lower.startsWith("competenc")) {
        competencies.push(line);
      } else if (lower.startsWith("outcome") || lower.includes("able to")) {
        outcomes.push(line);
      } else if (lower.startsWith("module") || lower.startsWith("lesson") || lower.startsWith("week ")) {
        modules.push(line);
      } else if (lower.startsWith("tool") || lower.startsWith("software") || lower.startsWith("tech")) {
        tools.push(line);
      }
    });
  }

  // Detect conflicting durations across documents
  const uniqueDurations = Array.from(new Set(durationFindings.map((d) => d.value)));
  if (uniqueDurations.length > 1) {
    const first = durationFindings.find((d) => d.value === uniqueDurations[0])!;
    const second = durationFindings.find((d) => d.value === uniqueDurations[1])!;
    conflicts.push({
      id: `CONF-${conflicts.length + 1}`,
      campaignId,
      topic: "Duration",
      description: `Documents report inconsistent durations: "${first.value}" vs "${second.value}".`,
      claimA: {
        statement: `States duration as ${first.value}`,
        reference: {
          documentId: first.doc.id,
          documentName: first.doc.fileName,
          pageNumber: 1,
        },
      },
      claimB: {
        statement: `States duration as ${second.value}`,
        reference: {
          documentId: second.doc.id,
          documentName: second.doc.fileName,
          pageNumber: 1,
        },
      },
      status: "unresolved",
      detectedAt: now,
    });
  }

  if (!hasPricing) missingOrAmbiguous.push("Missing pricing / tuition fee information.");
  if (!hasSchedule) missingOrAmbiguous.push("Missing official schedule or batch start dates.");
  if (!hasInstructor) missingOrAmbiguous.push("Missing instructor credentials or facilitator details.");
  if (!hasCertification) missingOrAmbiguous.push("No documented certification or accreditation claims found.");
  if (outcomes.length === 0) missingOrAmbiguous.push("Unclear or missing explicit learning outcomes.");

  const facts: CourseFactsJson = CourseFactsJsonSchema.parse({
    schemaType: "course_facts",
    schemaVersion: "1.0.0",
    campaignId,
    generatedAt: now,
    sourceDocumentCount: documents.length,
    courseIdentity: documents.length > 0 ? "Derived from uploaded documents (human verification required)" : "Not yet documented",
    courseDescription: documents.length > 0 ? `Synthesized from ${documents.length} uploaded document(s).` : "No documents uploaded.",
    educationalObjectives: objectives,
    competencies,
    learningOutcomes: outcomes,
    modulesAndLessons: modules,
    practicalActivities: [],
    expectedLearnerOutputs: [],
    toolsAndTechnologies: tools,
    deliveryFormat: "Not specified in uploaded text",
    duration: uniqueDurations.length === 1 ? uniqueDurations[0] : uniqueDurations.length > 1 ? `CONFLICT: ${uniqueDurations.join(" vs ")}` : "Not documented",
    prerequisites: "Not documented",
    instructorInformation: hasInstructor ? "Referenced in source document (verify credentials)" : "Missing instructor information",
    certificationInformation: hasCertification ? "Referenced in source document (verify accreditation)" : "Not documented",
    missingOrAmbiguous,
  });

  return { facts, claims, conflicts };
}
