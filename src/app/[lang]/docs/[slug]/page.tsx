import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Clock3 } from "lucide-react";

import { getDocBySlug } from "../../../../../lib/content";
import type { Locale } from "../../../../../lib/content/schemas";

const locales: Locale[] = ["en", "pt"];

const labels = {
  en: {
    back: "Back to documentation",
    updated: "Last updated",
    author: "Author",
    readingTime: "min read",
    draft: "Draft",
    published: "Published",
    archived: "Archived",
  },
  pt: {
    back: "Voltar à documentação",
    updated: "Última atualização",
    author: "Autor",
    readingTime: "min de leitura",
    draft: "Rascunho",
    published: "Publicado",
    archived: "Arquivado",
  },
};

async function DocumentPageContent({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;

  if (!locales.includes(rawLang as Locale)) {
    notFound();
  }

  const lang = rawLang as Locale;
  const document = getDocBySlug(lang, slug);

  if (!document) {
    notFound();
  }

  const t = labels[lang];

  return (
    <main className="mx-auto w-full max-w-4xl space-y-8 px-6 py-10">
      <Link
        href={`/${lang}/docs`}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {t.back}
      </Link>

      <article className="space-y-6">
        <header className="space-y-4 border-b pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
              {document.category}
            </span>

            <span className="rounded-full border px-3 py-1 text-xs font-medium">
              {t[document.status]}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {document.title}
          </h1>

          <p className="text-lg text-muted-foreground">{document.summary}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {document.author && (
              <span>
                {t.author}: {document.author}
              </span>
            )}

            {document.readingTimeMinutes && (
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="size-4" />
                {document.readingTimeMinutes} {t.readingTime}
              </span>
            )}

            <span>
              {t.updated}:{" "}
              {new Date(document.updatedAt).toLocaleDateString(
                lang === "pt" ? "pt-BR" : "en-US"
              )}
            </span>
          </div>
        </header>

        {document.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {document.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="whitespace-pre-wrap leading-7 text-foreground">
          {document.body}
        </div>
      </article>
    </main>
  );
}

export default function DocumentPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DocumentPageContent params={params} />
    </Suspense>
  );
}
