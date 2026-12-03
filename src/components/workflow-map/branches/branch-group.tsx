import type { WorkflowMapCopy, BranchLane as BranchLaneType } from "../types";
import { BranchLane } from "./branch-lane";

type BranchGroupProps = {
  lanes: BranchLaneType[];
  copy: WorkflowMapCopy;
  selectedStepId: string;
  onSelectStep: (stepId: string) => void;
};

export function BranchGroup({
  lanes,
  copy,
  selectedStepId,
  onSelectStep,
}: BranchGroupProps) {
  if (lanes.length === 0) return null;

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold">{copy.parallel}</h3>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {lanes.map((lane) => (
          <BranchLane
            key={lane.id}
            label={lane.label}
            steps={lane.steps}
            copy={copy}
            selectedStepId={selectedStepId}
            onSelectStep={onSelectStep}
          />
        ))}
      </div>
    </section>
  );
}
