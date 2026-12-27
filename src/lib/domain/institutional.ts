import { z } from "zod";

export const INSTITUTIONAL_DOMAINS = [
  "institutional_identity",
  "brand_intelligence",
  "educational_philosophy",
  "academic_program_intelligence",
  "industry_technology_intelligence",
  "community_ecosystem_intelligence",
  "institutional_marketing_intelligence",
] as const;

export const InstitutionalDomainSchema = z.enum(INSTITUTIONAL_DOMAINS);
export type InstitutionalDomain = z.infer<typeof InstitutionalDomainSchema>;

export const INSTITUTIONAL_DOMAIN_LABELS: Record<InstitutionalDomain, string> = {
  institutional_identity: "A. Institutional Identity",
  brand_intelligence: "B. Brand Intelligence",
  educational_philosophy: "C. Educational Philosophy",
  academic_program_intelligence: "D. Academic & Program Intelligence",
  industry_technology_intelligence: "E. Industry & Technology Intelligence",
  community_ecosystem_intelligence: "F. Community & Ecosystem Intelligence",
  institutional_marketing_intelligence: "G. Institutional Marketing Intelligence",
};

export const INSTITUTIONAL_AUTHORITIES = [
  "CANONICAL",
  "APPROVED_STANDARD",
  "VERIFIED_FACT",
  "PROPOSED",
  "HISTORICAL",
  "OBSERVATION",
  "UNVERIFIED",
] as const;

export const InstitutionalAuthoritySchema = z.enum(INSTITUTIONAL_AUTHORITIES);
export type InstitutionalAuthority = z.infer<typeof InstitutionalAuthoritySchema>;

export const INSTITUTIONAL_CAMPAIGN_TYPES = [
  "institutional_awareness",
  "program_campaign",
  "course_campaign",
  "microcredential_campaign",
  "industry_partnership",
  "community_creative_economy",
] as const;

export const InstitutionalKnowledgeRecordSchema = z.object({
  id: z.string().min(1),
  domain: InstitutionalDomainSchema,
  topicKey: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
  source: z.string().min(1),
  sourceReference: z.string().optional(),
  authority: InstitutionalAuthoritySchema,
  approvalStatus: z.enum(["draft", "pending_review", "approved", "rejected", "superseded"]),
  effectiveDate: z.string().optional(),
  version: z.string().min(1),
  lastReviewedAt: z.string().min(1),
  responsibleReviewer: z.string().optional(),
  supersededById: z.string().optional(),
});

export type InstitutionalKnowledgeRecord = z.infer<
  typeof InstitutionalKnowledgeRecordSchema
>;

export interface InstitutionalConflict {
  topicKey: string;
  domain: InstitutionalDomain;
  records: InstitutionalKnowledgeRecord[];
  reason: string;
}

/**
 * Flags conflicting institutional records sharing the same domain + topicKey
 * with different content instead of silently picking one.
 */
export function detectInstitutionalConflicts(
  records: InstitutionalKnowledgeRecord[]
): InstitutionalConflict[] {
  const active = records.filter((r) => r.approvalStatus !== "superseded");
  const groups = new Map<string, InstitutionalKnowledgeRecord[]>();

  for (const r of active) {
    const key = `${r.domain}::${r.topicKey.toLowerCase()}`;
    const existing = groups.get(key) ?? [];
    existing.push(r);
    groups.set(key, existing);
  }

  const conflicts: InstitutionalConflict[] = [];
  for (const group of groups.values()) {
    const uniqueContents = new Set(group.map((g) => g.content.trim().toLowerCase()));
    if (uniqueContents.size > 1) {
      conflicts.push({
        topicKey: group[0].topicKey,
        domain: group[0].domain,
        records: group,
        reason: `Multiple active records conflict on "${group[0].topicKey}". Human resolution required.`,
      });
    }
  }
  return conflicts;
}

/**
 * Retrieves only approved institutional policy records (CANONICAL,
 * APPROVED_STANDARD, VERIFIED_FACT). Never returns PROPOSED or UNVERIFIED
 * items as approved institutional policy.
 */
export function retrieveApprovedInstitutionalContext(
  records: InstitutionalKnowledgeRecord[],
  relevantDomains?: InstitutionalDomain[]
): InstitutionalKnowledgeRecord[] {
  const policyAuthorities: InstitutionalAuthority[] = [
    "CANONICAL",
    "APPROVED_STANDARD",
    "VERIFIED_FACT",
  ];

  return records.filter((r) => {
    if (r.approvalStatus !== "approved") return false;
    if (!policyAuthorities.includes(r.authority)) return false;
    if (relevantDomains && !relevantDomains.includes(r.domain)) return false;
    return true;
  });
}

export type DomainCompletenessStatus =
  | "complete"
  | "partially_documented"
  | "awaiting_verification"
  | "missing";

export function computeDomainCompleteness(
  records: InstitutionalKnowledgeRecord[]
): Record<InstitutionalDomain, { status: DomainCompletenessStatus; total: number; approved: number }> {
  const result = {} as Record<
    InstitutionalDomain,
    { status: DomainCompletenessStatus; total: number; approved: number }
  >;

  for (const domain of INSTITUTIONAL_DOMAINS) {
    const inDomain = records.filter((r) => r.domain === domain);
    const approved = inDomain.filter((r) => r.approvalStatus === "approved").length;
    const total = inDomain.length;

    let status: DomainCompletenessStatus = "missing";
    if (total === 0) status = "missing";
    else if (approved === 0) status = "awaiting_verification";
    else if (approved < total) status = "partially_documented";
    else status = "complete";

    result[domain] = { status, total, approved };
  }

  return result;
}
