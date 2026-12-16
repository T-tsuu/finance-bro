import type { LocalizedText } from "@/lib/i18n/types";
import type { CategoryId, Calculator } from "../types";
import { coreCalculators } from "./calculators-core";
import { creditCalculators } from "./calculators-credit";
import { lt } from "./helpers";

export const calculators: Calculator[] = [...coreCalculators, ...creditCalculators];

export const calculatorById: Record<string, Calculator> = Object.fromEntries(
  calculators.map((calculator) => [calculator.id, calculator]),
);

export const categoryLabels: Record<CategoryId, LocalizedText> = {
  interest: lt("Interest & rates", "Intérêts & taux", "الفوائد والمعدلات"),
  discount: lt("Discount & bills", "Escompte & effets", "الخصم والأوراق التجارية"),
  timeValue: lt("Time value", "Valeur temps", "القيمة الزمنية"),
  annuities: lt("Annuities", "Annuités", "الأقساط"),
  loans: lt("Loans", "Emprunts", "القروض"),
  bonds: lt("Bonds", "Obligations", "السندات"),
  equities: lt("Equities", "Actions", "الأسهم"),
};

export const categoryOrder: CategoryId[] = [
  "interest",
  "discount",
  "timeValue",
  "annuities",
  "loans",
  "bonds",
  "equities",
];
