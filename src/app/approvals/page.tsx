import { ModuleFoundationPlaceholder } from "@/components/ModuleFoundationPlaceholder";

export default function ApprovalsPage() {
  return (
    <ModuleFoundationPlaceholder
      moduleId="approval-center"
      highlights={[
        "Review and resolve conflicting source document claims.",
        "Approve or request changes on campaign_blueprint.json versions.",
        "Approve promotion of PROPOSED items into permanent CSDA Knowledge Base rules.",
      ]}
    />
  );
}
