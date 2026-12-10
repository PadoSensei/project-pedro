import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  BookOpen,
  Bot,
  GitBranch,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import {
  getDocSlugs,
  getRules,
  getAllAgents,
  getAllWorkflows,
} from "../../../lib/content";
import type { Locale } from "../../../lib/content/schemas";

const translations = {
  en: {
    title: "Operations Hub",
    subtitle: "Your central workspace for operational knowledge and workflows.",
    sections: "Workspace",
    empty: "No content published yet",
    emptyDescription:
      "This section is ready. Content will appear here once published.",
    items: "items",
    docs: "Documentation",
    docsDescription: "Guides, references, and operational knowledge.",
    rules: "Operational Rules",
    rulesDescription: "Standards, policies, and enforcement guidelines.",
    agents: "Agents",
    agentsDescription: "Agent capabilities, permissions, and configurations.",
    workflows: "Workflows",
    workflowsDescription: "Documented processes and automation sequences.",
  },
  pt: {
    title: "Central de Operações",
    subtitle:
      "Seu espaço central para conhecimento operacional e fluxos de trabalho.",
    sections: "Espaço de trabalho",
    empty: "Nenhum conteúdo publicado ainda",
    emptyDescription:
      "Esta seção está pronta. O conteúdo aparecerá aqui quando for publicado.",
    items: "itens",
    docs: "Documentação",
    docsDescription: "Guias, referências e conhecimento operacional.",
    rules: "Regras Operacionais",
    rulesDescription: "Padrões, políticas e diretrizes de aplicação.",
    agents: "Agentes",
    agentsDescription: "Capacidades, permissões e configurações dos agentes.",
    workflows: "Fluxos de Trabalho",
    workflowsDescription: "Processos documentados e sequências de automação.",
  },
};

async function HomePageContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;

  if (rawLang !== "en" && rawLang !== "pt") {
    notFound();
  }

  const lang: Locale = rawLang;
  const t = translations[lang];

  const sections = [
    // {
    //   key: "docs",
    //   title: t.docs,
    //   description: t.docsDescription,
    //   count: getDocSlugs(lang).length,
    //   href: `/${lang}/docs`,
    //   icon: BookOpen,
    // },
    // {
    //   key: "rules",
    //   title: t.rules,
    //   description: t.rulesDescription,
    //   count: getRules(lang).length,
    //   href: `/${lang}/rules`,
    //   icon: ShieldCheck,
    // },
    {
      key: "agents",
      title: t.agents,
      description: t.agentsDescription,
      count: getAllAgents(lang).length,
      href: `/${lang}/agents`,
      icon: Bot,
    },
    {
      key: "workflows",
      title: t.workflows,
      description: t.workflowsDescription,
      count: getAllWorkflows(lang).length,
      href: `/${lang}/workflows`,
      icon: GitBranch,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <section className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          Project Surfer
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">{t.sections}</h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <Link
                key={section.key}
                href={section.href}
                className="group rounded-xl border bg-card p-5 transition-colors hover:bg-accent/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <Icon className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>

                <div className="mt-5">
                  <p className="text-2xl font-semibold tabular-nums">
                    {section.count}
                  </p>
                  <h3 className="mt-1 font-medium">{section.title}</h3>
                  <p className="mt-2 min-h-10 text-sm text-muted-foreground">
                    {section.description}
                  </p>
                </div>

                <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
                  {section.count} {t.items}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-dashed p-6">
        <h2 className="font-medium">{t.empty}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t.emptyDescription}
        </p>
      </section>
    </div>
  );
}

export default function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <HomePageContent params={params} />
    </Suspense>
  );
}
