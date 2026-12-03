import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getAllAgents, getAllWorkflows } from "../../../../../lib/content";
import type { Locale } from "../../../../../lib/content/schemas";
import { getWorkflowView } from "../../../../../lib/workflow-views";
import { WorkflowDetail } from "@/components/workflow-detail";

const locales: Locale[] = ["en", "pt"];

async function WorkflowDetailContent({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string; id: string }>;
  searchParams: Promise<{ view?: string }>;
}) {
  const [{ lang: rawLang, id }, { view: viewId }] = await Promise.all([
    params,
    searchParams,
  ]);

  if (!locales.includes(rawLang as Locale)) {
    notFound();
  }

  const lang = rawLang as Locale;
  const workflows = getAllWorkflows(lang);
  const workflow = workflows.find((item) => item.id === id);

  if (!workflow) {
    notFound();
  }

  if (viewId && !getWorkflowView(workflow.id, viewId)) {
    notFound();
  }

  const agents = getAllAgents(lang);

  return (
    <WorkflowDetail
      lang={lang}
      workflow={workflow}
      agents={agents}
      viewId={viewId}
    />
  );
}

export default function WorkflowDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string; id: string }>;
  searchParams: Promise<{ view?: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <WorkflowDetailContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
