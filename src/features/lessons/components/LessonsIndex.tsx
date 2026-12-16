"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/Card";
import { useDict, useI18n } from "@/lib/i18n/DictionaryProvider";
import { localize, localePath } from "@/lib/i18n/types";
import { chapters } from "../lib/chapters";
import { lessons } from "../lib/lessons";

export function LessonsIndex() {
  const { locale } = useI18n();
  const dict = useDict();

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-12 max-w-2xl">
        <h1 className="font-display text-4xl text-ink-strong sm:text-5xl">
          {dict.lessons.title}
        </h1>
        <p className="mt-5 text-lg leading-7 text-muted">{dict.lessons.subtitle}</p>
      </div>

      {chapters.map((chapter) => (
        <section key={chapter.id} className="mb-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-strong">
              {localize(chapter.title, locale)}
            </h2>
            <p className="text-sm text-muted">{localize(chapter.description, locale)}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lessons
              .filter((lesson) => lesson.chapter === chapter.id)
              .map((lesson) => (
                <Link
                  key={lesson.slug}
                  href={localePath(locale, `dashboard/lessons/${lesson.slug}`)}
                  className="group"
                >
                  <Card className="h-full p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-standard)]">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wide text-faint">
                        {dict.lessons.chapterLabel} {lesson.order}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-ink">
                      {localize(lesson.title, locale)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {localize(lesson.summary, locale)}
                    </p>
                  </Card>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
