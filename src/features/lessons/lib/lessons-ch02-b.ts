import type { Lesson } from "../types";

export const ch02LessonsB: Lesson[] = [
  {
    slug: "annuities",
    chapter: "ch02",
    order: 6,
    title: {
      en: "Annuities",
      fr: "Les annuités",
      ar: "الأقساط الدورية",
    },
    summary: {
      en: "Level payments at regular intervals: acquired value and present value.",
      fr: "Versements égaux à intervalles réguliers : valeur acquise et valeur actuelle.",
      ar: "دفعات متساوية على فترات منتظمة: القيمة المكتسبة والقيمة الحالية.",
    },
    content: {
      en: `## Definition

An annuity is a series of payments received or paid at regular intervals. The term is normally reserved for annual periods; for other frequencies we speak of semi-annual, quarterly or monthly payments.

Annuities may be paid at the start or the end of each period. They serve two purposes:

- **building a capital** — placement annuities (start of period) or capitalization annuities (end of period)
- **repaying a debt** — repayment or amortization annuities

## Acquired value (end of period)

The acquired value of a series of constant end-of-period annuities is the sum of their individual future values, measured just after the last payment:

- **V = a × ((1 + i)ⁿ − 1) / i**

Example: 10 annuities of 17,500 DA at 8% give V ≈ 253,514.84 DA, and interest of about 78,514.84 DA.

## Present value (end of period)

The present value is the sum of the discounted annuities, measured one period before the first payment:

- **V₀ = a × (1 − (1 + i)⁻ⁿ) / i**

## Solving for the payment or the number of periods

- **a = V × i / ((1 + i)ⁿ − 1)** to build a target capital
- **a = V₀ × i / (1 − (1 + i)⁻ⁿ)** to repay a present debt
- **n = ln(1 + V·i/a) / ln(1 + i)** to find the number of payments`,
      fr: `## Définition

On appelle annuité une suite de versements perçus ou réglés à intervalles réguliers. Le terme est réservé aux périodicités annuelles ; sinon on parle de semestrialité, trimestrialité ou mensualité.

Les annuités peuvent être versées en début ou en fin de période. Elles servent à :

- **constituer un capital** — annuités de placement (début) ou de capitalisation (fin)
- **rembourser une dette** — annuités d'amortissement

## Valeur acquise (fin de période)

La valeur acquise d'une suite d'annuités constantes de fin de période est la somme des valeurs acquises de chacune, exprimée juste après le dernier versement :

- **V = a × ((1 + i)ⁿ − 1) / i**

Exemple : 10 annuités de 17 500 DA à 8 % donnent V ≈ 253 514,84 DA et des intérêts d'environ 78 514,84 DA.

## Valeur actuelle (fin de période)

La valeur actuelle est la somme des annuités actualisée une période avant le premier versement :

- **V₀ = a × (1 − (1 + i)⁻ⁿ) / i**

## Résoudre l'annuité ou le nombre de périodes

- **a = V × i / ((1 + i)ⁿ − 1)** pour constituer un capital cible
- **a = V₀ × i / (1 − (1 + i)⁻ⁿ)** pour rembourser une dette
- **n = ln(1 + V·i/a) / ln(1 + i)** pour trouver le nombre de versements`,
      ar: `## التعريف

القسط الدوري هو سلسلة دفعات تُستلم أو تُسدَّد على فترات منتظمة. يُطلق المصطلح عادةً على الفترات السنوية؛ وإلا فالأمر يتعلق بدفعات نصف سنوية أو ربع سنوية أو شهرية.

يمكن سداد الأقساط في بداية الفترة أو نهايتها، وتخدم غرضين:

- **تكوين رأس مال** — أقساط استثمار (بداية الفترة) أو رسملة (نهاية الفترة)
- **سداد دين** — أقساط إطفاء

## القيمة المكتسبة (نهاية الفترة)

القيمة المكتسبة لسلسلة أقساط ثابتة نهاية الفترة هي مجموع القيم المستقبلية لكل منها، تُقاس مباشرة بعد الدفعة الأخيرة:

- **V = a × ((1 + i)ⁿ − 1) / i**

مثال: 10 أقساط بـ17,500 دينار بـ8٪ تعطي V ≈ 253,514.84 دينار وفوائد نحو 78,514.84.

## القيمة الحالية (نهاية الفترة)

القيمة الحالية هي مجموع الأقساط المخصومة، تُقاس قبل الدفعة الأولى بفترة واحدة:

- **V₀ = a × (1 − (1 + i)⁻ⁿ) / i**

## إيجاد القسط أو عدد الفترات

- **a = V × i / ((1 + i)ⁿ − 1)** لتكوين رأس مال مستهدف
- **a = V₀ × i / (1 − (1 + i)⁻ⁿ)** لسداد دين حالي
- **ن = ln(1 + V·i/a) / ln(1 + i)** لإيجاد عدد الدفعات`,
    },
  },
  {
    slug: "loan-amortization",
    chapter: "ch02",
    order: 7,
    title: {
      en: "The ordinary loan (emprunt indivis)",
      fr: "L'emprunt indivis",
      ar: "القرض العادي",
    },
    summary: {
      en: "Three repayment methods and how to read an amortization schedule.",
      fr: "Trois modes de remboursement et lecture du tableau d'amortissement.",
      ar: "ثلاث طرق سداد وقراءة جدول الإطفاء.",
    },
    content: {
      en: `## Definition

An ordinary loan is contracted with a single lender (a bank or financial institution). It is repaid by end-of-period annuities, each made of interest and principal repayment (amortization).

## The three repayment methods

Consider C = 100,000, n = 5 years, i = 5%.

**1. In fine:** only interest is paid each year (5,000), and the whole principal is repaid at maturity (105,000 in year 5). No amortization before the last year.

**2. Constant amortization:** the principal repaid is constant, A = V₀/n = 20,000. Interest falls each year: 5,000, 4,000, 3,000, 2,000, 1,000. The annuity declines from 25,000 to 21,000. Interest and annuities form arithmetic sequences.

**3. Constant annuity:** the payment is fixed:

- **a = V₀ × i / (1 − (1 + i)⁻ⁿ) = 23,097.48** (the course table shows 23,097.47)

The first interest is 5,000, the first amortization 18,097.48, and amortization increases each year.

## Reverse questions

From a known annuity, rate and term we can find the amount borrowed, the implied rate (by solving numerically), or the duration:

- **A₁ = V₀ × i / ((1 + i)ⁿ − 1)** gives the first amortization of a constant-annuity loan.`,
      fr: `## Définition

L'emprunt indivis est contracté auprès d'un seul prêteur (banque, établissement financier). Il est remboursé par annuités de fin de période, chacune composée d'intérêts et d'amortissement.

## Les trois modes de remboursement

Soit C = 100 000, n = 5 ans, i = 5 %.

**1. In fine :** on paie seulement les intérêts chaque année (5 000) et tout le capital à l'échéance (105 000 en année 5).

**2. Amortissement constant :** le capital remboursé est constant, A = V₀/n = 20 000. Les intérêts décroissent : 5 000, 4 000, 3 000, 2 000, 1 000. L'annuité passe de 25 000 à 21 000.

**3. Annuité constante :** le paiement est fixe :

- **a = V₀ × i / (1 − (1 + i)⁻ⁿ) = 23 097,48** (le tableau du cours indique 23 097,47)

Le premier intérêt est 5 000, le premier amortissement 18 097,48, et l'amortissement croît chaque année.

## Questions inverses

Connaissant l'annuité, le taux et la durée, on peut trouver le montant emprunté, le taux implicite (par résolution numérique) ou la durée :

- **A₁ = V₀ × i / ((1 + i)ⁿ − 1)** donne le premier amortissement d'un prêt à annuité constante.`,
      ar: `## التعريف

القرض العادي يُبرم مع مقرض واحد (بنك أو مؤسسة مالية). يُسدَّد بأقساط نهاية الفترة، وكل قسط يتكون من فائدة وإطفاء لأصل القرض.

## طرق السداد الثلاث

لنفرض C = 100,000، ن = 5 سنوات، i = 5٪.

**1. في النهاية (in fine):** تُدفع الفوائد فقط كل سنة (5,000)، ويُسدَّد كامل الأصل عند الاستحقاق (105,000 في السنة الخامسة).

**2. إطفاء ثابت:** الأصل المُسدَّد ثابت، A = V₀/ن = 20,000. تتناقص الفوائد: 5,000، 4,000، 3,000، 2,000، 1,000. القسط ينخفض من 25,000 إلى 21,000.

**3. قسط ثابت:** الدفعة ثابتة:

- **a = V₀ × i / (1 − (1 + i)⁻ⁿ) = 23,097.48** (يُظهر جدول المادة 23,097.47)

الفائدة الأولى 5,000، والإطفاء الأول 18,097.48، والإطفاء يتزايد كل سنة.

## الأسئلة العكسية

بمعرفة القسط والمعدل والمدة، يمكن إيجاد مبلغ القرض أو المعدل الضمني (حلّاً عدداً) أو المدة:

- **A₁ = V₀ × i / ((1 + i)ⁿ − 1)** يعطي أول إطفاء في قرض ذي قسط ثابت.`,
    },
  },
  {
    slug: "bond-loans",
    chapter: "ch02",
    order: 8,
    title: {
      en: "The bond issue (emprunt obligataire)",
      fr: "L'emprunt obligataire",
      ar: "إصدار السندات",
    },
    summary: {
      en: "When a loan is split into many bonds: characteristics and amortization tables.",
      fr: "Quand l'emprunt est divisé en obligations : caractéristiques et tableaux d'amortissement.",
      ar: "عند تقسيم القرض إلى سندات: الخصائص وجداول الإطفاء.",
    },
    content: {
      en: `## Definition

A bond issue is reserved for companies whose financing need is too large for a single lender. The loan is divided into equal, negotiable parts called bonds, held by several lenders (bondholders or subscribers).

## Bond characteristics

- **Nominal value:** face value, the basis for interest and the amortization table
- **Issue value:** the price actually paid; equal to par, below par or above par. The difference from nominal is the issue premium
- **Redemption value:** amount paid at repayment; if above nominal, the difference is the redemption premium
- **Nominal (coupon) rate:** applied to nominal value to compute the coupon
- **Subscription date:** payment date; **value date:** when interest starts to run
- **Coupon:** the interest paid at each due date

## Amortization methods

With N = 1,000 bonds, nominal 500, coupon 12%, 5 years:

- **In fine:** 60,000 interest each year, 500,000 repaid at maturity
- **Constant amortization:** 200 bonds redeemed each year, interest 60,000 → 12,000
- **Constant annuity:** theoretical annuity ≈ 138,705, rounded into whole bonds (157 in year 1)

| Mode | Year 1 payment | Bonds redeemed |
|---|---|---|
| In fine | 60,000 | 0 |
| Constant amortization | 160,000 | 200 |
| Constant annuity | 138,500 | 157 |`,
      fr: `## Définition

L'emprunt obligataire est réservé aux entreprises dont le besoin de financement ne peut être assuré par un seul prêteur. Le montant est divisé en parts égales négociables appelées obligations, détenues par plusieurs prêteurs (obligataires ou souscripteurs).

## Caractéristiques d'une obligation

- **Valeur nominale :** valeur faciale, base de calcul des intérêts et du tableau
- **Valeur d'émission :** prix réellement payé ; au pair, sous le pair ou au-dessus du pair. L'écart est la prime d'émission
- **Valeur de remboursement :** somme versée au remboursement ; si elle dépasse le nominal, l'écart est la prime de remboursement
- **Taux nominal (facial) :** appliqué à la valeur nominale pour calculer le coupon
- **Date de souscription :** règlement de l'achat ; **date de jouissance :** début des intérêts
- **Coupon :** intérêt servi à chaque échéance

## Modes d'amortissement

Avec N = 1 000 obligations, nominal 500, coupon 12 %, 5 ans :

- **In fine :** 60 000 d'intérêts chaque année, 500 000 remboursés à l'échéance
- **Amortissement constant :** 200 obligations remboursées par an, intérêts de 60 000 à 12 000
- **Annuité constante :** annuité théorique ≈ 138 705, arrondie en obligations entières (157 en année 1)

| Mode | Annuité année 1 | Obligations amorties |
|---|---|---|
| In fine | 60 000 | 0 |
| Amortissement constant | 160 000 | 200 |
| Annuité constante | 138 500 | 157 |`,
      ar: `## التعريف

إصدار السندات مخصّص للشركات التي لا يكفيها مقرض واحد لتغطية حاجتها للتمويل. يُقسَّم المبلغ إلى أجزاء متساوية قابلة للتداول تُسمى سندات، يحملها عدة مقرضين (حاملو السندات أو المكتتبون).

## خصائص السند

- **القيمة الاسمية:** القيمة الوجهية، أساس حساب الفوائد وجدول الإطفاء
- **قيمة الإصدار:** السعر المدفوع فعلاً؛ قد تساوي القيمة الاسمية أو تقل عنها أو تزيد عنها. الفرق هو علاوة الإصدار
- **قيمة الاسترداد:** المبلغ المدفوع عند السداد؛ إذا زادت على الاسمية فالفرق هو علاوة الاسترداد
- **المعدل الاسمي (الكوبون):** يُطبَّق على القيمة الاسمية لحساب الكوبون
- **تاريخ الاكتتاب:** تاريخ تسوية الشراء؛ **تاريخ الاستحقاق:** بدء سريان الفوائد
- **الكوبون:** الفائدة المدفوعة عند كل استحقاق

## طرق الإطفاء

بفرض N = 1,000 سند، قيمة اسمية 500، كوبون 12٪، 5 سنوات:

- **في النهاية:** 60,000 فائدة كل سنة، و500,000 تُسترد عند الاستحقاق
- **إطفاء ثابت:** 200 سند يُسترد كل سنة، فوائد من 60,000 إلى 12,000
- **قسط ثابت:** القسط النظري ≈ 138,705، يُقرَّب إلى سندات كاملة (157 في السنة الأولى)

| الطريقة | دفعة السنة الأولى | السندات المُطفأة |
|---|---|---|
| في النهاية | 60,000 | 0 |
| إطفاء ثابت | 160,000 | 200 |
| قسط ثابت | 138,500 | 157 |`,
    },
  },
  {
    slug: "bond-yields-valuation",
    chapter: "ch02",
    order: 9,
    title: {
      en: "Bond yields and valuation",
      fr: "Rendement et valorisation des obligations",
      ar: "عوائد السندات وتقييمها",
    },
    summary: {
      en: "Actuarial rate, issuer's cost, present value and accrued coupon.",
      fr: "Taux actuariel, coût de revient, valeur actuelle et coupon couru.",
      ar: "المعدل الاكتوار، تكلفة الإصدار، القيمة الحالية والكوبون المستحق.",
    },
    content: {
      en: `## Gross actuarial rate (TAB)

The TAB is the true yield received by an investor who holds a bond to maturity. It allows comparison of bonds with different prices and coupons. It is the discount rate that equates the purchase price to the present value of future coupons and redemption.

## Effective rate (issuer's cost)

Issue fees, coupon payment fees and redemption fees reduce the amount actually received by the issuer. The effective rate (coût de revient) is therefore different from the nominal rate. Example: 10,000 bonds of nominal 500 issued at 499, 5%, redeemed in 10 years at 510, with 5 DA issue fees, 2% coupon fees and 4 DA redemption fees.

## Bond valuation

The value of a security is the sum of its discounted future cash flows. For a bond, these are interest payments and repayment of principal:

- **V₀ = Σ coupon / (1 + t)ᵏ + Vᵣ / (1 + t)ⁿ**

## Quotation and accrued coupon

Bonds are quoted in two ways:

- **Ex-coupon (au pied du coupon):** value of capital without the accrued coupon. Value = nominal × quotation percentage.
- **Full coupon (plein de coupon):** includes the accrued coupon. **Coupon couru = Vₙ × i × (days/365)** — a prorata of interest from the last coupon date to the settlement date.

Example: a 10,000 bond quoted 122.6% with an accrued coupon of 6.396% is worth 12,260 + 639.60 = 12,899.60.`,
      fr: `## Taux actuariel brut (TAB)

Le TAB est le rendement réel perçu par un investisseur qui détient l'obligation jusqu'à son terme. Il permet de comparer des obligations aux prix et coupons différents. C'est le taux d'actualisation qui égalise le prix d'achat et la valeur actuelle des coupons et du remboursement futurs.

## Taux effectif (coût de revient)

Les frais d'émission, de paiement des coupons et de remboursement réduisent la somme réellement encaissée par l'émetteur. Le taux effectif diffère donc du taux facial. Exemple : 10 000 obligations de nominal 500 émises à 499, à 5 %, remboursées dans 10 ans à 510, avec 5 DA de frais d'émission, 2 % de frais sur coupon et 4 DA de frais de remboursement.

## Valorisation des obligations

La valeur d'un titre est la somme de ses flux de trésorerie futurs actualisés, ici les intérêts et le remboursement :

- **V₀ = Σ coupon / (1 + t)ᵏ + Vᵣ / (1 + t)ⁿ**

## Cotation et coupon couru

Deux modes de cotation :

- **Au pied du coupon :** valeur du capital sans le coupon couru. Valeur = nominal × pourcentage de cotation.
- **En plein de coupon :** inclut le coupon couru. **Coupon couru = Vₙ × i × (jours/365)**, prorata depuis le dernier coupon jusqu'au règlement.

Exemple : une obligation de 10 000 cotée 122,6 % avec un coupon couru de 6,396 % vaut 12 260 + 639,60 = 12 899,60.`,
      ar: `## المعدل الاكتوار الإجمالي (TAB)

TAB هو العائد الحقيقي الذي يحصل عليه المستثمر الذي يحتفظ بالسند حتى استحقاقه. يسمح بمقارنة السندات ذات الأسعار والكوبونات المختلفة. هو معدل الخصم الذي يجعل سعر الشراء مساوياً للقيمة الحالية للكوبونات والاسترداد المستقبليين.

## المعدل الفعلي (تكلفة الإصدار)

تُقلّل رسوم الإصدار ودفع الكوبون والاسترداد المبلغ الذي يحصله المُصدر فعلاً. لذلك يختلف المعدل الفعلي عن المعدل الاسمي. مثال: 10,000 سند بقيمة اسمية 500 أُصدر بـ499 وبـ5٪، واستُرد بعد 10 سنوات بـ510، مع 5 دنانير رسوم إصدار و2٪ رسوم كوبون و4 دنانير رسوم استرداد.

## تقييم السندات

قيمة الورقة المالية هي مجموع تدفقاتها النقدية المستقبلية المخصومة، هنا الفوائد والاسترداد:

- **V₀ = Σ كوبون / (1 + t)ᵏ + Vᵣ / (1 + t)ⁿ**

## التسعير والكوبون المستحق

طريقتان للتسعير:

- **على حدة الكوبون:** قيمة الأصل دون الكوبون المستحق. القيمة = الاسمية × نسبة التسعير.
- **شامل الكوبون:** تتضمن الكوبون المستحق. **الكوبون المستحق = Vₙ × i × (الأيام/365)**، نسبة من آخر دفعة إلى تاريخ التسوية.

مثال: سند بـ10,000 مُسعَّر بـ122.6٪ وكوبون مستحق 6.396٪ تساوي قيمته 12,260 + 639.60 = 12,899.60.`,
    },
  },
  {
    slug: "share-valuation",
    chapter: "ch02",
    order: 10,
    title: {
      en: "Share valuation and the cost of equity",
      fr: "Valorisation des actions et coût des capitaux propres",
      ar: "تقييم الأسهم وتكلفة حقوق الملكية",
    },
    summary: {
      en: "Actuarial model, Gordon–Shapiro and the CAPM required return.",
      fr: "Modèle actuariel, Gordon–Shapiro et rendement exigé (MEDF).",
      ar: "النموذج الاكتواري وغوردون–شابيرو والعائد المطلوب (CAPM).",
    },
    content: {
      en: `## Definition of a share

A share is a security issued by a joint-stock company; all shares together represent its share capital. Shareholders have rights to dividends, to repayment of their contribution and to any liquidation surplus, to information, to vote, and to bring certain legal actions.

## Actuarial model

The present value of a financial asset equals the discounted value of its future cash flows. For a share, these are dividends and the eventual sale price.

## Gordon–Shapiro model

If dividends grow at a constant rate g:

- **P₀ = D₁ / (k − g)**, with **D₁ = D₀ × (1 + g)**

The required return k must be greater than the growth rate g.

## Cost of equity (MEDF / CAPM)

The return required by shareholders equals the risk-free rate plus a risk premium depending on the market risk (systematic risk) of the share:

- **Kₑ = Rƒ + β × (Rₘ − Rƒ)**

Example: β = 0.8, market return 15%, risk-free rate 9% → Kₑ = 0.09 + 0.8 × (0.15 − 0.09) = 13.8%.`,
      fr: `## Définition de l'action

Une action est une valeur mobilière émise par une société de capitaux ; l'ensemble des actions représente le capital social. Les actionnaires ont droit aux dividendes, au remboursement de leur apport et au boni de liquidation, à l'information, au vote et à certaines actions en justice.

## Modèle actuariel

La valeur actuelle d'un actif financier est la valeur actualisée de ses flux futurs. Pour une action, ces flux sont les dividendes et le prix de vente éventuel.

## Modèle de Gordon–Shapiro

Si les dividendes croissent à un taux constant g :

- **P₀ = D₁ / (k − g)**, avec **D₁ = D₀ × (1 + g)**

Le rendement exigé k doit être supérieur au taux de croissance g.

## Coût des capitaux propres (MEDF / CAPM)

Le rendement exigé par les actionnaires égale le taux sans risque majoré d'une prime dépendant du risque systématique de l'action :

- **Kₑ = Rƒ + β × (Rₘ − Rƒ)**

Exemple : β = 0,8, rendement du marché 15 %, taux sans risque 9 % → Kₑ = 0,09 + 0,8 × (0,15 − 0,09) = 13,8 %.`,
      ar: `## تعريف السهم

السهم ورقة مالية تُصدرها شركة رأس مال، ومجموع الأسهم يمثل رأس مال الشركة. للمساهمين حق في التوزيعات واسترداد مساهمتهم وفائض التصفية، وفي المعلومات والتصويت وإقامة بعض الدعاوى.

## النموذج الاكتواري

القيمة الحالية لأصل مالي هي القيمة المخصومة لتدفقاته المستقبلية. بالنسبة للسهم، هذه التدفقات هي التوزيعات وسعر البيع المتوقع.

## نموذج غوردون–شابيرو

إذا نمت التوزيعات بمعدل ثابت g:

- **P₀ = D₁ / (k − g)**، حيث **D₁ = D₀ × (1 + g)**

يجب أن يكون العائد المطلوب k أكبر من معدل النمو g.

## تكلفة حقوق الملكية (MEDF / CAPM)

العائد الذي يطلبه المساهمون يساوي المعدل الخالي من المخاطر مضافاً إليه علاوة تعتمد على الخطر النظامي للسهم:

- **Kₑ = Rƒ + β × (Rₘ − Rƒ)**

مثال: β = 0.8، عائد السوق 15٪، المعدل الخالي من المخاطر 9٪ → Kₑ = 0.09 + 0.8 × (0.15 − 0.09) = 13.8٪.`,
    },
  },
];
