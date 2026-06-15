"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";

export function ProjectPreview({
  url,
  title,
}: {
  url?: string;
  title: string;
}) {
  const t = useTranslations("projects");
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!url) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900">
        {t("previewUnavailable")}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950">
        <span className="truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {t("preview")}
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 hover:text-emerald-700"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {t("liveDemo")}
        </a>
      </div>
      <div className="relative aspect-video">
        {!loaded && !failed && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-zinc-400">
            Loading preview…
          </div>
        )}
        {failed ? (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-zinc-500">
            {t("previewUnavailable")}
            <a href={url} target="_blank" rel="noopener noreferrer" className="ml-1 text-emerald-600 underline">
              {t("liveDemo")}
            </a>
          </div>
        ) : (
          <iframe
            src={url}
            title={title}
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            sandbox="allow-scripts allow-popups allow-forms"
          />
        )}
      </div>
    </div>
  );
}
