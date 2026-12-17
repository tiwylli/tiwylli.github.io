import type { LocalizedText as Translation } from "@/lib/messages";
import type { Role } from "@/types/portfolio";

import { LocalizedText } from "@/components/LocalizedText";
import { OrganizationCardHeading } from "@/components/OrganizationCardHeading";
import { cn } from "@/lib/utils";

type TimelineItem = Pick<
  Role,
  "company" | "organizationImage" | "period" | "title"
> & {
  bullets: Translation[];
};

type TimelineListProps = {
  items: TimelineItem[];
  className?: string;
};

export function TimelineList({ items, className }: TimelineListProps) {
  return (
    <ol
      className={cn(
        "relative isolate space-y-10 sm:space-y-12 before:absolute before:inset-y-4 before:left-1/2 before:-z-10 before:-translate-x-1/2 before:w-px before:bg-emerald-200 before:content-[''] dark:before:bg-emerald-800/60",
        className,
      )}
    >
      {items.map(({ company, organizationImage, title, period, bullets }) => (
        <li
          key={`${typeof company === "string" ? company : company.en}-${title.en}`}
          className="relative"
        >
          <article className="relative z-10 w-full rounded-xl border border-emerald-200 bg-emerald-50/90 px-6 py-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md focus-within:-translate-y-0.5 focus-within:shadow-md dark:border-emerald-800/70 dark:bg-slate-900/70">
            <span className="absolute left-1/2 top-0 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100 dark:ring-emerald-900/60" />
            </span>
            <OrganizationCardHeading
              organization={company}
              organizationImage={organizationImage}
              period={period}
              title={title}
            />
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {bullets.map((bullet) => (
                <li key={bullet.en}>
                  <LocalizedText text={bullet} />
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}
