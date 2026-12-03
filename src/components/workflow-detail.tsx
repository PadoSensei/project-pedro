import Link from "next/link";
import { WorkflowMap } from "@/components/workflow-map";

import type {
  AgentContent,
  Locale,
  WorkflowContent,
  WorkflowRelationship,
  WorkflowStep,
} from "../../lib/content/schemas";

type WorkflowDetailProps = {
  lang: Locale;
  workflow: WorkflowContent;
  agents: AgentContent[];
};

const copy = {
  en: {
    back: "Back to workflows",
    overview: "Overview",
    trigger: "Trigger",
    prerequisites: "Prerequisites",
    expectedOutputs: "Expected outputs",
    integrations: "Integrations",
    failureHandling: "Failure handling",
    workflowSteps: "Workflow steps",
    step: "Step",
    owner: "Owner",
    human: "Human",
    agent: "Agent",
    system: "System",
    approval: "Approval",
    required: "Required",
    notRequired: "Not required",
    assignedAgents: "Assigned agents",
    inputs: "Inputs",
    outputs: "Outputs",
    humanAction: "Human action",
    completionCriteria: "Completion criteria",
    timers: "Timers",
    relationships: "Workflow relationships",
    from: "From",
    to: "To",
    condition: "Condition",
    relationshipTypes: {
      handoff: "Handoff",
      dependency: "Dependency",
      decision: "Decision",
      return: "Return",
      timer: "Timer",
      external: "External",
    },
    external: "External endpoint",
    unknownStep: "Unknown endpoint",
    risk: "Risk level",
    status: "Status",
    category: "Category",
    draft: "Draft",
    published: "Published",
    archived: "Archived",
    risks: {
      low: "Low",
      medium: "Medium",
      high: "High",
      critical: "Critical",
    },
    relatedAgents: "Related agents",
    noAgents: "No agent references are assigned to this step.",
    noSteps: "No workflow steps available.",
  },
  pt: {
    back: "Voltar aos fluxos de trabalho",
    overview: "Visão geral",
    trigger: "Gatilho",
    prerequisites: "Pré-requisitos",
    expectedOutputs: "Resultados esperados",
    integrations: "Integrações",
    failureHandling: "Tratamento de falhas",
    workflowSteps: "Etapas do fluxo",
    step: "Etapa",
    owner: "Responsável",
    human: "Humano",
    agent: "Agente",
    system: "Sistema",
    approval: "Aprovação",
    required: "Obrigatória",
    notRequired: "Não obrigatória",
    assignedAgents: "Agentes atribuídos",
    inputs: "Entradas",
    outputs: "Saídas",
    humanAction: "Ação humana",
    completionCriteria: "Critérios de conclusão",
    timers: "Temporizadores",
    relationships: "Relacionamentos do fluxo",
    from: "Origem",
    to: "Destino",
    condition: "Condição",
    relationshipTypes: {
      handoff: "Transferência",
      dependency: "Dependência",
      decision: "Decisão",
      return: "Retorno",
      timer: "Temporizador",
      external: "Externo",
    },
    external: "Ponto externo",
    unknownStep: "Ponto desconhecido",
    risk: "Nível de risco",
    status: "Status",
    category: "Categoria",
    draft: "Rascunho",
    published: "Publicado",
    archived: "Arquivado",
    risks: {
      low: "Baixo",
      medium: "Médio",
      high: "Alto",
      critical: "Crítico",
    },
    relatedAgents: "Agentes relacionados",
    noAgents: "Nenhuma referência de agente foi atribuída a esta etapa.",
    noSteps: "Nenhuma etapa disponível neste fluxo.",
  },
};

function ItemList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-2">
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="space-y-1.5">
        {items.map((item, index) => (
          <li
            key={`${title}-${index}`}
            className="flex gap-2 text-sm text-muted-foreground"
          >
            <span aria-hidden="true">•</span>
            <span className="break-words">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MetadataCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}

function StepCard({
  step,
  lang,
  agents,
}: {
  step: WorkflowStep;
  index: number;
  lang: Locale;
  agents: AgentContent[];
}) {
  const t = copy[lang];

  const ownerLabels = {
    human: t.human,
    agent: t.agent,
    system: t.system,
  };

  const assignedAgents = (step.agentIds ?? [])
    .map((agentId) => agents.find((agent) => agent.id === agentId))
    .filter((agent): agent is AgentContent => agent !== undefined);

  return (
    <article
      id={step.id}
      className="relative rounded-xl border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold tabular-nums">
            {String(step.sequence).padStart(2, "0")}
          </span>

          <div className="min-w-0 space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {t.step} {step.sequence}
            </p>
            <h3 className="text-lg font-semibold leading-snug">{step.title}</h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border px-2.5 py-1 text-xs">
            {ownerLabels[step.owner]}
          </span>

          <span
            className={
              step.requiresApproval
                ? "rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs"
                : "rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
            }
          >
            {step.requiresApproval ? t.required : t.notRequired}
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {step.description}
      </p>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <ItemList title={t.inputs} items={step.inputs} />
        <ItemList title={t.outputs} items={step.outputs} />
      </div>

      {step.humanAction && (
        <div className="mt-5 rounded-lg bg-muted/50 p-4">
          <h4 className="text-sm font-semibold">{t.humanAction}</h4>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {step.humanAction}
          </p>
        </div>
      )}

      {step.completionCriteria && (
        <div className="mt-5">
          <ItemList
            title={t.completionCriteria}
            items={step.completionCriteria}
          />
        </div>
      )}

      {step.timers && (
        <div className="mt-5">
          <ItemList title={t.timers} items={step.timers} />
        </div>
      )}

      <div className="mt-5 border-t pt-4">
        <h4 className="text-sm font-semibold">{t.assignedAgents}</h4>

        {assignedAgents.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {assignedAgents.map((agent) => (
              <Link
                key={agent.id}
                href={`/${lang}/agents/${agent.id}`}
                className="rounded-full border px-3 py-1.5 text-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {agent.title}
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">{t.noAgents}</p>
        )}
      </div>
    </article>
  );
}

function RelationshipEndpoint({
  endpoint,
  steps,
  lang,
}: {
  endpoint: string;
  steps: WorkflowStep[];
  lang: Locale;
}) {
  const step = steps.find((item) => item.id === endpoint);
  const t = copy[lang];

  if (step) {
    return (
      <a
        href={`#${step.id}`}
        className="font-medium underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground"
      >
        {step.title}
      </a>
    );
  }

  return (
    <span className="break-all text-muted-foreground">
      {endpoint || t.unknownStep}
      <span className="ml-2 rounded-full border px-2 py-0.5 text-xs">
        {t.external}
      </span>
    </span>
  );
}

function RelationshipCard({
  relationship,
  steps,
  lang,
}: {
  relationship: WorkflowRelationship;
  steps: WorkflowStep[];
  lang: Locale;
}) {
  const t = copy[lang];

  return (
    <article className="rounded-lg border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
          {t.relationshipTypes[relationship.type]}
        </span>
        <span className="text-xs text-muted-foreground">{relationship.id}</span>
      </div>

      {relationship.label && (
        <p className="mt-3 text-sm font-medium">{relationship.label}</p>
      )}

      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div className="min-w-0">
          <p className="mb-1 text-xs text-muted-foreground">{t.from}</p>
          <RelationshipEndpoint
            endpoint={relationship.from}
            steps={steps}
            lang={lang}
          />
        </div>

        <span
          aria-hidden="true"
          className="text-muted-foreground sm:justify-self-center"
        >
          →
        </span>

        <div className="min-w-0">
          <p className="mb-1 text-xs text-muted-foreground">{t.to}</p>
          <RelationshipEndpoint
            endpoint={relationship.to}
            steps={steps}
            lang={lang}
          />
        </div>
      </div>

      {relationship.condition && (
        <p className="mt-3 border-t pt-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{t.condition}:</span>{" "}
          {relationship.condition}
        </p>
      )}
    </article>
  );
}

export function WorkflowDetail({
  lang,
  workflow,
  agents,
}: WorkflowDetailProps) {
  const t = copy[lang];

  const sortedSteps = [...workflow.steps].sort(
    (a, b) => a.sequence - b.sequence
  );

  const statusLabels = {
    draft: t.draft,
    published: t.published,
    archived: t.archived,
  };

  const riskLabels = {
    low: t.risks.low,
    medium: t.risks.medium,
    high: t.risks.high,
    critical: t.risks.critical,
  };

  const relatedAgents = (workflow.relatedIds ?? [])
    .map((relatedId) => agents.find((agent) => agent.id === relatedId))
    .filter((agent): agent is AgentContent => agent !== undefined);

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href={`/${lang}/workflows`}
        className="text-sm text-muted-foreground hover:text-foreground hover:underline"
      >
        ← {t.back}
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>{workflow.category}</span>
          <span aria-hidden="true">/</span>
          <span>{workflow.id}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              {workflow.title}
            </h1>
            <p className="max-w-3xl text-muted-foreground">
              {workflow.summary}
            </p>
          </div>

          <span className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium">
            {statusLabels[workflow.status]}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {workflow.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <MetadataCard label={t.category} value={workflow.category} />
          <MetadataCard label={t.risk} value={riskLabels[workflow.riskLevel]} />
          <MetadataCard
            label={t.status}
            value={statusLabels[workflow.status]}
          />
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t.overview}</h2>

        <div className="rounded-xl border p-5">
          <h3 className="font-medium">{t.trigger}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {workflow.trigger}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border p-5">
            <ItemList title={t.prerequisites} items={workflow.prerequisites} />
          </div>

          <div className="rounded-xl border p-5">
            <ItemList
              title={t.expectedOutputs}
              items={workflow.expectedOutputs}
            />
          </div>
        </div>

        {workflow.integrationRefs && (
          <div className="rounded-xl border p-5">
            <ItemList title={t.integrations} items={workflow.integrationRefs} />
          </div>
        )}

        {workflow.failureHandling && (
          <div className="rounded-xl border p-5">
            <h3 className="font-medium">{t.failureHandling}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {workflow.failureHandling}
            </p>
          </div>
        )}
      </section>

      {/* Visual workflow map */}
      <WorkflowMap
        lang={lang}
        trigger={workflow.trigger}
        steps={sortedSteps}
        relationships={workflow.relationships ?? []}
        agents={agents}
      />

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-xl font-semibold">{t.workflowSteps}</h2>
          <span className="text-sm text-muted-foreground">
            {workflow.steps.length} {t.step.toLocaleLowerCase()}
          </span>
        </div>

        <div className="space-y-4">
          {sortedSteps.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              lang={lang}
              agents={agents}
            />
          ))}
        </div>
      </section>

      {workflow.relationships && workflow.relationships.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">{t.relationships}</h2>

          <div className="grid gap-3">
            {workflow.relationships.map((relationship) => (
              <RelationshipCard
                key={relationship.id}
                relationship={relationship}
                steps={sortedSteps}
                lang={lang}
              />
            ))}
          </div>
        </section>
      )}

      {relatedAgents.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">{t.relatedAgents}</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {relatedAgents.map((agent) => (
              <Link
                key={agent.id}
                href={`/${lang}/agents/${agent.id}`}
                className="rounded-xl border p-4 transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="font-medium">{agent.title}</span>
                <p className="mt-1 text-sm text-muted-foreground">
                  {agent.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
