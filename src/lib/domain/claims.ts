import { z } from "zod";

export const CLAIM_CLASSIFICATIONS = [
  "SOURCE_FACT",
  "INFERENCE",
  "RECOMMENDATION",
  "UNVERIFIED_CLAIM",
] as const;

export const ClaimClassificationSchema = z.enum(CLAIM_CLASSIFICATIONS);
export type ClaimClassification = z.infer<typeof ClaimClassificationSchema>;

export const CLAIM_CLASSIFICATION_LABELS: Record<ClaimClassification, string> =
  {
    SOURCE_FACT: "Source Fact",
    INFERENCE: "Inference",
    RECOMMENDATION: "Recommendation",
    UNVERIFIED_CLAIM: "Unverified Claim",
  };

export const DocumentReferenceSchema = z.object({
  documentId: z.string().min(1),
  documentName: z.string().min(1),
  pageNumber: z.number().int().positive().optional(),
  sectionRef: z.string().min(1).optional(),
  excerpt: z.string().optional(),
});

export type DocumentReference = z.infer<typeof DocumentReferenceSchema>;

export const SourceClaimSchema = z.object({
  id: z.string().min(1),
  campaignId: z.string().min(1),
  classification: ClaimClassificationSchema,
  statement: z.string().min(1),
  confidence: z.enum(["high", "medium", "low"]).optional(),
  references: z.array(DocumentReferenceSchema),
  createdAt: z.string().min(1),
  reviewedByHuman: z.boolean().default(false),
});

export type SourceClaim = z.infer<typeof SourceClaimSchema>;

export const DocumentConflictSchema = z.object({
  id: z.string().min(1),
  campaignId: z.string().min(1),
  topic: z.string().min(1),
  description: z.string().min(1),
  claimA: z.object({
    statement: z.string().min(1),
    reference: DocumentReferenceSchema,
  }),
  claimB: z.object({
    statement: z.string().min(1),
    reference: DocumentReferenceSchema,
  }),
  status: z.enum(["unresolved", "resolved_by_human"]),
  resolutionNote: z.string().optional(),
  detectedAt: z.string().min(1),
});

export type DocumentConflict = z.infer<typeof DocumentConflictSchema>;
