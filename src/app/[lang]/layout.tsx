import { Suspense } from "react";
import { notFound } from "next/navigation";

import { AppShell } from "@/components/app-shell";
import type { Locale } from "../../../lib/content/schemas";

const locales: Locale[] = ["en", "pt"];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

async function LocaleLayoutContent({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!locales.includes(lang as Locale)) {
    notFound();
  }

  return <AppShell lang={lang as Locale}>{children}</AppShell>;
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LocaleLayoutContent params={params}>{children}</LocaleLayoutContent>
    </Suspense>
  );
}
