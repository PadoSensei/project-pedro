import type { WorkflowStep } from "../../../../lib/content/schemas";
import type { WorkflowMapCopy } from "../types";
import { WorkflowStepNode } from "../nodes/workflow-step-node";
import { WorkflowConnector } from "../nodes/workflow-connector";

type BranchLaneProps = {
  label: string;
  steps: WorkflowStep[];
  copy: WorkflowMapCopy;
  selectedStepId: string;
  onSelectStep: (stepId: string) => void;
};

export function BranchLane({
  label,
  steps,
  copy,
  selectedStepId,
  onSelectStep,
}: BranchLaneProps) {
  return (
    <div className="min-w-0 rounded-xl border border-dashed border-border p-3">
      <h3 className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </h3>

      <div className="space-y-2">
        {steps.map((step, index) => (
          <div key={step.id}>
            {index > 0 && <WorkflowConnector />}
            <WorkflowStepNode
              step={step}
              copy={copy}
              selected={selectedStepId === step.id}
              onSelect={onSelectStep}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
