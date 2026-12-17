"use client";

import type { ReactNode } from "react";
import type { PortfolioSectionName, Project } from "@/types/portfolio";

import NextLink from "next/link";

import { BackgroundLayer } from "@/components/BackgroundLayer";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLocale } from "@/components/LocaleProvider";
import { LocalizedPageTitle } from "@/components/LocalizedText";
import { mediaDescriptions, messages } from "@/lib/messages";

const navigationLinkClassName =
  "rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100";
const primaryLinkClassName =
  "rounded-full border border-emerald-300 bg-white/80 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-800 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 dark:border-emerald-800/60 dark:bg-slate-900/70 dark:text-emerald-100";
const secondaryLinkClassName =
  "rounded-full border border-green-200 bg-white/80 px-4 py-2 text-sm font-semibold text-green-800 shadow-sm transition hover:-translate-y-0.5 hover:border-green-400 hover:text-green-900 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 dark:border-emerald-800/60 dark:bg-slate-900/70 dark:text-emerald-100";

type PortfolioDetailContentProps = {
  project: Project;
  section: PortfolioSectionName;
  siteName: string;
  children: ReactNode;
};

export function PortfolioDetailContent({
  project,
  section,
  siteName,
  children,
}: PortfolioDetailContentProps) {
  const { locale } = useLocale();
  const isResearch = section === "research";

  return (
    <main className="relative min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <LocalizedPageTitle
        title={{
          en: `${project.title.en} - ${siteName}`,
          fr: `${project.title.fr} - ${siteName}`,
        }}
      />
      <div className="relative z-0 min-h-screen">
        <BackgroundLayer />
        <div className="page-foreground relative z-10 px-8 sm:px-12 md:px-24">
          <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 pt-10 text-sm text-slate-600 dark:text-slate-300">
            <NextLink className={navigationLinkClassName} href={`/#${section}`}>
              ←{" "}
              {isResearch
                ? messages.backToResearch[locale]
                : messages.backToProjects[locale]}
            </NextLink>
            <div className="ml-auto flex items-center gap-2">
              <NextLink className={navigationLinkClassName} href="/">
                {messages.home[locale]}
              </NextLink>
              <LanguageToggle />
            </div>
          </header>

          <article className="mx-auto flex w-full max-w-5xl flex-col gap-6 pb-20 pt-10">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700 dark:text-emerald-300">
                {isResearch
                  ? messages.research[locale]
                  : messages.project[locale]}
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
                {project.title[locale]}
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-700 dark:text-slate-200">
                {project.description[locale]}
              </p>
              {project.date?.[locale] ? (
                <p className="text-sm font-medium uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  {project.date[locale]}
                </p>
              ) : null}
            </div>

            {project.tech?.length ? (
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-black px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : null}

            {project.image || project.video ? (
              <div className="w-full overflow-hidden rounded-2xl border border-emerald-100 bg-white/70 dark:border-emerald-900/60 dark:bg-slate-900/70">
                {project.video ? (
                  <video
                    autoPlay
                    controls
                    loop
                    muted
                    playsInline
                    className="block h-full w-full object-cover"
                    preload="metadata"
                    src={project.video}
                    title={mediaDescriptions.demoVideo[locale](
                      project.title[locale],
                    )}
                  />
                ) : project.image ? (
                  <img
                    alt={mediaDescriptions.preview[locale](
                      project.title[locale],
                    )}
                    className="block h-full w-full object-cover"
                    decoding="async"
                    loading="lazy"
                    src={project.image}
                  />
                ) : null}
              </div>
            ) : null}

            {project.details?.length ? (
              <div className="rounded-2xl border border-emerald-100 bg-white/80 p-6 text-slate-700 shadow-sm dark:border-emerald-900/60 dark:bg-slate-900/70 dark:text-slate-200">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {messages.highlights[locale]}
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-sm">
                  {project.details.map((detail) => (
                    <li key={detail.en}>{detail[locale]}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3">
              {project.github ? (
                <a
                  className={primaryLinkClassName}
                  href={project.github}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {project.github.includes("github.com")
                    ? messages.viewOnGitHub[locale]
                    : messages.projectSite[locale]}
                </a>
              ) : null}
              {project.demo ? (
                <a
                  className={
                    isResearch ? secondaryLinkClassName : primaryLinkClassName
                  }
                  href={project.demo}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {isResearch
                    ? messages.liveDemo[locale]
                    : messages.tryDemo[locale]}
                </a>
              ) : null}
              {project.repo ? (
                <a
                  className={secondaryLinkClassName}
                  href={project.repo}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {messages.repository[locale]}
                </a>
              ) : null}
            </div>
          </article>
        </div>
      </div>
      {children}
    </main>
  );
}
