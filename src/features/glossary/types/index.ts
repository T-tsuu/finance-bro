import type { LocalizedText } from "@/lib/i18n/types";

export type GlossaryEntry = {
  id: string;
  term: LocalizedText;
  definition: LocalizedText;
  category: LocalizedText;
};
