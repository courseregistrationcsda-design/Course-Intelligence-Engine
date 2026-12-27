export type ModuleGroup =
  | "Overview"
  | "Strategy Pipeline"
  | "Governance & Output"
  | "System";

export interface AppModule {
  id: string;
  number: number;
  name: string;
  shortName: string;
  href: string;
  group: ModuleGroup;
  description: string;
  phaseStatus: "foundation" | "planned";
  directorGuidance: string;
}

export const APP_MODULES: AppModule[] = [
  {
    id: "dashboard",
    number: 1,
    name: "Dashboard",
    shortName: "Dashboard",
    href: "/",
    group: "Overview",
    description:
      "Executive Campaign Director overview with active intelligence mode, pipeline progress, source integrity health, and governance checkpoints.",
    phaseStatus: "foundation",
    directorGuidance:
      "Review unresolved conflicts, pending approvals, and active campaign readiness before authorizing Studio handoff.",
  },
  {
    id: "campaign-workspace",
    number: 2,
    name: "Campaign Workspace",
    shortName: "Workspace",
    href: "/campaigns",
    group: "Strategy Pipeline",
    description:
      "Create, organize, and manage course marketing campaigns from initial document ingestion through final archive.",
    phaseStatus: "foundation",
    directorGuidance:
      "Each campaign maintains its own isolated strategy, source claims, and approval history.",
  },
  {
    id: "course-document-intelligence",
    number: 3,
    name: "Course Document Intelligence",
    shortName: "Documents",
    href: "/documents",
    group: "Strategy Pipeline",
    description:
      "Upload course syllabi, brochures, and PDFs. Extract structured facts with page and section references and surface contradictions.",
    phaseStatus: "foundation",
    directorGuidance:
      "Verify conflicting document statements manually—the Engine reports conflicts and never silently picks one.",
  },
  {
    id: "course-interpretation",
    number: 4,
    name: "Course Interpretation",
    shortName: "Interpretation",
    href: "/interpretation",
    group: "Strategy Pipeline",
    description:
      "Synthesize documented facts into educational product structure, learning outcomes, and clearly labeled inferences.",
    phaseStatus: "foundation",
    directorGuidance:
      "Check that every claim clearly distinguishes SOURCE_FACT from INFERENCE or RECOMMENDATION.",
  },
  {
    id: "audience-market-strategy",
    number: 5,
    name: "Audience and Market Strategy",
    shortName: "Audience & Market",
    href: "/audience",
    group: "Strategy Pipeline",
    description:
      "Identify prospective learner segments, motivations, objections, and regional market potential in the Cordillera and beyond.",
    phaseStatus: "foundation",
    directorGuidance:
      "Market recommendations remain CAMPAIGN_SPECIFIC until approved for the CSDA Knowledge Base.",
  },
  {
    id: "positioning-messaging",
    number: 6,
    name: "Positioning and Messaging",
    shortName: "Positioning",
    href: "/positioning",
    group: "Strategy Pipeline",
    description:
      "Craft differentiated course positioning, core value propositions, messaging pillars, and objection-handling copy.",
    phaseStatus: "foundation",
    directorGuidance:
      "All messaging must respect approved institutional voice, tone, and compliance guardrails.",
  },
  {
    id: "creative-direction",
    number: 7,
    name: "Creative Direction",
    shortName: "Creative Dir.",
    href: "/creative-direction",
    group: "Strategy Pipeline",
    description:
      "Define visual mood, art direction, photography/gallery briefs, and typographic cues aligned with CSDA brand principles.",
    phaseStatus: "foundation",
    directorGuidance:
      "Ensure visual briefs translate cleanly into the existing 3-Scroll Ad Studio gallery slots.",
  },
  {
    id: "funnel-seo-strategy",
    number: 8,
    name: "Funnel and SEO Strategy",
    shortName: "Funnel & SEO",
    href: "/funnel-seo",
    group: "Strategy Pipeline",
    description:
      "Map awareness-to-registration funnel stages, search keywords, meta copy, and conversion tracking cues.",
    phaseStatus: "foundation",
    directorGuidance:
      "Never publish unverified schedules, prices, or certification claims in SEO metadata.",
  },
  {
    id: "three-scroll-strategy",
    number: 9,
    name: "Three-Scroll Campaign Strategy",
    shortName: "3-Scroll Strategy",
    href: "/three-scroll",
    group: "Strategy Pipeline",
    description:
      "Structure the narrative arc across Scroll 1 (Hook & Value), Scroll 2 (Curriculum & Gallery), and Scroll 3 (Schedule & Registration).",
    phaseStatus: "foundation",
    directorGuidance:
      "Keep strategy aligned with the established CSDA 3-Scroll Ad Studio visitor architecture.",
  },
  {
    id: "campaign-blueprint",
    number: 10,
    name: "Campaign Blueprint",
    shortName: "Blueprint",
    href: "/blueprint",
    group: "Strategy Pipeline",
    description:
      "Inspect and version campaign_blueprint.json — the authoritative strategic source of truth for the campaign.",
    phaseStatus: "foundation",
    directorGuidance:
      "campaign_blueprint.json is separate from Studio content.json and captures complete strategic provenance.",
  },
  {
    id: "approval-center",
    number: 11,
    name: "Approval Center",
    shortName: "Approvals",
    href: "/approvals",
    group: "Governance & Output",
    description:
      "Strategic human-in-the-loop checkpoints for approving campaign readiness, resolving conflicts, and reviewing proposed knowledge items.",
    phaseStatus: "foundation",
    directorGuidance:
      "Human approval is mandatory before any campaign becomes production-ready or updates permanent CSDA knowledge.",
  },
  {
    id: "studio-handoff",
    number: 12,
    name: "Studio Handoff",
    shortName: "Studio Handoff",
    href: "/studio-handoff",
    group: "Governance & Output",
    description:
      "Convert approved campaign_blueprint.json into content.json using the dedicated adapter for the existing CSDA 3-Scroll Ad Studio.",
    phaseStatus: "foundation",
    directorGuidance:
      "The Ad Studio remains a separate application. Export only verified, Director-approved packages.",
  },
  {
    id: "knowledge-base",
    number: 13,
    name: "CSDA Knowledge Base",
    shortName: "Knowledge Base",
    href: "/knowledge-base",
    group: "System",
    description:
      "Persistent institutional memory with authority classifications (CANONICAL through PROPOSED), versions, sources, and approval owners.",
    phaseStatus: "foundation",
    directorGuidance:
      "Proposed items and campaign-specific observations never auto-promote into permanent institutional rules.",
  },
  {
    id: "campaign-archive",
    number: 14,
    name: "Campaign Archive",
    shortName: "Archive",
    href: "/archive",
    group: "System",
    description:
      "Historical repository of completed campaigns, approved blueprints, handoff packages, and post-campaign lessons.",
    phaseStatus: "foundation",
    directorGuidance:
      "Archive records retain historical authority and cannot silently overwrite active institutional standards.",
  },
  {
    id: "settings-integrations",
    number: 15,
    name: "Settings and Integrations",
    shortName: "Settings",
    href: "/settings",
    group: "System",
    description:
      "Configure server-side AI provider adapters, Supabase connection status, and Ad Studio schema compatibility.",
    phaseStatus: "foundation",
    directorGuidance:
      "Secrets and service-role keys are managed solely via server-side environment variables.",
  },
];

export const MODULE_GROUPS: ModuleGroup[] = [
  "Overview",
  "Strategy Pipeline",
  "Governance & Output",
  "System",
];
