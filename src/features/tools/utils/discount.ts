import { round } from "./solvers";

/** Commercial discount: E = Vₙ × t × n / basis. */
export function commercialDiscount(
  nominalValue: number,
  rate: number,
  days: number,
  basis = 360,
) {
  const discount = (nominalValue * rate * days) / basis;
  return {
    discount: round(discount),
    presentValue: round(nominalValue - discount),
  };
}

/** Rational discount is computed on the present value, not the nominal value. */
export function rationalDiscount(
  nominalValue: number,
  rate: number,
  periods: number,
) {
  const presentValue = nominalValue / (1 + rate * periods);
  return {
    presentValue: round(presentValue),
    discount: round(nominalValue - presentValue),
  };
}

/** Agio = discount + commissions + VAT, and the net amount received. */
export function agio(options: {
  nominalValue: number;
  rate: number;
  days: number;
  commission?: number;
  vatRate?: number;
  basis?: number;
  bankDays?: number;
}) {
  const {
    nominalValue,
    rate,
    days,
    commission = 0,
    vatRate = 0,
    basis = 360,
    bankDays = 0,
  } = options;
  const totalDays = days + bankDays;
  const discount = (nominalValue * rate * totalDays) / basis;
  const vat = (discount + commission) * vatRate;
  const totalAgio = discount + commission + vat;
  return {
    discount: round(discount),
    commission: round(commission),
    vat: round(vat),
    agio: round(totalAgio),
    netValue: round(nominalValue - totalAgio),
  };
}

/** True discount rate of an operation including all charges. */
export function realDiscountRate(
  agioAmount: number,
  nominalValue: number,
  days: number,
  basis = 360,
) {
  const denominator = (nominalValue * days) / basis;
  if (denominator <= 0) throw new Error("Days must be positive");
  return round(agioAmount / denominator, 6);
}

/** Maturity (in days) from a known present value under commercial discount. */
export function daysFromPresentValue(
  nominalValue: number,
  presentValue: number,
  rate: number,
  basis = 360,
) {
  const discount = nominalValue - presentValue;
  if (rate <= 0) throw new Error("Rate must be positive");
  return round((discount * basis) / (nominalValue * rate), 4);
}
