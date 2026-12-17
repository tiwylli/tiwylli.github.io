import type { Metadata } from "next";

import { LanguageToggle } from "@/components/LanguageToggle";
import { LocalizedPageTitle, LocalizedText } from "@/components/LocalizedText";
import { messages } from "@/lib/messages";

const title = {
  en: `404: ${messages.notFound.en}`,
  fr: `404 : ${messages.notFound.fr}`,
};

export const metadata: Metadata = {
  title: { absolute: title.en },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="page-foreground grid min-h-screen place-items-center bg-white text-center font-sans text-black dark:bg-black dark:text-white">
      <LocalizedPageTitle title={title} />
      <div className="absolute top-3 right-3">
        <LanguageToggle />
      </div>
      <div className="flex items-center">
        <h1 className="mr-5 border-r border-black/30 pr-6 text-2xl leading-[49px] font-medium dark:border-white/30">
          404
        </h1>
        <h2 className="text-sm">
          <LocalizedText text={messages.notFound} />
        </h2>
      </div>
    </div>
  );
}
