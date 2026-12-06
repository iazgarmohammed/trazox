import type { Lesson } from "@/content/types";

export const forwardContractsExplained: Lesson = {
  slug: "forward-contracts-explained",
  title: "Forward Contracts Explained",
  description:
    "Learn how forward contracts lock in a future price, calculate payoff per unit and per lot, and see why leverage creates large or uncapped loss risk.",
  intro:
    "A forward contract is an agreement made today to buy or sell an underlying asset at a fixed forward price on a specified future date. Unlike standardized exchange-traded derivatives, forwards are typically custom contracts negotiated over the counter, carrying distinct credit and liquidity trade-offs alongside leveraged price risk. This lesson covers forward mechanics, payoff maths, leverage losses, and failure scenarios.",
  level: "advanced",
  module: "forward-contracts",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what a forward contract is and how it differs from spot trades and standardized exchange-traded futures.",
    "Calculate long and short forward payoffs per unit and per hypothetical lot across rising and falling settlement prices.",
    "Identify who can lose more than initial margin or upfront outlay in leveraged forward and derivative positions.",
    "Evaluate scenarios where a forward contract loses money or creates a cash outflow at settlement.",
  ],
  sections: [
    {
      heading: "How a forward contract works",
      blocks: [
        {
          type: "paragraph",
          text: "A **forward contract** is a binding agreement between two parties to exchange a specified quantity of an **underlying asset** at a set **forward price** on a future date, known as the **maturity** or settlement date. The party agreeing to buy the underlying asset takes a **long forward** position, and the party agreeing to sell takes a **short forward** position.",
        },
        {
          type: "paragraph",
          text: "Unlike standardized exchange contracts that trade through a central clearing house with daily mark-to-market settlement, forward contracts are typically **over-the-counter (OTC)** agreements tailored between counterparties. Because terms can be customized, forwards are generally less liquid than exchange-traded contracts and expose each party to **counterparty risk**—the chance that the other party fails to honour the contract.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Market rules and contract terms vary",
          text: "Eligible underlying assets, margin or collateral arrangements, settlement rules, tax treatment, and regulatory permissions vary by instrument and jurisdiction and change over time. Check NSE, BSE, SEBI, RBI, or your broker or institution for current rules.",
        },
      ],
    },
    {
      heading: "Leverage, counterparty risk, and loss exposure",
      blocks: [
        {
          type: "paragraph",
          text: "Forward contracts are leveraged because a party can lock in exposure to a large notional asset value without paying the full spot value of the asset upfront. When the underlying price moves against a position, losses scale directly with the size of the contract and the price move.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than premium or initial margin? Unlike an option buyer whose loss on the option is capped at the premium paid, both the long and short sides of a forward contract face symmetric, potentially large losses if the market moves sharply against them. A long forward holder loses rupee for rupee if the spot price at maturity falls below the forward price—potentially losing most of the contract value if the price drops sharply toward zero. A short forward holder faces potentially unlimited loss if the underlying price rises without a ceiling, and can lose far more than any initial margin or collateral posted.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Locking in a forward price removes price uncertainty on one side while locking in opportunity cost if prices move the other way. Nothing in this lesson is a recommendation to enter, buy, or sell any forward or derivative contract.",
        },
      ],
    },
    {
      heading: "Forward payoff formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "At maturity, ignoring transaction costs, a long forward's payoff per unit equals the final underlying price minus the contracted forward price. A short forward's payoff per unit equals the forward price minus the final underlying price.",
        },
        {
          type: "formula",
          name: "Long forward payoff per unit at maturity",
          expression: "Long payoff = S_T − F_0",
          variables: [
            { symbol: "S_T", meaning: "Underlying asset price at maturity, in rupees" },
            { symbol: "F_0", meaning: "Agreed forward price set at contract initiation, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Short forward payoff per unit at maturity",
          expression: "Short payoff = F_0 − S_T",
          variables: [
            { symbol: "F_0", meaning: "Agreed forward price set at contract initiation, in rupees" },
            { symbol: "S_T", meaning: "Underlying asset price at maturity, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Forward contract payoff on hypothetical Nilgiri Agro Oils Ltd",
          scenario:
            "Hypothetical Nilgiri Agro Oils Ltd trades at ₹800 per unit today. Assume a hypothetical lot of 100 units. Two counterparties enter a forward contract at a forward price (F_0) of ₹820 per unit for maturity in three months. Ignore brokerage, taxes, financing details, and credit charges.",
          steps: [
            {
              label: "Notional contract value at the forward price",
              detail: "₹820 × 100 units = ₹82,000 notional exposure per lot.",
            },
            {
              label: "Scenario A (Price rises to ₹860 at maturity)",
              detail: "Long forward payoff per unit = ₹860 − ₹820 = +₹40, or +₹40 × 100 = +₹4,000 per lot. Short forward payoff per unit = ₹820 − ₹860 = −₹40, or −₹40 × 100 = −₹4,000 per lot.",
            },
            {
              label: "Scenario B (Loss scenario for long forward: price falls to ₹750 at maturity)",
              detail: "Long forward payoff per unit = ₹750 − ₹820 = −₹70, or −₹70 × 100 = −₹7,000 per lot. Short forward payoff per unit = ₹820 − ₹750 = +₹70, or +₹70 × 100 = +₹7,000 per lot.",
            },
            {
              label: "Extreme price drop comparison (price falls to ₹500 at maturity)",
              detail: "Long forward payoff per unit = ₹500 − ₹820 = −₹320, or −₹320 × 100 = −₹32,000 per lot, showing how a steep drop creates a heavy loss on a long forward.",
            },
          ],
          interpretation:
            "In Scenario B, the long forward loses ₹7,000 per lot because it is committed to the ₹820 forward price while the asset ends at ₹750. Conversely, if the price instead surged to ₹1,000 at maturity, the short forward would lose (₹820 − ₹1,000) × 100 = −₹18,000 per lot, illustrating severe upside loss risk on the short side.",
        },
      ],
    },
    {
      heading: "Forwards versus futures and key risks",
      blocks: [
        {
          type: "paragraph",
          text: "Students often compare forward contracts with exchange-traded futures because both agree today on a future price. Their operational structure differs in important ways.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Customization versus standardization:** Forwards are typically custom OTC agreements, whereas futures use standardized contract sizes, expiries, and rules.",
            "**Counterparty and liquidity risk:** Because OTC forwards are bilateral agreements, exit flexibility is often lower and counterparty creditworthiness matters directly.",
            "**Symmetric adverse price risk:** Unlike buying a call or put option, neither side of a forward has its price movement capped by a premium paid upfront.",
          ],
        },
        {
          type: "table",
          caption: "Comparison of long forward and short forward payoffs at maturity (before charges)",
          headers: ["Position", "Payoff per unit at maturity", "Gains when", "Loses when"],
          rows: [
            ["Long forward", "S_T − F_0", "Maturity price is above forward price", "Maturity price is below forward price"],
            ["Short forward", "F_0 − S_T", "Maturity price is below forward price", "Maturity price is above forward price"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Forward contract",
      definition:
        "A binding agreement to buy or sell a specified quantity of an underlying asset at a predetermined forward price on a future maturity date.",
    },
    {
      term: "Forward price",
      definition:
        "The fixed price per unit agreed upon at the start of a forward contract for future exchange or settlement.",
    },
    {
      term: "Long forward",
      definition:
        "The position of the party that agrees to buy the underlying asset at the forward price on the maturity date.",
    },
    {
      term: "Short forward",
      definition:
        "The position of the party that agrees to sell the underlying asset at the forward price on the maturity date.",
    },
    {
      term: "Over-the-counter (OTC)",
      definition:
        "A market structure where contracts are negotiated directly between counterparties rather than traded on a standardized exchange order book.",
    },
    {
      term: "Counterparty risk",
      definition:
        "The risk that the other party to a contract defaults or fails to meet its obligations.",
    },
  ],
  commonMistakes: [
    "Assuming a forward contract behaves like a call or put option where you can walk away if the price moves against you. A forward is a binding commitment.",
    "Overlooking counterparty and liquidity risk in customized over-the-counter agreements.",
    "Ignoring that both long and short forward positions can suffer large or uncapped losses if prices move sharply against them.",
    "Forgetting to multiply per-unit payoff differences by the lot or contract size.",
  ],
  keyTakeaways: [
    "A forward contract locks in a forward price today for settlement on a future date, usually as a custom OTC agreement.",
    "Long forward payoff at maturity is maturity price minus forward price; short forward payoff is forward price minus maturity price.",
    "Forwards carry leverage and counterparty risk, and both sides face substantial loss exposure—including potentially uncapped loss on a short position if prices surge.",
    "Always verify current market rules and eligibility with NSE, BSE, SEBI, RBI, or your broker or institution.",
  ],
  quiz: [
    {
      question:
        "What is a forward contract?",
      options: [
        "An option that gives the buyer the right, but not the obligation, to trade at expiry",
        "A binding agreement to buy or sell an underlying asset at a set forward price on a future date",
        "A dividend payment declared by a listed company",
        "A government bond with no maturity date",
      ],
      correctIndex: 1,
      explanation:
        "A forward contract obligates the counterparties to exchange or settle based on a fixed forward price at maturity.",
    },
    {
      question:
        "A forward contract is entered at a forward price of ₹500 per unit. At maturity, the underlying price is ₹535. What is the long forward payoff per unit before charges?",
      options: ["−₹35", "+₹35", "+₹500", "₹0"],
      correctIndex: 1,
      explanation:
        "Long forward payoff is S_T − F_0 = ₹535 − ₹500 = +₹35 per unit.",
    },
    {
      question:
        "Using the same forward contract (forward price ₹500 per unit) and a hypothetical lot of 100 units, what is the short forward payoff per lot if the underlying finishes at ₹535 at maturity?",
      options: ["+₹3,500", "−₹3,500", "−₹35", "+₹35"],
      correctIndex: 1,
      explanation:
        "Short forward payoff per unit is F_0 − S_T = ₹500 − ₹535 = −₹35. Multiplied by 100 units, that is −₹3,500 per lot.",
    },
    {
      question:
        "How does a typical over-the-counter forward contract differ from a standardized exchange-traded futures contract?",
      options: [
  "Forwards are usually custom bilateral agreements rather than standardized exchange contracts",
  "Forwards have no maturity date",
  "Forwards remove all counterparty risk",
  "Forwards are unaffected by changes in market prices",
],
      correctIndex: 0,
      explanation:
        "Forward contracts are typically negotiated over the counter with customized terms, whereas futures are standardized and cleared through an exchange structure.",
    },
    {
      question:
        "A long forward is agreed at ₹240 per unit on a hypothetical lot of 100 units. If the price at maturity is ₹210, what is the long forward payoff per lot before charges?",
      options: ["+₹3,000", "−₹3,000", "−₹30", "+₹2,100"],
      correctIndex: 1,
      explanation:
        "S_T − F_0 = ₹210 − ₹240 = −₹30 per unit. Multiplied by 100 units, the payoff is −₹3,000 per lot.",
    },
    {
      question:
        "Which statement about loss exposure in a forward contract is accurate?",
      options: [
        "Both the long and short sides can lose only a small upfront option premium",
        "Both sides face potentially large losses if the underlying moves sharply against them, with short sellers facing theoretically uncapped loss as prices rise",
        "Only the long side can ever lose money",
        "Forward contracts eliminate price risk for both sides simultaneously",
      ],
      correctIndex: 1,
      explanation:
        "Forward positions are binding and leveraged; a falling price hurts a long forward and a rising price hurts a short forward with no upper cap on price rises.",
    },
  ],
  faqs: [
    {
      question: "Why do counterparties use forward contracts if they involve counterparty risk?",
      answer:
        "Counterparties may use forwards when they want customized contract sizes, specific maturity dates, or tailored terms not available in standard exchange contracts, subject to applicable regulations and credit assessment.",
    },
    {
      question: "Does a forward contract let you walk away if the market price moves against you?",
      answer:
        "No. A forward contract is a binding obligation rather than an option, so adverse price movements result in a loss unless offset or settled under agreed terms.",
    },
  ],
  related: [],
};