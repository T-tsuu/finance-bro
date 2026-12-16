import { bisection, round } from "./solvers";

/** Acquired value of end-of-period constant annuities. */
export function annuityFutureValue(payment: number, rate: number, periods: number) {
  if (rate === 0) return round(payment * periods);
  return round(payment * (((1 + rate) ** periods - 1) / rate));
}

/** Present value of end-of-period constant annuities. */
export function annuityPresentValue(payment: number, rate: number, periods: number) {
  if (rate === 0) return round(payment * periods);
  return round(payment * ((1 - (1 + rate) ** -periods) / rate));
}

/** Payment needed to reach a future value. */
export function annuityPaymentFromFuture(
  target: number,
  rate: number,
  periods: number,
) {
  if (rate === 0) return round(target / periods);
  return round((target * rate) / ((1 + rate) ** periods - 1));
}

/** Payment implied by a present value. */
export function annuityPaymentFromPresent(
  present: number,
  rate: number,
  periods: number,
) {
  if (rate === 0) return round(present / periods);
  return round((present * rate) / (1 - (1 + rate) ** -periods));
}

/** Number of periods needed to reach a future value. */
export function annuityPeriodsFromFuture(
  target: number,
  payment: number,
  rate: number,
) {
  if (rate === 0) return round(target / payment, 4);
  return round(Math.log(1 + (target * rate) / payment) / Math.log(1 + rate), 4);
}

/** Rate implied by a future value of annuities. */
export function annuityRateFromFuture(
  target: number,
  payment: number,
  periods: number,
) {
  const f = (rate: number) =>
    rate === 0
      ? payment * periods - target
      : payment * (((1 + rate) ** periods - 1) / rate) - target;
  return round(bisection(f, -0.999, 10), 6);
}

/** Interest produced by an annuity stream. */
export function annuityInterest(
  payment: number,
  periods: number,
  futureValue: number,
) {
  return round(futureValue - payment * periods);
}
