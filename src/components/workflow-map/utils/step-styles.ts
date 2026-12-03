import type { WorkflowStep } from "../../../../lib/content/schemas";
import type { StepStyle } from "../types";

export function getStepStyle(step: WorkflowStep): StepStyle {
  if (step.owner === "human") {
    return {
      label: "Human",
      className:
        "border-blue-300 bg-blue-50 text-blue-950 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-100",
      dotClassName: "bg-blue-500",
    };
  }

  if (step.owner === "agent") {
    return {
      label: "Agent",
      className:
        "border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100",
      dotClassName: "bg-emerald-500",
    };
  }

  return {
    label: "System",
    className:
      "border-slate-300 bg-slate-50 text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100",
    dotClassName: "bg-slate-500",
  };
}

export function isDecisionStep(step: WorkflowStep): boolean {
  return (
    step.owner === "system" &&
    /decision|choose|select|approve|sufficient|within target/i.test(
      `${step.title} ${step.description}`
    )
  );
}
