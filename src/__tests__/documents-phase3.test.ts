import { describe, expect, it } from "vitest";
import {
  interpretCourseDocuments,
  validateCourseDocumentFile,
  type CourseDocumentRecord,
} from "@/lib/domain/documents";

describe("Phase 3 Course Document Intelligence", () => {
  it("validates supported file extensions and rejects unsupported ones", () => {
    expect(validateCourseDocumentFile("syllabus.pdf", 1024).valid).toBe(true);
    expect(validateCourseDocumentFile("outline.md", 512).valid).toBe(true);
    expect(validateCourseDocumentFile("script.exe", 512).valid).toBe(false);
    expect(validateCourseDocumentFile("empty.txt", 0).valid).toBe(false);
  });

  it("detects conflicting durations across documents and flags missing details", () => {
    const docs: CourseDocumentRecord[] = [
      {
        id: "DOC-1",
        campaignId: "CMP-1",
        fileName: "syllabus.md",
        extension: ".md",
        mimeType: "text/markdown",
        sizeBytes: 200,
        extractionStatus: "extracted",
        extractedText:
          "Objective: Build core digital illustration skills.\nDuration: 8 weeks.",
        uploadedAt: "2026-12-27",
      },
      {
        id: "DOC-2",
        campaignId: "CMP-1",
        fileName: "brochure.txt",
        extension: ".txt",
        mimeType: "text/plain",
        sizeBytes: 120,
        extractionStatus: "extracted",
        extractedText: "Program length: 10 weeks studio track.",
        uploadedAt: "2026-12-27",
      },
    ];

    const result = interpretCourseDocuments("CMP-1", docs);
    expect(result.conflicts).toHaveLength(1);
    expect(result.conflicts[0].topic).toBe("Duration");
    expect(result.claims.length).toBeGreaterThanOrEqual(1);
    expect(result.facts.missingOrAmbiguous.some((m) => m.includes("pricing"))).toBe(true);
    expect(result.facts.missingOrAmbiguous.some((m) => m.includes("instructor"))).toBe(true);
  });
});
