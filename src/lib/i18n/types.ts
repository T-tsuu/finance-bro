import type en from "./dictionaries/en.json";

export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type LocalizedText = Record<Locale, string>;

export type Dictionary = typeof en;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Pick a localized string, falling back to English if a translation is absent. */
export function localize(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `/${locale}${clean ? `/${clean}` : ""}`;
}

export const localeNames: LocalizedText = {
  en: "English",
  fr: "Français",
  ar: "العربية",
};

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  fr: "ltr",
  ar: "rtl",
};
