"use client";

import type { LocalizedText as Translation } from "@/lib/messages";

import { useLocale } from "@/components/LocaleProvider";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: Translation;
  accentLength?: number;
  className?: string;
};

export function SectionHeading({
  title,
  accentLength = 2,
  className,
}: SectionHeadingProps) {
  const { locale } = useLocale();
  const label = title[locale];

  return (
    <h2
      aria-label={label}
      className={cn(
        "heading-section mb-10 text-4xl sm:text-5xl text-slate-900 dark:text-slate-50",
        className,
      )}
    >
      <span className="relative inline-block">
        {label.slice(0, accentLength)}
        <span
          aria-hidden
          className="absolute inset-x-0 -bottom-1 h-1 rounded-full bg-green-500 dark:bg-emerald-300"
        />
      </span>
      {label.slice(accentLength)}
    </h2>
  );
}
