import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import {
  CreateKnowledgeItemSchema,
  type KnowledgeItem,
} from "@/lib/domain/knowledge";
import {
  addKnowledgeItem,
  getKnowledgeItems,
} from "@/lib/supabase/knowledge-repo";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const authority = searchParams.get("authority");
  const status = searchParams.get("status");
  const q = searchParams.get("q")?.trim().toLowerCase();

  let items = getKnowledgeItems();

  if (category && category !== "all") {
    items = items.filter((i) => i.category === category);
  }
  if (authority && authority !== "all") {
    items = items.filter((i) => i.authority === authority);
  }
  if (status && status !== "all") {
    items = items.filter((i) => i.approvalStatus === status);
  }
  if (q) {
    items = items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.content.toLowerCase().includes(q) ||
        i.source.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CreateKnowledgeItemSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const now = new Date().toISOString().slice(0, 10);
    // Governance rule: AI-generated knowledge MUST always enter as PROPOSED.
    const initialAuthority = parsed.data.createdByAI
      ? "PROPOSED"
      : parsed.data.authority;

    const item: KnowledgeItem = {
      id: `KB-${randomUUID().slice(0, 8).toUpperCase()}`,
      category: parsed.data.category,
      title: parsed.data.title,
      content: parsed.data.content,
      source: parsed.data.source,
      authority: initialAuthority,
      approvalStatus: "pending_review",
      version: "1.0.0",
      createdAt: now,
      lastReviewedAt: now,
      notes: parsed.data.notes,
      campaignId: parsed.data.campaignId,
      createdByAI: parsed.data.createdByAI,
      versionHistory: [
        {
          version: "1.0.0",
          content: parsed.data.content,
          authority: initialAuthority,
          approvalStatus: "pending_review",
          changedAt: new Date().toISOString(),
          changedBy: parsed.data.createdByAI ? "AI Draft" : "Author",
          changeNote: "Initial creation",
        },
      ],
    };

    addKnowledgeItem(item);

    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }
}
