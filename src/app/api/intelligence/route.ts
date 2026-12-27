import { NextResponse } from "next/server";
import { interpretCourseDocuments } from "@/lib/domain/documents";
import { getCourseDocuments } from "@/lib/supabase/documents-repo";
import { getKnowledgeItems } from "@/lib/supabase/knowledge-repo";
import { runStrategyOrchestrator } from "@/services/intelligence/orchestrator";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      campaignId?: string;
    };
    const campaignId = body.campaignId;
    const docs = getCourseDocuments(campaignId);
    const { facts } = interpretCourseDocuments(campaignId ?? "UNASSIGNED", docs);
    const knowledge = getKnowledgeItems();

    const bundle = runStrategyOrchestrator(facts, knowledge, campaignId);
    return NextResponse.json({ bundle });
  } catch {
    return NextResponse.json(
      { error: "Failed to run strategy orchestrator." },
      { status: 500 }
    );
  }
}
