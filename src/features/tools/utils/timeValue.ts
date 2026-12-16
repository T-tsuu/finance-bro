import { bisection, round } from "./solvers";

/** Actualisation: C₀ = Cₙ / (1 + t)ⁿ. */
export function presentValue(futureValue: number, rate: number, years: number) {
  return round(futureValue / (1 + rate) ** years);
}

/** Capitalisation: Cₙ = C₀(1 + t)ⁿ. */
export function futureValue(present: number, rate: number, years: number) {
  return round(present * (1 + rate) ** years);
}

/** Solve the number of periods: n = ln(Cₙ/C₀) / ln(1 + t). */
export function solvePeriods(present: number, future: number, rate: number) {
  if (rate <= 0) throw new Error("Rate must be positive");
  if (present <= 0 || future <= 0) throw new Error("Values must be positive");
  return round(Math.log(future / present) / Math.log(1 + rate), 4);
}

/** Solve the rate: t = (Cₙ/C₀)^(1/n) − 1. */
export function solveRate(present: number, future: number, years: number) {
  if (present <= 0 || future <= 0 || years <= 0) {
    throw new Error("Values and duration must be positive");
  }
  return round((future / present) ** (1 / years) - 1, 6);
}

/** Solve the rate numerically when a direct formula is unavailable. */
export function solveRateNumerical(
  target: number,
  getValue: (rate: number) => number,
) {
  return round(bisection((rate) => getValue(rate) - target, -0.99, 10), 6);
}
