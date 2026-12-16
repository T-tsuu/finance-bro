"use client";

import { useMemo, useState } from "react";
import { BookOpen, Search, X } from "lucide-react";
import { usePreferences } from "@/components/PreferencesProvider";
import { useDict, useI18n } from "@/lib/i18n/DictionaryProvider";
import { localize } from "@/lib/i18n/types";
import { glossaryEntries } from "../lib/glossary-data";

export function GlossaryWidget() {
  const { glossaryVisible } = usePreferences();
  const { locale } = useI18n();
  const dict = useDict();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return glossaryEntries;
    return glossaryEntries.filter((entry) =>
      [entry.term, entry.definition, entry.category]
        .map((text) => localize(text, locale).toLowerCase())
        .some((text) => text.includes(needle)),
    );
  }, [query, locale]);

  if (!glossaryVisible) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={dict.nav.toggleGlossary}
        aria-expanded={open}
        className="glass fixed bottom-5 end-5 z-50 flex size-12 items-center justify-center rounded-full text-ink transition-transform duration-300 ease-out hover:-translate-y-1"
      >
        {open ? <X size={20} /> : <BookOpen size={20} />}
      </button>

      {open && (
        <aside
          aria-label={dict.glossary.title}
          className="glass fixed bottom-20 end-5 z-50 flex max-h-[70vh] w-[min(92vw,24rem)] flex-col overflow-hidden rounded-2xl"
        >
          <div className="border-b border-line px-5 py-4">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold text-ink-strong">
                {dict.glossary.title}
              </h2>
              <span className="text-xs text-faint">
                {glossaryEntries.length} {dict.glossary.termsCount}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">{dict.glossary.subtitle}</p>
            <label className="relative mt-3 block">
              <Search
                size={16}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-faint"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={dict.glossary.searchPlaceholder}
                aria-label={dict.common.search}
                className="h-10 w-full rounded-full border border-input bg-surface ps-9 pe-3 text-sm text-ink outline-none transition-colors duration-300 focus:border-link"
              />
            </label>
          </div>

          <div className="overflow-y-auto px-5 py-3">
            {results.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">
                {query ? dict.glossary.empty : dict.glossary.emptyQuery}
              </p>
            ) : (
              <dl className="divide-y divide-line">
                {results.map((entry) => (
                  <div key={entry.id} className="py-3">
                    <dt className="text-sm font-semibold text-ink">
                      {localize(entry.term, locale)}
                    </dt>
                    <dd className="mt-1 text-xs leading-5 text-muted">
                      {localize(entry.definition, locale)}
                    </dd>
                    <p className="mt-1.5 text-[11px] font-medium uppercase tracking-wide text-faint">
                      {localize(entry.category, locale)}
                    </p>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="border-t border-line px-5 py-3 text-[11px] text-faint">
            {dict.glossary.tip}
          </div>
        </aside>
      )}
    </>
  );
}
