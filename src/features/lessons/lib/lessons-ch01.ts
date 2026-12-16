import type { Lesson } from "../types";

export const ch01Lessons: Lesson[] = [
  {
    slug: "objectives-and-agents",
    chapter: "ch01",
    order: 1,
    title: {
      en: "Course objectives and economic agents",
      fr: "Objectifs du cours et agents économiques",
      ar: "أهداف المادة والفاعلون الاقتصاديون",
    },
    summary: {
      en: "What corporate finance is, why it exists, and who the main actors are.",
      fr: "Ce qu'est la finance d'entreprise, pourquoi elle existe et qui sont ses acteurs.",
      ar: "ما هو تمويل الشركات، ولماذا يوجد، ومن هم الفاعلون الرئيسيون.",
    },
    content: {
      en: `## Why this course exists

This module introduces the concepts and tools needed for financial decision-making in firms. It provides techniques for solving financial problems and for evaluating and analysing company value.

## Plan of the course

- Chapter I — Introduction to corporate finance
- Chapter II — Value, time and rates
- Chapter III — Profitability analysis
- Chapter IV — Investment choice
- Chapter VI — Financing decision

## The economic agents

Every agent has its own definition of finance and its own field of application:

- **Governments** → public finance
- **Households** → personal finance
- **Firms** → corporate finance

## The five sections of Chapter I

1. Introduction to finance and the various economic agents
2. The objectives of corporate finance
3. The return–risk relationship
4. Arbitrage and the law of one price
5. Notions of financial market`,
      fr: `## Pourquoi ce cours

Ce module introduit les concepts et outils nécessaires à la prise de décision financière dans les entreprises. Il fournit les techniques de résolution des problèmes financiers et d'évaluation et d'analyse de la valeur des entreprises.

## Plan du cours

- Chapitre I — Introduction à la finance d'entreprise
- Chapitre II — Valeur, temps et taux
- Chapitre III — Analyse de la rentabilité
- Chapitre IV — Choix d'investissement
- Chapitre VI — Décision de financement

## Les agents économiques

Chaque agent a sa propre définition de la finance et son champ d'application :

- **Les gouvernements** → finance publique
- **Les ménages** → finance personnelle
- **Les entreprises** → finance d'entreprise (finance corporative)

## Les cinq parties du chapitre I

1. Introduction à la finance et aux divers agents économiques
2. Les objectifs de la finance d'entreprise
3. La relation rentabilité–risque
4. L'arbitrage et la loi du prix unique
5. Notions de finance de marché`,
      ar: `## لماذا هذه المادة

يقدّم هذا Module المفاهيم والأدوات اللازمة لاتخاذ القرارات المالية في الشركات، ويوفّر تقنيات حل المشكلات المالية وتقييم قيمة الشركات وتحليلها.

## خطة المادة

- الفصل الأول — مقدمة في تمويل الشركات
- الفصل الثاني — القيمة والزمن والمعدلات
- الفصل الثالث — تحليل الربحية
- الفصل الرابع — اختيار الاستثمارات
- الفصل السادس — قرار التمويل

## الفاعلون الاقتصاديون

لكل فاعل تعريفه الخاص للتمويل ومجال تطبيقه:

- **الحكومات** → التمويل العام
- **الأسر** → التمويل الشخصي
- **الشركات** → تمويل الشركات

## أقسام الفصل الأول الخمسة

1. مقدمة في التمويل والفاعلين الاقتصاديين
2. أهداف تمويل الشركات
3. العلاقة بين العائد والمخاطرة
4. التحكيم وقاعدة السعر الواحد
5. مفاهيم عن السوق المالية`,
    },
  },
  {
    slug: "what-is-corporate-finance",
    chapter: "ch01",
    order: 2,
    title: {
      en: "What is corporate finance?",
      fr: "Qu'est-ce que la finance d'entreprise ?",
      ar: "ما هو تمويل الشركات؟",
    },
    summary: {
      en: "Definition, main issues, and the balance-sheet view of financial decisions.",
      fr: "Définition, problématiques principales et lecture bilancielle des décisions.",
      ar: "التعريف، الإشكاليات الرئيسية، وقرار الميزانية للقرارات المالية.",
    },
    content: {
      en: `## Definition

Corporate finance is the field of finance concerned with firms' financial decisions. Its essential purpose is to analyse and increase the market value of companies — improving future monetary profits under the constraint of limited risk.

Alongside market finance, it is one of the two great branches of finance.

## Main issues

- Evaluating the relevance of investment decisions
- Improving financing conditions
- Rewarding capital providers
- Optimizing the balance-sheet structure

Its main objective is to define an optimal relationship between expected financial return and its uncertainty — that is, risk.

## The balance sheet

Corporate finance looks at every aspect of the balance sheet:

- **Investments (assets):** real investment (project choice) and financial investment (portfolio choice)
- **Financing (liabilities):** the financing structure decision
- **Short-term cash management:** working capital requirements

## Two common features

Investment and financing decisions share two characteristics: they unfold over time (a decision today, consequences later), and they rest on uncertainty (we do not know what the future holds).`,
      fr: `## Définition

La finance d'entreprise est le champ de la finance relatif aux décisions financières des entreprises. Son objet essentiel est l'analyse et l'accroissement de la valeur de marché des sociétés : améliorer les profits monétaires futurs sous la contrainte de la limitation des risques.

Aux côtés de la finance de marché, elle est l'une des deux grandes branches de la finance.

## Principales problématiques

- Évaluer la pertinence des décisions d'investissement
- Améliorer les conditions de financement
- Rétribuer les apporteurs de capitaux
- Optimiser la structure du bilan

Son objet principal est la définition d'un rapport optimal entre l'espérance de rentabilité financière et son incertitude, c'est-à-dire le risque.

## Le bilan

La finance d'entreprise s'intéresse à tous les aspects du bilan :

- **Investissements (actif) :** investissements réels (choix de projets) et financiers (choix de portefeuille)
- **Financement (passif) :** choix de la structure financière
- **Gestion des flux de court terme :** besoin de fonds de roulement

## Deux caractéristiques communes

Les choix d'investissement et de financement s'étalent dans le temps (décision aujourd'hui, conséquences plus tard) et reposent sur l'incertitude (on ne sait pas ce que l'avenir réserve).`,
      ar: `## التعريف

تمويل الشركات هو مجال التمويل المعني بالقرارات المالية للشركات. جوهره تحليل قيمة السوق للشركات وزيادتها — أي تحسين الأرباح النقدية المستقبلية في ظل قيد الحد من المخاطر.

إلى جانب تمويل السوق، يُعدّ أحد الفرعين الكبيرين للتمويل.

## الإشكاليات الرئيسية

- تقييم مدى ملاءمة قرارات الاستثمار
- تحسين شروط التمويل
- مكافأة مالكي رؤوس الأموال
- تحسين هيكل الميزانية العمومية

هدفه الرئيسي تحديد العلاقة المثلى بين العائد المالي المتوقع وعدم اليقين فيه، أي المخاطرة.

## الميزانية العمومية

يهتم تمويل الشركات بكل جوانب الميزانية:

- **الاستثمارات (الأصول):** استثمارات حقيقية (اختيار المشاريع) ومالية (اختيار المحفظة)
- **التمويل (الخصوم):** قرار هيكل التمويل
- **إدارة التدفقات قصيرة الأجل:** الحاجة إلى رأس المال العامل

## خاصيتان مشتركتان

تمتد قرارات الاستثمار والتمويل عبر الزمن (قرار اليوم ونتائج لاحقاً) وتقوم على عدم اليقين (لا نع ما يحمله المستقبل).`,
    },
  },
  {
    slug: "objectives-of-corporate-finance",
    chapter: "ch01",
    order: 3,
    title: {
      en: "The objective: maximizing firm value",
      fr: "L'objectif : maximiser la valeur de la société",
      ar: "الهدف: تعظيم قيمة الشركة",
    },
    summary: {
      en: "Invest in profitable projects, minimize the cost of capital, and return excess cash.",
      fr: "Investir dans les projets rentables, minimiser le coût du capital et restituer l'excédent de trésorerie.",
      ar: "الاستثمار في المشاريع المربحة، تقليل تكلفة رأس المال، وإعادة السيولة الزائدة.",
    },
    content: {
      en: `## The three decisive rules

1. **Invest in any project** whose return exceeds the minimum rate required by capital providers. This minimum rate is higher for riskier projects (discounted cash flows).
2. **Determine the financial structure** that minimizes the cost of capital.
3. If profitable projects are insufficient, **return excess cash** to the owners — dividends or share buybacks if the company is listed.

## General objective

The maximization of the value of the company — that is, the maximization of shareholder wealth.

## Practical reading

A project creates value only if its expected return is above the rate that investors could earn elsewhere on an investment of comparable risk. That benchmark rate is called the required return or discount rate.`,
      fr: `## Les trois règles décisives

1. **Investir dans tout projet** dont le rendement dépasse le taux minimal acceptable par les apporteurs de capitaux. Ce taux est plus élevé pour les projets risqués (flux de trésorerie actualisés).
2. **Déterminer la structure financière** qui minimise le coût du capital.
3. Si les projets rentables sont insuffisants, **restituer la trésorerie excédentaire** aux propriétaires : dividendes ou rachat d'actions si la société est cotée.

## Objectif général

La maximisation de la valeur de la société, c'est-à-dire la maximisation de la richesse des actionnaires.

## Lecture pratique

Un projet ne crée de la valeur que si son rendement attendu dépasse le taux que les investisseurs pourraient obtenir ailleurs pour un risque comparable. Ce taux de référence est le rendement exigé, ou taux d'actualisation.`,
      ar: `## القواعد الثلاث الحاسمة

1. **الاستثمار في أي مشروع** يتجاوز عائده المعدل الأدنى الذي يطلبه مالكو رؤوس الأموال. هذا المعدل أعلى للمشاريع الأكثر خطورة (التدفقات النقدية المخصومة).
2. **تحديد الهيكل المالي** الذي يُقلّل تكلفة رأس المال.
3. إذا كانت المشاريع المربحة غير كافية، **إعادة السيولة الزائدة** إلى الملاك — توزيعات أرباح أو إعادة شراء أسهم إذا كانت الشركة مدرجة.

## الهدف العام

تعظيم قيمة الشركة، أي تعظيم ثروة المساهمين.

## القراءة العملية

لا يخلق المشروع قيمة إلا إذا تجاوز عائده المتوقع المعدل الذي يمكن للمستثمرين الحصول عليه في مكان آخر بمخاطرة مماثلة. يُسمى هذا المعدل المرجعي العائد المطلوب أو معدل الخصم.`,
    },
  },
  {
    slug: "return-and-risk",
    chapter: "ch01",
    order: 4,
    title: {
      en: "The return–risk pair",
      fr: "Le couple rentabilité–risque",
      ar: "العلاقة بين العائد والمخاطرة",
    },
    summary: {
      en: "Why higher expected returns require accepting more risk, plus volatility and risk premium.",
      fr: "Pourquoi un rendement supérieur exige plus de risque, avec la volatilité et la prime de risque.",
      ar: "لماذا يتطلب العائد الأعلى قبول مخاطرة أكبر، مع التقلب وعلاوة المخاطرة.",
    },
    content: {
      en: `## The trade-off

Investors are willing to take more risk only in exchange for a higher expected return. Symmetrically, an investor who wants to improve a portfolio's return must accept more risk.

Behaviour towards risk also depends on the amount saved. With a large amount, an investor can allocate part of it to risky investments. With a small amount, low-return but safe placements are preferable.

## Volatility

Volatility is an important element in assessing risk. It measures price variations of securities — shares, currencies, bonds. The more volatile a share, the more its price reacts to good and bad news about the firm or the markets.

## Risk premium

This is the difference between the return on a government loan and the return on a riskier investment such as a corporate bond or a share. In other words, it is the extra compensation offered to persuade the investor to buy those securities instead of government debt.`,
      fr: `## Le couple

Les investisseurs ne sont prêts à prendre plus de risques qu'en échange d'un rendement attendu supérieur. Symétriquement, un investisseur souhaitant améliorer la rentabilité de son portefeuille doit accepter plus de risque.

Le comportement vis-à-vis du risque dépend aussi du montant épargné. Si l'épargne est importante, une partie peut être consacrée à des placements risqués. Si elle est faible, les placements sûrs mais peu rémunérateurs sont à privilégier.

## La volatilité

Élément important de l'appréciation du risque, elle mesure les variations du prix des titres : actions, devises, obligations. Plus une action est volatile, plus son cours réagit aux bonnes et mauvaises nouvelles.

## La prime de risque

C'est la différence entre le rendement d'un emprunt d'État et celui d'un placement plus risqué comme une obligation d'entreprise ou une action. C'est le complément de rémunération proposé pour que l'investisseur achète ces titres plutôt que de la dette publique.`,
      ar: `## المقايضة

لا يقبل المستثمرون مخاطرة أكبر إلا مقابل عائد متوقع أعلى، وبالمقابل، من يريد تحسين عائد محفظته عليه قبول مخاطرة أكبر.

يعتمد سلوك المستثمر تجاه المخاطرة أيضاً على حجم المدخرات. إذا كانت كبيرة، يمكن تخصيص جزء منها لاستثمارات تحمل مخاطرة. وإذا كانت صغيرة، فالأفضل التوجه إلى استثمارات آمنة منخفضة العائد.

## التقلب

عنصر مهم في تقييم المخاطرة، يقيس تغيرات أسعار الأوراق المالية: الأسهم، العملات، السندات. كلما زاد تقلب السهم، زادت استجابة سعره للأخبار الجيدة والسيئة.

## علاوة المخاطرة

الفرق بين عائد السند الحكومي وعائد استثمار أكثر خطورة مثل سند شركة أو سهم. هي التعويض الإضافي المعروض كي يشتري المستثمر هذه الأوراق بدلاً من الدين الحكومي.`,
    },
  },
  {
    slug: "arbitrage-and-one-price",
    chapter: "ch01",
    order: 5,
    title: {
      en: "Arbitrage and the law of one price",
      fr: "Arbitrage et loi du prix unique",
      ar: "التحكيم وقاعدة السعر الواحد",
    },
    summary: {
      en: "Risk-free profit, market efficiency, and why identical assets share one price.",
      fr: "Gain sans risque, efficience des marchés et pourquoi un actif identique a un seul prix.",
      ar: "ربح بلا مخاطرة، كفاءة الأسواق، ولماذا يكون للأصل الواحد سعر واحد.",
    },
    content: {
      en: `## Definition

Arbitrage is any strategy that earns money with certainty and without investment. In finance, it is a combination of operations ensuring a positive or zero gain with certainty, by exploiting imperfections in the financial market.

Arbitrage is the mechanism that guarantees market efficiency and the validity of the law of one price.

## The law of one price

When an asset is traded simultaneously on several competitive markets, its price is the same on all of them (Berk and DeMarzo, 2008, p.81). Temporary disparities may exist because of information delays, opening hours or specific regulations.

The arbitrage operation consists of selling the overvalued asset and buying the undervalued one — for example, buying at 99 in Paris and selling at 101 in Frankfurt.

## Two examples that are NOT arbitrage

1. Borrowing 100 at 5%, buying a share at 100 and selling it at 120 one year later leaves a net profit of 15. This is not arbitrage: the operation was risky (the share could have fallen).
2. Placing 100 in a bank account at 5% gives 105 with certainty, a net profit of 5. This is not arbitrage either: it required an initial investment of 100.

## Arbitrageurs

These operations become harder as information technologies develop. Arbitrageurs play an essential role in self-regulation, correcting market anomalies.`,
      fr: `## Définition

On appelle arbitrage toute stratégie permettant de gagner de l'argent à coup sûr et sans investissement. En finance, c'est une combinaison d'opérations assurant un gain positif ou nul de manière certaine, en profitant des imperfections du marché financier.

L'arbitrage garantit l'efficience des marchés et la validité de la loi du prix unique.

## La loi du prix unique

Lorsqu'un actif s'échange simultanément sur plusieurs marchés concurrentiels, son prix est le même sur tous les marchés (Berk et DeMarzo, 2008, p.81). Des disparités temporaires peuvent exister en raison de délais de transfert de l'information, d'horaires ou de réglementations spécifiques.

L'arbitrage consiste à vendre le titre surévalué et à acheter le titre sous-évalué : acheter à 99 à Paris et vendre à 101 à Francfort.

## Deux exemples qui ne sont PAS des arbitrages

1. Emprunter 100 à 5 %, acheter une action à 100 et la vendre 120 un an plus tard laisse 15 de profit net. Ce n'est pas un arbitrage : l'opération était risquée.
2. Placer 100 sur un compte à 5 % donne 105 à coup sûr, soit 5 de profit. Ce n'est pas non plus un arbitrage : un investissement initial de 100 était nécessaire.

## Les arbitragistes

Ces opérations deviennent plus difficiles avec les technologies de l'information. Les arbitragistes jouent un rôle essentiel dans l'autorégulation des marchés.`,
      ar: `## التعريف

التحكيم هو أي استراتيجية تحقق ربحاً مؤكداً دون استثمار. في التمويل، هو مزيج من العمليات التي تضمن ربحاً موجباً أو معدوماً بيقين، عبر استغلال عيوب السوق المالية.

التحكيم هو الآلية التي تضمن كفاءة الأسواق وصحة قاعدة السعر الواحد.

## قاعدة السعر الواحد

عندما يُتداول أصل واحد في عدة أسواق متنافسة في الوقت نفسه، يكون سعره متطابقاً في جميعها (بيرك وديمارزو، 2008، ص81). قد توجد فروق مؤقتة بسبب تأخر المعلومات أو اختلاف أوقات التداول أو لوائح خاصة.

عملية التحكيم هي بيع الأصل المُقيّم بأعلى من قيمته وشراء الأصل المُقيّم بأقل منها — مثل الشراء بـ99 في باريس والبيع بـ101 في فرانكفورت.

## مثالان ليسا تحكيماً

1. اقتراض 100 بمعدل 5٪، شراء سهم بـ100 وبيعه بـ120 بعد سنة يترك ربحاً صافياً قدره 15. ليس هذا تحكيماً لأن العملية كانت تحمل مخاطرة (كان يمكن أن ينخفض السهم).
2. إيداع 100 في حساب بنكي بـ5٪ يعطي 105 بيقين، أي ربح صافٍ 5. ليس هذا تحكيماً أيضاً لأنه تطلب استثماراً أولياً قدره 100.

## المُحكّمون

تصبح هذه العمليات أصعب مع تطور تكنولوجيات المعلومات. يلعب المُحكّمون دوراً أساسياً في التنظيم الذاتي للأسواق.`,
    },
  },
  {
    slug: "financial-markets",
    chapter: "ch01",
    order: 6,
    title: {
      en: "Financial markets and their products",
      fr: "Le marché financier et ses produits",
      ar: "السوق المالية ومنتجاتها",
    },
    summary: {
      en: "Definition, organisation, efficiency conditions and the three main products.",
      fr: "Définition, organisation, conditions d'efficience et les trois grands produits.",
      ar: "التعريف، التنظيم، شروط الكفاءة، والمنتجات الرئيسية الثلاثة.",
    },
    content: {
      en: `## Definition

A financial market is where securities are exchanged: shares, bonds and derivative instruments (investment certificates, participating securities, warrants, etc.).

## Organisation

Its functioning relies on two complementary compartments:

- the **primary market**, where new securities are issued
- the **secondary market** (the stock exchange), where existing securities are traded

## Efficient market

A market is efficient when the market price is an unbiased estimate of the "true" value of the firm (Fama, 1970). Conditions: many investors analysing and valuing securities; information arriving randomly; investors adjusting prices quickly to incorporate new information.

## Products

- **Shares:** titles of ownership representing a fraction of capital, giving voting rights, information rights and a share of profits (dividend).
- **Bonds:** debt securities giving the right to periodic interest and repayment of capital. In bankruptcy, a creditor is paid before a shareholder.
- **Other products:** derivatives and other traded instruments.`,
      fr: `## Définition

Le marché financier est le marché sur lequel s'échangent les valeurs mobilières : actions, obligations et titres dérivés (certificats d'investissement, titres participatifs, warrants, etc.).

## Organisation

Son fonctionnement repose sur deux compartiments complémentaires :

- le **marché primaire**, où les titres sont émis
- le **marché secondaire** (la bourse), où les titres existants s'échangent

## Marché efficient

Un marché est efficient lorsque le cours est un estimateur non biaisé de la « vraie » valeur de l'entreprise (Fama, 1970). Conditions : de nombreux investisseurs analysent et valorisent les titres ; l'information parvient aléatoirement ; les investisseurs ajustent rapidement le cours.

## Les produits

- **Actions :** titres de propriété représentant une fraction du capital, donnant droit de vote, à l'information et aux bénéfices (dividende).
- **Obligations :** titres de créance donnant droit à un intérêt annuel et au remboursement du capital. En cas de faillite, le créancier est prioritaire sur l'actionnaire.
- **Autres produits :** titres dérivés et autres instruments échangés.`,
      ar: `## التعريف

السوق المالية هي السوق التي تُتداول فيها الأوراق المالية: الأسهم والسندات والأدوات المشتقة (شهادات الاستثمار، الأوراق المشاركة، الأوراق الخيارية، إلخ).

## التنظيم

يعتمد عملها على قطاعين متكاملين:

- **السوق الأولية**، حيث تُصدر الأوراق المالية الجديدة
- **السوق الثانوية** (البورصة)، حيث تُتداول الأوراق القائمة

## السوق الفعّالة

يكون السوق فعّالاً عندما يكون السعر تقديراً غير متحيز للقيمة "الحقيقية" للشركة (فاما، 1970). من شروطه: عدد كبير من المستثمرين يحللون الأوراق ويقيّمونها؛ تصل المعلومات عشوائياً؛ يعدّل المستثمرون الأسعار بسرعة لاستيعاب أي معلومة جديدة.

## المنتجات

- **الأسهم:** سندات ملكية تمثل جزءاً من رأس المال، تمنح حق التصويت والمعلومات والتوزيعات.
- **السندات:** سندات دين تمنح حق الفائدة الدورية واسترداد الأصل. عند الإفلاس، يُقدَّم الدائن على المساهم.
- **منتجات أخرى:** الأدوات المشتقة وغيرها من الأوراق المتداولة.`,
    },
  },
  {
    slug: "ch01-exercises",
    chapter: "ch01",
    order: 7,
    title: {
      en: "Chapter I exercises and bibliography",
      fr: "Exercices du chapitre I et bibliographie",
      ar: "تمارين الفصل الأول والمراجع",
    },
    summary: {
      en: "Discussion questions on the law of one price and the firm–market relationship.",
      fr: "Questions de réflexion sur le prix unique et la relation entreprise–marché.",
      ar: "أسئلة نقاش حول السعر الواحد وعلاقة الشركة بالسوق.",
    },
    content: {
      en: `## Exercise 1

Corporate finance theories rest on the law of one price, which follows from the absence of arbitrage opportunities: "when an asset is traded simultaneously on several competitive markets, its price is the same on all markets" (Berk and DeMarzo, 2008, p.81). **Is this assumption realistic?**

A good answer distinguishes the theoretical benchmark from reality: information delays, different opening hours and specific regulations create temporary price differences, which arbitrageurs then eliminate.

## Exercise 2 — The firm and the financial market

- What is a financial market?
- Give examples of financial assets traded on financial markets.
- Can a firm raise equity on the financial market? How?
- Can a firm borrow on the financial market? How?
- What is an efficient financial market?

## Recommended books

- Berk & DeMarzo (2011), *Finance d'entreprise*, 2nd ed., Pearson Education
- Brealey, Myers & Allen (2006), *Principes de gestion financière — corrigés des exercices*, 8th ed., Pearson Education
- Ross, Westerfield & Jaffe (2005), *Finance corporate*, Dunod`,
      fr: `## Exercice 1

Les théories de la finance d'entreprise reposent sur la loi du prix unique, qui procède de l'absence d'opportunités d'arbitrage : « lorsqu'un actif s'échange simultanément sur plusieurs marchés concurrentiels, alors son prix est le même sur tous les marchés » (Berk et DeMarzo, 2008, p.81). **Cette hypothèse est-elle réaliste ?**

Une bonne réponse distingue le référentiel théorique de la réalité : délais d'information, horaires d'ouverture et réglementations créent des écarts temporaires, que les arbitragistes éliminent ensuite.

## Exercice 2 — L'entreprise et le marché financier

- Qu'est-ce qu'un marché financier ?
- Donnez des exemples d'actifs financiers échangés.
- L'entreprise peut-elle lever des capitaux propres sur le marché financier ? Comment ?
- L'entreprise peut-elle s'endetter sur le marché financier ? Comment ?
- Qu'est-ce qu'un marché financier efficient ?

## Livres recommandés

- Berk & DeMarzo (2011), *Finance d'entreprise*, 2e éd., Pearson Education
- Brealey, Myers & Allen (2006), *Principes de gestion financière — corrigés*, 8e éd., Pearson Education
- Ross, Westerfield & Jaffe (2005), *Finance corporate*, Dunod`,
      ar: `## التمرين الأول

تقوم نظريات تمويل الشركات على قاعدة السعر الواحد، الناتجة عن غياب فرص التحكيم: «عندما يُتداول أصل في عدة أسواق متنافسة في الوقت نفسه، يكون سعره متطابقاً في جميع الأسواق» (بيرك وديمارزو، 2008، ص81). **هل هذا الافتراض واقعي؟**

الإجابة الجيدة تفرّق بين المرجع النظري والواقع: تأخر المعلومات واختلاف أوقات التداول واللوائح تخلق فروقاً مؤقتة، يزيلها المُحكّمون لاحقاً.

## التمرين الثاني — الشركة والسوق المالية

- ما هو السوق المالية؟
- أعطِ أمثلة عن الأصول المالية المتداولة.
- هل يمكن للشركة جمع حقوق ملكية من السوق المالية؟ كيف؟
- هل يمكن للشركة الاقتراض من السوق المالية؟ كيف؟
- ما هو السوق المالية الفعّالة؟

## كتب موصى بها

- بيرك وديمارزو (2011)، *تمويل الشركات*، الطبعة الثانية، بيرسون
- بريلي ومايرز وألن (2006)، *مبادئ الإدارة المالية — حلول التمارين*، الطبعة الثامنة، بيرسون
- روس وويسترفيلد وجافي (2005)، *تمويل الشركات*، دونود`,
    },
  },
];
