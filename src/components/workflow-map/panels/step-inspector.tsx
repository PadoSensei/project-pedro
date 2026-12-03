import Link from "next/link";

import type {
  AgentContent,
  Locale,
  WorkflowStep,
} from "../../../../lib/content/schemas";
import type { WorkflowMapCopy } from "../types";

type StepInspectorProps = {
  lang: Locale;
  step: WorkflowStep | undefined;
  agents: AgentContent[];
  copy: WorkflowMapCopy;
};

function DetailList({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;

  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {items.map((item, index) => (
          <li key={`${index}-${item}`}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function StepInspector({
  lang,
  step,
  agents,
  copy,
}: StepInspectorProps) {
  if (!step) return null;

  const assignedAgents = agents.filter((agent) =>
    step.agentIds?.includes(agent.id)
  );

  return (
    <aside className="rounded-xl border border-border p-4">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {copy.selectedStep}
        </p>
        <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {copy.owner}
          </h4>
          <p className="mt-1 text-sm capitalize">{step.owner}</p>
        </div>

        <DetailList title={copy.inputs} items={step.inputs} />
        <DetailList title={copy.outputs} items={step.outputs} />
        <DetailList
          title={copy.completionCriteria}
          items={step.completionCriteria}
        />

        {step.humanAction && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {copy.humanAction}
            </h4>
            <p className="mt-1 text-sm">{step.humanAction}</p>
          </div>
        )}

        {step.requiresApproval && (
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            {copy.requiresApproval}
          </p>
        )}

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {copy.assignedAgents}
          </h4>

          {assignedAgents.length > 0 ? (
            <ul className="mt-2 space-y-2">
              {assignedAgents.map((agent) => (
                <li key={agent.id}>
                  <Link
                    href={`/${lang}/agents/${agent.id}`}
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {agent.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">
              {copy.noAgents}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
