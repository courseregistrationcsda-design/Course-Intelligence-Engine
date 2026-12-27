import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import {
  getFileExtension,
  validateCourseDocumentFile,
  type CourseDocumentRecord,
} from "@/lib/domain/documents";
import {
  addCourseDocument,
  getCourseDocuments,
} from "@/lib/supabase/documents-repo";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const campaignId = searchParams.get("campaignId") ?? undefined;
  return NextResponse.json({ documents: getCourseDocuments(campaignId) });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const campaignId = String(formData.get("campaignId") ?? "UNASSIGNED");
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file provided." },
        { status: 400 }
      );
    }

    const validation = validateCourseDocumentFile(file.name, file.size);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const extension = getFileExtension(file.name);
    let extractedText: string | undefined;
    let extractionStatus: CourseDocumentRecord["extractionStatus"] = "extracted";
    let errorMessage: string | undefined;

    if (extension === ".txt" || extension === ".md") {
      extractedText = await file.text();
    } else {
      extractionStatus = "pending";
      errorMessage = `Binary format (${extension}) queued — connect a server-side parser/Supabase Storage pipeline for automated text extraction.`;
    }

    const record: CourseDocumentRecord = {
      id: `DOC-${randomUUID().slice(0, 8).toUpperCase()}`,
      campaignId,
      fileName: file.name,
      extension,
      mimeType: file.type || "application/octet-stream",
      sizeBytes: file.size,
      extractionStatus,
      extractedText,
      pageCount: extension === ".txt" || extension === ".md" ? 1 : undefined,
      errorMessage,
      uploadedAt: new Date().toISOString(),
    };

    addCourseDocument(record);

    return NextResponse.json({ document: record }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process uploaded document." },
      { status: 400 }
    );
  }
}
