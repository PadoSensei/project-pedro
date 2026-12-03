import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getAllAgents, getAllWorkflows } from "../../../../../lib/content";
import type { Locale } from "../../../../../lib/content/schemas";
import { WorkflowDetail } from "@/components/workflow-detail";

const locales: Locale[] = ["en", "pt"];

async function WorkflowDetailContent({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: rawLang, id } = await params;

  if (!locales.includes(rawLang as Locale)) {
    notFound();
  }

  const lang = rawLang as Locale;
  const workflows = getAllWorkflows(lang);
  const workflow = workflows.find((item) => item.id === id);

  if (!workflow) {
    notFound();
  }

  const agents = getAllAgents(lang);

  return <WorkflowDetail lang={lang} workflow={workflow} agents={agents} />;
}

export default function WorkflowDetailPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <WorkflowDetailContent params={params} />
    </Suspense>
  );
}
