import type { LocalizedText } from "@/lib/i18n/types";

export type ChapterId = "ch01" | "ch02";

export type Lesson = {
  slug: string;
  chapter: ChapterId;
  order: number;
  title: LocalizedText;
  summary: LocalizedText;
  content: Record<"en" | "fr" | "ar", string>;
};

export type Chapter = {
  id: ChapterId;
  title: LocalizedText;
  description: LocalizedText;
};
