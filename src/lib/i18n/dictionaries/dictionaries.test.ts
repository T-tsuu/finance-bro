import { describe, expect, it } from "vitest";
import en from "./en.json";
import fr from "./fr.json";
import ar from "./ar.json";

function flatten(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return [prefix];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      flatten(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [];
}

describe("dictionaries", () => {
  it("share the exact same key structure", () => {
    const enKeys = flatten(en).sort();
    expect(flatten(fr).sort()).toEqual(enKeys);
    expect(flatten(ar).sort()).toEqual(enKeys);
  });

  it("have no empty translations", () => {
    for (const dict of [en, fr, ar]) {
      for (const key of flatten(dict)) {
        const value = key
          .split(".")
          .reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], dict);
        expect(typeof value).toBe("string");
        expect((value as string).trim().length).toBeGreaterThan(0);
      }
    }
  });
});
