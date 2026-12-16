"use client";

import type { PortfolioSectionName, Project } from "@/types/portfolio";

import { useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import clsx from "clsx";
import NextLink from "next/link";

import { useLocale } from "@/components/LocaleProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { mediaDescriptions, messages } from "@/lib/messages";
import { sectionWrapper } from "@/lib/utils";

type PortfolioSectionProps = {
  entries: Project[];
  section: PortfolioSectionName;
};

export function PortfolioSection({ entries, section }: PortfolioSectionProps) {
  const { locale } = useLocale();
  const isResearch = section === "research";
  const mediaClassName = isResearch
    ? "block h-auto w-full"
    : "block h-full w-full object-cover";
  const [videoOn, setVideoOn] = useState<Record<string, boolean>>({});

  return (
    <section className="scroll-mt-24" id={section}>
      <div className={`${sectionWrapper} text-left`}>
        <SectionHeading title={messages[section]} />
        <div className="grid gap-6">
          {entries.map((p) => {
            const hasVideo = Boolean(p.video);
            const useVideo = (!p.image && hasVideo) || Boolean(videoOn[p.slug]);
            const showMedia = Boolean(p.image || p.video);
            const externalUrl =
              p.github ?? p.repo ?? (isResearch ? p.demo : undefined);
            const externalLabel =
              externalUrl && externalUrl.includes("github.com")
                ? messages.gitHub[locale]
                : messages.projectSite[locale];
            const mediaToggleLabel = useVideo
              ? messages.showImage[locale]
              : messages.showVideo[locale];

            return (
              <Card
                key={p.slug}
                className="rounded-xl border border-emerald-200 bg-emerald-50/90 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 dark:border-emerald-800/70 dark:bg-slate-900/70"
                data-voronoi-ignore=""
              >
                <CardBody className="flex flex-col gap-4 pt-4">
                  <div
                    className={`grid items-start gap-4 ${
                      showMedia ? "lg:grid-cols-[1.05fr_1fr]" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-4 text-slate-700 dark:text-slate-200">
                      <h3 className="heading-card text-slate-900 dark:text-slate-100">
                        {p.title[locale]}
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-body flex-1 dark:text-slate-200">
                            {p.description[locale]}
                          </p>
                        </div>
                        {p.details?.length ? (
                          <ul className="list-disc space-y-2 pl-5 text-sm">
                            {p.details.map((d) => (
                              <li key={d.en}>{d[locale]}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Button
                          as={NextLink}
                          className="border border-emerald-300 bg-white/80 text-emerald-700 dark:border-emerald-800/60 dark:bg-slate-800/70 dark:text-emerald-100"
                          href={`/${section}/${p.slug}`}
                          size="sm"
                          variant="flat"
                        >
                          {messages.details[locale]}
                        </Button>
                        {externalUrl ? (
                          <Button
                            as="a"
                            className="border border-green-200 bg-white/80 text-green-800 dark:border-emerald-800/60 dark:bg-slate-800/70 dark:text-emerald-100"
                            href={externalUrl}
                            rel="noreferrer noopener"
                            size="sm"
                            target="_blank"
                            variant="flat"
                          >
                            {externalLabel}
                          </Button>
                        ) : null}
                        {!isResearch && p.demo ? (
                          <Button
                            as="a"
                            className="border border-green-200 bg-white/80 text-green-800 dark:border-emerald-800/60 dark:bg-slate-800/70 dark:text-emerald-100"
                            href={p.demo}
                            rel="noreferrer noopener"
                            size="sm"
                            target="_blank"
                            variant="flat"
                          >
                            {messages.tryDemo[locale]}
                          </Button>
                        ) : null}
                      </div>
                    </div>
                    {showMedia ? (
                      <div
                        className={clsx(
                          "relative w-full overflow-hidden rounded-lg border border-green-100 bg-white/60 dark:border-emerald-800/60 dark:bg-slate-800/60",
                          !isResearch && "aspect-[16/9]",
                          "lg:self-start",
                        )}
                      >
                        {hasVideo && (
                          <Button
                            aria-label={mediaToggleLabel}
                            className="absolute right-2 top-2 z-10 border border-green-200 bg-white/90 text-green-800 shadow-sm transition hover:-translate-y-0.5 dark:border-emerald-800/60 dark:bg-slate-800/80 dark:text-emerald-100"
                            size="sm"
                            variant="flat"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setVideoOn((prev) => ({
                                ...prev,
                                [p.slug]: !useVideo,
                              }));
                            }}
                          >
                            {mediaToggleLabel}
                          </Button>
                        )}
                        {hasVideo && useVideo ? (
                          <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className={mediaClassName}
                            preload="metadata"
                            src={p.video}
                          />
                        ) : (
                          <img
                            alt={mediaDescriptions.preview[locale](
                              p.title[locale],
                            )}
                            className={mediaClassName}
                            decoding="async"
                            loading="lazy"
                            src={p.image}
                          />
                        )}
                      </div>
                    ) : null}
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
