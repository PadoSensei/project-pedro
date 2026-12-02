import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getAgentGroups } from "../../../../lib/content";
import type { Locale } from "../../../../lib/content/schemas";
import { AgentsBrowser } from "@/components/agents-browser";

const locales: Locale[] = ["en", "pt"];

async function AgentsPageContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;

  if (!locales.includes(rawLang as Locale)) {
    notFound();
  }

  const lang = rawLang as Locale;
  const groups = getAgentGroups(lang);

  return <AgentsBrowser lang={lang} groups={groups} />;
}

export default function AgentsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AgentsPageContent params={params} />
    </Suspense>
  );
}
