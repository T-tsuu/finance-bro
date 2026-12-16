import { describe, expect, it } from "vitest";
import {
  bondConstantAmortization,
  bondConstantAnnuity,
  bondInFine,
  bondTheoreticalAnnuity,
  bondValuation,
  couponAccrued,
  grossActuarialRate,
  issuerEffectiveCost,
} from "./bonds";

const base = { count: 1_000, nominal: 500, couponRate: 0.12, years: 5 };

describe("emprunt obligataire", () => {
  it("repays in fine", () => {
    const rows = bondInFine(base);
    expect(rows[0].interest).toBe(60_000);
    expect(rows[4].principalValue).toBe(500_000);
  });

  it("repays with constant amortization", () => {
    const rows = bondConstantAmortization(base);
    expect(rows.map((row) => row.bondsAmortized)).toEqual([200, 200, 200, 200, 200]);
    expect(rows.map((row) => row.interest)).toEqual([
      60_000, 48_000, 36_000, 24_000, 12_000,
    ]);
    expect(rows[0].annuity).toBe(160_000);
  });

  it("repays with a nearly constant annuity", () => {
    const rows = bondConstantAnnuity(base);
    expect(bondTheoreticalAnnuity(base)).toBeCloseTo(138_705, 0);
    expect(rows[0].bondsAmortized).toBe(157);
    expect(rows[0].annuity).toBe(138_500);
    expect(rows.reduce((sum, row) => sum + row.bondsAmortized, 0)).toBe(1_000);
  });

  it("values bonds and accrued coupons", () => {
    expect(couponAccrued(10_000, 0.06, 180)).toBe(295.89);
    expect(bondValuation(50, 500, 0.1, 5)).toBeCloseTo(500, 0);
  });

  it("computes investor yield and issuer cost", () => {
    expect(grossActuarialRate(499, 25, 510, 10)).toBeCloseTo(0.0518, 3);
    const cost = issuerEffectiveCost({
      count: 10_000,
      nominal: 500,
      couponRate: 0.05,
      years: 10,
      emission: 499,
      redemption: 510,
      issueFeesPerBond: 5,
      couponFeeRate: 0.02,
      redemptionFeesPerBond: 4,
    });
    expect(cost).toBeGreaterThan(0.05);
  });
});
