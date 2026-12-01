import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getDocSlugs, getDocBySlug } from "../../../../lib/content";
import type { Locale } from "../../../../lib/content/schemas";
import { DocsBrowser } from "@/components/docs-browser";

const locales: Locale[] = ["en", "pt"];

async function DocsPageContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;

  if (!locales.includes(rawLang as Locale)) {
    notFound();
  }

  const lang = rawLang as Locale;

  const documents = getDocSlugs(lang)
    .map((slug) => getDocBySlug(lang, slug))
    .filter((document) => document !== null);

  return <DocsBrowser lang={lang} documents={documents} />;
}

export default function DocsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DocsPageContent params={params} />
    </Suspense>
  );
}
