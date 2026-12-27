import { z } from "zod";

export const CAMPAIGN_TYPES = [
  "course_launch",
  "workshop_promo",
  "enrollment_drive",
  "brand_awareness",
  "other",
] as const;

export const CAMPAIGN_TYPE_LABELS: Record<(typeof CAMPAIGN_TYPES)[number], string> = {
  course_launch: "Course Launch",
  workshop_promo: "Workshop Promotion",
  enrollment_drive: "Enrollment Drive",
  brand_awareness: "Brand Awareness",
  other: "Other",
};

export const CreateCampaignSchema = z.object({
  campaignName: z.string().trim().min(2, "Campaign name must be at least 2 characters."),
  courseTitle: z.string().trim().min(2, "Course or workshop name is required."),
  campaignType: z.enum(CAMPAIGN_TYPES),
  description: z.string().trim().max(2000).optional().default(""),
  referenceMaterials: z.string().trim().max(4000).optional().default(""),
});

export type CreateCampaignInput = z.infer<typeof CreateCampaignSchema>;

export interface CampaignRecord {
  id: string;
  campaignName: string;
  courseTitle: string;
  campaignType: (typeof CAMPAIGN_TYPES)[number];
  status:
    | "draft"
    | "analyzing"
    | "strategy_review"
    | "awaiting_approval"
    | "approved_for_handoff"
    | "archived";
  description: string;
  referenceMaterials: string;
  createdAt: string;
  updatedAt: string;
  persistence: "supabase" | "local_preview";
}
