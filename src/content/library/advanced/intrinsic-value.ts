import type { Lesson } from "@/content/types";

export const intrinsicValueExplained: Lesson = {
  slug: "intrinsic-value-explained",
  title: "Intrinsic Value Explained",
  description:
    "Learn how option intrinsic value and time value work, calculate payoffs per unit and per lot, and see how leverage and loss risks behave.",
  intro:
    "An option's market premium reflects both what the contract is worth right now based on current price versus strike—its intrinsic value—and what remains for time and expected movement before expiry. Knowing how intrinsic value behaves helps clarify expiry payoffs, breakeven thresholds, and where losses occur. This lesson covers intrinsic value maths, worked examples, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "intrinsic-value",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define option intrinsic value and explain how it differs from extrinsic (time) value for calls and puts.",
    "Calculate intrinsic value, extrinsic value, payoff, and net profit or loss per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option with positive or zero intrinsic value loses money.",
  ],
  sections: [
    {
      heading: "What intrinsic value measures in options",
      blocks: [
        {
          type: "paragraph",
          text: "For an option contract, **intrinsic value** is the immediate exercise value of the option given the current or expiry price of the **underlying asset** relative to the **strike price**, floored at zero. An option cannot have negative intrinsic value because the holder is not forced to exercise when doing so would be unfavourable.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Call intrinsic value:** The greater of zero or the underlying price minus the strike price. A call is in the money when the underlying price is above the strike price.",
            "**Put intrinsic value:** The greater of zero or the strike price minus the underlying price. A put is in the money when the underlying price is below the strike price.",
            "**Extrinsic value:** Any remaining part of the option's market price above its intrinsic value, driven by time remaining until expiry and expected price movement (which in pricing models relates to implied volatility).",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract terms and market rules vary",
          text: "Lot sizes, strike intervals, settlement rules, margin requirements, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional value of the underlying asset. A small move in the underlying can cause a large percentage gain or loss on the option premium.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Positive intrinsic value does not guarantee a net profit on a trade because the option buyer may have paid a premium or held a position affected by price movement and costs. Nothing in this lesson is a recommendation to buy or sell any option or strategy.",
        },
      ],
    },
    {
      heading: "Intrinsic value formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Below are the per-unit formulas for call intrinsic value, put intrinsic value, and long call net profit or loss at expiry, ignoring brokerage, taxes, and exchange fees.",
        },
        {
          type: "formula",
          name: "Call and put intrinsic value",
          expression: "Call IV = max(0, S − K);  Put IV = max(0, K − S)",
          variables: [
            { symbol: "S", meaning: "Current or expiry price of the underlying asset, in rupees" },
            { symbol: "K", meaning: "Strike price of the option contract, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long call net profit at expiry",
          expression: "Net profit = max(0, S_T − K) − P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Intrinsic value and payoff on hypothetical Godavari Pumps Ltd",
          scenario:
            "Hypothetical Godavari Pumps Ltd trades at ₹540. Assume a hypothetical lot of 100 units. A trader buys 1 lot of a ₹500 call option for ₹52 per unit and 1 lot of a ₹560 put option for ₹28 per unit as separate positions. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Initial intrinsic and extrinsic value at ₹540 spot",
              detail:
                "For the ₹500 call (premium ₹52): intrinsic value = max(0, ₹540 − ₹500) = ₹40 per unit; extrinsic value = ₹52 − ₹40 = ₹12 per unit. For the ₹560 put (premium ₹28): intrinsic value = max(0, ₹560 − ₹540) = ₹20 per unit; extrinsic value = ₹28 − ₹20 = ₹8 per unit.",
            },
            {
              label: "Upfront outlay per lot (100 units)",
              detail: "₹500 call cost = ₹52 × 100 = ₹5,200. ₹560 put cost = ₹28 × 100 = ₹2,800.",
            },
            {
              label: "Scenario A (Losing scenario on ₹500 call: share closes at ₹520 at expiry)",
              detail:
                "At ₹520, the ₹500 call still has positive intrinsic value of ₹520 − ₹500 = ₹20 per unit (₹2,000 per lot). However, because the trader paid ₹52 per unit upfront, net profit per unit = ₹20 − ₹52 = −₹32, or −₹3,200 per lot.",
            },
            {
              label: "Scenario B (Full loss on ₹560 put: share closes at ₹575 at expiry)",
              detail:
                "At ₹575, the ₹560 put has intrinsic value max(0, ₹560 − ₹575) = ₹0 and expires worthless, producing a net loss of −₹28 × 100 = −₹2,800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "Scenario A shows that finishing with positive intrinsic value (₹20 per unit) does not automatically mean a net profit when the initial premium (₹52 per unit) was higher. Scenario B shows that an option finishing out of the money loses 100% of the premium paid—and an uncovered seller of a ₹500 call at ₹52 would face a net loss if the share rose past ₹552.",
        },
      ],
    },
    {
      heading: "Common pitfalls around intrinsic value",
      blocks: [
        {
          type: "paragraph",
          text: "Looking at intrinsic value in isolation can lead to misjudging both cost and risk.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Equating positive intrinsic value with a profitable trade:** If the premium paid exceeds expiry intrinsic value, the buyer still records a net loss before charges.",
            "**Ignoring extrinsic value before expiry:** Paying a large premium above intrinsic value means the underlying must move further before expiry to reach breakeven.",
            "**Overlooking seller tail risk:** Writing options with small or zero initial intrinsic value still leaves uncovered sellers exposed to sharp adverse price moves.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Intrinsic value",
      definition:
        "The immediate exercise value of an option based on the underlying price versus the strike price, floored at zero.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's market price above its intrinsic value, reflecting remaining time to expiry and expected price movement.",
    },
    {
      term: "Strike price",
      definition:
        "The fixed price per unit at which the underlying asset can be bought or sold under the option contract.",
    },
    {
      term: "Margin",
      definition:
        "Collateral deposited with a broker or clearing house to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming an option that ends with positive intrinsic value at expiry automatically produces a net profit for the buyer.",
    "Forgetting to subtract the premium paid when computing net profit or loss at expiry.",
    "Assuming uncovered option sellers are protected because an option starts out of the money with zero intrinsic value.",
    "Forgetting to multiply per-unit values by the lot size when measuring total rupee exposure.",
  ],
  keyTakeaways: [
    "Intrinsic value is floored at zero: max(0, S − K) for a call and max(0, K − S) for a put.",
    "Positive intrinsic value at expiry can still result in a net loss if the option buyer paid a higher premium upfront.",
    "Long option buyers risk up to the premium paid, while uncovered option sellers and futures traders can lose more than initial margin or collected premium.",
    "Always verify current contract rules and lot sizes with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "A call option has a strike price of ₹450 and the underlying asset trades at ₹480. What is the call's intrinsic value per unit?",
      options: ["₹30", "−₹30", "₹450", "₹0"],
      correctIndex: 0,
      explanation:
        "Call intrinsic value is max(0, S − K) = max(0, ₹480 − ₹450) = ₹30 per unit.",
    },
    {
      question:
        "A put option has a strike price of ₹700 and the underlying asset trades at ₹675. What is the put's intrinsic value per unit?",
      options: ["−₹25", "₹25", "₹0", "₹675"],
      correctIndex: 1,
      explanation:
        "Put intrinsic value is max(0, K − S) = max(0, ₹700 − ₹675) = ₹25 per unit.",
    },
    {
      question:
        "A call option is priced at ₹35 per unit when its intrinsic value is ₹22 per unit. What is its extrinsic value per unit?",
      options: ["₹57", "₹22", "₹13", "₹35"],
      correctIndex: 2,
      explanation:
        "Extrinsic value is option premium minus intrinsic value: ₹35 − ₹22 = ₹13 per unit.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹300 call for ₹25 per unit. If the share closes at ₹315 at expiry, what is the net profit or loss per lot before charges?",
      options: ["+₹1,500", "−₹1,000", "+₹1,000", "−₹2,500"],
      correctIndex: 1,
      explanation:
        "Expiry payoff is ₹315 − ₹300 = ₹15 per unit. Subtracting the ₹25 premium gives −₹10 per unit, or −₹1,000 per lot. +₹1,500 ignores the premium paid.",
    },
    {
      question:
        "Which participant can lose more than the premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "An uncovered option seller",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Uncovered option sellers carry leveraged obligations where sharp adverse price moves can produce losses exceeding the premium collected and initial margin.",
    },
    {
      question:
        "If a call option has a strike price of ₹900 and the underlying price is ₹880, what is the call's intrinsic value per unit?",
      options: ["₹20", "−₹20", "₹0", "₹880"],
      correctIndex: 2,
      explanation:
        "Intrinsic value is floored at zero: max(0, ₹880 − ₹900) = ₹0.",
    },
  ],
  faqs: [
    {
      question: "Can an option have negative intrinsic value?",
      answer:
        "No. Intrinsic value for a call or put is floored at zero because the option holder is not required to exercise at a price worse than the market.",
    },
    {
      question: "Why can a long call with positive intrinsic value at expiry still lose money?",
      answer:
        "If the option's expiry intrinsic value is less than the premium the buyer paid to enter the trade, subtracting the premium leaves a net loss before charges.",
    },
  ],
  related: [],
};