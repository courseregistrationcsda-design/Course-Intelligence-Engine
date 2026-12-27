export const WORKFLOW_STATES = [
  "DRAFT",
  "READY",
  "AWAITING_APPROVAL",
  "APPROVED",
  "IN_PROGRESS",
  "BLOCKED",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
  "ARCHIVED",
] as const;

export type WorkflowState = (typeof WORKFLOW_STATES)[number];

export const APPROVAL_DECISIONS = [
  "APPROVE",
  "REQUEST_REVISION",
  "REJECT",
  "DEFER",
] as const;

export type ApprovalDecision = (typeof APPROVAL_DECISIONS)[number];

export type AutomationLevel =
  | "LEVEL_1_INFORMATIONAL"
  | "LEVEL_2_PREPARATORY"
  | "LEVEL_3_INTERNAL_OPERATIONAL"
  | "LEVEL_4_EXTERNAL_OR_HIGH_IMPACT";

export interface WorkflowTemplate {
  id: string;
  name: string;
  version: string;
  category:
    | "course_development"
    | "campaign_production"
    | "industry_partnership"
    | "creative_production"
    | "institutional_initiative";
  stages: string[];
}

export const INSTITUTIONAL_WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: "tpl-course-dev",
    name: "Course Development Workflow",
    version: "1.0.0",
    category: "course_development",
    stages: [
      "Course proposal",
      "Institutional review",
      "Training regulation and competency verification",
      "Course structure development",
      "Learning materials development",
      "Assessment preparation",
      "Quality review",
      "Approval",
      "Publication or implementation readiness",
    ],
  },
  {
    id: "tpl-campaign-prod",
    name: "Campaign Production Workflow",
    version: "1.0.0",
    category: "campaign_production",
    stages: [
      "Campaign request",
      "Course document intake",
      "Course intelligence",
      "Marketing strategy",
      "Creative direction",
      "Campaign approval",
      "Three-scroll production",
      "Quality assurance",
      "Release approval",
      "Campaign monitoring",
      "Campaign evaluation",
    ],
  },
  {
    id: "tpl-industry-partnership",
    name: "Industry Partnership Workflow",
    version: "1.0.0",
    category: "industry_partnership",
    stages: [
      "Partnership opportunity identification",
      "Background research",
      "Institutional relevance assessment",
      "Initial contact preparation",
      "Meeting and discussion",
      "Proposal development",
      "Internal review",
      "Negotiation and agreement",
      "Approval and documentation",
      "Implementation",
      "Evaluation and renewal",
    ],
  },
  {
    id: "tpl-creative-prod",
    name: "Creative Production Workflow",
    version: "1.0.0",
    category: "creative_production",
    stages: [
      "Project brief",
      "Scope definition",
      "Team assignment",
      "Research and concept development",
      "Creative review",
      "Production",
      "Revision",
      "Quality assurance",
      "Final approval",
      "Delivery and archiving",
    ],
  },
  {
    id: "tpl-institutional-init",
    name: "Institutional Initiative Workflow",
    version: "1.0.0",
    category: "institutional_initiative",
    stages: [
      "Initiative proposal",
      "Strategic alignment",
      "Opportunity assessment",
      "Resource assessment",
      "Leadership review",
      "Approval",
      "Implementation",
      "Monitoring",
      "Evaluation",
      "Closure",
    ],
  },
];

export interface AutomationExecutionRequest {
  idempotencyKey: string;
  level: AutomationLevel;
  actionName: string;
  humanAuthorized: boolean;
}

export function evaluateAutomationExecution(
  req: AutomationExecutionRequest,
  executedKeys: Set<string>
): { allowed: boolean; reason: string } {
  if (executedKeys.has(req.idempotencyKey)) {
    return {
      allowed: false,
      reason: `Duplicate trigger blocked (idempotencyKey: ${req.idempotencyKey}).`,
    };
  }

  if (req.level === "LEVEL_4_EXTERNAL_OR_HIGH_IMPACT" && !req.humanAuthorized) {
    return {
      allowed: false,
      reason:
        "LEVEL_4_EXTERNAL_OR_HIGH_IMPACT actions require explicit human authorization immediately before execution.",
    };
  }

  executedKeys.add(req.idempotencyKey);
  return { allowed: true, reason: "Execution permitted." };
}

export interface AuditEntry {
  actor: string;
  action: string;
  affectedRecordId: string;
  previousState: string;
  newState: string;
  timestamp: string;
}

export function createAuditEntry(
  actor: string,
  action: string,
  affectedRecordId: string,
  previousState: string,
  newState: string
): AuditEntry {
  return {
    actor,
    action,
    affectedRecordId,
    previousState,
    newState,
    timestamp: new Date().toISOString(),
  };
}
