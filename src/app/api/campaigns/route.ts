import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import {
  CreateCampaignSchema,
  type CampaignRecord,
} from "@/lib/domain/campaign";
import {
  addLocalCampaign,
  getLocalCampaigns,
} from "@/lib/supabase/campaigns-repo";
import { getSupabaseEnvStatus } from "@/lib/supabase/status";

export async function GET() {
  const supabase = getSupabaseEnvStatus();
  const campaigns = getLocalCampaigns();

  return NextResponse.json({
    campaigns,
    persistence: supabase.readyForLiveDb ? "supabase_configured" : "local_preview",
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CreateCampaignSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseEnvStatus();
    const now = new Date().toISOString();
    const record: CampaignRecord = {
      id: `CMP-${randomUUID().slice(0, 8).toUpperCase()}`,
      campaignName: parsed.data.campaignName,
      courseTitle: parsed.data.courseTitle,
      campaignType: parsed.data.campaignType,
      status: "draft",
      description: parsed.data.description,
      referenceMaterials: parsed.data.referenceMaterials,
      createdAt: now,
      updatedAt: now,
      persistence: supabase.readyForLiveDb ? "supabase" : "local_preview",
    };

    addLocalCampaign(record);

    return NextResponse.json({ campaign: record }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }
}
