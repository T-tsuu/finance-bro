import type { Calculator, ScheduleDef } from "../types";
import {
  firstAmortization,
  impliedLoanRate,
  loanAmountFromAnnuity,
  loanConstantAnnuity,
  loanConstantPrincipal,
  loanInFine,
  loanTermFromAnnuity,
} from "../utils/loans";
import {
  bondConstantAmortization,
  bondConstantAnnuity,
  bondInFine,
  bondTheoreticalAnnuity,
  bondValuation,
  couponAccrued,
  grossActuarialRate,
  issuerEffectiveCost,
} from "../utils/bonds";
import { actuarialShareValue, costOfEquity, gordonShapiro } from "../utils/equities";
import { input, lt, n, numbers, rate } from "./helpers";

const loanColumns: ScheduleDef = {
  columns: [
    { key: "period", label: lt("Year", "Année", "السنة") },
    { key: "opening", label: lt("Opening balance", "Capital restant dû", "أصل الدين في البداية") },
    { key: "interest", label: lt("Interest", "Intérêts", "الفوائد") },
    { key: "principal", label: lt("Principal", "Amortissement", "القسط الأصلي") },
    { key: "payment", label: lt("Payment", "Annuité", "الدفعة") },
    { key: "closing", label: lt("Closing balance", "Capital restant dû (fin)", "أصل الدين في النهاية") },
  ],
  build: (v) => loanConstantAnnuity(n(v.capital), rate(v.rate), n(v.years)),
};

const bondColumns = (build: ScheduleDef["build"]): ScheduleDef => ({
  columns: [
    { key: "period", label: lt("Year", "Année", "السنة") },
    { key: "openingBonds", label: lt("Bonds outstanding", "Obligations en circulation", "السندات القائمة") },
    { key: "openingValue", label: lt("Debt value", "Valeur de la dette", "قيمة الدين") },
    { key: "interest", label: lt("Interest", "Intérêts", "الفوائد") },
    { key: "bondsAmortized", label: lt("Bonds redeemed", "Obligations amorties", "السندات المطفأة") },
    { key: "principalValue", label: lt("Principal value", "Principal en valeur", "قيمة الأصل") },
    { key: "annuity", label: lt("Payment", "Annuité", "الدفعة") },
  ],
  build,
});

const bondInputs = [
  input("count", lt("Number of bonds", "Nombre d'obligations", "عدد السندات"), 1_000),
  input("nominal", lt("Nominal value per bond", "Valeur nominale", "القيمة الاسمية"), 500),
  input("coupon", lt("Coupon rate", "Taux facial", "معدل الكوبون"), 12, { suffix: "%" }),
  input("years", lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), 5),
  input("redemption", lt("Redemption value", "Valeur de remboursement", "قيمة الاسترداد"), 500),
];

export const creditCalculators: Calculator[] = [
  {
    id: "loan-in-fine",
    category: "loans",
    title: lt("Loan repaid in fine", "Emprunt remboursé in fine", "قرض مُسدّد في النهاية"),
    description: lt("Interest only during the loan; the whole principal is repaid at maturity.", "Intérêts seuls pendant la durée ; tout le capital est remboursé à l'échéance.", "فوائد فقط خلال المدة؛ يُسدّد كامل الأصل عند الاستحقاق."),
    formula: lt("Annuitéₙ = C₀·i + C₀", "Annuitéₙ = C₀·i + C₀", "الدفعةₙ = C₀·i + C₀"),
    inputs: [
      input("capital", lt("Amount borrowed (V₀)", "Montant emprunté (V₀)", "المبلغ المقترض (V₀)"), 100_000),
      input("rate", lt("Annual rate (i)", "Taux annuel (i)", "المعدل السنوي (i)"), 5, { suffix: "%" }),
      input("years", lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), 5),
    ],
    outputs: [
      { key: "interest", label: lt("Annual interest", "Intérêt annuel", "الفائدة السنوية"), emphasis: true },
      { key: "finalPayment", label: lt("Final payment", "Dernière annuité", "الدفعة الأخيرة") },
    ],
    compute: (v) => {
      const rows = loanInFine(n(v.capital), rate(v.rate), n(v.years));
      return { interest: rows[0].interest, finalPayment: rows[rows.length - 1].payment };
    },
    schedule: { ...loanColumns, build: (v) => loanInFine(n(v.capital), rate(v.rate), n(v.years)) },
  },
  {
    id: "loan-constant-principal",
    category: "loans",
    title: lt("Constant principal repayment", "Remboursement à amortissement constant", "سداد بأصل ثابت"),
    description: lt("The same part of the principal is repaid every period; interest decreases.", "La même fraction du capital est remboursée chaque période ; les intérêts diminuent.", "يُسدّد نفس جزء الأصل كل فترة؛ وتتناقص الفوائد."),
    formula: lt("A = V₀ / n  ·  aₖ = A + Iₖ", "A = V₀ / n  ·  aₖ = A + Iₖ", "A = V₀ / n  ·  aₖ = A + Iₖ"),
    inputs: [
      input("capital", lt("Amount borrowed (V₀)", "Montant emprunté (V₀)", "المبلغ المقترض (V₀)"), 100_000),
      input("rate", lt("Annual rate (i)", "Taux annuel (i)", "المعدل السنوي (i)"), 5, { suffix: "%" }),
      input("years", lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), 5),
    ],
    outputs: [
      { key: "amortization", label: lt("Annual amortization", "Amortissement annuel", "الإطفاء السنوي"), emphasis: true },
      { key: "firstPayment", label: lt("First payment", "Première annuité", "الدفعة الأولى") },
      { key: "lastPayment", label: lt("Last payment", "Dernière annuité", "الدفعة الأخيرة") },
    ],
    compute: (v) => {
      const rows = loanConstantPrincipal(n(v.capital), rate(v.rate), n(v.years));
      return {
        amortization: rows[0].principal,
        firstPayment: rows[0].payment,
        lastPayment: rows[rows.length - 1].payment,
      };
    },
    schedule: { ...loanColumns, build: (v) => loanConstantPrincipal(n(v.capital), rate(v.rate), n(v.years)) },
  },
  {
    id: "loan-constant-annuity",
    category: "loans",
    title: lt("Constant annuity repayment", "Remboursement à annuité constante", "سداد بقسط ثابت"),
    description: lt("A fixed payment each period; the principal repaid gradually increases.", "Un paiement fixe chaque période ; la part du capital remboursée augmente.", "دفعة ثابتة كل فترة؛ ويزداد جزء الأصل المُسدّد تدريجياً."),
    formula: lt("a = V₀·i / (1 − (1+i)⁻ⁿ)", "a = V₀·i / (1 − (1+i)⁻ⁿ)", "a = V₀·i / (1 − (1+i)⁻ⁿ)"),
    inputs: [
      input("capital", lt("Amount borrowed (V₀)", "Montant emprunté (V₀)", "المبلغ المقترض (V₀)"), 100_000),
      input("rate", lt("Annual rate (i)", "Taux annuel (i)", "المعدل السنوي (i)"), 5, { suffix: "%" }),
      input("years", lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), 5),
    ],
    outputs: [
      { key: "payment", label: lt("Constant payment", "Annuité constante", "القسط الثابت"), emphasis: true },
      { key: "firstPrincipal", label: lt("First amortization", "Premier amortissement", "أول إطفاء") },
      { key: "totalInterest", label: lt("Total interest", "Intérêts totaux", "إجمالي الفوائد") },
    ],
    compute: (v) => {
      const rows = loanConstantAnnuity(n(v.capital), rate(v.rate), n(v.years));
      return {
        payment: rows[0].payment,
        firstPrincipal: firstAmortization(n(v.capital), rate(v.rate), n(v.years)),
        totalInterest: Math.round(rows.reduce((sum, row) => sum + row.interest, 0) * 100) / 100,
      };
    },
    schedule: loanColumns,
  },
  {
    id: "loan-implied-rate",
    category: "loans",
    title: lt("Implied loan rate", "Taux implicite de l'emprunt", "المعدل الضمني للقرض"),
    description: lt("Find the interest rate from the amount borrowed and the constant payment.", "Trouver le taux connaissant le montant emprunté et l'annuité constante.", "إيجاد المعدل من مبلغ القرض والقسط الثابت."),
    formula: lt("Resolve  V₀ = a·(1 − (1+i)⁻ⁿ)/i", "Résoudre  V₀ = a·(1 − (1+i)⁻ⁿ)/i", "حل  V₀ = a·(1 − (1+i)⁻ⁿ)/i"),
    inputs: [
      input("capital", lt("Amount borrowed (V₀)", "Montant emprunté (V₀)", "المبلغ المقترض (V₀)"), 100_000),
      input("payment", lt("Constant payment (a)", "Annuité constante (a)", "القسط الثابت (a)"), 23_097.47),
      input("years", lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), 5),
    ],
    outputs: [{ key: "rate", label: lt("Loan rate (i)", "Taux de l'emprunt (i)", "معدل القرض (i)"), format: "percent", emphasis: true }],
    compute: (v) => ({ rate: impliedLoanRate(n(v.capital), n(v.payment), n(v.years)) }),
  },
  {
    id: "loan-implied-amount",
    category: "loans",
    title: lt("Amount implied by a payment", "Montant implicite de l'annuité", "المبلغ المستنتج من القسط"),
    description: lt("How much can be borrowed given a payment, rate and term?", "Quel montant peut-on emprunter avec une annuité, un taux et une durée donnés ?", "كم يمكن اقتراضه مقابل قسط ومعدل ومدة معلومين؟"),
    formula: lt("V₀ = a × (1 − (1+i)⁻ⁿ) / i", "V₀ = a × (1 − (1+i)⁻ⁿ) / i", "V₀ = a × (1 − (1+i)⁻ⁿ) / i"),
    inputs: [
      input("payment", lt("Constant payment (a)", "Annuité constante (a)", "القسط الثابت (a)"), 23_097.47),
      input("rate", lt("Annual rate (i)", "Taux annuel (i)", "المعدل السنوي (i)"), 5, { suffix: "%" }),
      input("years", lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), 5),
    ],
    outputs: [{ key: "capital", label: lt("Amount borrowed (V₀)", "Montant emprunté (V₀)", "المبلغ المقترض (V₀)"), emphasis: true }],
    compute: (v) => ({ capital: loanAmountFromAnnuity(n(v.payment), rate(v.rate), n(v.years)) }),
  },
  {
    id: "loan-implied-term",
    category: "loans",
    title: lt("Term implied by a payment", "Durée implicite de l'emprunt", "المدة المستنتجة من القسط"),
    description: lt("Find the number of years needed to repay a loan with a given payment.", "Trouver la durée nécessaire pour rembourser un emprunt avec une annuité donnée.", "إيجاد عدد السنوات اللازمة لسداد قرض بقسط معلوم."),
    formula: lt("n = −ln(1 − V₀·i/a) / ln(1+i)", "n = −ln(1 − V₀·i/a) / ln(1+i)", "n = −ln(1 − V₀·i/a) / ln(1+i)"),
    inputs: [
      input("capital", lt("Amount borrowed (V₀)", "Montant emprunté (V₀)", "المبلغ المقترض (V₀)"), 100_000),
      input("payment", lt("Constant payment (a)", "Annuité constante (a)", "القسط الثابت (a)"), 23_097.47),
      input("rate", lt("Annual rate (i)", "Taux annuel (i)", "المعدل السنوي (i)"), 5, { suffix: "%" }),
    ],
    outputs: [{ key: "years", label: lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), emphasis: true }],
    compute: (v) => ({ years: loanTermFromAnnuity(n(v.capital), n(v.payment), rate(v.rate)) }),
  },
  {
    id: "bond-in-fine",
    category: "bonds",
    title: lt("Bond issue — in fine", "Emprunt obligataire — in fine", "إصدار سندات — في النهاية"),
    description: lt("Coupons paid every year; all bonds redeemed at maturity.", "Coupons servis chaque année ; toutes les obligations remboursées à l'échéance.", "كوبونات تُدفع سنوياً؛ جميع السندات تُسترد عند الاستحقاق."),
    formula: lt("Coupon = Vₙ × i  ·  Intérêts = N × Vₙ × i", "Coupon = Vₙ × i  ·  Intérêts = N × Vₙ × i", "الكوبون = Vₙ × i  ·  الفوائد = N × Vₙ × i"),
    inputs: bondInputs,
    outputs: [
      { key: "coupon", label: lt("Coupon per bond", "Coupon par obligation", "كوبون السند"), emphasis: true },
      { key: "interest", label: lt("Annual interest", "Intérêts annuels", "الفوائد السنوية") },
    ],
    compute: (v) => {
      const rows = bondInFine({
        count: n(v.count), nominal: n(v.nominal), couponRate: rate(v.coupon),
        years: n(v.years), redemption: n(v.redemption),
      });
      return { coupon: Math.round(n(v.nominal) * rate(v.coupon) * 100) / 100, interest: rows[0].interest };
    },
    schedule: bondColumns((v) => bondInFine({
      count: n(v.count), nominal: n(v.nominal), couponRate: rate(v.coupon),
      years: n(v.years), redemption: n(v.redemption),
    })),
  },
  {
    id: "bond-constant-amortization",
    category: "bonds",
    title: lt("Bond issue — constant amortization", "Emprunt obligataire — amortissement constant", "إصدار سندات — إطفاء ثابت"),
    description: lt("A constant number of bonds is redeemed each period.", "Un nombre constant d'obligations est remboursé chaque période.", "عدد ثابت من السندات يُسترد كل فترة."),
    formula: lt("nₖ = N / nombre de périodes", "nₖ = N / nombre de périodes", "nₖ = N / عدد الفترات"),
    inputs: bondInputs,
    outputs: [
      { key: "perPeriod", label: lt("Bonds redeemed per year", "Obligations amorties par an", "السندات المُستردة سنوياً"), emphasis: true },
      { key: "firstPayment", label: lt("First payment", "Première annuité", "الدفعة الأولى") },
    ],
    compute: (v) => {
      const rows = bondConstantAmortization({
        count: n(v.count), nominal: n(v.nominal), couponRate: rate(v.coupon),
        years: n(v.years), redemption: n(v.redemption),
      });
      return { perPeriod: n(v.count) / n(v.years), firstPayment: rows[0].annuity };
    },
    schedule: bondColumns((v) => bondConstantAmortization({
      count: n(v.count), nominal: n(v.nominal), couponRate: rate(v.coupon),
      years: n(v.years), redemption: n(v.redemption),
    })),
  },
  {
    id: "bond-constant-annuity",
    category: "bonds",
    title: lt("Bond issue — constant annuity", "Emprunt obligataire — annuité constante", "إصدار سندات — قسط ثابت"),
    description: lt("A near-constant annuity, rounded into whole bonds each period.", "Une annuité quasi constante, arrondie en obligations entières chaque période.", "قسط شبه ثابت، يُقرّب إلى سندات كاملة كل فترة."),
    formula: lt("a = V₀·i / (1 − (1+i)⁻ⁿ)", "a = V₀·i / (1 − (1+i)⁻ⁿ)", "a = V₀·i / (1 − (1+i)⁻ⁿ)"),
    inputs: bondInputs,
    outputs: [
      { key: "annuity", label: lt("Theoretical annuity", "Annuité théorique", "القسط النظري"), emphasis: true },
      { key: "firstPayment", label: lt("First actual payment", "Première annuité réelle", "أول دفعة فعلية") },
    ],
    compute: (v) => {
      const options = {
        count: n(v.count), nominal: n(v.nominal), couponRate: rate(v.coupon),
        years: n(v.years), redemption: n(v.redemption),
      };
      const rows = bondConstantAnnuity(options);
      return { annuity: bondTheoreticalAnnuity(options), firstPayment: rows[0].annuity };
    },
    schedule: bondColumns((v) => bondConstantAnnuity({
      count: n(v.count), nominal: n(v.nominal), couponRate: rate(v.coupon),
      years: n(v.years), redemption: n(v.redemption),
    })),
  },
  {
    id: "bond-tab",
    category: "bonds",
    title: lt("Gross actuarial rate (TAB)", "Taux actuariel brut (TAB)", "المعدل الاكتوار الإجمالي"),
    description: lt("The investor's true yield given the purchase price, coupons and redemption.", "Le rendement réel de l'investisseur connaissant le prix, les coupons et le remboursement.", "العائد الحقيقي للمستثمر معروفاً السعر والكوبونات والاسترداد."),
    formula: lt("P = Σ coupon/(1+t)ᵏ + Vᵣ/(1+t)ⁿ", "P = Σ coupon/(1+t)ᵏ + Vᵣ/(1+t)ⁿ", "P = Σ كوبون/(1+t)ᵏ + Vᵣ/(1+t)ⁿ"),
    inputs: [
      input("price", lt("Purchase price", "Prix d'achat", "سعر الشراء"), 499),
      input("coupon", lt("Annual coupon", "Coupon annuel", "الكوبون السنوي"), 25),
      input("redemption", lt("Redemption value", "Valeur de remboursement", "قيمة الاسترداد"), 510),
      input("years", lt("Years to maturity", "Années restantes", "السنوات المتبقية"), 10),
    ],
    outputs: [{ key: "rate", label: lt("Gross actuarial rate", "Taux actuariel brut", "المعدل الاكتوار الإجمالي"), format: "percent", emphasis: true }],
    compute: (v) => ({ rate: grossActuarialRate(n(v.price), n(v.coupon), n(v.redemption), n(v.years)) }),
  },
  {
    id: "bond-issuer-cost",
    category: "bonds",
    title: lt("Issuer's effective cost", "Taux de revient de l'émission", "تكلفة الإصدار الفعلية"),
    description: lt("The issuer's real cost after issue fees, coupon fees and redemption fees.", "Le coût réel pour l'émetteur après frais d'émission, de coupon et de remboursement.", "التكلفة الحقيقية للمُصدر بعد رسوم الإصدار والكوبون والاسترداد."),
    formula: lt("IRR des flux nets de l'émetteur", "IRR des flux nets de l'émetteur", "معدل العائد الداخلي لتدفقات المُصدر"),
    inputs: [
      input("count", lt("Number of bonds", "Nombre d'obligations", "عدد السندات"), 10_000),
      input("nominal", lt("Nominal value", "Valeur nominale", "القيمة الاسمية"), 500),
      input("coupon", lt("Coupon rate", "Taux facial", "معدل الكوبون"), 5, { suffix: "%" }),
      input("years", lt("Duration (years)", "Durée (années)", "المدة (سنوات)"), 10),
      input("emission", lt("Issue price", "Prix d'émission", "سعر الإصدار"), 499),
      input("redemption", lt("Redemption value", "Valeur de remboursement", "قيمة الاسترداد"), 510),
      input("issueFees", lt("Issue fees per bond", "Frais d'émission par obligation", "رسوم الإصدار لكل سند"), 5),
      input("couponFee", lt("Coupon fee rate", "Frais sur coupon", "نسبة رسوم الكوبون"), 2, { suffix: "%" }),
      input("redemptionFees", lt("Redemption fees per bond", "Frais de remboursement", "رسوم الاسترداد لكل سند"), 4),
    ],
    outputs: [{ key: "cost", label: lt("Effective cost", "Taux de revient", "التكلفة الفعلية"), format: "percent", emphasis: true }],
    compute: (v) => ({
      cost: issuerEffectiveCost({
        count: n(v.count), nominal: n(v.nominal), couponRate: rate(v.coupon),
        years: n(v.years), emission: n(v.emission), redemption: n(v.redemption),
        issueFeesPerBond: n(v.issueFees), couponFeeRate: rate(v.couponFee),
        redemptionFeesPerBond: n(v.redemptionFees),
      }),
    }),
  },
  {
    id: "bond-valuation",
    category: "bonds",
    title: lt("Bond valuation", "Valorisation d'une obligation", "تقييم السند"),
    description: lt("Present value of the future coupons and redemption payment.", "Valeur actuelle des coupons et du remboursement futurs.", "القيمة الحالية للكوبونات والاسترداد المستقبليين."),
    formula: lt("V₀ = Σ coupon/(1+t)ᵏ + Vᵣ/(1+t)ⁿ", "V₀ = Σ coupon/(1+t)ᵏ + Vᵣ/(1+t)ⁿ", "V₀ = Σ كوبون/(1+t)ᵏ + Vᵣ/(1+t)ⁿ"),
    inputs: [
      input("coupon", lt("Annual coupon", "Coupon annuel", "الكوبون السنوي"), 50),
      input("redemption", lt("Redemption value", "Valeur de remboursement", "قيمة الاسترداد"), 500),
      input("rate", lt("Market rate", "Taux du marché", "معدل السوق"), 10, { suffix: "%" }),
      input("years", lt("Years to maturity", "Années restantes", "السنوات المتبقية"), 5),
    ],
    outputs: [{ key: "value", label: lt("Bond value", "Valeur de l'obligation", "قيمة السند"), emphasis: true }],
    compute: (v) => ({ value: bondValuation(n(v.coupon), n(v.redemption), rate(v.rate), n(v.years)) }),
  },
  {
    id: "coupon-accrued",
    category: "bonds",
    title: lt("Accrued coupon", "Coupon couru", "الكوبون المستحق"),
    description: lt("Prorata of coupon between the last payment and the settlement date.", "Prorata du coupon entre le dernier paiement et la date de règlement.", "نسبة من الكوبون بين آخر دفعة وتاريخ التسوية."),
    formula: lt("Coupon couru = Vₙ × i × J / base", "Coupon couru = Vₙ × i × J / base", "الكوبون المستحق = Vₙ × i × J / الأساس"),
    inputs: [
      input("nominal", lt("Nominal value (Vₙ)", "Valeur nominale (Vₙ)", "القيمة الاسمية (Vₙ)"), 10_000),
      input("rate", lt("Coupon rate (i)", "Taux facial (i)", "معدل الكوبون (i)"), 6, { suffix: "%" }),
      input("days", lt("Days accrued (J)", "Jours courus (J)", "الأيام المستحقة (J)"), 180),
      input("basis", lt("Day-count basis", "Base de calcul", "أساس الاحتساب"), 365, {
        options: [{ value: "365", label: lt("365 days", "365 jours", "365 يوماً") }, { value: "360", label: lt("360 days", "360 jours", "360 يوماً") }],
      }),
    ],
    outputs: [{ key: "value", label: lt("Accrued coupon", "Coupon couru", "الكوبون المستحق"), emphasis: true }],
    compute: (v) => ({ value: couponAccrued(n(v.nominal), rate(v.rate), n(v.days), n(v.basis)) }),
  },
  {
    id: "share-actuarial",
    category: "equities",
    title: lt("Actuarial share valuation", "Valorisation actuarielle d'une action", "التقييم الاكتواري للسهم"),
    description: lt("Present value of future dividends plus the expected sale price.", "Valeur actuelle des dividendes futurs et du prix de vente attendu.", "القيمة الحالية لتوزيعات الأرباح وسعر البيع المتوقع."),
    formula: lt("P₀ = Σ Dₜ/(1+k)ᵗ + Pₙ/(1+k)ⁿ", "P₀ = Σ Dₜ/(1+k)ᵗ + Pₙ/(1+k)ⁿ", "P₀ = Σ Dₜ/(1+k)ᵗ + Pₙ/(1+k)ⁿ"),
    inputs: [
      input("dividends", lt("Dividends (comma separated)", "Dividendes (séparés par des virgules)", "التوزيعات (يفصل بينها بفاصلة)"), "2, 2.5", { format: "text" }),
      input("salePrice", lt("Sale price", "Prix de vente", "سعر البيع"), 100),
      input("rate", lt("Required return (k)", "Rendement exigé (k)", "العائد المطلوب (k)"), 10, { suffix: "%" }),
    ],
    outputs: [{ key: "value", label: lt("Share value", "Valeur de l'action", "قيمة السهم"), emphasis: true }],
    compute: (v) => ({ value: actuarialShareValue({ dividends: numbers(v.dividends), salePrice: n(v.salePrice), rate: rate(v.rate) }) }),
  },
  {
    id: "gordon-shapiro",
    category: "equities",
    title: lt("Gordon–Shapiro model", "Modèle de Gordon–Shapiro", "نموذج غوردون–شابيرو"),
    description: lt("Share price when dividends grow at a constant rate g.", "Cours de l'action lorsque les dividendes croissent à un taux constant g.", "سعر السهم عندما تنمو التوزيعات بمعدل ثابت g."),
    formula: lt("P₀ = D₀(1+g) / (k − g)", "P₀ = D₀(1+g) / (k − g)", "P₀ = D₀(1+g) / (k − g)"),
    inputs: [
      input("dividend", lt("Last dividend (D₀)", "Dernier dividende (D₀)", "آخر توزيع (D₀)"), 2),
      input("rate", lt("Required return (k)", "Rendement exigé (k)", "العائد المطلوب (k)"), 10, { suffix: "%" }),
      input("growth", lt("Growth rate (g)", "Taux de croissance (g)", "معدل النمو (g)"), 4, { suffix: "%" }),
    ],
    outputs: [
      { key: "price", label: lt("Share price (P₀)", "Cours de l'action (P₀)", "سعر السهم (P₀)"), emphasis: true },
      { key: "nextDividend", label: lt("Next dividend (D₁)", "Dividende suivant (D₁)", "التوزيع التالي (D₁)") },
    ],
    compute: (v) => gordonShapiro(n(v.dividend), rate(v.rate), rate(v.growth)),
  },
  {
    id: "capm",
    category: "equities",
    title: lt("Cost of equity (CAPM)", "Coût des capitaux propres (MEDF)", "تكلفة حقوق الملكية (CAPM)"),
    description: lt("Required return = risk-free rate + beta × market risk premium.", "Rendement exigé = taux sans risque + β × prime de risque du marché.", "العائد المطلوب = معدل خالٍ من المخاطر + β × علاوة مخاطر السوق."),
    formula: lt("Kₑ = Rƒ + β(Rₘ − Rƒ)", "Kₑ = Rƒ + β(Rₘ − Rƒ)", "Kₑ = Rƒ + β(Rₘ − Rƒ)"),
    inputs: [
      input("riskFree", lt("Risk-free rate (Rƒ)", "Taux sans risque (Rƒ)", "المعدل الخالي من المخاطر (Rƒ)"), 9, { suffix: "%" }),
      input("beta", lt("Beta coefficient (β)", "Coefficient β", "معامل بيتا (β)"), 0.8),
      input("market", lt("Market return (Rₘ)", "Rendement du marché (Rₘ)", "عائد السوق (Rₘ)"), 15, { suffix: "%" }),
    ],
    outputs: [{ key: "cost", label: lt("Required return (Kₑ)", "Rendement exigé (Kₑ)", "العائد المطلوب (Kₑ)"), format: "percent", emphasis: true }],
    compute: (v) => ({ cost: costOfEquity(rate(v.riskFree), n(v.beta), rate(v.market)) }),
  },
];
