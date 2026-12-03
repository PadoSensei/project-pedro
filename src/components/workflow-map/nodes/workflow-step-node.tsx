import type { WorkflowStep } from "../../../../lib/content/schemas";
import type { WorkflowMapCopy } from "../types";
import { getStepStyle, isDecisionStep } from "../utils/step-styles";

type WorkflowStepNodeProps = {
  step: WorkflowStep;
  copy: WorkflowMapCopy;
  selected: boolean;
  onSelect: (stepId: string) => void;
};

export function WorkflowStepNode({
  step,
  copy,
  selected,
  onSelect,
}: WorkflowStepNodeProps) {
  const style = getStepStyle(step);
  const decision = isDecisionStep(step);

  return (
    <button
      type="button"
      onClick={() => onSelect(step.id)}
      aria-pressed={selected}
      className={[
        "w-full rounded-xl border p-4 text-left transition",
        "hover:border-primary/50 hover:shadow-sm",
        style.className,
        selected
          ? "ring-2 ring-primary ring-offset-2 dark:ring-offset-background"
          : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${style.dotClassName}`}
          />
          <span className="text-xs font-semibold uppercase tracking-wide opacity-75">
            {copy.sequence} {step.sequence}
          </span>
        </div>

        {decision && (
          <span className="shrink-0 rounded-full border border-amber-400/60 bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-200">
            {copy.decision}
          </span>
        )}
      </div>

      <h3 className="mt-2 text-sm font-semibold">{step.title}</h3>

      <p className="mt-1 line-clamp-2 text-sm opacity-80">{step.description}</p>

      {step.requiresApproval && (
        <span className="mt-3 inline-flex rounded-full border border-amber-400/60 px-2 py-1 text-xs">
          {copy.requiresApproval}
        </span>
      )}
    </button>
  );
}
