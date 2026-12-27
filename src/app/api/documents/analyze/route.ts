import { NextResponse } from "next/server";
import { interpretCourseDocuments } from "@/lib/domain/documents";
import { getCourseDocuments } from "@/lib/supabase/documents-repo";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      campaignId?: string;
    };
    const campaignId = body.campaignId || "UNASSIGNED";
    const docs = getCourseDocuments(
      campaignId === "UNASSIGNED" ? undefined : campaignId
    );

    const interpretation = interpretCourseDocuments(campaignId, docs);
    return NextResponse.json(interpretation);
  } catch {
    return NextResponse.json(
      { error: "Failed to run course interpretation." },
      { status: 500 }
    );
  }
}
