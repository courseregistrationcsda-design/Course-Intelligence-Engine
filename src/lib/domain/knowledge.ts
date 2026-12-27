import { z } from "zod";

export const KNOWLEDGE_CATEGORIES = [
  "institutional_identity",
  "brand_identity",
  "visual_design_principles",
  "voice_and_tone",
  "approved_terminology",
  "marketing_strategy",
  "audience_profiles",
  "funnel_principles",
  "seo_guidelines",
  "policies_compliance",
  "approved_claims",
  "campaign_learnings",
] as const;

export const KnowledgeCategorySchema = z.enum(KNOWLEDGE_CATEGORIES);
export type KnowledgeCategory = z.infer<typeof KnowledgeCategorySchema>;

export const KNOWLEDGE_CATEGORY_LABELS: Record<KnowledgeCategory, string> = {
  institutional_identity: "Institutional Identity",
  brand_identity: "Brand Identity",
  visual_design_principles: "Visual Design Principles",
  voice_and_tone: "Voice and Tone",
  approved_terminology: "Approved Terminology",
  marketing_strategy: "Marketing Strategy",
  audience_profiles: "Audience Profiles",
  funnel_principles: "Funnel Principles",
  seo_guidelines: "SEO Guidelines",
  policies_compliance: "Policies and Compliance",
  approved_claims: "Approved Claims",
  campaign_learnings: "Campaign Learnings",
};

export const AUTHORITY_CLASSIFICATIONS = [
  "CANONICAL",
  "APPROVED_STANDARD",
  "CAMPAIGN_SPECIFIC",
  "HISTORICAL",
  "OBSERVATION",
  "PROPOSED",
] as const;

export const AuthorityClassificationSchema = z.enum(AUTHORITY_CLASSIFICATIONS);
export type AuthorityClassification = z.infer<
  typeof AuthorityClassificationSchema
>;

export const APPROVAL_STATUSES = [
  "draft",
  "pending_review",
  "approved",
  "rejected",
  "archived",
] as const;

export const ApprovalStatusSchema = z.enum(APPROVAL_STATUSES);
export type ApprovalStatus = z.infer<typeof ApprovalStatusSchema>;

export const KnowledgeVersionEntrySchema = z.object({
  version: z.string().min(1),
  content: z.string().min(1),
  authority: AuthorityClassificationSchema,
  approvalStatus: ApprovalStatusSchema,
  changedAt: z.string().min(1),
  changedBy: z.string().min(1),
  changeNote: z.string().optional(),
});

export type KnowledgeVersionEntry = z.infer<typeof KnowledgeVersionEntrySchema>;

export const KnowledgeItemSchema = z.object({
  id: z.string().min(1),
  category: KnowledgeCategorySchema,
  title: z.string().min(1),
  content: z.string().min(1),
  source: z.string().min(1),
  authority: AuthorityClassificationSchema,
  approvalStatus: ApprovalStatusSchema,
  version: z.string().min(1),
  createdAt: z.string().min(1),
  lastReviewedAt: z.string().min(1),
  approvalOwner: z.string().optional(),
  reviewer: z.string().optional(),
  notes: z.string().optional(),
  campaignId: z.string().optional(),
  createdByAI: z.boolean().optional(),
  versionHistory: z.array(KnowledgeVersionEntrySchema).optional(),
});

export type KnowledgeItem = z.infer<typeof KnowledgeItemSchema>;

export const CreateKnowledgeItemSchema = z.object({
  title: z.string().trim().min(2, "Title is required."),
  content: z.string().trim().min(5, "Content is required."),
  category: KnowledgeCategorySchema,
  authority: AuthorityClassificationSchema.default("PROPOSED"),
  source: z.string().trim().min(2, "Source document or reference is required."),
  notes: z.string().trim().max(2000).optional().default(""),
  campaignId: z.string().trim().optional(),
  createdByAI: z.boolean().optional().default(false),
});

export const UpdateKnowledgeItemSchema = z.object({
  title: z.string().trim().min(2).optional(),
  content: z.string().trim().min(5).optional(),
  category: KnowledgeCategorySchema.optional(),
  source: z.string().trim().min(2).optional(),
  notes: z.string().trim().max(2000).optional(),
  changeNote: z.string().trim().max(500).optional().default("Updated content"),
  changedBy: z.string().trim().min(1).optional().default("Campaign Director"),
});

export const ApproveKnowledgeItemSchema = z.object({
  reviewer: z.string().trim().min(2, "Reviewer name is required."),
  decision: z.enum(["approved", "rejected", "pending_review"]),
  targetAuthority: AuthorityClassificationSchema.optional(),
  note: z.string().trim().max(500).optional(),
});

export function requiresHumanApprovalForPromotion(
  from: AuthorityClassification,
  to: AuthorityClassification
): boolean {
  const permanentRules: AuthorityClassification[] = [
    "CANONICAL",
    "APPROVED_STANDARD",
  ];
  if (permanentRules.includes(to) && !permanentRules.includes(from)) {
    return true;
  }
  return to === "CANONICAL";
}

export function canAutoPromoteToPermanentRule(): false {
  return false;
}

const AUTHORITY_PRIORITY: Record<AuthorityClassification, number> = {
  CANONICAL: 1,
  APPROVED_STANDARD: 2,
  CAMPAIGN_SPECIFIC: 3,
  HISTORICAL: 4,
  OBSERVATION: 5,
  PROPOSED: 6,
};

/**
 * AI Retrieval Filter:
 * - Prioritizes CANONICAL and APPROVED_STANDARD approved items.
 * - Includes CAMPAIGN_SPECIFIC items ONLY for the matching campaignId.
 * - Returns HISTORICAL and OBSERVATION items in a separate non-policy list.
 * - NEVER treats PROPOSED or unapproved items as official policy.
 */
export function retrieveKnowledgeForAI(
  items: KnowledgeItem[],
  options: { campaignId?: string } = {}
) {
  const approved = items.filter((item) => item.approvalStatus === "approved");

  const officialPolicy = approved
    .filter(
      (item) =>
        item.authority === "CANONICAL" ||
        item.authority === "APPROVED_STANDARD"
    )
    .sort(
      (a, b) =>
        AUTHORITY_PRIORITY[a.authority] - AUTHORITY_PRIORITY[b.authority]
    );

  const campaignSpecific = options.campaignId
    ? approved.filter(
        (item) =>
          item.authority === "CAMPAIGN_SPECIFIC" &&
          item.campaignId === options.campaignId
      )
    : [];

  const informationalContext = approved.filter(
    (item) =>
      item.authority === "HISTORICAL" || item.authority === "OBSERVATION"
  );

  return {
    officialPolicy,
    campaignSpecific,
    informationalContext,
  };
}
