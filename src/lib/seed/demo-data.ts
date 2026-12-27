import type { CampaignBlueprint } from "@/lib/domain/blueprint";
import type { KnowledgeItem } from "@/lib/domain/knowledge";

/**
 * Seed / demonstration data used to illustrate Phase 1 architecture.
 * Clearly labeled as DEMO DATA in the UI — never treated as verified CSDA facts.
 */
export const DEMO_KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  {
    id: "KB-001",
    category: "institutional_identity",
    title: "Institution Full Name & Acronym",
    content:
      "Cordillera School of Digital Arts (CSDA) is the official institutional name referenced across campaign materials.",
    source: "Master Project Instruction (Phase 1 Seed)",
    authority: "CANONICAL",
    approvalStatus: "approved",
    version: "1.0.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
    approvalOwner: "Campaign Director",
  },
  {
    id: "KB-002",
    category: "brand_identity",
    title: "3-Scroll Ad Studio Architecture",
    content:
      "Existing CSDA 3-Scroll Ad Studio visitor flow: Scroll 1 (Hook & Value Proposition), Scroll 2 (Curriculum & Visual Gallery), Scroll 3 (Schedule & Registration).",
    source: "Master Project Instruction — Section 10",
    authority: "APPROVED_STANDARD",
    approvalStatus: "approved",
    version: "1.0.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
    approvalOwner: "Campaign Director",
  },
  {
    id: "KB-003",
    category: "policies_compliance",
    title: "No Invented Institutional Claims",
    content:
      "Never invent certifications, schedules, tuition prices, instructor credentials, or graduate outcomes. Unverified details must remain flagged as UNVERIFIED_CLAIM.",
    source: "Master Project Instruction — Section 2",
    authority: "CANONICAL",
    approvalStatus: "approved",
    version: "1.0.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
    approvalOwner: "Campaign Director",
  },
  {
    id: "KB-004",
    category: "voice_and_tone",
    title: "Editorial Creative Strategy Voice (Proposal)",
    content:
      "Proposed tone recommendation: confident, craft-focused, clear, and approachable without hype or unsubstantiated promises.",
    source: "AI Architecture Seed Proposal",
    authority: "PROPOSED",
    approvalStatus: "pending_review",
    version: "0.1.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
  },
  {
    id: "KB-005",
    category: "audience_profiles",
    title: "Regional Creative Career Switchers (Observation)",
    content:
      "Placeholder observation awaiting real course document upload and historical enrollment validation.",
    source: "Phase 1 Demo Seed",
    authority: "OBSERVATION",
    approvalStatus: "draft",
    version: "0.1.0",
    createdAt: "2026-12-27",
    lastReviewedAt: "2026-12-27",
  },
];

export const DEMO_BLUEPRINT: CampaignBlueprint = {
  schemaType: "campaign_blueprint",
  schemaVersion: "1.0.0",
  campaignId: "CAMP-DEMO-001",
  courseTitle: "Demo Course Placeholder (Awaiting Syllabus Upload)",
  campaignStatus: "awaiting_approval",
  approval: {
    humanApproved: false,
    unresolvedConflictsCount: 1,
  },
  claims: [
    {
      id: "CLM-001",
      campaignId: "CAMP-DEMO-001",
      classification: "SOURCE_FACT",
      statement:
        "Example verified statement linked to an uploaded course syllabus page and section.",
      confidence: "high",
      references: [
        {
          documentId: "DOC-DEMO-01",
          documentName: "sample-syllabus-placeholder.pdf",
          pageNumber: 1,
          sectionRef: "Section 1.1 — Course Overview",
        },
      ],
      createdAt: "2026-12-27",
      reviewedByHuman: true,
    },
    {
      id: "CLM-002",
      campaignId: "CAMP-DEMO-001",
      classification: "INFERENCE",
      statement:
        "Inferred learner profile derived from module structure; requires Campaign Director review.",
      confidence: "medium",
      references: [
        {
          documentId: "DOC-DEMO-01",
          documentName: "sample-syllabus-placeholder.pdf",
          pageNumber: 3,
          sectionRef: "Section 2.4 — Weekly Modules",
        },
      ],
      createdAt: "2026-12-27",
      reviewedByHuman: false,
    },
    {
      id: "CLM-003",
      campaignId: "CAMP-DEMO-001",
      classification: "RECOMMENDATION",
      statement:
        "Lead Scroll 1 with hands-on studio portfolio outcomes backed by documented deliverables.",
      confidence: "medium",
      references: [],
      createdAt: "2026-12-27",
      reviewedByHuman: false,
    },
    {
      id: "CLM-004",
      campaignId: "CAMP-DEMO-001",
      classification: "UNVERIFIED_CLAIM",
      statement:
        "Batch schedule date not yet confirmed against official registrar document.",
      confidence: "low",
      references: [],
      createdAt: "2026-12-27",
      reviewedByHuman: false,
    },
  ],
  conflicts: [
    {
      id: "CONF-001",
      campaignId: "CAMP-DEMO-001",
      topic: "Course Duration",
      description:
        "Demo conflict illustrating how contradicting source documents are surfaced instead of silently resolved.",
      claimA: {
        statement: "Listed as an 8-week intensive program.",
        reference: {
          documentId: "DOC-DEMO-01",
          documentName: "sample-syllabus-placeholder.pdf",
          pageNumber: 1,
          sectionRef: "Header Summary",
        },
      },
      claimB: {
        statement: "Listed as a 10-week studio track.",
        reference: {
          documentId: "DOC-DEMO-02",
          documentName: "sample-brochure-placeholder.pdf",
          pageNumber: 2,
          sectionRef: "Program Schedule",
        },
      },
      status: "unresolved",
      detectedAt: "2026-12-27",
    },
  ],
  strategy: {
    targetAudience: "Pending real course document ingestion.",
    positioningStatement: "Pending Campaign Director review.",
    coreValueProposition: "Pending verified SOURCE_FACT synthesis.",
    keyMessages: [
      "Placeholder message 1 — grounded in verified syllabus facts.",
      "Placeholder message 2 — aligned with CSDA voice and tone.",
    ],
    creativeDirection: "Editorial studio showcase.",
    seoKeywords: ["cordillera digital arts", "csda course"],
  },
  threeScrollStrategy: {
    scroll1HookAndValue: {
      headline: "Scroll 1: Hook & Value Proposition (Draft)",
      subheadline: "Awaiting verified course documents and Director approval.",
      primaryCta: "Explore Curriculum",
    },
    scroll2CurriculumAndGallery: {
      sectionTitle: "Scroll 2: Curriculum & Visual Gallery (Draft)",
      modules: [
        {
          title: "Module 1 — Foundations",
          summary: "Placeholder summary awaiting syllabus extraction.",
        },
        {
          title: "Module 2 — Studio Production",
          summary: "Placeholder summary awaiting syllabus extraction.",
        },
      ],
      visualGalleryNotes: [
        "Student work showcase slot 1",
        "Studio process frame slot 2",
      ],
    },
    scroll3ScheduleAndRegistration: {
      sectionTitle: "Scroll 3: Schedule & Registration (Draft)",
      scheduleSummary:
        "UNVERIFIED: Confirm official dates and registration links before handoff.",
      registrationCta: "Register Interest",
      scheduleVerified: false,
    },
  },
  updatedAt: "2026-12-27",
};
