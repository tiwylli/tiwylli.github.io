"use client";

import type { Locale } from "@/lib/messages";
import type { ReactNode } from "react";

import { createContext, useContext, useLayoutEffect, useState } from "react";

import { storageKey } from "@/lib/locale";

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setCurrentLocale] = useState<Locale>("en");

  useLayoutEffect(() => {
    const root = document.documentElement;

    if (root.dataset.entrance === "pending" && locale === "en") {
      setCurrentLocale("fr");

      return;
    }

    root.lang = locale === "fr" ? "fr-CA" : "en";
    if (root.dataset.entrance === "pending") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        delete root.dataset.entrance;
      } else {
        root.dataset.entrance = "ready";
      }
    }
  }, [locale]);

  function setLocale(nextLocale: Locale) {
    setCurrentLocale(nextLocale);

    try {
      window.localStorage.setItem(storageKey, nextLocale);
    } catch {
      // The in-memory choice still applies for this visit.
    }
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale requires LocaleProvider");
  }

  return context;
}
