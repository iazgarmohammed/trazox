import type { Lesson } from "@/content/types";

export const deltaExplained: Lesson = {
  slug: "delta-explained",
  title: "Delta Explained",
  description:
    "Learn how option delta measures price sensitivity, how to calculate delta-adjusted exposure per unit and per lot, and where delta falls short.",
  intro:
    "Option prices do not move rupee for rupee with the underlying share or index. Delta measures how much an option's theoretical price changes for a small move in the underlying asset, helping traders gauge directional sensitivity and position sizing. This lesson covers delta mechanics, simplified model illustrations, leverage risks, and where delta can mislead.",
  level: "advanced",
  module: "delta",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what option delta measures and how call delta and put delta differ in sign and range.",
    "Calculate estimated option price changes and delta-adjusted exposure per unit and per hypothetical lot using simplified pricing-model figures.",
    "Explain leverage and loss risk across option buyers and option sellers, including scenarios where losses exceed premium or margin.",
    "Identify why delta alone is an incomplete guide when prices jump or time and volatility change.",
  ],
  sections: [
    {
      heading: "What delta measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Delta** is one of the **Greeks**, a set of sensitivity measures derived from an option pricing model. Specifically, delta estimates how much an option's theoretical price changes for a one-rupee change in the underlying asset's price, holding other model inputs constant.",
        },
        {
          type: "paragraph",
          text: "In practice, delta values come from a pricing model—such as a Black-Scholes-style or binomial model—and depend on inputs like spot price, strike price, time to expiry, volatility, and interest rates. Any numbers in this lesson are simplified illustrations for learning, not exact model outputs or live market quotes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Call delta:** Typically ranges from 0 to +1.00 (or 0 to +100 if expressed per 100 units). When the underlying rises, a long call's value tends to rise, so its delta is positive.",
            "**Put delta:** Typically ranges from −1.00 to 0 (or −100 to 0 if expressed per 100 units). When the underlying rises, a long put's value tends to fall, so its delta is negative.",
            "**Moneyness pattern:** Deep out-of-the-money options often have deltas closer to zero, near-the-money options often sit near ±0.50, and deep in-the-money options move closer to ±1.00 as expiry nears.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Delta is a model estimate for small price changes, not a promise of price direction or profit. Nothing in this lesson is a recommendation to buy or sell any option or strategy.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and contract rules",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium controls exposure to a larger notional value of the underlying asset. A modest move in the underlying can cause a sharp percentage gain or loss on the option premium.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or margin? A long option buyer can lose at most the premium paid upfront. By contrast, an uncovered option seller receives the premium upfront and posts **margin**, yet can lose far more than the premium collected—and potentially more than initial margin if the market gaps sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no ceiling, while an uncovered put seller faces heavy losses if the share drops sharply toward zero.",
        },
        {
          type: "paragraph",
          text: "Lot sizes, margin requirements, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications.",
        },
      ],
    },
    {
      heading: "Delta formulas and worked examples",
      blocks: [
        {
          type: "paragraph",
          text: "For a small underlying price change, the approximate change in option price equals delta multiplied by the change in underlying price. Multiplying per-unit delta by a hypothetical lot size gives **delta-equivalent units**, which show how many underlying units the option position behaves like for small moves.",
        },
        {
          type: "formula",
          name: "Approximate option price change from delta",
          expression: "ΔOption ≈ Delta × ΔS",
          variables: [
            { symbol: "ΔOption", meaning: "Estimated change in option price per unit, in rupees" },
            { symbol: "Delta", meaning: "Option delta per unit from a pricing model" },
            { symbol: "ΔS", meaning: "Change in underlying price (new price minus old price), in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Delta-equivalent units per lot",
          expression: "Delta-equivalent units = Delta × Lot size",
          variables: [
            { symbol: "Delta", meaning: "Option delta per unit" },
            { symbol: "Lot size", meaning: "Number of underlying units in one contract" },
          ],
        },
        {
          type: "example",
          title: "Simplified delta illustration on hypothetical Varun Cables Ltd",
          scenario:
            "Hypothetical Varun Cables Ltd trades at ₹500. Assume a hypothetical lot of 100 units. In a simplified illustration, a ₹500 call option is priced at ₹22 per unit with a model delta of +0.60, and a ₹500 put option is priced at ₹18 per unit with a model delta of −0.40. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Delta-equivalent units for 1 lot of the call",
              detail: "0.60 × 100 units = 60 delta-equivalent units. Outlay for 1 lot = ₹22 × 100 = ₹2,200.",
            },
            {
              label: "Estimated call price change if share rises by ₹10 (to ₹510)",
              detail: "ΔOption ≈ +0.60 × ₹10 = +₹6.00 per unit. Estimated new call price ≈ ₹22 + ₹6 = ₹28 per unit, or +₹600 per lot.",
            },
            {
              label: "Estimated put price change if share rises by ₹10 (to ₹510)",
              detail: "ΔOption ≈ −0.40 × ₹10 = −₹4.00 per unit. Estimated new put price ≈ ₹18 − ₹4 = ₹14 per unit, or −₹400 per lot.",
            },
            {
              label: "Losing scenario for long call if share falls by ₹25 (to ₹475)",
              detail: "Using the simple linear approximation for a fall of ₹25: ΔOption ≈ +0.60 × (−₹25) = −₹15 per unit, or −₹1,500 per lot. At expiry if the share stays at ₹475, the call expires worthless and the buyer loses the full ₹22 per unit, or ₹2,200 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this simplified illustration, a ₹10 rise in Varun Cables adds an estimated ₹6 to the call and subtracts about ₹4 from the put. However, if the share drops to ₹475 by expiry, the long call buyer loses 100% of the ₹2,200 premium—and an uncovered seller of that call at ₹22 would face a loss if the share instead surged to ₹560, where intrinsic value alone would be ₹560 − ₹500 = ₹60 per unit (₹6,000 per lot) against ₹22 collected.",
        },
      ],
    },
    {
      heading: "Limits of delta and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Delta is a snapshot and a first-order approximation. Treating delta as fixed across large price swings or ignoring other market forces often leads to surprises.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Large price moves:** Delta changes as the underlying price moves, so large jumps cannot be priced accurately by multiplying initial delta by a big price change.",
            "**Time and volatility shifts:** Option prices also respond to time passing and changes in expected volatility, even if the underlying price barely moves.",
            "**Not a probability guarantee:** While traders sometimes loosely compare delta to rough odds of finishing in the money, simplified model delta is not a guaranteed probability.",
          ],
        },
        {
          type: "table",
          caption: "Quick reference for delta signs and limits (simplified illustrations)",
          headers: ["Position", "Typical delta range", "If underlying rises", "Main limitation to watch"],
          rows: [
            ["Long call", "0 to +1.00", "Value tends to rise", "Delta shifts as price moves; full premium can be lost"],
            ["Long put", "−1.00 to 0", "Value tends to fall", "Delta shifts as price moves; full premium can be lost"],
            ["Uncovered short call", "−1.00 to 0 (short leg)", "Value tends to fall; loss rises", "Losses can exceed premium and initial margin on spikes"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Delta",
      definition:
        "A pricing-model measure of how much an option's theoretical price changes for a one-unit change in the underlying asset's price.",
    },
    {
      term: "Greeks",
      definition:
        "A group of option sensitivity metrics calculated from a pricing model to show how option value responds to changes in underlying price, time, volatility, or rates.",
    },
    {
      term: "Delta-equivalent units",
      definition:
        "An option position's delta multiplied by the number of units in the position, showing approximate directional exposure in underlying units.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required by exchanges and brokers to cover potential losses on positions, especially short derivative positions.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit paid to buy an option or received for selling an option.",
    },
  ],
  commonMistakes: [
    "Using initial delta to estimate option price changes across a large underlying move without accounting for how delta itself shifts.",
    "Assuming a call with a 0.60 delta is guaranteed to finish in the money or guaranteed to make money.",
    "Forgetting to multiply per-unit delta by the hypothetical or actual lot size when reading exposure.",
    "Treating uncovered short options as safe because the premium collected looks small compared to a single-day move.",
  ],
  keyTakeaways: [
    "Delta estimates the change in an option's theoretical price per one-rupee move in the underlying, using simplified pricing-model figures.",
    "Call delta is typically positive (0 to +1.00) and put delta is typically negative (−1.00 to 0).",
    "Multiplying delta by lot size gives delta-equivalent units for small price moves, but large moves, time decay, and volatility changes alter real outcomes.",
    "Long option buyers risk up to the premium paid, while uncovered sellers can face losses exceeding the premium collected or initial margin.",
  ],
  quiz: [
    {
      question:
        "What does a long call option's delta of +0.60 indicate in a simplified pricing illustration?",
      options: [
        "The option will definitely expire in the money",
        "The option's theoretical price changes by roughly ₹0.60 for a ₹1 move in the underlying",
        "The option's maximum possible loss is ₹0.60 per unit",
        "The underlying share will rise by 60%",
      ],
      correctIndex: 1,
      explanation:
        "Delta measures approximate option price change per one-rupee move in the underlying asset, holding other inputs constant.",
    },
    {
      question:
        "A long put option has a delta of −0.50. If the underlying asset rises by ₹8 in a simplified illustration, what is the estimated change in the put's price per unit?",
      options: ["+₹4.00", "−₹4.00", "+₹8.00", "−₹8.00"],
      correctIndex: 1,
      explanation:
        "−0.50 × ₹8 = −₹4.00 per unit. Because put delta is negative, a rise in the underlying lowers the put's estimated value.",
    },
    {
      question:
        "Assume a hypothetical lot of 100 units and a call option with a delta of +0.45. How many delta-equivalent units does 1 lot represent?",
      options: ["4.5 units", "45 units", "100 units", "450 units"],
      correctIndex: 1,
      explanation:
        "0.45 × 100 units = 45 delta-equivalent units.",
    },
    {
      question:
        "Which participant can lose more than the option premium received if the underlying price surges sharply?",
      options: [
        "A long call buyer",
        "A long put buyer",
        "An uncovered call seller",
        "A trader holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "An uncovered call seller faces theoretically unlimited loss as the underlying price rises, which can exceed the premium collected and initial margin.",
    },
    {
      question:
        "A trader buys a call for ₹20 per unit with a delta of +0.50. If the underlying falls by ₹12 in a simplified illustration, what is the estimated price change per unit?",
      options: ["+₹6.00", "−₹6.00", "−₹12.00", "+₹12.00"],
      correctIndex: 1,
      explanation:
        "+0.50 × (−₹12) = −₹6.00 per unit. Multiplying by +12 instead of −12 gives the wrong sign.",
    },
    {
      question:
        "Why can relying on delta alone fail during a sharp market jump?",
      options: [
        "Delta never changes once an option is listed",
        "Delta is a linear estimate for small moves and shifts along with time and volatility changes",
        "Delta equals the exact expiry payoff at any price",
        "Delta removes all leverage from an options position",
      ],
      correctIndex: 1,
      explanation:
        "Delta is a local sensitivity estimate from a pricing model; larger price moves, changing volatility, and passing time affect actual option prices.",
    },
  ],
  faqs: [
    {
      question: "Does a higher delta mean an option is cheaper or more expensive?",
      answer:
        "Delta measures price sensitivity, not whether an option is cheap or expensive. Higher-delta options are often closer to or deeper in the money, so they typically carry a higher total premium than far out-of-the-money options, though pricing depends on multiple inputs.",
    },
    {
      question: "How is delta used in risk management?",
      answer:
        "Traders use delta to see net directional exposure across positions and estimate sensitivity to small underlying moves. Because delta changes over time and across price levels, it is typically reviewed alongside other risk limits and position sizing rules.",
    },
  ],
  related: [],
};