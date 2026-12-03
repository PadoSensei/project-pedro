"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import type { Locale, WorkflowContent } from "../../lib/content/schemas";
import type { WorkflowView } from "../../lib/workflow-views";

type Props = {
  lang: Locale;
  workflows: WorkflowContent[];
  workflowViews: WorkflowView[];
};

const labels = {
  en: {
    eyebrow: "OPERATIONS",
    title: "Workflow Library",
    description:
      "Explore the operational processes, their owners, steps, and expected outcomes.",
    search: "Search workflows, descriptions, or tags...",
    category: "Category",
    risk: "Risk",
    status: "Status",
    all: "All",
    count: "entries",
    noResults: "No workflows or operational views match your search.",
    noWorkflows: "No workflows have been added for this language yet.",
    steps: "steps",
    trigger: "Trigger",
    outputs: "Expected outputs",
    view: "View workflow",
    operationalViews: "Operational Views",
    operationalViewsDescription:
      "Focused views derived from the complete Pedro client lifecycle workflow.",
    focusedView: "Focused view",
    derivedFrom: "Derived from Pedro Client Lifecycle",
    viewPath: "View operational path",
    risks: {
      low: "Low",
      medium: "Medium",
      high: "High",
      critical: "Critical",
    },
    statuses: {
      draft: "Draft",
      published: "Published",
      archived: "Archived",
    },
  },
  pt: {
    eyebrow: "OPERAÇÕES",
    title: "Biblioteca de Fluxos",
    description:
      "Explore os processos operacionais, responsáveis, etapas e resultados esperados.",
    search: "Buscar fluxos, descrições ou etiquetas...",
    category: "Categoria",
    risk: "Risco",
    status: "Status",
    all: "Todos",
    count: "itens",
    noResults: "Nenhum fluxo ou visão operacional corresponde à sua busca.",
    noWorkflows: "Ainda não há fluxos cadastrados neste idioma.",
    steps: "etapas",
    trigger: "Gatilho",
    outputs: "Resultados esperados",
    view: "Ver fluxo",
    operationalViews: "Visões Operacionais",
    operationalViewsDescription:
      "Visões específicas derivadas do fluxo completo do ciclo de vida do cliente Pedro.",
    focusedView: "Visão específica",
    derivedFrom: "Derivado de Pedro Client Lifecycle",
    viewPath: "Ver fluxo operacional",
    risks: {
      low: "Baixo",
      medium: "Médio",
      high: "Alto",
      critical: "Crítico",
    },
    statuses: {
      draft: "Rascunho",
      published: "Publicado",
      archived: "Arquivado",
    },
  },
} as const;

function normalize(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function WorkflowsBrowser({ lang, workflows, workflowViews }: Props) {
  const t = labels[lang];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [risk, setRisk] = useState("all");
  const [status, setStatus] = useState("all");

  const query = normalize(search.trim());

  const categories = useMemo(
    () => [...new Set(workflows.map((workflow) => workflow.category))].sort(),
    [workflows]
  );

  const filtered = useMemo(() => {
    return workflows.filter((workflow) => {
      const searchable = normalize(
        [
          workflow.title,
          workflow.summary,
          workflow.category,
          workflow.trigger,
          ...workflow.tags,
        ].join(" ")
      );

      return (
        (!query || searchable.includes(query)) &&
        (category === "all" || workflow.category === category) &&
        (risk === "all" || workflow.riskLevel === risk) &&
        (status === "all" || workflow.status === status)
      );
    });
  }, [workflows, query, category, risk, status]);

  const filteredViews = useMemo(() => {
    return workflowViews.filter((view) => {
      const searchable = normalize(
        [view.title, view.summary, ...view.stepIds].join(" ")
      );

      return !query || searchable.includes(query);
    });
  }, [workflowViews, query]);

  const totalEntries = filtered.length + filteredViews.length;

  if (workflows.length === 0 && workflowViews.length === 0) {
    return (
      <main className="mx-auto w-full max-w-7xl space-y-6">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {t.eyebrow}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t.description}
          </p>
        </header>

        <div className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          {t.noWorkflows}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {t.eyebrow}
        </p>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
            <p className="max-w-2xl text-sm text-muted-foreground">
              {t.description}
            </p>
          </div>

          <div className="rounded-lg border px-3 py-2 text-sm">
            <span className="font-semibold tabular-nums">{totalEntries}</span>{" "}
            {t.count}
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t.search}
            className="pl-9"
            aria-label={t.search}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SlidersHorizontal className="size-4 text-muted-foreground" />

          <label className="text-sm">
            {t.category}
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="ml-2 h-9 rounded-md border bg-background px-3"
            >
              <option value="all">{t.all}</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            {t.risk}
            <select
              value={risk}
              onChange={(event) => setRisk(event.target.value)}
              className="ml-2 h-9 rounded-md border bg-background px-3"
            >
              <option value="all">{t.all}</option>
              {Object.entries(t.risks).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            {t.status}
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="ml-2 h-9 rounded-md border bg-background px-3"
            >
              <option value="all">{t.all}</option>
              {Object.entries(t.statuses).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Canonical workflows */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Workflows</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Complete operational processes.
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
            {t.noResults}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((workflow) => (
              <Link
                key={workflow.id}
                href={`/${lang}/workflows/${workflow.id}`}
                className="group flex h-full flex-col rounded-xl border p-5 transition-colors hover:border-foreground/30 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold leading-snug group-hover:underline">
                    {workflow.title}
                  </h3>
                  <span className="shrink-0 rounded-full border px-2.5 py-1 text-xs">
                    {t.risks[workflow.riskLevel]}
                  </span>
                </div>

                <p className="mt-3 text-sm text-muted-foreground">
                  {workflow.summary}
                </p>

                <div className="mt-4 space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                      {t.trigger}
                    </p>
                    <p className="mt-1">{workflow.trigger}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                      {t.outputs}
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      {workflow.expectedOutputs.length}
                    </p>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs">
                    {workflow.steps.length} {t.steps}
                  </span>
                  <span className="rounded-full border px-2.5 py-1 text-xs">
                    {t.statuses[workflow.status]}
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {t.view} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Derived operational views */}
      {workflowViews.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold">{t.operationalViews}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.operationalViewsDescription}
            </p>
          </div>

          {filteredViews.length === 0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
              {t.noResults}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredViews.map((view) => (
                <Link
                  key={view.id}
                  href={`/${lang}/workflows/${view.sourceWorkflowId}?view=${view.id}`}
                  className="group flex h-full flex-col rounded-xl border border-dashed p-5 transition-colors hover:border-foreground/40 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold leading-snug group-hover:underline">
                      {view.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs">
                      {t.focusedView}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-muted-foreground">
                    {view.summary}
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                      {t.derivedFrom}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs">
                      {view.stepIds.length} {t.steps}
                    </span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {t.viewPath} →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
