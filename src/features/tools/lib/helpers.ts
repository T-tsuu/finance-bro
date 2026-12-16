import type { LocalizedText } from "@/lib/i18n/types";
import type { InputDef } from "../types";

export const lt = (en: string, fr: string, ar: string): LocalizedText => ({
  en,
  fr,
  ar,
});

export function n(value: string): number {
  if (String(value).trim() === "") throw new Error("missing number");
  const parsed = Number(String(value).replace(",", "."));
  if (!Number.isFinite(parsed)) throw new Error("invalid number");
  return parsed;
}

/** Form inputs are expressed in percent; math functions need a decimal rate. */
export function rate(value: string): number {
  return n(value) / 100;
}

export function numbers(value: string): number[] {
  return value
    .split(/[,;\s]+/)
    .filter(Boolean)
    .map((part) => n(part));
}

export function input(
  key: string,
  label: LocalizedText,
  defaultValue: string | number,
  extra: Partial<InputDef> = {},
): InputDef {
  return { key, label, default: String(defaultValue), ...extra };
}
