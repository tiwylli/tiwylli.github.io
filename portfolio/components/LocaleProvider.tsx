"use client";

import type { Locale } from "@/lib/messages";
import type { ReactNode } from "react";

import { createContext, useContext, useEffect, useState } from "react";

const storageKey = "portfolio-language";

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setCurrentLocale] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);

      if (saved === "en" || saved === "fr") {
        setCurrentLocale(saved);
      }
    } catch {
      // The default still works when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "fr" ? "fr-CA" : "en";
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
