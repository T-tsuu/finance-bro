import type { OutputDef } from "../types";

export function formatValue(
  value: number,
  locale: string,
  format: OutputDef["format"] = "number",
): string {
  if (format === "percent") {
    return new Intl.NumberFormat(locale, {
      style: "percent",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: format === "integer" ? 0 : 2,
    maximumFractionDigits: format === "integer" ? 0 : 2,
  }).format(value);
}

export function formatCell(value: string | number, locale: string): string {
  if (typeof value === "string") return value;
  return formatValue(value, locale);
}
