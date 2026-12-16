import { round } from "./solvers";

/** Simple post-computed interest: I = C × t × n. */
export function simpleInterest(principal: number, rate: number, periods: number) {
  const interest = principal * rate * periods;
  return {
    interest: round(interest),
    finalValue: round(principal + interest),
  };
}

/** Simple interest using a day count over a 360-day commercial year. */
export function simpleInterestDays(
  principal: number,
  rate: number,
  days: number,
  basis = 360,
) {
  const interest = (principal * rate * days) / basis;
  return {
    interest: round(interest),
    finalValue: round(principal + interest),
  };
}

/** Simple interest using months over a 12-month year. */
export function simpleInterestMonths(
  principal: number,
  rate: number,
  months: number,
) {
  const interest = (principal * rate * months) / 12;
  return {
    interest: round(interest),
    finalValue: round(principal + interest),
  };
}

/** Pre-computed interest: the borrower receives E = C × (1 − t × n). */
export function precomputedLoan(faceValue: number, rate: number, periods: number) {
  const discount = faceValue * rate * periods;
  return {
    received: round(faceValue - discount),
    discount: round(discount),
    repay: round(faceValue),
  };
}

/** Effective rate of a pre-computed operation: t_eff = t / (1 − n·t). */
export function effectiveRateFromPrecomputed(rate: number, periods: number) {
  const denominator = 1 - periods * rate;
  if (denominator <= 0) {
    throw new Error("The pre-computed rate and duration are inconsistent");
  }
  return round(rate / denominator, 6);
}

/** Proportional rate: tₚ = t / p for p subdivisions of the year. */
export function proportionalRate(annualRate: number, subdivisions: number) {
  if (subdivisions <= 0) throw new Error("Subdivisions must be positive");
  return round(annualRate / subdivisions, 6);
}

/** Compound interest: Cₙ = C₀(1 + i)ⁿ. */
export function compoundInterest(principal: number, rate: number, years: number) {
  const finalValue = principal * (1 + rate) ** years;
  return {
    finalValue: round(finalValue),
    interest: round(finalValue - principal),
  };
}

/** Equivalent rate for a period k times shorter than a year. */
export function equivalentRate(annualRate: number, subdivisions: number) {
  if (subdivisions <= 0) throw new Error("Subdivisions must be positive");
  return round((1 + annualRate) ** (1 / subdivisions) - 1, 6);
}
