import type {
  OrganizationImage,
  OrganizationImageId,
} from "@/data/organizations";
import type { LocalizedText as Translation } from "@/lib/messages";

import Image from "next/image";

import { LocalizedText } from "@/components/LocalizedText";
import { organizationImages } from "@/data/organizations";
import { cn } from "@/lib/utils";

type OrganizationCardHeadingProps = {
  title: Translation;
  period: Translation;
  organization: string | Translation;
  organizationImage?: OrganizationImageId;
};

export function OrganizationCardHeading({
  title,
  period,
  organization,
  organizationImage,
}: OrganizationCardHeadingProps) {
  const image: OrganizationImage | undefined = organizationImage
    ? organizationImages[organizationImage]
    : undefined;

  return (
    <div className="flex items-start gap-2 sm:gap-3">
      {image && (
        <div
          className={cn(
            "size-10 shrink-0 overflow-hidden rounded-md border border-slate-200 dark:border-slate-700 sm:size-12",
            image.darkBackground ? "bg-slate-900" : "bg-white",
            !image.framing && "p-1",
          )}
        >
          <Image
            alt=""
            className="size-full object-contain"
            height={48}
            src={image.src}
            style={
              image.framing && {
                transform: `translateY(${image.framing.offsetYPercent ?? 0}%) scale(${image.framing.scale})`,
              }
            }
            width={48}
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="heading-card min-w-0 wrap-break-word text-slate-900 dark:text-slate-100">
            <LocalizedText text={title} />
          </h3>
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-900/70 dark:text-emerald-200/80">
            <LocalizedText text={period} />
          </span>
        </div>
        <p className="mt-1 wrap-break-word font-semibold text-emerald-700 dark:text-emerald-200">
          <LocalizedText text={organization} />
        </p>
      </div>
    </div>
  );
}
