import type { LocalizedText } from "@/lib/i18n/types";

export const categories = [
  "interest",
  "discount",
  "timeValue",
  "annuities",
  "loans",
  "bonds",
  "equities",
] as const;

export type CategoryId = (typeof categories)[number];

export type InputDef = {
  key: string;
  label: LocalizedText;
  help?: LocalizedText;
  default: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  format?: "text";
  options?: { value: string; label: LocalizedText }[];
};

export type OutputDef = {
  key: string;
  label: LocalizedText;
  format?: "number" | "percent" | "integer";
  emphasis?: boolean;
};

export type ScheduleDef = {
  columns: { key: string; label: LocalizedText }[];
  build: (inputs: Record<string, string>) => Record<string, string | number>[];
};

export type Calculator = {
  id: string;
  category: CategoryId;
  title: LocalizedText;
  description: LocalizedText;
  formula: LocalizedText;
  inputs: InputDef[];
  outputs: OutputDef[];
  compute: (inputs: Record<string, string>) => Record<string, number>;
  schedule?: ScheduleDef;
};

export type Values = Record<string, string>;
