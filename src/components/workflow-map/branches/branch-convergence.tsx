import type { WorkflowStep } from "../../../../lib/content/schemas";
import type { WorkflowMapCopy } from "../types";
import { WorkflowStepNode } from "../nodes/workflow-step-node";

type BranchConvergenceProps = {
  step: WorkflowStep;
  copy: WorkflowMapCopy;
  selected: boolean;
  onSelectStep: (stepId: string) => void;
};

export function BranchConvergence({
  step,
  copy,
  selected,
  onSelectStep,
}: BranchConvergenceProps) {
  return (
    <section className="space-y-2">
      <p className="text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {copy.converges}
      </p>

      <WorkflowStepNode
        step={step}
        copy={copy}
        selected={selected}
        onSelect={onSelectStep}
      />
    </section>
  );
}
