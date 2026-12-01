"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import type { DocumentContent, Locale } from "../../lib/content/schemas";
import { Input } from "@/components/ui/input";

const labels = {
  en: {
    title: "Documentation",
    description: "Guides, references, and operational knowledge.",
    search: "Search documents...",
    all: "All categories",
    empty: "No documents published yet",
    emptyDescription: "Published documentation will appear here.",
    noResults: "No documents match your search.",
    published: "Published",
    draft: "Draft",
    archived: "Archived",
    minutes: "min read",
  },
  pt: {
    title: "Documentação",
    description: "Guias, referências e conhecimento operacional.",
    search: "Buscar documentos...",
    all: "Todas as categorias",
    empty: "Nenhum documento publicado",
    emptyDescription: "A documentação publicada aparecerá aqui.",
    noResults: "Nenhum documento corresponde à sua busca.",
    published: "Publicado",
    draft: "Rascunho",
    archived: "Arquivado",
    minutes: "min de leitura",
  },
};

export function DocsBrowser({
  lang,
  documents,
}: {
  lang: Locale;
  documents: DocumentContent[];
}) {
  const t = labels[lang];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(
    () => [...new Set(documents.map((document) => document.category))].sort(),
    [documents]
  );

  const filteredDocuments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return documents.filter((document) => {
      const matchesCategory =
        category === "all" || document.category === category;

      const searchableText = [
        document.title,
        document.summary,
        document.category,
        ...document.tags,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    });
  }, [documents, query, category]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            className="pl-9"
          />
        </div>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-9 rounded-md border bg-background px-3 text-sm"
          aria-label={t.all}
        >
          <option value="all">{t.all}</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item.replaceAll("-", " ")}
            </option>
          ))}
        </select>
      </div>

      {documents.length === 0 ? (
        <EmptyState title={t.empty} description={t.emptyDescription} />
      ) : filteredDocuments.length === 0 ? (
        <EmptyState title={t.noResults} description="" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredDocuments.map((document) => (
            <Link
              key={document.id}
              href={`/${lang}/docs/${document.slug}`}
              className="group rounded-xl border bg-card p-5 transition-colors hover:bg-accent/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <BookOpen className="size-4" />
                </div>
                <span className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
                  {t[document.status]}
                </span>
              </div>

              <h2 className="mt-4 font-semibold group-hover:underline">
                {document.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {document.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded-md bg-muted px-2 py-1">
                  {document.category.replaceAll("-", " ")}
                </span>
                {document.readingTimeMinutes && (
                  <span>
                    {document.readingTimeMinutes} {t.minutes}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted">
        <BookOpen className="size-5 text-muted-foreground" />
      </div>
      <h2 className="mt-4 font-semibold">{title}</h2>
      {description && (
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
