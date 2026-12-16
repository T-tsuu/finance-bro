/** Generic numerical helpers shared by the calculators. */

export function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/** Find a root of f on [low, high] by bisection. Throws if not bracketed. */
export function bisection(
  f: (x: number) => number,
  low: number,
  high: number,
  tolerance = 1e-9,
  maxIterations = 200,
): number {
  let a = low;
  let b = high;
  let fa = f(a);
  let fb = f(b);

  if (!Number.isFinite(fa) || !Number.isFinite(fb)) {
    throw new Error("Function is not finite at the search bounds");
  }
  if (fa * fb > 0) {
    throw new Error("Root is not bracketed by the given bounds");
  }

  for (let i = 0; i < maxIterations; i += 1) {
    const mid = (a + b) / 2;
    const fm = f(mid);
    if (Math.abs(fm) < tolerance || (b - a) / 2 < tolerance) return mid;
    if (fa * fm <= 0) {
      b = mid;
      fb = fm;
    } else {
      a = mid;
      fa = fm;
    }
  }
  return (a + b) / 2;
}

/** Net present value of a series of cash flows at rate `rate`. */
export function npv(rate: number, cashFlows: number[]): number {
  return cashFlows.reduce((sum, flow, period) => sum + flow / (1 + rate) ** period, 0);
}

/** Internal rate of return via bisection over a sane rate range. */
export function irr(cashFlows: number[]): number {
  const f = (rate: number) => npv(rate, cashFlows);
  try {
    return bisection(f, -0.999999, 10);
  } catch {
    throw new Error("Unable to determine the rate of return");
  }
}

/** Number of days between two dates using the UTC calendar. */
export function daysBetween(start: Date, end: Date): number {
  const a = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const b = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.round((b - a) / 86_400_000);
}
