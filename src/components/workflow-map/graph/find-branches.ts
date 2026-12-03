import type { WorkflowRelationship } from "../../../../lib/content/schemas";
import type { WorkflowGraph } from "../types";

function getDecisionTargets(relationships: WorkflowRelationship[]): string[] {
  return [
    ...new Set(
      relationships
        .filter((relationship) => relationship.type === "decision")
        .map((relationship) => relationship.to)
    ),
  ];
}

function reachableFrom(graph: WorkflowGraph, startId: string): Set<string> {
  const visited = new Set<string>();
  const queue = [startId];

  while (queue.length > 0) {
    const currentId = queue.shift()!;

    if (visited.has(currentId)) continue;
    visited.add(currentId);

    for (const relationship of graph.outgoing.get(currentId) ?? []) {
      if (relationship.type === "external") continue;
      if (!graph.stepById.has(relationship.to)) continue;

      if (!visited.has(relationship.to)) {
        queue.push(relationship.to);
      }
    }
  }

  return visited;
}

export function findBranches(graph: WorkflowGraph) {
  const candidates = graph.steps
    .map((step) => ({
      step,
      targets: getDecisionTargets(graph.outgoing.get(step.id) ?? []),
    }))
    .filter((candidate) => candidate.targets.length >= 2);

  for (const candidate of candidates) {
    const reachableSets = candidate.targets.map((target) =>
      reachableFrom(graph, target)
    );

    const commonIds = [...reachableSets[0]].filter((id) =>
      reachableSets.every((set) => set.has(id))
    );

    const joinId = commonIds
      .filter((id) => id !== candidate.step.id)
      .sort((a, b) => {
        const aSequence = graph.stepById.get(a)?.sequence ?? Infinity;
        const bSequence = graph.stepById.get(b)?.sequence ?? Infinity;
        return aSequence - bSequence;
      })[0];

    if (!joinId) continue;

    return {
      splitStep: candidate.step,
      targetIds: candidate.targets,
      joinStep: graph.stepById.get(joinId)!,
    };
  }

  return null;
}
