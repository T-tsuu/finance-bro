import { describe, expect, it } from "vitest";
import { futureValue, presentValue, solvePeriods, solveRate } from "./timeValue";

describe("time value of money", () => {
  it("capitalizes and discounts the CH02 example", () => {
    expect(futureValue(10_000, 0.1, 5)).toBe(16_105.1);
    expect(presentValue(20_000, 0.1, 5)).toBe(12_418.43);
  });

  it("solves for the number of periods and the rate", () => {
    expect(solvePeriods(10_000, 23_580, 0.1)).toBeCloseTo(9, 1);
    expect(solveRate(10_000, 16_105.1, 5)).toBeCloseTo(0.1, 4);
  });

  it("rejects invalid inputs", () => {
    expect(() => solvePeriods(0, 100, 0.1)).toThrow();
    expect(() => solveRate(100, 200, 0)).toThrow();
  });
});
