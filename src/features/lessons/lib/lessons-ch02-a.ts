import type { Lesson } from "../types";

export const ch02LessonsA: Lesson[] = [
  {
    slug: "interest-basics",
    chapter: "ch02",
    order: 1,
    title: {
      en: "Interest: definition and types",
      fr: "L'intérêt : définition et types",
      ar: "الفائدة: التعريف والأنواع",
    },
    summary: {
      en: "Interest is the price of borrowing money: principal, duration and rate.",
      fr: "L'intérêt est le prix de l'argent emprunté : capital, durée et taux.",
      ar: "الفائدة هي ثمن اقتراض المال: المبلغ والمدة والمعدل.",
    },
    content: {
      en: `## Definition

Interest is the consideration for a capital lent or borrowed over a defined period. It is the price paid by the borrower to the lender for making money available.

## Three determining factors

- the amount lent (the principal)
- the duration of the loan
- the rate at which the sum is lent

## Two types of interest

**Simple interest:** the principal stays unchanged; interest is paid at the end of each period and is not added to the principal.

**Compound interest:** interest earned at the end of each period is added to the principal and itself earns interest in the following period. This is called capitalization, and it is generally used when the placement exceeds one year.

## Units must match

Always express the rate and the number of periods in comparable units: an annual rate with years, or a monthly rate with months. A commercial year is taken as 360 days and months are counted in exact days.`,
      fr: `## Définition

L'intérêt est la contrepartie d'un capital prêté ou emprunté pendant une période bien déterminée. C'est le prix payé par l'emprunteur au prêteur pour la mise à disposition d'une somme d'argent.

## Trois facteurs déterminants

- la somme prêtée (le capital)
- la durée du prêt
- le taux auquel la somme est prêtée

## Deux types d'intérêt

**Intérêt simple :** le capital reste invariable ; l'intérêt est versé en fin de période et n'est pas ajouté au capital.

**Intérêts composés :** les intérêts produits sont ajoutés au capital et portent eux-mêmes intérêts à la période suivante. C'est la capitalisation, généralement appliquée au-delà d'un an.

## Unités comparables

Exprimez toujours le taux et le nombre de périodes dans des unités comparables : taux annuel et années, ou taux mensuel et mois. L'année commerciale est de 360 jours et les mois sont comptés en jours exacts.`,
      ar: `## التعريف

الفائدة هي المقابل لرأس مال أُقرض أو اقترض خلال مدة محددة. هي الثمن الذي يدفعه المقترض للمُقرض مقابل إتاحة مبلغ من المال.

## ثلاثة عوامل محدّدة

- المبلغ المُقرض (الأصل)
- مدة القرض
- المعدل الذي أُقرض به المبلغ

## نوعان من الفائدة

**الفائدة البسيطة:** يبقى الأصل ثابتاً؛ تُدفع الفائدة نهاية كل فترة ولا تُضاف إلى الأصل.

**الفائدة المركبة:** تُضاف الفوائد المنتجة إلى الأصل وتولّد فوائد في الفترة التالية. هذا هو الرسملة، ويُطبق عادةً بعد تجاوز سنة.

## وحدات متناسقة

عبّر دائماً عن المعدل وعدد الفترات بوحدات متناسقة: معدل سنوي مع سنوات، أو معدل شهري مع أشهر. السنة التجارية 360 يوماً، والأشهر تُحسب بأيامها الفعلية.`,
    },
  },
  {
    slug: "simple-interest",
    chapter: "ch02",
    order: 2,
    title: {
      en: "Simple interest and equivalent rates",
      fr: "Intérêts simples et taux équivalents",
      ar: "الفائدة البسيطة والمعدلات المكافئة",
    },
    summary: {
      en: "Formulas for periods, days and months; post-computed, pre-computed, effective and proportional rates.",
      fr: "Formules en périodes, jours et mois ; taux postcomptés, précomptés, effectifs et proportionnels.",
      ar: "قواعد الفترات والأيام والأشهر؛ المعدلات اللاحقة والمسبقة والفعلية والتناسبية.",
    },
    content: {
      en: `## Basic formula

With C₀ the principal, t the rate, n the number of periods and I the interest:

- Interest: **I = C₀ × t × n**
- Amount due: **Cₙ = C₀ + I = C₀ × (1 + t × n)**

Example: 35,850 UM placed for 3 periods at 11% produces I = 11,830.5 UM, so Cₙ = 47,680.5 UM.

## Days and months

- Days: **I = C₀ × t × J / 360** (J = number of days)
- Months: **I = C₀ × t × m / 12** (m = number of months)

Example: 12,500 at 10.5% for 96 days gives 350 UM of interest.

## Post-computed and pre-computed

**Post-computed:** interest is paid at the end; the borrower receives C₀ and repays Cₙ = C₀ × (1 + t × n).

**Pre-computed:** interest is deducted at the start (agios, discount commissions); the amount received is E = C₀ × (1 − t × n).

## Effective and proportional rates

The effective rate converts a pre-computed rate into a post-computed one:

- **t_post = t_pre / (1 − n × t_pre)**

The effective rate is always higher than the announced pre-computed rate.

Two rates are proportional when they give the same final value from the same principal over the same duration in different time units: **C(1 + p × tₚ) = C(1 + t)**, so a monthly proportional rate is t/12.`,
      fr: `## Formule de base

Avec C₀ le capital, t le taux, n le nombre de périodes et I l'intérêt :

- Intérêt : **I = C₀ × t × n**
- Montant dû : **Cₙ = C₀ + I = C₀ × (1 + t × n)**

Exemple : 35 850 UM placés 3 périodes à 11 % produisent I = 11 830,5 UM, soit Cₙ = 47 680,5 UM.

## Jours et mois

- Jours : **I = C₀ × t × J / 360**
- Mois : **I = C₀ × t × m / 12**

Exemple : 12 500 à 10,5 % pendant 96 jours donnent 350 UM d'intérêt.

## Postcomptés et précomptés

**Postcompté :** les intérêts sont payés à la fin ; l'emprunteur reçoit C₀ et rembourse Cₙ = C₀ × (1 + t × n).

**Précompté :** les intérêts sont déduits au départ (agios, commissions d'escompte) ; la somme reçue est E = C₀ × (1 − t × n).

## Taux effectif et proportionnel

Le taux effectif convertit un taux précompté en taux postcompté :

- **t_post = t_pré / (1 − n × t_pré)**

Le taux effectif est toujours supérieur au taux précompté annoncé.

Deux taux sont proportionnels s'ils donnent la même valeur acquise : **C(1 + p × tₚ) = C(1 + t)**, donc le taux mensuel proportionnel est t/12.`,
      ar: `## القاعدة الأساسية

بفرض C₀ الأصل، t المعدل، n عدد الفترات، I الفائدة:

- الفائدة: **I = C₀ × t × n**
- المبلغ المستحق: **Cₙ = C₀ + I = C₀ × (1 + t × n)**

مثال: 35,850 وحدة مالية مودعة 3 فترات بـ11٪ تنتج فائدة 11,830.5، فيصبح المبلغ 47,680.5.

## الأيام والأشهر

- بالأيام: **I = C₀ × t × J / 360** (J عدد الأيام)
- بالأشهر: **I = C₀ × t × م / 12**

مثال: 12,500 بمعدل 10.5٪ خلال 96 يوماً تعطي فائدة 350 وحدة.

## لاحق ومسبق

**الفوائد اللاحقة:** تُدفع في النهاية؛ يحصل المقترض على C₀ ويسدّد Cₙ = C₀ × (1 + t × n).

**الفوائد المسبقة:** تُقتطع في البداية (أجيور، عمولات خصم)؛ المبلغ المستلم E = C₀ × (1 − t × n).

## المعدل الفعلي والتناسبي

يحوّل المعدل الفعلي المعدل المسبق إلى معدل لاحق:

- **t_post = t_pre / (1 − n × t_pre)**

المعدل الفعلي دائماً أعلى من المعدل المسبق المعلن.

معدلان متناسبان إذا أعطيا نفس القيمة النهائية: **C(1 + p × tₚ) = C(1 + t)**، فيكون المعدل الشهري التناسبي t/12.`,
    },
  },
  {
    slug: "discount-and-bills",
    chapter: "ch02",
    order: 3,
    title: {
      en: "Discounting a bill of exchange",
      fr: "L'escompte d'un effet de commerce",
      ar: "خصم ورقة التجارة",
    },
    summary: {
      en: "Commercial discount, present value, rational discount, agio and the true rate.",
      fr: "Escompte commercial, valeur actuelle, escompte rationnel, agio et taux réel.",
      ar: "الخصم التجاري، القيمة الحالية، الخصم العقلاني، الأجيو والمعدل الحقيقي.",
    },
    content: {
      en: `## The bill of exchange

In commerce, large payments are usually made at a future date. The buyer signs a written commitment on stamped paper: a bill of exchange. The **nominal value** is written on it and the **due date** is fixed.

- **Billet à ordre:** written by the buyer
- **Traite:** written by the seller and accepted by the buyer

## Commercial discount

The holder who needs cash immediately takes the bill to a bank, which pays the nominal value minus a discount. The bank becomes the owner and is repaid by the buyer at maturity.

**E = Vₙ × t × J / 360**, where J is the number of days between discounting and maturity (sometimes increased by "bank days").

**Present value = nominal value − discount.**

Example: a 14,400 DA bill payable in 45 days discounted at 9.6% gives E = 172.8 DA and a present value of 14,227.2 DA.

## Rational discount

Commercial discount is not fully logical: interest is computed on the nominal value, not on the sum actually lent. Rational discount is computed on the present value:

**Vₐ + Vₐ × t × n = Vₙ**, so **Vₐ = Vₙ / (1 + t × n)**.

It is more favourable to the merchant, but in practice banks apply the commercial discount.

## Agio and true rate

The discount rate is only part of the charges: banks also deduct commissions and VAT.

**Agio = discount + commissions + VAT**; the **net value** is the amount actually received.

The **true discount rate** is the single rate which, applied to the nominal value over the same number of days, produces the same agio: **tᵣ = agio / (Vₙ × d)**.`,
      fr: `## L'effet de commerce

Dans le commerce, les paiements importants se font à terme. L'acheteur signe un engagement sur papier timbré : l'effet de commerce. La **valeur nominale** y est inscrite et l'**échéance** est fixée.

- **Billet à ordre :** rédigé par l'acheteur
- **Traite :** rédigée par le vendeur et acceptée par l'acheteur

## Escompte commercial

Le propriétaire qui a besoin de liquidités porte son effet à une banque, qui paie la valeur nominale diminuée d'un escompte.

**E = Vₙ × t × J / 360**, J étant le nombre de jours entre l'escompte et l'échéance (parfois majoré de jours de banque).

**Valeur actuelle = valeur nominale − escompte.**

Exemple : un effet de 14 400 DA à 45 jours escompté à 9,6 % donne E = 172,8 DA et une valeur actuelle de 14 227,2 DA.

## Escompte rationnel

L'escompte commercial n'est pas tout à fait logique : l'intérêt est calculé sur la valeur nominale et non sur la somme réellement prêtée. L'escompte rationnel porte sur la valeur actuelle :

**Vₐ + Vₐ × t × n = Vₙ**, donc **Vₐ = Vₙ / (1 + t × n)**.

Il est plus avantageux pour le commerçant, mais les banques appliquent en pratique l'escompte commercial.

## Agio et taux réel

Le taux d'escompte ne représente qu'une partie des charges : la banque opère aussi des commissions et la TVA.

**Agio = escompte + commissions + TVA** ; la **valeur nette** est la somme effectivement encaissée.

Le **taux réel d'escompte** est le taux unique qui, appliqué à la valeur nominale sur la même durée, donne le même agio : **tᵣ = agio / (Vₙ × d)**.`,
      ar: `## ورقة التجارة

في التجارة، تُدفع المبالغ الكبيرة غالباً لأجل. يوقّع المشتري التزاماً على ورقة مختومة: ورقة التجارة. يُدوَّن عليها **القيمة الاسمية** ويُحدَّد **تاريخ الاستحقاق**.

- **سند لأمر:** يحرّره المشتري
- **كمبيالة:** يحرّرها البائع ويقبلها المشتري

## الخصم التجاري

يحمل المالك الذي يحتاج سيولة ورقته إلى البنك، فيدفع البنك القيمة الاسمية مطروحاً منها خصم.

**E = Vₙ × t × J / 360**، حيث J عدد الأيام بين الخصم والاستحقاق (قد يُضاف إليها أيام بنكية).

**القيمة الحالية = القيمة الاسمية − الخصم.**

مثال: ورقة بـ14,400 دينار مستحقة بعد 45 يوماً ومخصومة بـ9.6٪ تعطي خصماً 172.8 وقيمة حالية 14,227.2 دينار.

## الخصم العقلاني

الخصم التجاري غير منطقي تماماً: تُحسب الفائدة على القيمة الاسمية لا على المبلغ المقرض فعلاً. الخصم العقلاني يُحسب على القيمة الحالية:

**Vₐ + Vₐ × t × ن = Vₙ**، إذن **Vₐ = Vₙ / (1 + t × ن)**.

هو أنفع للتاجر، لكن البنوك تطبّق عملياً الخصم التجاري.

## الأجيو والمعدل الحقيقي

معدل الخصم جزء فقط من الأعباء: يقتطع البنك أيضاً عمولات وضريبة قيمة مضافة.

**الأجيو = الخصم + العمولات + الضريبة**؛ **القيمة الصافية** هي المبلغ المستلم فعلاً.

**معدل الخصم الحقيقي** هو المعدل الوحيد الذي يعطي نفس الأجيو عند تطبيقه على القيمة الاسمية خلال المدة ذاتها: **tᵣ = الأجيو / (Vₙ × د)**.`,
    },
  },
  {
    slug: "compound-interest",
    chapter: "ch02",
    order: 4,
    title: {
      en: "Compound interest and equivalent rates",
      fr: "Intérêts composés et taux équivalents",
      ar: "الفائدة المركبة والمعدلات المكافئة",
    },
    summary: {
      en: "Capitalization over several periods and rates for shorter subdivisions.",
      fr: "Capitalisation sur plusieurs périodes et taux pour les subdivisions courtes.",
      ar: "الرسملة على عدة فترات ومعدلات للتجزئات الأقصر.",
    },
    content: {
      en: `## Capitalization

A capital is placed at compound interest when the simple interest produced at the end of each period is added to the principal and earns interest itself in the next period.

With C₀ the initial capital, i the rate per period, n the number of periods:

- **Cₙ = C₀ × (1 + i)ⁿ**
- **Iₙ = Cₙ − C₀**

Example: 1,000 um at 6% annual compound interest for 10 years becomes 1,790.85 um, so the interest is 790.85 um.

For 5 years and 7 months with annual capitalization, use n = 5 + 7/12.

## Equivalent rate

Rates are usually annual, but interest may be capitalized semi-annually, quarterly, monthly or daily. A rate iₖ for a period k times shorter than a year is equivalent to the annual rate i when both give the same final value from the same capital after the same total duration:

- **iₖ = (1 + i)^(1/k) − 1**

with k = 2 (semi-annual), k = 4 (quarterly), k = 12 (monthly).

Example: an annual rate of 12% corresponds to a monthly equivalent rate of about 0.9489%.`,
      fr: `## Capitalisation

Un capital est placé à intérêts composés lorsque les intérêts simples produits en fin de période sont ajoutés au capital pour porter eux-mêmes intérêts à la période suivante.

Avec C₀ le capital initial, i le taux par période, n le nombre de périodes :

- **Cₙ = C₀ × (1 + i)ⁿ**
- **Iₙ = Cₙ − C₀**

Exemple : 1 000 um à 6 % composé annuel pendant 10 ans deviennent 1 790,85 um, soit 790,85 um d'intérêts.

Pour 5 ans et 7 mois en capitalisation annuelle, on prend n = 5 + 7/12.

## Taux équivalent

Les taux sont généralement annuels, mais la capitalisation peut être semestrielle, trimestrielle, mensuelle ou journalière. Un taux iₖ appliqué k fois par an est équivalent au taux annuel i s'ils donnent la même valeur acquise :

- **iₖ = (1 + i)^(1/k) − 1**

avec k = 2 (semestre), k = 4 (trimestre), k = 12 (mois).

Exemple : un taux annuel de 12 % correspond à un taux mensuel équivalent d'environ 0,9489 %.`,
      ar: `## الرسملة

يُودَع رأس المال بفائدة مركبة عندما تُضاف الفوائد البسيطة المنتجة نهاية كل فترة إلى الأصل وتولّد فوائد في الفترة التالية.

بفرض C₀ الأصل الابتدائي، i المعدل لكل فترة، n عدد الفترات:

- **Cₙ = C₀ × (1 + i)ⁿ**
- **Iₙ = Cₙ − C₀**

مثال: 1,000 وحدة بـ6٪ مركبة سنوياً لمدة 10 سنوات تصبح 1,790.85 وحدة، أي فوائد 790.85.

لـ5 سنوات و7 أشهر مع رسملة سنوية، نأخذ n = 5 + 7/12.

## المعدل المكافئ

المعدلات تُعبَّر عادةً سنوياً، لكن الرسملة قد تكون نصف سنوية أو ربع سنوية أو شهرية أو يومية. المعدل iₖ المطبَّق k مرة سنوياً يعادل المعدل السنوي i إذا أعطيا نفس القيمة النهائية:

- **iₖ = (1 + i)^(1/k) − 1**

حيث k = 2 (نصف سنوي)، k = 4 (ربع سنوي)، k = 12 (شهري).

مثال: المعدل السنوي 12٪ يقابله معدل شهري مكافئ يقارب 0.9489٪.`,
    },
  },
  {
    slug: "time-value",
    chapter: "ch02",
    order: 5,
    title: {
      en: "Discounting, capitalization and solving for the missing variable",
      fr: "Actualisation, capitalisation et résolution de l'inconnue",
      ar: "الخصم الزمني والرسملة وإيجاد المتغير المجهول",
    },
    summary: {
      en: "Moving sums through time and finding the future value, present value, rate or duration.",
      fr: "Déplacer des sommes dans le temps et trouver la valeur, le taux ou la durée.",
      ar: "نقل المبالغ عبر الزمن وإيجاد القيمة أو المعدل أو المدة.",
    },
    content: {
      en: `## Actualisation (discounting)

Actualisation moves a future value back in time to give its present value:

- **C₀ = Cₙ / (1 + t)ⁿ**

## Capitalization

Capitalization moves a present value forward to give its future value:

- **Cₙ = C₀ × (1 + t)ⁿ**

## The four standard questions

A sum of 10,000 is placed for 5 years at 10%:

1. **Future value:** 10,000 × 1.1⁵ = 16,105.10
2. **Present value needed to obtain 20,000:** 20,000 / 1.1⁵ = 12,418.43
3. **Duration needed to reach 23,580:** n = ln(23,580/10,000) / ln(1.1) ≈ 9 years
4. **Rate giving 17,821 after 5 years:** t = (17,821/10,000)^(1/5) − 1

## Using logarithms

When the unknown is the exponent, take natural logs: **n = ln(Cₙ/C₀) / ln(1 + t)**. When the unknown is the rate, use the nth root: **t = (Cₙ/C₀)^(1/n) − 1**.

The same relations underlie all later tools: annuities, loan schedules and bond valuation are just sums of discounted cash flows.`,
      fr: `## Actualisation

L'actualisation fait reculer une valeur future dans le temps pour obtenir sa valeur actuelle :

- **C₀ = Cₙ / (1 + t)ⁿ**

## Capitalisation

La capitalisation fait avancer une valeur présente pour obtenir sa valeur future :

- **Cₙ = C₀ × (1 + t)ⁿ**

## Les quatre questions courantes

Une somme de 10 000 est placée 5 ans à 10 % :

1. **Valeur acquise :** 10 000 × 1,1⁵ = 16 105,10
2. **Valeur actuelle pour obtenir 20 000 :** 20 000 / 1,1⁵ = 12 418,43
3. **Durée pour atteindre 23 580 :** n = ln(23 580/10 000)/ln(1,1) ≈ 9 ans
4. **Taux donnant 17 821 après 5 ans :** t = (17 821/10 000)^(1/5) − 1

## Utiliser les logarithmes

Quand l'inconnue est l'exposant : **n = ln(Cₙ/C₀)/ln(1 + t)**. Quand l'inconnue est le taux : **t = (Cₙ/C₀)^(1/n) − 1**.

Ces relations sont à la base de tous les outils suivants : annuités, tableaux d'amortissement et valorisation d'obligations ne sont que des sommes de flux actualisés.`,
      ar: `## الخصم الزمني

يُرجع الخصم الزمني قيمة مستقبلية إلى الوراء للحصول على قيمتها الحالية:

- **C₀ = Cₙ / (1 + t)ⁿ**

## الرسملة

تنقل الرسملة قيمة حالية إلى الأمام للحصول على قيمتها المستقبلية:

- **Cₙ = C₀ × (1 + t)ⁿ**

## الأسئلة الأربعة الشائعة

مبلغ 10,000 يُودَع 5 سنوات بـ10٪:

1. **القيمة المستقبلية:** 10,000 × 1.1⁵ = 16,105.10
2. **القيمة الحالية اللازمة للحصول على 20,000:** 20,000 / 1.1⁵ = 12,418.43
3. **المدة للوصول إلى 23,580:** ن = ln(23,580/10,000)/ln(1.1) ≈ 9 سنوات
4. **المعدل الذي يعطي 17,821 بعد 5 سنوات:** t = (17,821/10,000)^(1/5) − 1

## استخدام اللوغاريتمات

عندما يكون المجهول هو الأس: **ن = ln(Cₙ/C₀)/ln(1 + t)**. وعندما يكون المعدل: **t = (Cₙ/C₀)^(1/ن) − 1**.

هذه العلاقات أساس كل الأدوات اللاحقة: الأقساط وجداول الإطفاء وتقييم السندات ليست سوى مجموع تدفقات نقدية مخصومة.`,
    },
  },
];
