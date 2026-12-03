import type { WorkflowRelationship } from "../../../../lib/content/schemas";
import type { RelationshipStyle, WorkflowMapCopy } from "../types";

export function getRelationshipStyle(
  relationship: WorkflowRelationship,
  copy: WorkflowMapCopy
): RelationshipStyle {
  switch (relationship.type) {
    case "dependency":
      return {
        label: copy.dependency,
        className:
          "border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300",
      };

    case "handoff":
      return {
        label: copy.handoff,
        className:
          "border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200",
      };

    case "decision":
      return {
        label: copy.decisionRelationship,
        className:
          "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200",
      };

    case "return":
      return {
        label: copy.return,
        className:
          "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200",
      };

    case "timer":
      return {
        label: copy.timer,
        className:
          "border-violet-300 bg-violet-50 text-violet-800 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200",
      };

    case "external":
      return {
        label: copy.external,
        className:
          "border-purple-300 bg-purple-50 text-purple-800 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-200",
      };

    default:
      return {
        label: relationship.type,
        className:
          "border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300",
      };
  }
}
