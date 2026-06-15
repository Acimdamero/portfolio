"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-center text-sm text-zinc-500 sm:flex-row sm:px-6 sm:text-left dark:text-zinc-400">
        <p>© {year} Acim Damero. {t("rights")}</p>
        <p>{t("builtWith")}</p>
      </div>
    </footer>
  );
}
