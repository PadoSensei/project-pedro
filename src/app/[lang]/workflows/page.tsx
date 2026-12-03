import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getAllWorkflows } from "../../../../lib/content";
import { getWorkflowViews } from "../../../../lib/workflow-views";
import type { Locale } from "../../../../lib/content/schemas";
import { WorkflowsBrowser } from "@/components/workflows-browser";

const locales: Locale[] = ["en", "pt"];

async function WorkflowsPageContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;

  if (!locales.includes(rawLang as Locale)) {
    notFound();
  }

  const lang = rawLang as Locale;
  const workflows = getAllWorkflows(lang);
  const workflowViews = getWorkflowViews("pedro-client-lifecycle");

  return (
    <WorkflowsBrowser
      lang={lang}
      workflows={workflows}
      workflowViews={workflowViews}
    />
  );
}

export default function WorkflowsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <WorkflowsPageContent params={params} />
    </Suspense>
  );
}
