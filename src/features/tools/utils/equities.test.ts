import { describe, expect, it } from "vitest";
import { actuarialShareValue, costOfEquity, gordonShapiro } from "./equities";

describe("share valuation", () => {
  it("computes the required return from the CAPM example", () => {
    expect(costOfEquity(0.09, 0.8, 0.15)).toBe(0.138);
  });

  it("computes the Gordon–Shapiro price", () => {
    const result = gordonShapiro(2, 0.1, 0.04);
    expect(result.nextDividend).toBe(2.08);
    expect(result.price).toBe(34.67);
    expect(() => gordonShapiro(2, 0.04, 0.04)).toThrow();
  });

  it("discounts dividends and the sale price", () => {
    expect(actuarialShareValue({ dividends: [2, 2], salePrice: 100, rate: 0.1 })).toBeCloseTo(
      86.12,
      2,
    );
  });
});
