"use client";

import { GitHubIcon } from "@/components/GitHubIcon";
import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { CONTACT_EMAIL, GITHUB_PROFILE_URL } from "@/data/projects";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {t("title")}
        </h2>
        <p className="mt-2 max-w-xl text-zinc-600 dark:text-zinc-400">{t("subtitle")}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-teal-700"
          >
            <GitHubIcon className="h-8 w-8 text-zinc-400 transition group-hover:text-teal-600 dark:group-hover:text-teal-400" />
            <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {t("github")}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t("githubDesc")}</p>
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-teal-700"
          >
            <Mail className="h-8 w-8 text-zinc-400 transition group-hover:text-teal-600 dark:group-hover:text-teal-400" />
            <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {t("email")}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t("emailDesc")}</p>
            <p className="mt-3 text-sm font-medium text-teal-700 transition group-hover:text-teal-600 dark:text-teal-400 dark:group-hover:text-teal-300">
              {CONTACT_EMAIL}
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
