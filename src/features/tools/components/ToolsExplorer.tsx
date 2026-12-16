"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Card } from "@/components/Card";
import { useDict, useI18n } from "@/lib/i18n/DictionaryProvider";
import { localize, localePath } from "@/lib/i18n/types";
import { calculators, categoryLabels, categoryOrder } from "../lib/registry";
import type { CategoryId } from "../types";

export function ToolsExplorer() {
  const { locale } = useI18n();
  const dict = useDict();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return calculators.filter((calculator) => {
      const matchesCategory = category === "all" || calculator.category === category;
      const haystack = [
        calculator.title.en,
        calculator.title.fr,
        calculator.title.ar,
        calculator.description.en,
        calculator.description.fr,
      ]
        .join(" ")
        .toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="font-display text-4xl text-ink-strong sm:text-5xl">
          {dict.tools.title}
        </h1>
        <p className="mt-5 text-lg leading-7 text-muted">{dict.tools.subtitle}</p>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full max-w-sm">
          <Search
            size={18}
            className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-faint"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={dict.tools.searchPlaceholder}
            aria-label={dict.common.search}
            className="h-11 w-full rounded-full border border-input bg-surface ps-10 pe-4 text-sm text-ink outline-none transition-colors duration-300 placeholder:text-faint focus:border-link"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label={dict.common.all}>
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
              category === "all"
                ? "border-ink-strong bg-ink-strong text-surface"
                : "border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            {dict.common.all}
          </button>
          {categoryOrder.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setCategory(id)}
              aria-pressed={category === id}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                category === id
                  ? "border-ink-strong bg-ink-strong text-surface"
                  : "border-line bg-surface text-muted hover:text-ink"
              }`}
            >
              {localize(categoryLabels[id], locale)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted">{dict.tools.noResults}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((calculator) => (
            <Link
              key={calculator.id}
              href={localePath(locale, `dashboard/tools/${calculator.id}`)}
              className="group"
            >
              <Card className="h-full p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-standard)]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
                    {localize(categoryLabels[calculator.category], locale)}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </div>
                <h2 className="text-lg font-semibold text-ink">
                  {localize(calculator.title, locale)}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {localize(calculator.description, locale)}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
