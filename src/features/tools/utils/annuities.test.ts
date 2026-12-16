import { describe, expect, it } from "vitest";
import {
  annuityFutureValue,
  annuityInterest,
  annuityPaymentFromFuture,
  annuityPaymentFromPresent,
  annuityPeriodsFromFuture,
  annuityPresentValue,
  annuityRateFromFuture,
} from "./annuities";

describe("annuities", () => {
  it("computes the acquired value of the course example", () => {
    const value = annuityFutureValue(17_500, 0.08, 10);
    expect(value).toBeCloseTo(253_514.84, 1);
    expect(annuityInterest(17_500, 10, value)).toBeCloseTo(78_514.84, 1);
  });

  it("handles a zero rate", () => {
    expect(annuityFutureValue(100, 0, 5)).toBe(500);
    expect(annuityPresentValue(100, 0, 5)).toBe(500);
  });

  it("inverts the annuity formulas", () => {
    const target = annuityFutureValue(1_200, 0.06, 20);
    expect(annuityPeriodsFromFuture(target, 1_200, 0.06)).toBeCloseTo(20, 3);
    expect(annuityRateFromFuture(target, 1_200, 20)).toBeCloseTo(0.06, 4);
    expect(annuityPaymentFromFuture(10_000, 0.06, 10)).toBeCloseTo(758.68, 1);
    expect(annuityPaymentFromPresent(100_000, 0.05, 5)).toBeCloseTo(23_097.47, 1);
  });
});
