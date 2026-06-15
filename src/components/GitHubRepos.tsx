"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink, Star } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import type { GitHubRepo } from "@/lib/github";

export function GitHubRepos() {
  const t = useTranslations("projects");
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((data) => {
        if (data.repos) setRepos(data.repos);
        else setError(true);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <p className="text-sm text-zinc-500">{t("githubLoading")}</p>
    );
  }

  if (error) {
    return (
      <p className="text-sm text-red-500">{t("githubError")}</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {repos.map((repo) => (
        <a
          key={repo.fullName}
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <span className="flex items-center gap-2 font-semibold text-zinc-900 group-hover:text-emerald-600 dark:text-white">
              <GitHubIcon className="h-4 w-4 shrink-0" />
              {repo.name}
            </span>
            {repo.isFork && (
              <span className="shrink-0 rounded bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800">
                {t("fork")}
              </span>
            )}
          </div>
          {repo.description && (
            <p className="mb-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
              {repo.description}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
            {repo.language && (
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {repo.language}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3" />
              {repo.stars} {t("stars")}
            </span>
            {repo.homepage && (
              <span className="flex items-center gap-1 text-emerald-600">
                <ExternalLink className="h-3 w-3" />
                Demo
              </span>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}
