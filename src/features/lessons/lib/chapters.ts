import type { LocalizedText } from "@/lib/i18n/types";
import type { Chapter } from "../types";

export const chapters: Chapter[] = [
  {
    id: "ch01",
    title: {
      en: "Chapter I — Introduction to corporate finance",
      fr: "Chapitre I — Introduction à la finance d'entreprise",
      ar: "الفصل الأول — مقدمة في تمويل الشركات",
    },
    description: {
      en: "The foundations: objectives, risk and return, arbitrage and financial markets.",
      fr: "Les fondements : objectifs, risque et rentabilité, arbitrage et marchés financiers.",
      ar: "الأساسيات: الأهداف، المخاطرة والعائد، التحكيم والأسواق المالية.",
    },
  },
  {
    id: "ch02",
    title: {
      en: "Chapter II — Value, time and rates",
      fr: "Chapitre II — Valeur, temps et taux",
      ar: "الفصل الثاني — القيمة والزمن والمعدلات",
    },
    description: {
      en: "Interest, discounting, annuities, loans, bonds and share valuation.",
      fr: "Intérêts, actualisation, annuités, emprunts, obligations et valorisation des actions.",
      ar: "الفوائد، الخصم الزمني، الأقساط، القروض، السندات وتقييم الأسهم.",
    },
  },
];

export const chapterById: Record<string, Chapter> = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, chapter]),
);

export const chapterLabel: LocalizedText = {
  en: "Chapter",
  fr: "Chapitre",
  ar: "الفصل",
};
