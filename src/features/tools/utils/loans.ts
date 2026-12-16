import { bisection, round } from "./solvers";
import { annuityPaymentFromPresent } from "./annuities";

export type LoanRow = {
  period: number;
  opening: number;
  interest: number;
  principal: number;
  payment: number;
  closing: number;
};

/** Bullet repayment: interest each period, full principal at maturity. */
export function loanInFine(principal: number, rate: number, years: number): LoanRow[] {
  const rows: LoanRow[] = [];
  for (let period = 1; period <= years; period += 1) {
    const interest = round(principal * rate);
    const principalPaid = period === years ? principal : 0;
    rows.push({
      period,
      opening: round(principal),
      interest,
      principal: principalPaid,
      payment: round(interest + principalPaid),
      closing: round(principal - principalPaid),
    });
  }
  return rows;
}

/** Constant principal repayment: fixed amortization, decreasing interest. */
export function loanConstantPrincipal(
  principal: number,
  rate: number,
  years: number,
): LoanRow[] {
  const amortization = principal / years;
  const rows: LoanRow[] = [];
  let opening = principal;
  for (let period = 1; period <= years; period += 1) {
    const interest = opening * rate;
    const principalPaid = period === years ? opening : amortization;
    const closing = round(opening - principalPaid);
    rows.push({
      period,
      opening: round(opening),
      interest: round(interest),
      principal: round(principalPaid),
      payment: round(interest + principalPaid),
      closing,
    });
    opening -= principalPaid;
  }
  return rows;
}

/** Constant annuity repayment: fixed payment, growing amortization. */
export function loanConstantAnnuity(
  principal: number,
  rate: number,
  years: number,
): LoanRow[] {
  const payment = annuityPaymentFromPresent(principal, rate, years);
  const rows: LoanRow[] = [];
  let opening = principal;
  for (let period = 1; period <= years; period += 1) {
    const interest = opening * rate;
    const principalPaid =
      period === years ? opening : Math.max(0, payment - interest);
    const closing = round(opening - principalPaid);
    rows.push({
      period,
      opening: round(opening),
      interest: round(interest),
      principal: round(principalPaid),
      payment: round(interest + principalPaid),
      closing,
    });
    opening -= principalPaid;
  }
  return rows;
}

/** Loan rate implied by a present value and a constant annuity. */
export function impliedLoanRate(
  present: number,
  payment: number,
  years: number,
) {
  const f = (rate: number) =>
    rate === 0
      ? present / years - payment
      : (present * rate) / (1 - (1 + rate) ** -years) - payment;
  return round(bisection(f, -0.999, 10), 6);
}

/** Principal that a given constant annuity can repay. */
export function loanAmountFromAnnuity(
  payment: number,
  rate: number,
  years: number,
) {
  if (rate === 0) return round(payment * years);
  return round(payment * ((1 - (1 + rate) ** -years) / rate));
}

/** Duration implied by a present value and a constant annuity. */
export function loanTermFromAnnuity(
  present: number,
  payment: number,
  rate: number,
) {
  if (payment <= present * rate) {
    throw new Error("The annuity is too small to cover the interest");
  }
  if (rate === 0) return round(present / payment, 4);
  return round(-Math.log(1 - (present * rate) / payment) / Math.log(1 + rate), 4);
}

/** First amortization of a constant-annuity loan: A₁ = V₀·i / ((1+i)ⁿ − 1). */
export function firstAmortization(principal: number, rate: number, years: number) {
  if (rate === 0) return round(principal / years);
  return round((principal * rate) / ((1 + rate) ** years - 1));
}
