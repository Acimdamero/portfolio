"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const flags: Record<Locale, string> = {
  en: "🇬🇧",
  id: "🇮🇩",
  de: "🇩🇪",
};

const ariaLabelKeys: Record<Locale, "switchToEnglish" | "switchToIndonesian" | "switchToGerman"> = {
  en: "switchToEnglish",
  id: "switchToIndonesian",
  de: "switchToGerman",
};

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");

  return (
    <div
      className="flex items-center gap-0.5 rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-900"
      role="group"
      aria-label={t("languageSwitcher")}
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => router.replace(pathname, { locale: loc })}
          aria-label={t(ariaLabelKeys[loc])}
          aria-current={locale === loc ? "true" : undefined}
          title={t(ariaLabelKeys[loc])}
          className={`rounded-md px-1.5 py-1 text-sm leading-none transition sm:px-2 sm:text-base ${
            locale === loc
              ? "bg-zinc-900 ring-1 ring-zinc-900 dark:bg-zinc-100 dark:ring-zinc-100"
              : "opacity-60 hover:opacity-100"
          }`}
        >
          <span role="img" aria-hidden="true">
            {flags[loc]}
          </span>
        </button>
      ))}
    </div>
  );
}
