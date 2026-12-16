import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/types";
import { glossaryById, glossaryEntries } from "./glossary-data";

describe("glossary data", () => {
  it("has unique ids and complete translations", () => {
    const ids = glossaryEntries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const entry of glossaryEntries) {
      for (const locale of locales) {
        expect(entry.term[locale].trim().length).toBeGreaterThan(0);
        expect(entry.definition[locale].trim().length).toBeGreaterThan(10);
      }
    }
  });

  it("looks terms up by id", () => {
    expect(glossaryById["arbitrage"].term.en).toBe("Arbitrage");
    expect(glossaryById["missing"]).toBeUndefined();
  });
});
