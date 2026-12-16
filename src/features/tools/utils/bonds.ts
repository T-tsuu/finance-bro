import { annuityPaymentFromPresent } from "./annuities";
import { irr, round } from "./solvers";

export type BondOptions = {
  count: number;
  nominal: number;
  couponRate: number;
  years: number;
  redemption?: number;
  emission?: number;
};

export type BondRow = {
  period: number;
  openingBonds: number;
  openingValue: number;
  interest: number;
  bondsAmortized: number;
  principalValue: number;
  annuity: number;
};

function normalize(options: BondOptions) {
  const redemption = options.redemption ?? options.nominal;
  return { ...options, redemption };
}

export function couponPerBond(nominal: number, rate: number) {
  return round(nominal * rate);
}

/** In-fine bond loan: coupons each year, all bonds redeemed at maturity. */
export function bondInFine(options: BondOptions): BondRow[] {
  const { count, nominal, couponRate, years, redemption } = normalize(options);
  const rows: BondRow[] = [];
  for (let period = 1; period <= years; period += 1) {
    const interest = count * nominal * couponRate;
    const bonds = period === years ? count : 0;
    rows.push({
      period,
      openingBonds: count,
      openingValue: round(count * redemption),
      interest: round(interest),
      bondsAmortized: bonds,
      principalValue: round(bonds * redemption),
      annuity: round(interest + bonds * redemption),
    });
  }
  return rows;
}

/** Constant number of bonds redeemed each period. */
export function bondConstantAmortization(options: BondOptions): BondRow[] {
  const { count, nominal, couponRate, years, redemption } = normalize(options);
  const perPeriod = count / years;
  const rows: BondRow[] = [];
  let outstanding = count;
  for (let period = 1; period <= years; period += 1) {
    const interest = outstanding * nominal * couponRate;
    const bonds = period === years ? outstanding : Math.round(perPeriod);
    const principal = bonds * redemption;
    rows.push({
      period,
      openingBonds: outstanding,
      openingValue: round(outstanding * redemption),
      interest: round(interest),
      bondsAmortized: bonds,
      principalValue: round(principal),
      annuity: round(interest + principal),
    });
    outstanding -= bonds;
  }
  return rows;
}

/** Theoretically constant annuity, rounded into whole bonds each period. */
export function bondConstantAnnuity(options: BondOptions): BondRow[] {
  const { count, nominal, couponRate, years, redemption } = normalize(options);
  const annuity = annuityPaymentFromPresent(count * nominal, couponRate, years);
  const rows: BondRow[] = [];
  let outstanding = count;
  for (let period = 1; period <= years; period += 1) {
    const interest = outstanding * nominal * couponRate;
    const bonds =
      period === years
        ? outstanding
        : Math.min(outstanding, Math.round((annuity - interest) / redemption));
    const principal = bonds * redemption;
    rows.push({
      period,
      openingBonds: outstanding,
      openingValue: round(outstanding * redemption),
      interest: round(interest),
      bondsAmortized: bonds,
      principalValue: round(principal),
      annuity: round(interest + principal),
    });
    outstanding -= bonds;
  }
  return rows;
}

/** Theoretical annuity of a bond issue (course method, on nominal value). */
export function bondTheoreticalAnnuity(options: BondOptions) {
  const { count, nominal, couponRate, years } = normalize(options);
  return annuityPaymentFromPresent(count * nominal, couponRate, years);
}

/** Value of a bond: discounted coupons plus discounted redemption. */
export function bondValuation(
  coupon: number,
  redemption: number,
  rate: number,
  years: number,
) {
  let value = 0;
  for (let period = 1; period <= years; period += 1) {
    value += coupon / (1 + rate) ** period;
  }
  value += redemption / (1 + rate) ** years;
  return round(value);
}

/** Accrued coupon: VN × i × (days / basis). */
export function couponAccrued(
  nominal: number,
  rate: number,
  days: number,
  basis = 365,
) {
  return round((nominal * rate * days) / basis);
}

/** Taux actuariel brut: investor IRR from price, coupons and redemption. */
export function grossActuarialRate(
  price: number,
  coupon: number,
  redemption: number,
  years: number,
) {
  const flows = [-price, ...Array.from({ length: years - 1 }, () => coupon)];
  flows.push(coupon + redemption);
  return round(irr(flows), 6);
}

/** Issuer's effective cost (coût de revient), including issue and payment fees. */
export function issuerEffectiveCost(options: {
  count: number;
  nominal: number;
  couponRate: number;
  years: number;
  emission: number;
  redemption: number;
  issueFeesPerBond?: number;
  couponFeeRate?: number;
  redemptionFeesPerBond?: number;
}) {
  const {
    count,
    nominal,
    couponRate,
    years,
    emission,
    redemption,
    issueFeesPerBond = 0,
    couponFeeRate = 0,
    redemptionFeesPerBond = 0,
  } = options;
  const netProceeds = count * (emission - issueFeesPerBond);
  const coupon = count * nominal * couponRate * (1 + couponFeeRate);
  const flows = [-netProceeds, ...Array.from({ length: years - 1 }, () => coupon)];
  flows.push(coupon + count * (redemption + redemptionFeesPerBond));
  return round(irr(flows), 6);
}
