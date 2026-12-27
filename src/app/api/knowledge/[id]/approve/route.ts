import { NextResponse } from "next/server";
import { ApproveKnowledgeItemSchema } from "@/lib/domain/knowledge";
import { updateKnowledgeItem } from "@/lib/supabase/knowledge-repo";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = ApproveKnowledgeItemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = updateKnowledgeItem(id, (current) => {
      const now = new Date().toISOString();
      const nextAuthority = parsed.data.targetAuthority ?? current.authority;
      return {
        ...current,
        authority: nextAuthority,
        approvalStatus: parsed.data.decision,
        reviewer: parsed.data.reviewer,
        approvalOwner:
          parsed.data.decision === "approved"
            ? parsed.data.reviewer
            : current.approvalOwner,
        lastReviewedAt: now.slice(0, 10),
        versionHistory: [
          {
            version: current.version,
            content: current.content,
            authority: nextAuthority,
            approvalStatus: parsed.data.decision,
            changedAt: now,
            changedBy: parsed.data.reviewer,
            changeNote:
              parsed.data.note || `Decision: ${parsed.data.decision}`,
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
