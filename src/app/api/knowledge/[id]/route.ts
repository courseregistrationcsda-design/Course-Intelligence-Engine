import { NextResponse } from "next/server";
import { UpdateKnowledgeItemSchema } from "@/lib/domain/knowledge";
import {
  bumpMinorVersion,
  findKnowledgeItem,
  updateKnowledgeItem,
} from "@/lib/supabase/knowledge-repo";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const item = findKnowledgeItem(id);
  if (!item) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ item });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = UpdateKnowledgeItemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = updateKnowledgeItem(id, (current) => {
      const nextVersion = bumpMinorVersion(current.version);
      const nextContent = parsed.data.content ?? current.content;
      const now = new Date().toISOString();

      return {
        ...current,
        title: parsed.data.title ?? current.title,
        content: nextContent,
        category: parsed.data.category ?? current.category,
        source: parsed.data.source ?? current.source,
        notes: parsed.data.notes ?? current.notes,
        version: nextVersion,
        lastReviewedAt: now.slice(0, 10),
        versionHistory: [
          {
            version: nextVersion,
            content: nextContent,
            authority: current.authority,
            approvalStatus: current.approvalStatus,
            changedAt: now,
            changedBy: parsed.data.changedBy,
            changeNote: parsed.data.changeNote,
          },
          ...(current.versionHistory ?? []),
        ],
      };
    });

    if (!updated) {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
}
