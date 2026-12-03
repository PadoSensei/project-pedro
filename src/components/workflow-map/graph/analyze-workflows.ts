import type {
  WorkflowRelationship,
  WorkflowStep,
} from "../../../../lib/content/schemas";
import type { WorkflowGraph } from "../types";

export function analyzeWorkflow(
  steps: WorkflowStep[],
  relationships: WorkflowRelationship[]
): WorkflowGraph {
  const sortedSteps = [...steps].sort((a, b) => a.sequence - b.sequence);

  const stepById = new Map(sortedSteps.map((step) => [step.id, step]));

  const outgoing = new Map<string, WorkflowRelationship[]>();
  const incoming = new Map<string, WorkflowRelationship[]>();

  for (const step of sortedSteps) {
    outgoing.set(step.id, []);
    incoming.set(step.id, []);
  }

  const validRelationships = relationships.filter((relationship) => {
    return (
      stepById.has(relationship.from) ||
      stepById.has(relationship.to) ||
      relationship.type === "external"
    );
  });

  for (const relationship of validRelationships) {
    if (outgoing.has(relationship.from)) {
      outgoing.get(relationship.from)!.push(relationship);
    }

    if (incoming.has(relationship.to)) {
      incoming.get(relationship.to)!.push(relationship);
    }
  }

  return {
    steps: sortedSteps,
    relationships: validRelationships,
    stepById,
    outgoing,
    incoming,
    externalRelationships: validRelationships.filter(
      (relationship) =>
        relationship.type === "external" &&
        (!stepById.has(relationship.from) || !stepById.has(relationship.to))
    ),
  };
}
