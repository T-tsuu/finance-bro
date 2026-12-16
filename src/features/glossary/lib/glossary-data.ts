import type { LocalizedText } from "@/lib/i18n/types";
import type { GlossaryEntry } from "../types";

const term = (en: string, fr: string, ar: string): LocalizedText => ({ en, fr, ar });
const large = (en: string, fr: string, ar: string): LocalizedText => ({ en, fr, ar });

const concepts = term("Concepts", "Notions", "مفاهيم");
const markets = term("Markets", "Marchés", "الأسواق");
const rates = term("Rates & interest", "Taux & intérêts", "المعدلات والفوائد");
const credit = term("Debt", "Dettes", "الديون");
const valuation = term("Valuation", "Valorisation", "التقييم");

export const glossaryEntries: GlossaryEntry[] = [
  {
    id: "corporate-finance",
    term: term("Corporate finance", "Finance d'entreprise", "تمويل الشركات"),
    definition: large(
      "The field of finance concerned with a company's financial decisions: investment, financing and the creation of market value.",
      "Champ de la finance relatif aux décisions financières des entreprises : investissement, financement et création de valeur de marché.",
      "مجال التمويل المعني بالقرارات المالية للشركة: الاستثمار والتمويل وخلق القيمة السوقية.",
    ),
    category: concepts,
  },
  {
    id: "return-risk",
    term: term("Return–risk trade-off", "Couple rentabilité–risque", "مقايضة العائد والمخاطرة"),
    definition: large(
      "Investors accept more risk only in exchange for a higher expected return.",
      "Les investisseurs n'acceptent plus de risque qu'en échange d'un rendement attendu supérieur.",
      "لا يقبل المستثمرون مخاطرة أكبر إلا مقابل عائد متوقع أعلى.",
    ),
    category: concepts,
  },
  {
    id: "volatility",
    term: term("Volatility", "Volatilité", "التقلب"),
    definition: large(
      "A measure of how much a security's price varies; volatile prices react strongly to good and bad news.",
      "Mesure des variations du prix d'un titre ; un prix volatile réagit fortement aux bonnes et mauvaises nouvelles.",
      "مقياس لتغيرات سعر الورقة المالية؛ السعر المتقلب يستجيب بقوة للأخبار الجيدة والسيئة.",
    ),
    category: markets,
  },
  {
    id: "risk-premium",
    term: term("Risk premium", "Prime de risque", "علاوة المخاطرة"),
    definition: large(
      "The extra return demanded to hold a risky asset instead of a risk-free government bond.",
      "Complément de rémunération exigé pour détenir un actif risqué plutôt qu'un emprunt d'État sans risque.",
      "العائد الإضافي المطلوب لحمل أصل ذو مخاطرة بدلاً من سند حكومي خالٍ من المخاطر.",
    ),
    category: markets,
  },
  {
    id: "arbitrage",
    term: term("Arbitrage", "Arbitrage", "التحكيم"),
    definition: large(
      "A strategy that locks in a certain gain without investment, by exploiting price differences between markets.",
      "Stratégie garantissant un gain certain sans investissement, en exploitant les écarts de prix entre marchés.",
      "استراتيجية تحقق ربحاً مؤكداً دون استثمار، عبر استغلال فروق الأسعار بين الأسواق.",
    ),
    category: markets,
  },
  {
    id: "single-price-law",
    term: term("Law of one price", "Loi du prix unique", "قاعدة السعر الواحد"),
    definition: large(
      "An asset traded simultaneously on several competitive markets must have the same price everywhere.",
      "Un actif échangé simultanément sur plusieurs marchés concurrentiels doit avoir le même prix partout.",
      "يجب أن يكون للأصل المتداول في عدة أسواق متنافسة نفس السعر في كل مكان.",
    ),
    category: markets,
  },
  {
    id: "arbitrageur",
    term: term("Arbitrageur", "Arbitragiste", "المُحكِّم"),
    definition: large(
      "An agent who buys an undervalued asset and sells an overvalued one, correcting market anomalies.",
      "Agent qui achète le titre sous-évalué et vend le titre surévalué, corrigeant les anomalies du marché.",
      "فاعل يشتري الأصل المقيّم بأقل من قيمته ويبيع الأصل المقيّم بأعلى من قيمته، فيصحح شذوذ السوق.",
    ),
    category: markets,
  },
  {
    id: "financial-market",
    term: term("Financial market", "Marché financier", "السوق المالية"),
    definition: large(
      "A market where securities such as shares, bonds and derivatives are exchanged.",
      "Marché sur lequel s'échangent les valeurs mobilières : actions, obligations et titres dérivés.",
      "سوق تُتداول فيه الأوراق المالية مثل الأسهم والسندات والمشتقات.",
    ),
    category: markets,
  },
  {
    id: "primary-market",
    term: term("Primary market", "Marché primaire", "السوق الأولية"),
    definition: large(
      "The market where newly issued securities are sold for the first time to investors.",
      "Marché où les titres nouvellement émis sont vendus pour la première fois aux investisseurs.",
      "السوق الذي تُباع فيه الأوراق المالية حديثة الإصدار لأول مرة للمستثمرين.",
    ),
    category: markets,
  },
  {
    id: "secondary-market",
    term: term("Secondary market", "Marché secondaire (bourse)", "السوق الثانوية (البورصة)"),
    definition: large(
      "The market where existing securities are traded between investors.",
      "Marché où les titres déjà émis s'échangent entre investisseurs.",
      "السوق التي تُتداول فيها الأوراق المالية القائمة بين المستثمرين.",
    ),
    category: markets,
  },
  {
    id: "efficient-market",
    term: term("Efficient market", "Marché financier efficient", "السوق الفعّالة"),
    definition: large(
      "A market in which prices are an unbiased estimate of the true value of a company (Fama, 1970).",
      "Marché où le cours est un estimateur non biaisé de la vraie valeur de l'entreprise (Fama, 1970).",
      "سوق تكون فيه الأسعار تقديراً غير متحيز للقيمة الحقيقية للشركة (فاما، 1970).",
    ),
    category: markets,
  },
  {
    id: "share",
    term: term("Share", "Action", "السهم"),
    definition: large(
      "A title of ownership representing a fraction of a company's capital, giving voting and dividend rights.",
      "Titre de propriété représentant une fraction du capital, donnant droit de vote et aux dividendes.",
      "سند ملكية يمثل جزءاً من رأس مال الشركة ويمنح حق التصويت والتوزيعات.",
    ),
    category: markets,
  },
  {
    id: "bond",
    term: term("Bond", "Obligation", "السند"),
    definition: large(
      "A debt security paying periodic interest and promising repayment of capital at maturity.",
      "Titre de créance servant un intérêt périodique et promettant le remboursement du capital à l'échéance.",
      "ورقة دين تدفع فائدة دورية وتتعهد بسداد الأصل عند الاستحقاق.",
    ),
    category: credit,
  },
  {
    id: "dividend",
    term: term("Dividend", "Dividende", "توزيع الأرباح"),
    definition: large(
      "The share of profits paid out to shareholders.",
      "Part des bénéfices distribuée aux actionnaires.",
      "حصة الأرباح الموزّعة على المساهمين.",
    ),
    category: valuation,
  },
  {
    id: "interest",
    term: term("Interest", "Intérêt", "الفائدة"),
    definition: large(
      "The price paid for borrowing money, determined by the amount, the duration and the rate.",
      "Prix payé pour l'emprunt d'argent, déterminé par la somme, la durée et le taux.",
      "ثمن اقتراض المال، ويحدده المبلغ والمدة والمعدل.",
    ),
    category: rates,
  },
  {
    id: "simple-interest",
    term: term("Simple interest", "Intérêt simple", "الفائدة البسيطة"),
    definition: large(
      "Interest computed on the original principal only, which stays unchanged throughout the loan.",
      "Intérêt calculé sur le capital initial, qui reste invariable pendant toute la durée.",
      "فائدة تُحسب على الأصل الأصلي فقط، وهو يبقى ثابتاً طوال المدة.",
    ),
    category: rates,
  },
  {
    id: "compound-interest",
    term: term("Compound interest", "Intérêts composés", "الفائدة المركبة"),
    definition: large(
      "Interest that is added to the principal and itself earns interest in later periods.",
      "Intérêts ajoutés au capital et produisant eux-mêmes des intérêts les périodes suivantes.",
      "فوائد تُضاف إلى الأصل وتولّد فوائد أخرى في الفترات اللاحقة.",
    ),
    category: rates,
  },
  {
    id: "capitalization",
    term: term("Capitalization", "Capitalisation", "الرسملة"),
    definition: large(
      "Moving a present value forward in time to obtain its future value.",
      "Faire avancer une valeur présente dans le temps pour obtenir sa valeur future.",
      "نقل قيمة حالية إلى المستقبل للحصول على قيمتها المستقبلية.",
    ),
    category: rates,
  },
  {
    id: "discounting",
    term: term("Discounting", "Actualisation", "الخصم الزمني"),
    definition: large(
      "Moving a future value back to the present to obtain its present value.",
      "Faire reculer une valeur future dans le temps pour obtenir sa valeur actuelle.",
      "إرجاع قيمة مستقبلية إلى الحاضر للحصول على قيمتها الحالية.",
    ),
    category: rates,
  },
  {
    id: "present-value",
    term: term("Present value", "Valeur actuelle", "القيمة الحالية"),
    definition: large(
      "The value today of a sum that will be received in the future, discounted at an appropriate rate.",
      "Valeur aujourd'hui d'une somme future, actualisée à un taux approprié.",
      "قيمة مبلغ مستقبلي اليوم بعد خصمه بمعدل مناسب.",
    ),
    category: rates,
  },
  {
    id: "future-value",
    term: term("Future value", "Valeur acquise", "القيمة المستقبلية"),
    definition: large(
      "The amount a present sum grows to after capitalization over a given period.",
      "Montant que devient une somme présente après capitalisation sur une période donnée.",
      "المبلغ الذي يصبح عليه مبلغ حالي بعد الرسملة خلال فترة محددة.",
    ),
    category: rates,
  },
  {
    id: "effective-rate",
    term: term("Effective rate", "Taux effectif", "المعدل الفعلي"),
    definition: large(
      "The simple interest rate with interest paid at repayment; it exceeds the quoted pre-computed rate.",
      "Taux d'intérêt simple avec règlement des intérêts au remboursement ; il dépasse le taux précompté annoncé.",
      "معدل الفائدة البسيطة مع دفع الفوائد عند السداد؛ وهو أعلى من المعدل المسبق المعلن.",
    ),
    category: rates,
  },
  {
    id: "proportional-rate",
    term: term("Proportional rate", "Taux proportionnel", "المعدل التناسبي"),
    definition: large(
      "Two simple rates expressed in different time units that give the same final value.",
      "Deux taux simples exprimés dans des unités de temps différentes donnant la même valeur acquise.",
      "معدلان بسيطان بوحدات زمنية مختلفة يعطيان نفس القيمة النهائية.",
    ),
    category: rates,
  },
  {
    id: "equivalent-rate",
    term: term("Equivalent rate", "Taux équivalent", "المعدل المكافئ"),
    definition: large(
      "A shorter-period compound rate giving the same final value as an annual rate.",
      "Taux composé sur une période plus courte donnant la même valeur acquise qu'un taux annuel.",
      "معدل مركب على فترة أقصر يعطي نفس القيمة النهائية للمعدل السنوي.",
    ),
    category: rates,
  },
  {
    id: "discount-bill",
    term: term("Bank discount", "Escompte", "الخصم البنكي"),
    definition: large(
      "Interest deducted in advance by a bank when it buys a bill of exchange before maturity.",
      "Intérêt déduit à l'avance par la banque lorsqu'elle escompte un effet de commerce avant l'échéance.",
      "فائدة تُقتطع مقدماً من البنك عند شراء ورقة تجارة قبل استحقاقها.",
    ),
    category: rates,
  },
  {
    id: "rational-discount",
    term: term("Rational discount", "Escompte rationnel", "الخصم العقلاني"),
    definition: large(
      "Discount computed on the present value actually received, rather than on the nominal value.",
      "Escompte calculé sur la valeur actuelle réellement reçue plutôt que sur la valeur nominale.",
      "خصم يُحسب على القيمة الحالية المستلمة فعلاً بدلاً من القيمة الاسمية.",
    ),
    category: rates,
  },
  {
    id: "agio",
    term: term("Agio", "Agio", "الأجيو"),
    definition: large(
      "All bank charges on a discounted bill: discount, commissions and VAT.",
      "Ensemble des retenues bancaires sur un effet escompté : escompte, commissions et TVA.",
      "مجموع اقتطاعات البنك على الورقة المخصومة: الخصم والعمولات والضريبة.",
    ),
    category: rates,
  },
  {
    id: "bill-of-exchange",
    term: term("Bill of exchange", "Effet de commerce", "ورقة التجارة"),
    definition: large(
      "A written promise to pay a stated sum on a fixed future date.",
      "Engagement écrit de payer une somme déterminée à une date future fixée.",
      "التزام كتابي بدفع مبلغ معلوم في تاريخ مستقبل محدد.",
    ),
    category: credit,
  },
  {
    id: "annuity",
    term: term("Annuity", "Annuité", "القسط"),
    definition: large(
      "A series of equal payments made at regular intervals.",
      "Suite de versements égaux effectués à intervalles réguliers.",
      "سلسلة دفعات متساوية تُسدّد على فترات منتظمة.",
    ),
    category: credit,
  },
  {
    id: "amortization",
    term: term("Amortization", "Amortissement", "الإطفاء"),
    definition: large(
      "The part of a payment that repays the borrowed principal.",
      "Part de l'annuité qui rembourse le capital emprunté.",
      "الجزء من الدفعة الذي يُسدّد أصل القرض.",
    ),
    category: credit,
  },
  {
    id: "outstanding-principal",
    term: term("Outstanding principal", "Capital restant dû", "أصل الدين المتبقي"),
    definition: large(
      "The portion of the loan principal that has not yet been repaid.",
      "Part du capital emprunté qui reste à rembourser.",
      "جزء أصل القرض الذي لم يُسدّد بعد.",
    ),
    category: credit,
  },
  {
    id: "unsecured-loan",
    term: term("Ordinary loan", "Emprunt indivis", "قرض عادي"),
    definition: large(
      "A loan contracted with a single lender, usually repaid by annuities.",
      "Emprunt contracté auprès d'un seul prêteur, généralement remboursé par annuités.",
      "قرض مع مقرض واحد فقط، يُسدّد عادةً بأقساط.",
    ),
    category: credit,
  },
  {
    id: "bond-issue",
    term: term("Bond issue", "Emprunt obligataire", "إصدار سندات"),
    definition: large(
      "A loan divided into many negotiable bonds held by several lenders.",
      "Emprunt divisé en obligations négociables détenues par plusieurs prêteurs.",
      "قرض مقسّم إلى سندات قابلة للتداول يحملها عدة مقرضين.",
    ),
    category: credit,
  },
  {
    id: "coupon",
    term: term("Coupon", "Coupon", "الكوبون"),
    definition: large(
      "The periodic interest payment on a bond, calculated on its nominal value.",
      "Paiement périodique des intérêts d'une obligation, calculé sur sa valeur nominale.",
      "دفعة الفائدة الدورية على السند، محسوبة على قيمته الاسمية.",
    ),
    category: credit,
  },
  {
    id: "nominal-value",
    term: term("Nominal value", "Valeur nominale", "القيمة الاسمية"),
    definition: large(
      "The face value of a bond, used as the basis for interest calculations.",
      "Valeur faciale de l'obligation, base de calcul des intérêts.",
      "القيمة الوجهية للسند، وهي أساس حساب الفوائد.",
    ),
    category: credit,
  },
  {
    id: "issue-premium",
    term: term("Issue premium", "Prime d'émission", "علاوة الإصدار"),
    definition: large(
      "The difference between the issue price and the nominal value of a bond.",
      "Différence entre le prix d'émission et la valeur nominale de l'obligation.",
      "الفرق بين سعر الإصدار والقيمة الاسمية للسند.",
    ),
    category: credit,
  },
  {
    id: "redemption-premium",
    term: term("Redemption premium", "Prime de remboursement", "علاوة الاسترداد"),
    definition: large(
      "The difference between the redemption value and the issue price of a bond.",
      "Différence entre la valeur de remboursement et le prix d'émission de l'obligation.",
      "الفرق بين قيمة الاسترداد وسعر إصدار السند.",
    ),
    category: credit,
  },
  {
    id: "tab",
    term: term("Gross actuarial rate", "Taux actuariel brut (TAB)", "المعدل الاكتوار الإجمالي"),
    definition: large(
      "The true yield of a bond held to maturity, accounting for its price, coupons and redemption.",
      "Rendement réel d'une obligation détenue jusqu'à l'échéance, compte tenu du prix, des coupons et du remboursement.",
      "العائد الحقيقي للسند المحتفظ به حتى الاستحقاق، مع مراعاة السعر والكوبونات والاسترداد.",
    ),
    category: valuation,
  },
  {
    id: "cost-of-capital",
    term: term("Cost of capital", "Coût du capital", "تكلفة رأس المال"),
    definition: large(
      "The minimum return required by the providers of funds; the financial structure minimizing it is optimal.",
      "Rendement minimal exigé par les apporteurs de capitaux ; la structure qui le minimise est optimale.",
      "العائد الأدنى المطلوب من مالكي الأموال؛ البنية التي تُقلّله هي المثلى.",
    ),
    category: valuation,
  },
  {
    id: "accrued-coupon",
    term: term("Accrued coupon", "Coupon couru", "الكوبون المستحق"),
    definition: large(
      "The portion of the next coupon earned between the last payment and the sale date.",
      "Part du prochain coupon acquise entre le dernier paiement et la date de vente.",
      "جزء الكوبون القادم المكتسب بين آخر دفعة وتاريخ البيع.",
    ),
    category: valuation,
  },
  {
    id: "gordon-shapiro",
    term: term("Gordon–Shapiro model", "Modèle de Gordon–Shapiro", "نموذج غوردون–شابيرو"),
    definition: large(
      "A valuation model where the share price equals next year's dividend divided by required return minus growth.",
      "Modèle où le cours de l'action égale le dividende suivant divisé par le rendement exigé moins la croissance.",
      "نموذج يكون فيه سعر السهم مساوياً للتوزيع التالي مقسوماً على العائد المطلوب ناقص النمو.",
    ),
    category: valuation,
  },
  {
    id: "cost-of-equity",
    term: term("Cost of equity", "Coût des capitaux propres (MEDF)", "تكلفة حقوق الملكية"),
    definition: large(
      "The return required by shareholders: risk-free rate plus beta times the market risk premium.",
      "Rendement exigé par les actionnaires : taux sans risque plus β fois la prime de risque du marché.",
      "العائد الذي يطلبه المساهمون: المعدل الخالي من المخاطر زائد β مضروباً في علاوة مخاطر السوق.",
    ),
    category: valuation,
  },
  {
    id: "balance-sheet",
    term: term("Balance sheet", "Bilan", "الميزانية العمومية"),
    definition: large(
      "A statement showing a company's assets (investments) and liabilities (financing) at a point in time.",
      "État présentant les actifs (investissements) et le passif (financement) d'une entreprise à une date donnée.",
      "كشف يُظهر أصول الشركة (الاستثمارات) وخصومها (التمويل) في تاريخ معين.",
    ),
    category: concepts,
  },
  {
    id: "working-capital",
    term: term("Working capital", "Besoin de fonds de roulement", "رأس المال العامل"),
    definition: large(
      "The short-term cash needed to finance the company's day-to-day operations.",
      "Besoin de trésorerie à court terme pour financer l'activité courante de l'entreprise.",
      "الحاجة إلى سيولة قصيرة الأجل لتمويل العمليات اليومية للشركة.",
    ),
    category: concepts,
  },
  {
    id: "portfolio",
    term: term("Portfolio", "Portefeuille", "المحفظة"),
    definition: large(
      "A collection of financial assets held together by an investor.",
      "Ensemble d'actifs financiers détenus par un investisseur.",
      "مجموعة أصول مالية يحملها مستثمر معاً.",
    ),
    category: markets,
  },
];

export const glossaryById: Record<string, GlossaryEntry> = Object.fromEntries(
  glossaryEntries.map((entry) => [entry.id, entry]),
);
