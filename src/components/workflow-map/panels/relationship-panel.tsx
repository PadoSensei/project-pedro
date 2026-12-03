import type {
  WorkflowRelationship,
  WorkflowStep,
} from "../../../../lib/content/schemas";
import type { WorkflowMapCopy } from "../types";
import { getRelationshipStyle } from "../utils/relationship-styles";

type RelationshipPanelProps = {
  relationships: WorkflowRelationship[];
  steps: WorkflowStep[];
  copy: WorkflowMapCopy;
};

export function RelationshipPanel({
  relationships,
  steps,
  copy,
}: RelationshipPanelProps) {
  if (relationships.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">{copy.noRelationships}</p>
    );
  }

  const stepById = new Map(steps.map((step) => [step.id, step]));

  function endpointLabel(id: string) {
    return stepById.get(id)?.title ?? copy.externalEndpoint;
  }

  return (
    <div className="space-y-2">
      {relationships.map((relationship) => {
        const style = getRelationshipStyle(relationship, copy);

        return (
          <div
            key={relationship.id}
            className="rounded-lg border border-border p-3"
          >
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium">
                {endpointLabel(relationship.from)}
              </span>

              <span aria-hidden="true" className="text-muted-foreground">
                →
              </span>

              <span className="font-medium">
                {endpointLabel(relationship.to)}
              </span>

              <span
                className={`rounded-full border px-2 py-0.5 text-xs ${style.className}`}
              >
                {style.label}
              </span>
            </div>

            {relationship.label && (
              <p className="mt-2 text-sm text-muted-foreground">
                {relationship.label}
              </p>
            )}

            {relationship.condition && (
              <p className="mt-1 text-xs text-muted-foreground">
                {relationship.condition}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
