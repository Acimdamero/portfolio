import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ProjectPreview } from "@/components/ProjectCard";
import { projects, getProject, getLocalized } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = getLocalized(project.title, locale as Locale);
  const description = getLocalized(project.shortDescription, locale as Locale);

  return { title: `${title} — Acim Damero`, description };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: "projects" });
  const loc = locale as Locale;
  const title = getLocalized(project.title, loc);
  const description = getLocalized(project.description, loc);
  const category = getLocalized(project.category, loc);
  const highlights = project.highlights.map((h) => getLocalized(h, loc));

  return (
    <div className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("backToProjects")}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium uppercase tracking-wider text-teal-600 dark:text-teal-400">
            {category}
          </span>
          <span className="text-sm text-zinc-400">·</span>
          <span className="text-sm text-zinc-500">{project.year}</span>
        </div>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
          >
            <GitHubIcon className="h-4 w-4" />
            {t("sourceCode")}
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              <ExternalLink className="h-4 w-4" />
              {t("liveDemo")}
            </a>
          )}
        </div>

        {project.previewUrl ? (
          <div className="mt-12">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {t("preview")}
            </h2>
            <ProjectPreview url={project.previewUrl} title={title} />
          </div>
        ) : (
          <p className="mt-12 text-sm text-zinc-500 dark:text-zinc-400">{t("noPreview")}</p>
        )}

        <div className="mt-12">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {t("techStack")}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-900"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {t("highlights")}
          </h2>
          <ul className="mt-3 space-y-2">
            {highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-zinc-600 dark:text-zinc-400"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
