import { describe, expect, it } from "vitest";
import {
  firstAmortization,
  impliedLoanRate,
  loanAmountFromAnnuity,
  loanConstantAnnuity,
  loanConstantPrincipal,
  loanInFine,
  loanTermFromAnnuity,
} from "./loans";

describe("emprunt indivis — 100,000 over 5 years at 5%", () => {
  it("repays in fine", () => {
    const rows = loanInFine(100_000, 0.05, 5);
    expect(rows).toHaveLength(5);
    expect(rows[0]).toMatchObject({ interest: 5_000, principal: 0, payment: 5_000 });
    expect(rows[4]).toMatchObject({ interest: 5_000, principal: 100_000, payment: 105_000, closing: 0 });
  });

  it("repays with constant principal", () => {
    const rows = loanConstantPrincipal(100_000, 0.05, 5);
    expect(rows.map((row) => row.interest)).toEqual([5_000, 4_000, 3_000, 2_000, 1_000]);
    expect(rows.map((row) => row.payment)).toEqual([25_000, 24_000, 23_000, 22_000, 21_000]);
    expect(rows[4].closing).toBe(0);
  });

  it("repays with a constant annuity", () => {
    const rows = loanConstantAnnuity(100_000, 0.05, 5);
    // The course table truncates to 23,097.47; the exact value is 23,097.48.
    expect(rows[0].payment).toBeCloseTo(23_097.47, 1);
    expect(rows[0].interest).toBe(5_000);
    expect(rows[0].principal).toBeCloseTo(18_097.47, 1);
    expect(rows.every((row) => row.payment === rows[0].payment)).toBe(true);
    expect(rows[4].closing).toBe(0);
    expect(firstAmortization(100_000, 0.05, 5)).toBeCloseTo(18_097.47, 1);
  });

  it("solves the loan backwards", () => {
    expect(impliedLoanRate(100_000, 23_097.47, 5)).toBeCloseTo(0.05, 4);
    expect(loanAmountFromAnnuity(23_097.47, 0.05, 5)).toBeCloseTo(100_000, 1);
    expect(loanTermFromAnnuity(100_000, 23_097.47, 0.05)).toBeCloseTo(5, 3);
    expect(() => loanTermFromAnnuity(100_000, 4_000, 0.05)).toThrow();
  });
});
