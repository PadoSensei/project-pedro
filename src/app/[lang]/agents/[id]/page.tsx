import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAgentGroups } from "../../../../../lib/content";
import type { AgentContent, Locale } from "../../../../../lib/content/schemas";

const locales: Locale[] = ["en", "pt"];

const copy = {
  en: {
    back: "Back to agents",
    overview: "Overview",
    purpose: "Purpose",
    capabilities: "Capabilities",
    inputs: "Inputs",
    outputs: "Outputs",
    governance: "Governance",
    autonomy: "Autonomy",
    risk: "Risk level",
    status: "Status",
    humanApproval: "Human approval required",
    yes: "Yes",
    no: "No",
    permissions: "Required permissions",
    prohibited: "Prohibited actions",
    limitations: "Limitations",
    integrations: "Integration references",
    related: "Related agents",
    approvalNote:
      "This agent's permissions describe operational requirements. They do not grant access or authorize execution.",
    autonomyDescriptions: {
      A: "Acts and reports automatically",
      B: "Acts and notifies the client",
      C: "Proposes actions and waits for approval",
      D: "Escalates directly to a human",
    },
    phases: {
      "Prepare-Phase": "Prepare",
      "Plan-By-Channel": "Plan by Channel",
      "Build-And-Launch": "Build and Launch",
      "Run-And-Learn": "Run and Learn",
      "Decide-with-the-Client": "Decide with the Client",
      Coordination: "Coordination",
    } as Record<string, string>,
    statuses: {
      draft: "Draft",
      published: "Published",
      archived: "Archived",
    },
    risks: {
      low: "Low",
      medium: "Medium",
      high: "High",
      critical: "Critical",
    },
    approvals: {
      yes: "Required",
      no: "Not required",
    },
  },
  pt: {
    back: "Voltar aos agentes",
    overview: "Visão geral",
    purpose: "Objetivo",
    capabilities: "Capacidades",
    inputs: "Entradas",
    outputs: "Saídas",
    governance: "Governança",
    autonomy: "Autonomia",
    risk: "Nível de risco",
    status: "Status",
    humanApproval: "Aprovação humana necessária",
    yes: "Sim",
    no: "Não",
    permissions: "Permissões necessárias",
    prohibited: "Ações proibidas",
    limitations: "Limitações",
    integrations: "Referências de integração",
    related: "Agentes relacionados",
    approvalNote:
      "As permissões deste agente descrevem requisitos operacionais. Elas não concedem acesso nem autorizam execução.",
    autonomyDescriptions: {
      A: "Executa e reporta automaticamente",
      B: "Executa e notifica o cliente",
      C: "Propõe ações e aguarda aprovação",
      D: "Encaminha diretamente para um humano",
    },
    phases: {
      "Prepare-Phase": "Preparação",
      "Plan-By-Channel": "Planejamento por Canal",
      "Build-And-Launch": "Construção e Lançamento",
      "Run-And-Learn": "Execução e Aprendizado",
      "Decide-with-the-Client": "Decisão com o Cliente",
      Coordination: "Coordenação",
    } as Record<string, string>,
    statuses: {
      draft: "Rascunho",
      published: "Publicado",
      archived: "Arquivado",
    },
    risks: {
      low: "Baixo",
      medium: "Médio",
      high: "Alto",
      critical: "Crítico",
    },
    approvals: {
      yes: "Obrigatória",
      no: "Não obrigatória",
    },
  },
};

function DetailSection({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-3 rounded-xl border p-5">
      <h2 className="font-semibold">{title}</h2>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={`${title}-${index}`}
            className="flex gap-2 text-sm text-muted-foreground"
          >
            <span aria-hidden="true">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function AgentDetailContent({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: rawLang, id } = await params;

  if (!locales.includes(rawLang as Locale)) {
    notFound();
  }

  const lang = rawLang as Locale;
  const t = copy[lang];

  const groups = getAgentGroups(lang);
  const group = groups.find((item) =>
    item.agents.some((agent) => agent.id === id)
  );

  const agent = group?.agents.find((item) => item.id === id);

  if (!agent || !group) {
    notFound();
  }

  const allAgents = groups.flatMap((item) => item.agents);

  const relatedAgents = (agent.relatedIds ?? [])
    .map((relatedId) => allAgents.find((item) => item.id === relatedId))
    .filter((item): item is AgentContent => item !== undefined);

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href={`/${lang}/agents`}
        className="text-sm text-muted-foreground hover:text-foreground hover:underline"
      >
        ← {t.back}
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>{t.phases[group.phase] ?? group.phase}</span>
          <span aria-hidden="true">/</span>
          <span>{agent.category}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              {agent.title}
            </h1>
            <p className="max-w-3xl text-muted-foreground">{agent.summary}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-md border px-3 py-1.5 text-sm font-semibold">
              {agent.autonomyCode}
            </span>
            <span className="rounded-full bg-muted px-3 py-1.5 text-xs">
              {t.statuses[agent.status]}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {agent.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t.overview}</h2>

        <div className="rounded-xl border p-5">
          <h3 className="mb-2 font-medium">{t.purpose}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {agent.purpose}
          </p>
        </div>

        <DetailSection title={t.capabilities} items={agent.capabilities} />

        <div className="grid gap-4 md:grid-cols-2">
          <DetailSection title={t.inputs} items={agent.inputs} />
          <DetailSection title={t.outputs} items={agent.outputs} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t.governance}</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border p-5">
            <p className="text-sm text-muted-foreground">{t.autonomy}</p>
            <p className="mt-2 text-lg font-semibold">{agent.autonomyCode}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.autonomyDescriptions[agent.autonomyCode]}
            </p>
          </div>

          <div className="rounded-xl border p-5">
            <p className="text-sm text-muted-foreground">{t.risk}</p>
            <p className="mt-2 text-lg font-semibold">
              {t.risks[agent.riskLevel]}
            </p>
          </div>

          <div className="rounded-xl border p-5">
            <p className="text-sm text-muted-foreground">{t.status}</p>
            <p className="mt-2 text-lg font-semibold">
              {t.statuses[agent.status]}
            </p>
          </div>

          <div className="rounded-xl border p-5">
            <p className="text-sm text-muted-foreground">{t.humanApproval}</p>
            <p className="mt-2 text-lg font-semibold">
              {agent.humanApprovalRequired ? t.approvals.yes : t.approvals.no}
            </p>
          </div>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">{t.permissions}</p>
          <p className="mt-2 text-xs text-muted-foreground">{t.approvalNote}</p>
          <ul className="mt-4 space-y-2">
            {agent.requiredPermissions.map((permission) => (
              <li key={permission} className="text-sm">
                • {permission}
              </li>
            ))}
          </ul>
        </div>

        <DetailSection title={t.prohibited} items={agent.prohibitedActions} />

        <DetailSection title={t.limitations} items={agent.limitations ?? []} />

        <DetailSection
          title={t.integrations}
          items={agent.integrationRefs ?? []}
        />
      </section>

      {relatedAgents.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">{t.related}</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {relatedAgents.map((related) => (
              <Link
                key={related.id}
                href={`/${lang}/agents/${related.id}`}
                className="rounded-xl border p-4 transition-colors hover:bg-muted/30"
              >
                <span className="font-medium">{related.title}</span>
                <p className="mt-1 text-sm text-muted-foreground">
                  {related.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function AgentDetailPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AgentDetailContent params={params} />
    </Suspense>
  );
}
