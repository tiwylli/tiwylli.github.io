"use client";

import type { LocalizedText as Translation } from "@/lib/messages";

import { useEffect } from "react";

import { useLocale } from "@/components/LocaleProvider";

export function LocalizedText({ text }: { text: Translation | string }) {
  const { locale } = useLocale();

  return typeof text === "string" ? text : text[locale];
}

export function LocalizedPageTitle({ title }: { title: Translation }) {
  const { locale } = useLocale();
  const text = title[locale];

  useEffect(() => {
    const syncTitle = () => {
      if (document.title !== text) {
        document.title = text;
      }
    };

    // The App Router can write its static title after this effect runs.
    syncTitle();
    const observer = new MutationObserver(syncTitle);

    observer.observe(document.head, {
      characterData: true,
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [text]);

  return null;
}
