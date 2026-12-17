"use client";

import { useLocale } from "@/components/LocaleProvider";
import { messages } from "@/lib/messages";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();
  const nextLocale = locale === "en" ? "fr" : "en";

  return (
    <button
      aria-label={messages.switchLanguage[locale]}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur hover:border-green-500 hover:text-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-emerald-500"
      type="button"
      onClick={() => setLocale(nextLocale)}
    >
      {nextLocale.toUpperCase()}
    </button>
  );
}
