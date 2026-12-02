"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ShieldAlert, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import type { AgentContent, Locale } from "../../lib/content/schemas";

type AgentGroup = {
  phase: string;
  agents: AgentContent[];
};

type AgentsBrowserProps = {
  lang: Locale;
  groups: AgentGroup[];
};

const labels = {
  en: {
    eyebrow: "OPERATIONS",
    title: "Agents Registry",
    description:
      "Explore the agents that support each stage of the operational lifecycle.",
    search: "Search agents, capabilities, or keywords...",
    allAutonomy: "All autonomy levels",
    allRisk: "All risk levels",
    autonomy: "Autonomy",
    risk: "Risk",
    agents: "agents",
    capabilities: "Capabilities",
    draft: "Draft",
    noResults: "No agents match your search.",
    permissionsNote:
      "Listed permissions describe requirements. They do not grant an agent access or authorization.",
    phases: {
      "Prepare-Phase": "Prepare",
      "Plan-By-Channel": "Plan by Channel",
      "Build-And-Launch": "Build and Launch",
      "Run-And-Learn": "Run and Learn",
      "Decide-with-the-Client": "Decide with the Client",
      Coordination: "Coordination",
    } as Record<string, string>,
    riskLevels: {
      low: "Low risk",
      medium: "Medium risk",
      high: "High risk",
      critical: "Critical risk",
    },
  },
  pt: {
    eyebrow: "OPERAÇÕES",
    title: "Registro de Agentes",
    description:
      "Explore os agentes que apoiam cada etapa do ciclo de vida operacional.",
    search: "Buscar agentes, capacidades ou palavras-chave...",
    allAutonomy: "Todos os níveis de autonomia",
    allRisk: "Todos os níveis de risco",
    autonomy: "Autonomia",
    risk: "Risco",
    agents: "agentes",
    capabilities: "Capacidades",
    draft: "Rascunho",
    noResults: "Nenhum agente corresponde à sua busca.",
    permissionsNote:
      "As permissões listadas descrevem requisitos. Elas não concedem acesso ou autorização ao agente.",
    phases: {
      "Prepare-Phase": "Preparação",
      "Plan-By-Channel": "Planejamento por Canal",
      "Build-And-Launch": "Construção e Lançamento",
      "Run-And-Learn": "Execução e Aprendizado",
      "Decide-with-the-Client": "Decisão com o Cliente",
      Coordination: "Coordenação",
    } as Record<string, string>,
    riskLevels: {
      low: "Risco baixo",
      medium: "Risco médio",
      high: "Risco alto",
      critical: "Risco crítico",
    },
  },
};

const autonomyDescriptions: Record<string, { en: string; pt: string }> = {
  A: { en: "Acts and reports", pt: "Executa e reporta" },
  B: { en: "Acts and notifies", pt: "Executa e notifica" },
  C: { en: "Proposes for approval", pt: "Propõe para aprovação" },
  D: { en: "Escalates to a human", pt: "Encaminha para um humano" },
};

function normalize(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function AgentsBrowser({ lang, groups }: AgentsBrowserProps) {
  const t = labels[lang];
  const [search, setSearch] = useState("");
  const [autonomyFilter, setAutonomyFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  const filteredGroups = useMemo(() => {
    const query = normalize(search.trim());

    return groups
      .map((group) => ({
        ...group,
        agents: group.agents.filter((agent) => {
          const searchableText = normalize(
            [
              agent.title,
              agent.summary,
              agent.purpose,
              ...agent.capabilities,
              ...agent.tags,
              group.phase,
            ].join(" ")
          );

          const matchesSearch =
            query.length === 0 || searchableText.includes(query);

          const matchesAutonomy =
            autonomyFilter === "all" || agent.autonomyCode === autonomyFilter;

          const matchesRisk =
            riskFilter === "all" || agent.riskLevel === riskFilter;

          return matchesSearch && matchesAutonomy && matchesRisk;
        }),
      }))
      .filter((group) => group.agents.length > 0);
  }, [groups, search, autonomyFilter, riskFilter]);

  const visibleCount = filteredGroups.reduce(
    (total, group) => total + group.agents.length,
    0
  );

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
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
            <span className="font-semibold tabular-nums">{visibleCount}</span>{" "}
            {t.agents}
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
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <SlidersHorizontal className="size-4" />
            <span>{t.autonomy}</span>
          </div>

          <select
            value={autonomyFilter}
            onChange={(event) => setAutonomyFilter(event.target.value)}
            className="h-9 rounded-md border bg-background px-3 text-sm"
            aria-label={t.autonomy}
          >
            <option value="all">{t.allAutonomy}</option>
            {["A", "B", "C", "D"].map((code) => (
              <option key={code} value={code}>
                {code} — {autonomyDescriptions[code][lang]}
              </option>
            ))}
          </select>

          <select
            value={riskFilter}
            onChange={(event) => setRiskFilter(event.target.value)}
            className="h-9 rounded-md border bg-background px-3 text-sm"
            aria-label={t.risk}
          >
            <option value="all">{t.allRisk}</option>
            {["low", "medium", "high", "critical"].map((risk) => (
              <option key={risk} value={risk}>
                {t.riskLevels[risk as keyof typeof t.riskLevels]}
              </option>
            ))}
          </select>
        </div>
      </section>

      <p className="flex items-start gap-2 rounded-lg border p-3 text-xs text-muted-foreground">
        <ShieldAlert className="mt-0.5 size-4 shrink-0" />
        {t.permissionsNote}
      </p>

      {filteredGroups.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          {t.noResults}
        </div>
      ) : (
        <div className="space-y-10">
          {filteredGroups.map((group) => (
            <section key={group.phase} className="space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h2 className="text-lg font-semibold">
                  {t.phases[group.phase] ?? group.phase}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {group.agents.length} {t.agents}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {group.agents.map((agent) => (
                  <Link
                    key={agent.id}
                    href={`/${lang}/agents/${agent.id}`}
                    className="group flex h-full flex-col rounded-xl border p-5 transition-colors hover:border-foreground/30 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold leading-snug group-hover:underline">
                        {agent.title}
                      </h3>
                      <span className="shrink-0 rounded-md border px-2 py-1 text-xs font-semibold">
                        {agent.autonomyCode}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
                      {agent.summary || agent.purpose}
                    </p>

                    <div className="mt-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {t.capabilities}
                      </p>
                      <ul className="space-y-1">
                        {agent.capabilities.slice(0, 3).map((capability) => (
                          <li
                            key={capability}
                            className="text-xs text-muted-foreground"
                          >
                            • {capability}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                      <span className="rounded-full border px-2.5 py-1 text-xs">
                        {t.riskLevels[
                          agent.riskLevel as keyof typeof t.riskLevels
                        ] ?? agent.riskLevel}
                      </span>
                      <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                        {t.draft}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
