import { round } from "./solvers";

/** Actuarial valuation: discounted dividends plus discounted sale price. */
export function actuarialShareValue(options: {
  dividends: number[];
  salePrice: number;
  rate: number;
}) {
  const { dividends, salePrice, rate } = options;
  let value = salePrice / (1 + rate) ** dividends.length;
  dividends.forEach((dividend, index) => {
    value += dividend / (1 + rate) ** (index + 1);
  });
  return round(value);
}

/** Gordon–Shapiro: P₀ = D₁ / (k − g), with D₁ = D₀(1 + g). */
export function gordonShapiro(lastDividend: number, requiredRate: number, growth: number) {
  if (requiredRate <= growth) {
    throw new Error("The required rate must exceed the growth rate");
  }
  const nextDividend = lastDividend * (1 + growth);
  return {
    price: round(nextDividend / (requiredRate - growth)),
    nextDividend: round(nextDividend),
  };
}

/** Cost of equity (MEDF / CAPM): Kₑ = Rƒ + β(Rₘ − Rƒ). */
export function costOfEquity(riskFree: number, beta: number, marketReturn: number) {
  return round(riskFree + beta * (marketReturn - riskFree), 6);
}
