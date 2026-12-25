"use client";

import { Preferences, useLanguage } from "@/components/Preferences";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <main className="mx-auto grid min-h-dvh max-w-xl content-center justify-items-start gap-5 px-6">
      <Preferences />
      <h1 className="text-3xl font-semibold">404 · {t("Page not found")}</h1>
      <a className="py-3 text-accent underline" href="/">{t("Back to home")}</a>
    </main>
  );
}
