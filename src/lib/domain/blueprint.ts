import { z } from "zod";
import { DocumentConflictSchema, SourceClaimSchema } from "./claims";

export const CampaignBlueprintSchema = z.object({
  schemaType: z.literal("campaign_blueprint"),
  schemaVersion: z.string().default("1.0.0"),
  campaignId: z.string().min(1),
  courseTitle: z.string().min(1),
  campaignStatus: z.enum([
    "draft",
    "analyzing",
    "strategy_review",
    "awaiting_approval",
    "approved_for_handoff",
    "archived",
  ]),
  approval: z.object({
    humanApproved: z.boolean(),
    approvedBy: z.string().optional(),
    approvedAt: z.string().optional(),
    unresolvedConflictsCount: z.number().int().nonnegative(),
  }),
  claims: z.array(SourceClaimSchema),
  conflicts: z.array(DocumentConflictSchema),
  strategy: z.object({
    targetAudience: z.string().optional(),
    positioningStatement: z.string().optional(),
    coreValueProposition: z.string().optional(),
    keyMessages: z.array(z.string()),
    creativeDirection: z.string().optional(),
    seoKeywords: z.array(z.string()),
  }),
  threeScrollStrategy: z.object({
    scroll1HookAndValue: z.object({
      headline: z.string().min(1),
      subheadline: z.string().min(1),
      primaryCta: z.string().min(1),
    }),
    scroll2CurriculumAndGallery: z.object({
      sectionTitle: z.string().min(1),
      modules: z.array(
        z.object({
          title: z.string().min(1),
          summary: z.string().min(1),
        })
      ),
      visualGalleryNotes: z.array(z.string()),
    }),
    scroll3ScheduleAndRegistration: z.object({
      sectionTitle: z.string().min(1),
      scheduleSummary: z.string().min(1),
      registrationCta: z.string().min(1),
      scheduleVerified: z.boolean(),
    }),
  }),
  updatedAt: z.string().min(1),
});

export type CampaignBlueprint = z.infer<typeof CampaignBlueprintSchema>;
