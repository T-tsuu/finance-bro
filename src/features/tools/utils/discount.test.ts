import { describe, expect, it } from "vitest";
import {
  agio,
  commercialDiscount,
  daysFromPresentValue,
  rationalDiscount,
  realDiscountRate,
} from "./discount";

describe("bills of exchange", () => {
  it("computes the commercial discount and present value", () => {
    expect(commercialDiscount(14_400, 0.096, 45)).toEqual({
      discount: 172.8,
      presentValue: 14_227.2,
    });
  });

  it("computes the rational discount on the present value", () => {
    const result = rationalDiscount(40_000, 0.0578325, 4 / 12);
    expect(result.presentValue).toBeCloseTo(39_243.46, 1);
    expect(result.discount).toBeLessThan(771.1);
  });

  it("includes commissions and VAT in the agio", () => {
    const result = agio({
      nominalValue: 35_500,
      rate: 0.13,
      days: 108,
      commission: 2,
      vatRate: 0.09,
      bankDays: 1,
    });
    expect(result.discount).toBeCloseTo(1_397.32, 2);
    expect(result.agio).toBeCloseTo(result.discount + 2 + result.vat, 2);
    expect(result.netValue).toBeCloseTo(35_500 - result.agio, 2);
  });

  it("derives the true discount rate and maturity from known values", () => {
    expect(realDiscountRate(500, 10_000, 180)).toBe(0.1);
    expect(daysFromPresentValue(1_500, 1_420, 0.15)).toBeCloseTo(128, 0);
    expect(() => daysFromPresentValue(1_500, 1_420, 0)).toThrow();
  });
});
