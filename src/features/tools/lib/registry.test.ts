import { describe, expect, it } from "vitest";
import { calculators, calculatorById, categoryOrder } from "./registry";

describe("calculator registry", () => {
  it("has unique ids and covers every category", () => {
    const ids = calculators.map((calculator) => calculator.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(calculators.length).toBeGreaterThanOrEqual(30);
    for (const category of categoryOrder) {
      expect(calculators.some((calculator) => calculator.category === category)).toBe(true);
    }
  });

  it("computes a valid result from every calculator's default inputs", () => {
    for (const calculator of calculators) {
      const inputs = Object.fromEntries(
        calculator.inputs.map((input) => [input.key, input.default]),
      );
      const result = calculator.compute(inputs);
      expect(Object.keys(result).length).toBeGreaterThan(0);
      for (const value of Object.values(result)) {
        expect(Number.isFinite(value)).toBe(true);
      }
      for (const output of calculator.outputs) {
        expect(result[output.key]).toBeDefined();
      }
    }
  });

  it("builds a non-empty schedule when one is declared", () => {
    for (const calculator of calculators) {
      if (!calculator.schedule) continue;
      const inputs = Object.fromEntries(
        calculator.inputs.map((input) => [input.key, input.default]),
      );
      const rows = calculator.schedule.build(inputs);
      expect(rows.length).toBeGreaterThan(0);
      for (const row of rows) {
        for (const column of calculator.schedule.columns) {
          expect(row[column.key]).toBeDefined();
        }
      }
    }
  });

  it("looks calculators up by id", () => {
    expect(calculatorById["capm"].title.en).toBe("Cost of equity (CAPM)");
    expect(calculatorById["unknown"]).toBeUndefined();
  });
});
