import { z } from "zod";
import { type CampaignBlueprint } from "./blueprint";

/**
 * Schema for content.json — the visual production handoff format consumed by
 * the separate, existing CSDA 3-Scroll Ad Studio application.
 *
 * IMPORTANT: campaign_blueprint.json (strategic source of truth) and
 * content.json (Studio handoff format) are NOT interchangeable.
 * Always convert via mapBlueprintToStudioContent().
 */
export const StudioContentJsonSchema = z.object({
  schemaType: z.literal("csda_3scroll_studio_content"),
  studioSchemaVersion: z.string().default("1.0.0"),
  sourceBlueprintId: z.string().min(1),
  generatedAt: z.string().min(1),
  approvedBy: z.string().min(1),
  scrolls: z.object({
    scroll1: z.object({
      id: z.literal("hook-and-value-proposition"),
      headline: z.string().min(1),
      subheadline: z.string().min(1),
      ctaLabel: z.string().min(1),
    }),
    scroll2: z.object({
      id: z.literal("curriculum-and-visual-gallery"),
      heading: z.string().min(1),
      curriculumItems: z.array(
        z.object({
          title: z.string().min(1),
          description: z.string().min(1),
        })
      ),
      galleryCaptions: z.array(z.string()),
    }),
    scroll3: z.object({
      id: z.literal("schedule-and-registration"),
      heading: z.string().min(1),
      scheduleText: z.string().min(1),
      registrationCtaLabel: z.string().min(1),
    }),
  }),
});

export type StudioContentJson = z.infer<typeof StudioContentJsonSchema>;

export type AdapterResult =
  | { ok: true; data: StudioContentJson }
  | { ok: false; reasons: string[] };

/**
 * Dedicated adapter mapping an approved campaign_blueprint.json into the
 * existing CSDA 3-Scroll Ad Studio content.json schema.
 *
 * Enforces human approval and zero unresolved document conflicts.
 */
export function mapBlueprintToStudioContent(
  blueprint: CampaignBlueprint
): AdapterResult {
  const reasons: string[] = [];

  if (!blueprint.approval.humanApproved || !blueprint.approval.approvedBy) {
    reasons.push(
      "Human approval by the Campaign Director is required before generating Studio handoff content.json."
    );
  }

  if (blueprint.campaignStatus !== "approved_for_handoff") {
    reasons.push(
      `Campaign status must be "approved_for_handoff" (current: "${blueprint.campaignStatus}").`
    );
  }

  const unresolvedConflicts = blueprint.conflicts.filter(
    (c) => c.status === "unresolved"
  );
  if (unresolvedConflicts.length > 0) {
    reasons.push(
      `Cannot generate Studio handoff with ${unresolvedConflicts.length} unresolved document conflict(s).`
    );
  }

  if (reasons.length > 0) {
    return { ok: false, reasons };
  }

  const content: StudioContentJson = {
    schemaType: "csda_3scroll_studio_content",
    studioSchemaVersion: "1.0.0",
    sourceBlueprintId: blueprint.campaignId,
    generatedAt: new Date().toISOString(),
    approvedBy: blueprint.approval.approvedBy!,
    scrolls: {
      scroll1: {
        id: "hook-and-value-proposition",
        headline: blueprint.threeScrollStrategy.scroll1HookAndValue.headline,
        subheadline:
          blueprint.threeScrollStrategy.scroll1HookAndValue.subheadline,
        ctaLabel: blueprint.threeScrollStrategy.scroll1HookAndValue.primaryCta,
      },
      scroll2: {
        id: "curriculum-and-visual-gallery",
        heading:
          blueprint.threeScrollStrategy.scroll2CurriculumAndGallery
            .sectionTitle,
        curriculumItems:
          blueprint.threeScrollStrategy.scroll2CurriculumAndGallery.modules.map(
            (m) => ({
              title: m.title,
              description: m.summary,
            })
          ),
        galleryCaptions:
          blueprint.threeScrollStrategy.scroll2CurriculumAndGallery
            .visualGalleryNotes,
      },
      scroll3: {
        id: "schedule-and-registration",
        heading:
          blueprint.threeScrollStrategy.scroll3ScheduleAndRegistration
            .sectionTitle,
        scheduleText:
          blueprint.threeScrollStrategy.scroll3ScheduleAndRegistration
            .scheduleSummary,
        registrationCtaLabel:
          blueprint.threeScrollStrategy.scroll3ScheduleAndRegistration
            .registrationCta,
      },
    },
  };

  return {
    ok: true,
    data: StudioContentJsonSchema.parse(content),
  };
}
