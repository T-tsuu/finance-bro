"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Printer } from "lucide-react";
import { Card } from "@/components/Card";
import { useDict, useI18n } from "@/lib/i18n/DictionaryProvider";
import { localize, localePath } from "@/lib/i18n/types";
import { adjacentLessons, headingIds, slugifyHeading } from "../lib/lessons";
import { chapterById } from "../lib/chapters";
import { LessonRenderer } from "./LessonRenderer";
import type { Lesson } from "../types";

export function LessonView({ lesson }: { lesson: Lesson }) {
  const { locale } = useI18n();
  const dict = useDict();
  const headings = headingIds(lesson.content[locale]);
  const { previous, next } = adjacentLessons(lesson.slug);
  const chapter = chapterById[lesson.chapter];

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <Link
        href={localePath(locale, "dashboard/lessons")}
        className="no-print mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={16} /> {dict.common.back}
      </Link>

      <div className="no-print mb-10 flex flex-wrap items-start justify-between gap-5">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
            {localize(chapter.title, locale)}
          </p>
          <h1 className="font-display text-4xl text-ink-strong sm:text-5xl">
            {localize(lesson.title, locale)}
          </h1>
          <p className="mt-4 text-lg leading-7 text-muted">
            {localize(lesson.summary, locale)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-all duration-300 hover:-translate-y-0.5"
        >
          <Printer size={16} /> {dict.common.print}
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <article className="print-full max-w-3xl rounded-2xl border border-line bg-surface px-6 py-4 shadow-[var(--shadow-whisper)] sm:px-10">
          <LessonRenderer markdown={lesson.content[locale]} />
          <p className="no-print mt-12 border-t border-line pt-6 text-xs text-faint">
            {dict.lessons.source}
          </p>
        </article>

        {headings.length > 0 && (
          <aside className="no-print lg:sticky lg:top-24 lg:self-start">
            <Card className="p-5">
              <h2 className="mb-3 text-sm font-semibold text-ink">
                {dict.lessons.onThisPage}
              </h2>
              <nav aria-label={dict.lessons.onThisPage}>
                <ul className="flex flex-col gap-2 text-sm">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${slugifyHeading(heading.title)}`}
                        className="text-muted transition-colors hover:text-ink"
                      >
                        {heading.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Card>
          </aside>
        )}
      </div>

      <nav
        className="no-print mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-8"
        aria-label={dict.lessons.allLessons}
      >
        {previous ? (
          <Link
            href={localePath(locale, `dashboard/lessons/${previous.slug}`)}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> {localize(previous.title, locale)}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={localePath(locale, `dashboard/lessons/${next.slug}`)}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
          >
            {localize(next.title, locale)} <ArrowRight size={16} />
          </Link>
        )}
      </nav>
    </div>
  );
}
