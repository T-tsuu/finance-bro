"use client";

import Link from "next/link";
import { ArrowUpRight, Calculator, BookOpen, Settings2 } from "lucide-react";
import { Card } from "@/components/Card";
import { useDict, useI18n } from "@/lib/i18n/DictionaryProvider";
import { localize, localePath } from "@/lib/i18n/types";
import { calculators, categoryLabels } from "@/features/tools/lib/registry";
import { lessons } from "@/features/lessons/lib/lessons";
import { chapters } from "@/features/lessons/lib/chapters";

const quickLinks = [
  { key: "tools" as const, icon: Calculator, path: "dashboard/tools" },
  { key: "lessons" as const, icon: BookOpen, path: "dashboard/lessons" },
  { key: "settings" as const, icon: Settings2, path: "dashboard/settings" },
];

export function DashboardHome() {
  const { locale } = useI18n();
  const dict = useDict();
  const featured = calculators.slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-12 max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          {dict.common.dashboard}
        </p>
        <h1 className="font-display text-4xl text-ink-strong sm:text-5xl">
          {dict.dashboard.greeting}.
        </h1>
        <p className="mt-4 text-lg leading-7 text-muted">{dict.dashboard.subtitle}</p>
      </div>

      <div className="mb-16 grid gap-4 sm:grid-cols-3">
        {quickLinks.map(({ key, icon: Icon, path }) => (
          <Link key={key} href={localePath(locale, path)} className="group">
            <Card className="h-full p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-standard)]">
              <Icon size={22} className="text-muted" />
              <h2 className="mt-5 text-xl font-semibold text-ink">
                {dict.common[key]}
              </h2>
              <span className="mt-2 inline-flex items-center gap-1 text-sm text-muted transition-colors group-hover:text-ink">
                {dict.lessons.startReading} <ArrowUpRight size={15} />
              </span>
            </Card>
          </Link>
        ))}
      </div>

      <section className="mb-16">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-strong">
            {dict.dashboard.quickStart}
          </h2>
          <Link
            href={localePath(locale, "dashboard/tools")}
            className="text-sm font-medium text-muted hover:text-ink"
          >
            {dict.dashboard.viewAll}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((calculator) => (
            <Link
              key={calculator.id}
              href={localePath(locale, `dashboard/tools/${calculator.id}`)}
              className="group"
            >
              <Card className="h-full p-5 transition-all duration-300 hover:-translate-y-1">
                <span className="text-xs font-medium uppercase tracking-wide text-faint">
                  {localize(categoryLabels[calculator.category], locale)}
                </span>
                <h3 className="mt-2 font-semibold text-ink">
                  {localize(calculator.title, locale)}
                </h3>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-ink-strong">
          {dict.dashboard.chapters}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {chapters.map((chapter) => (
            <Card key={chapter.id} className="p-6">
              <h3 className="text-lg font-semibold text-ink">
                {localize(chapter.title, locale)}
              </h3>
              <p className="mt-2 text-sm text-muted">
                {localize(chapter.description, locale)}
              </p>
              <p className="mt-4 text-xs text-faint">
                {lessons.filter((lesson) => lesson.chapter === chapter.id).length}{" "}
                {dict.lessons.title.toLowerCase()}
              </p>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">{dict.dashboard.glossaryHint}</p>
      </section>
    </div>
  );
}
