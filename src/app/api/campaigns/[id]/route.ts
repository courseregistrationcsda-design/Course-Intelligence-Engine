import { NextResponse } from "next/server";
import { findLocalCampaign } from "@/lib/supabase/campaigns-repo";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const campaign = findLocalCampaign(id);

  if (!campaign) {
    return NextResponse.json(
      { error: "Campaign not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ campaign });
}
