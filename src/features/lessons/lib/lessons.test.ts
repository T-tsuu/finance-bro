import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/types";
import { chapters } from "./chapters";
import { adjacentLessons, headingIds, lessons, lessonBySlug } from "./lessons";

describe("lessons", () => {
  it("covers both chapters with unique slugs", () => {
    const slugs = lessons.map((lesson) => lesson.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const chapter of chapters) {
      expect(lessons.some((lesson) => lesson.chapter === chapter.id)).toBe(true);
    }
    expect(lessons.length).toBeGreaterThanOrEqual(16);
  });

  it("has a complete translation for every lesson", () => {
    for (const lesson of lessons) {
      for (const locale of locales) {
        expect(lesson.title[locale].trim().length).toBeGreaterThan(0);
        expect(lesson.summary[locale].trim().length).toBeGreaterThan(0);
        expect(lesson.content[locale].length).toBeGreaterThan(300);
      }
    }
  });

  it("extracts headings and navigates between lessons", () => {
    expect(headingIds(lessons[0].content.en).length).toBeGreaterThan(1);
    expect(lessonBySlug["annuities"].title.en).toBe("Annuities");
    const first = adjacentLessons(lessons[0].slug);
    expect(first.previous).toBeNull();
    expect(first.next).not.toBeNull();
  });
});
