"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Dictionary, Locale } from "./types";
import { localeDir } from "./types";

type DictionaryContextValue = {
  dict: Dictionary;
  locale: Locale;
  dir: "ltr" | "rtl";
};

const DictionaryContext = createContext<DictionaryContextValue | null>(null);

export function DictionaryProvider({
  dict,
  locale,
  children,
}: {
  dict: Dictionary;
  locale: Locale;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ dict, locale, dir: localeDir[locale] }),
    [dict, locale],
  );

  return (
    <DictionaryContext.Provider value={value}>
      {children}
    </DictionaryContext.Provider>
  );
}

export function useI18n(): DictionaryContextValue {
  const value = useContext(DictionaryContext);
  if (!value) {
    throw new Error("useI18n must be used inside <DictionaryProvider>");
  }
  return value;
}

/** Convenience hook returning only the dictionary. */
export function useDict(): Dictionary {
  return useI18n().dict;
}
