import type {
  WorkflowContent,
  WorkflowRelationship,
  WorkflowStep,
} from "../../../../lib/content/schemas";
import type { WorkflowView } from "../../../lib/workflow-views";

export function getWorkflowViewData(
  workflow: WorkflowContent,
  view: WorkflowView,
) {
  const stepIdSet = new Set(view.stepIds);

  const steps: WorkflowStep[] = workflow.steps
    .filter((step) => stepIdSet.has(step.id))
    .sort((a, b) => a.sequence - b.sequence);

  const relationships: WorkflowRelationship[] = (
    workflow.relationships ?? []
  ).filter(
    (relationship) =>
      stepIdSet.has(relationship.from) &&
      stepIdSet.has(relationship.to),
  );

  return {
    workflow,
    view,
    steps,
    relationships,
  };
}
