"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { type Project, getLocalized } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  showPreview?: boolean;
};

export function ProjectCard({ project, locale, showPreview = false }: ProjectCardProps) {
  const t = useTranslations("projects");
  const title = getLocalized(project.title, locale);
  const description = getLocalized(project.shortDescription, locale);
  const category = getLocalized(project.category, locale);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {showPreview && project.previewUrl && (
        <ProjectPreviewFrame url={project.previewUrl} title={title} />
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-teal-600 dark:text-teal-400">
            {category}
          </span>
          {project.featured && (
            <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-950 dark:text-teal-300">
              {t("featured")}
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
          >
            {t("viewProject")} →
          </Link>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {t("liveDemo")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectPreviewFrame({ url, title }: { url: string; title: string }) {
  const t = useTranslations("projects");
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-48 items-center justify-center bg-zinc-100 text-sm text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
        <a href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
          {t("previewFallback")}
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-48 overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
      <iframe
        src={url}
        title={`${title} preview`}
        className="pointer-events-none h-[400%] w-[400%] origin-top-left scale-[0.25] border-0"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        onError={() => setFailed(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent dark:from-zinc-900/20" />
    </div>
  );
}

export function ProjectPreview({ url, title }: { url: string; title: string }) {
  const t = useTranslations("projects");
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-teal-600 hover:underline dark:text-teal-400"
        >
          <ExternalLink className="h-4 w-4" />
          {t("previewFallback")}
        </a>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
      <iframe
        src={url}
        title={`${title} preview`}
        className="aspect-video w-full border-0"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-popups"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
