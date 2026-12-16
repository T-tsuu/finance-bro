import { ch01Lessons } from "./lessons-ch01";
import { ch02LessonsA } from "./lessons-ch02-a";
import { ch02LessonsB } from "./lessons-ch02-b";
import type { Lesson } from "../types";
import { chapters } from "./chapters";

export const lessons: Lesson[] = [...ch01Lessons, ...ch02LessonsA, ...ch02LessonsB].sort(
  (a, b) =>
    chapters.findIndex((c) => c.id === a.chapter) -
      chapters.findIndex((c) => c.id === b.chapter) ||
    a.order - b.order,
);

export const lessonBySlug: Record<string, Lesson> = Object.fromEntries(
  lessons.map((lesson) => [lesson.slug, lesson]),
);

export function lessonsForChapter(chapterId: string): Lesson[] {
  return lessons.filter((lesson) => lesson.chapter === chapterId);
}

export function adjacentLessons(slug: string) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null,
  };
}

/** Simple TOC from level-2 markdown headings in a lesson. */
export function headingIds(markdown: string) {
  return [...markdown.matchAll(/^## (.+)$/gm)].map((match) => ({
    title: match[1],
    id: slugifyHeading(match[1]),
  }));
}

export function slugifyHeading(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}
