import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import type { Dictionary } from "./types";
import { isLocale } from "./types";
import en from "./dictionaries/en.json";
import fr from "./dictionaries/fr.json";
import ar from "./dictionaries/ar.json";

const dictionaries: Record<string, Dictionary> = { en, fr, ar };

/**
 * Server-side dictionary loader. The locale is read from the `[lang]` root
 * parameter, so callers never need to drill `lang` through the tree.
 */
export async function getDictionary(): Promise<Dictionary> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return dictionaries[locale];
}
