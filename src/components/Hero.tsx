"use client";

import { ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GITHUB_PROFILE_URL } from "@/data/projects";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/5" />
        <div className="absolute right-0 top-1/3 h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/5" />
      </div>

      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
          {t("greeting")}
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50">
          {t("name")}
        </h1>
        <p className="mt-4 text-lg font-medium text-zinc-600 dark:text-zinc-400">
          {t("role")}
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t("subtitle")}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {t("ctaProjects")}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {t("ctaContact")}
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <GitHubIcon className="h-4 w-4" />
            {t("ctaGithub")}
          </a>
        </div>
      </div>
    </section>
  );
}
