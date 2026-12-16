import { describe, expect, it } from "vitest";
import {
  compoundInterest,
  effectiveRateFromPrecomputed,
  equivalentRate,
  precomputedLoan,
  proportionalRate,
  simpleInterest,
  simpleInterestDays,
  simpleInterestMonths,
} from "./interest";

describe("simple interest", () => {
  it("computes interest and final value from the CH02 examples", () => {
    expect(simpleInterest(35_850, 0.11, 3)).toEqual({
      interest: 11_830.5,
      finalValue: 47_680.5,
    });
    expect(simpleInterest(1_000, 0.1, 2)).toEqual({
      interest: 200,
      finalValue: 1_200,
    });
  });

  it("uses a 360-day commercial year and 12-month year", () => {
    expect(simpleInterestDays(12_500, 0.105, 96).interest).toBe(350);
    expect(simpleInterestMonths(15_500, 0.095, 7).interest).toBe(858.96);
  });

  it("supports a 365-day basis", () => {
    expect(simpleInterestDays(10_000, 0.1, 365, 365).interest).toBe(1_000);
  });
});

describe("pre-computed operations", () => {
  it("computes the amount actually received", () => {
    expect(precomputedLoan(100_000, 0.06, 252 / 360)).toEqual({
      received: 95_800,
      discount: 4_200,
      repay: 100_000,
    });
  });

  it("converts a pre-computed rate to its effective equivalent", () => {
    expect(effectiveRateFromPrecomputed(0.1, 0.5)).toBe(0.105263);
    expect(() => effectiveRateFromPrecomputed(0.1, 10)).toThrow();
  });

  it("computes proportional rates", () => {
    expect(proportionalRate(0.12, 12)).toBe(0.01);
    expect(() => proportionalRate(0.12, 0)).toThrow();
  });
});

describe("compound interest", () => {
  it("capitalizes interest over ten years", () => {
    expect(compoundInterest(1_000, 0.06, 10).finalValue).toBe(1_790.85);
  });

  it("computes equivalent rates for shorter periods", () => {
    expect(equivalentRate(0.12, 12)).toBe(0.009489);
    expect(equivalentRate(0.12, 4)).toBe(0.028737);
  });
});
