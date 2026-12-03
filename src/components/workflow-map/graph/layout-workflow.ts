import type { WorkflowStep } from "../../../../lib/content/schemas";
import type { WorkflowGraph, BranchLayout } from "../types";
import { findBranches } from "./find-branches";
import { findPath } from "./find-path";

function getExistingSteps(graph: WorkflowGraph, ids: string[]): WorkflowStep[] {
  return ids
    .map((id) => graph.stepById.get(id))
    .filter((step): step is WorkflowStep => step !== undefined);
}

export function layoutWorkflow(graph: WorkflowGraph): BranchLayout | null {
  const branch = findBranches(graph);

  if (!branch) return null;

  const excluded = new Set([branch.joinStep.id]);

  const lanes = branch.targetIds.map((targetId, index) => {
    const path = findPath(graph, targetId, branch.joinStep.id, excluded);

    const stepIds = (path ?? [targetId]).filter(
      (id) => id !== branch.joinStep.id
    );

    return {
      id: `branch-${index + 1}`,
      label: `Path ${index + 1}`,
      steps: getExistingSteps(graph, stepIds),
    };
  });

  const beforeSplit = graph.steps.filter(
    (step) => step.sequence < branch.splitStep.sequence
  );

  const afterJoin = graph.steps.filter(
    (step) => step.sequence > branch.joinStep.sequence
  );

  return {
    splitStep: branch.splitStep,
    joinStep: branch.joinStep,
    lanes,
    beforeSplit,
    afterJoin,
  };
}
