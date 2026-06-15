"use client";

import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useTranslations } from "next-intl";
import { GITHUB_PROFILE_URL, GITHUB_USERNAME, projects } from "@/data/projects";

export function GitHubSection() {
  const t = useTranslations("github");

  return (
    <section className="border-t border-zinc-200 bg-zinc-50 px-4 py-20 sm:px-6 dark:border-zinc-800 dark:bg-zinc-900/30">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {t("title")}
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{t("subtitle")}</p>
          </div>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <GitHubIcon className="h-4 w-4" />
            {t("viewProfile")}
          </a>
        </div>

        <h3 className="mt-10 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {t("repos")} (@{GITHUB_USERNAME})
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const repoName = project.githubUrl.split("/").pop();
            return (
              <a
                key={project.slug}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-teal-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-teal-700"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-zinc-400 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">{repoName}</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400 opacity-0 transition group-hover:opacity-100" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
