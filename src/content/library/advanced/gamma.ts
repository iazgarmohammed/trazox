import type { Lesson } from "@/content/types";

export const gammaExplained: Lesson = {
  slug: "gamma-explained",
  title: "Gamma Explained",
  description:
    "Learn how option gamma measures delta sensitivity to price moves, calculate gamma effects per unit and per lot, and see where leveraged risks lie.",
  intro:
    "Delta estimates how much an option's theoretical price shifts for a small change in the underlying asset, but delta itself is not fixed. Gamma measures how much delta changes when the underlying price moves, helping traders see when directional sensitivity speeds up or slows down. This lesson covers gamma mechanics, simplified pricing-model illustrations, leverage risks, and failure cases.",
  level: "advanced",
  module: "gamma",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what option gamma measures and how gamma changes delta as the underlying price moves.",
    "Calculate estimated delta changes and option price shifts per unit and per hypothetical lot using simplified pricing-model figures.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Examine scenarios where a position loses money or gamma approximations fall short during sharp market moves.",
  ],
  sections: [
    {
      heading: "What gamma measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Gamma** is one of the **Greeks**, a set of sensitivity metrics derived from an option pricing model. While **delta** measures how much an option's theoretical price changes for a one-rupee move in the underlying asset, gamma measures how much delta changes for a one-rupee move in the underlying asset, holding other model inputs constant.",
        },
        {
          type: "paragraph",
          text: "Gamma values come from a pricing model and depend on inputs such as spot price, strike price, time to expiry, volatility, and interest rates. All figures in this lesson are simplified illustrations for learning, not exact model outputs or live market quotes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Long call and long put gamma:** Buying a single call or put generally produces positive gamma, meaning delta moves toward +1.00 (for a call) or −1.00 (for a put) as the underlying rises, and toward 0 as the underlying falls.",
            "**Short call and short put gamma:** Selling an option generally produces negative gamma, meaning delta shifts against the short position as the underlying moves adversely.",
            "**Strike and time pattern:** Gamma is often highest near the strike price and tends to rise closer to expiry for near-the-money options, while deep in-the-money or far out-of-the-money options often show lower gamma.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Gamma is a model sensitivity measure, not a guarantee of price direction, speed, or profit. Nothing in this lesson is a recommendation to buy or sell any option or strategy.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and contract rules",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium controls exposure to a larger notional value of the underlying asset. When gamma is high near expiry, rapid swings in option value and delta can amplify percentage gains and losses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts **margin**, yet can lose far more than the premium received—and potentially more than initial margin if the underlying gaps sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller faces heavy losses if the share drops sharply toward zero.",
        },
        {
          type: "paragraph",
          text: "Lot sizes, margin requirements, expiry schedules, and transaction charges vary by contract and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Gamma formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "For a move in the underlying price, gamma estimates the change in delta. Multiplying gamma by a hypothetical lot size gives the change in delta-equivalent units per lot.",
        },
        {
          type: "formula",
          name: "Approximate delta change from gamma",
          expression: "ΔDelta ≈ Gamma × ΔS",
          variables: [
            { symbol: "ΔDelta", meaning: "Estimated change in option delta per unit" },
            { symbol: "Gamma", meaning: "Option gamma per unit from a pricing model" },
            { symbol: "ΔS", meaning: "Change in underlying price (new price minus old price), in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Gamma-adjusted delta-equivalent change per lot",
          expression: "Δ(Delta-equivalent units) ≈ Gamma × ΔS × Lot size",
          variables: [
            { symbol: "Gamma", meaning: "Option gamma per unit from a pricing model" },
            { symbol: "ΔS", meaning: "Change in underlying price, in rupees" },
            { symbol: "Lot size", meaning: "Number of underlying units in one contract" },
          ],
        },
        {
          type: "example",
          title: "Simplified gamma illustration on hypothetical Konkan Motors Ltd",
          scenario:
            "Hypothetical Konkan Motors Ltd trades at ₹200. Assume a hypothetical lot of 100 units. In a simplified illustration, a long ₹200 call option has an initial delta of +0.50, a gamma of +0.04 per ₹1 underlying move, and a premium of ₹8 per unit (₹800 per lot). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Initial delta-equivalent exposure for 1 lot",
              detail: "+0.50 × 100 units = +50 delta-equivalent units at ₹200.",
            },
            {
              label: "Estimated delta if share rises by ₹5 (to ₹205)",
              detail: "ΔDelta ≈ +0.04 × 5 = +0.20. Estimated new call delta ≈ +0.50 + 0.20 = +0.70, or +70 delta-equivalent units per lot.",
            },
            {
              label: "Estimated call price shift across the ₹5 rise",
              detail: "Using the midpoint delta of (+0.50 + 0.70) ÷ 2 = +0.60 over a ₹5 move: estimated option price gain ≈ +0.60 × ₹5 = +₹3.00 per unit (to roughly ₹11 per unit, or +₹300 per lot), compared to +₹2.50 per unit if initial delta of +0.50 were held constant.",
            },
            {
              label: "Losing scenario if share falls to ₹192 at expiry",
              detail: "If the share drops to ₹192 at expiry, the ₹200 call finishes out of the money with zero intrinsic value and expires worthless, producing a net loss of −₹8 per unit, or −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this simplified illustration, a ₹5 rise increased the call's estimated delta from +0.50 to +0.70, adding an estimated ₹0.50 per unit above the simple +0.50 linear estimate. Yet if the share instead fell to ₹192 at expiry, the long call buyer lost 100% of the ₹800 premium—and an uncovered seller of that call at ₹8 would face losses if the share surged sharply above ₹208.",
        },
      ],
    },
    {
      heading: "Limits of gamma and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Gamma helps explain why delta is not static, but it has clear boundaries in real markets.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Large price gaps:** Over wide price jumps or overnight gaps, even gamma is an approximation because higher-order effects, volatility shifts, and time decay also act.",
            "**Changing volatility and time:** Gamma itself changes as time passes and implied volatility moves.",
            "**Not a trade signal:** High gamma means sensitivity to price changes is elevated; it does not tell you which way the underlying will move.",
          ],
        },
        {
          type: "table",
          caption: "Summary of gamma behaviour across positions (simplified illustrations)",
          headers: ["Position type", "Typical gamma sign", "Effect of adverse price move", "Main risk to watch"],
          rows: [
            ["Long call or long put", "Positive", "Delta shrinks toward zero as option moves away from strike", "Full premium loss if option finishes out of the money at expiry"],
            ["Uncovered short call or put", "Negative", "Delta grows larger against the seller as price moves adversely", "Losses can exceed premium collected and initial margin"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Gamma",
      definition:
        "A pricing-model Greek that measures how much an option's delta changes for a one-unit change in the underlying asset's price.",
    },
    {
      term: "Delta",
      definition:
        "A pricing-model Greek that measures how much an option's theoretical price changes for a one-unit change in the underlying asset's price.",
    },
    {
      term: "Greeks",
      definition:
        "Sensitivity measures from an option pricing model showing how option value or risk metrics respond to changes in underlying price, time, volatility, or rates.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required by exchanges and brokers to cover potential losses on derivative positions, especially short positions.",
    },
  ],
  commonMistakes: [
    "Treating delta as a fixed number during price moves instead of accounting for gamma shifting delta.",
    "Assuming high gamma ensures a profitable trade rather than recognising that it increases sensitivity in both directions.",
    "Forgetting to multiply per-unit gamma and delta changes by the lot size when gauging contract exposure.",
    "Overlooking that uncovered option sellers face losses that can exceed the premium collected and initial margin on sharp moves.",
  ],
  keyTakeaways: [
    "Gamma measures how much delta changes for a one-unit move in the underlying asset, using simplified pricing-model illustrations.",
    "Long options generally have positive gamma, while short options generally have negative gamma.",
    "Gamma helps explain why option price changes accelerate or decelerate as the underlying moves, though large jumps, time decay, and volatility changes still matter.",
    "Long option buyers risk up to the premium paid, while uncovered sellers can lose more than the premium received or initial margin.",
  ],
  quiz: [
    {
      question:
        "What does option gamma measure in a simplified pricing-model illustration?",
      options: [
        "How much the option's delta changes for a one-unit change in the underlying price",
        "The exact dividend yield of the underlying company",
        "The expected change in option delta as the underlying price moves",
        "The brokerage fee charged per executed contract",
      ],
      correctIndex: 0,
      explanation:
        "Gamma measures the rate of change of delta with respect to a one-unit change in the underlying price.",
    },
    {
      question:
        "A call option has a delta of +0.40 and a gamma of +0.05. If the underlying price rises by ₹4 in a simplified illustration, what is the estimated new delta?",
      options: ["+0.20", "+0.60", "+0.45", "+0.80"],
      correctIndex: 1,
      explanation:
        "ΔDelta ≈ +0.05 × 4 = +0.20. Adding this to +0.40 gives an estimated new delta of +0.60.",
    },
    {
      question:
        "Assume a hypothetical lot of 100 units and a gamma of +0.03. If the underlying rises by ₹10 in a simplified illustration, what is the estimated change in delta-equivalent units per lot?",
      options: ["+3 units", "+30 units", "+300 units", "−30 units"],
      correctIndex: 1,
      explanation:
        "+0.03 × 10 × 100 units = +30 delta-equivalent units per lot.",
    },
    {
      question:
        "Which participant can lose more than the option premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "An uncovered option seller",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Uncovered option sellers carry leveraged obligations where sharp adverse price moves can produce losses larger than the premium collected and initial margin.",
    },
    {
      question:
        "A put option has a gamma of +0.02 and an initial delta of −0.50. If the underlying rises by ₹5 in a simplified illustration, what is the estimated new delta?",
      options: ["−0.60", "−0.40", "−0.10", "+0.40"],
      correctIndex: 1,
      explanation:
        "ΔDelta ≈ +0.02 × 5 = +0.10. Adding +0.10 to −0.50 gives −0.40 (moving closer to zero as the underlying rises).",
    },
    {
      question:
        "Why is gamma alone not enough to predict exact option prices during a sharp market jump?",
      options: [
        "Because option prices also respond to large non-linear jumps, time decay, and changes in expected volatility",
        "Because gamma is always zero for all options",
        "Because gamma prevents option prices from ever falling",
        "Because gamma is fixed in rupees by exchange rules",
      ],
      correctIndex: 0,
      explanation:
        "Gamma is a model approximation for delta shifts and does not capture all effects of large price gaps, passing time, or changing volatility.",
    },
  ],
  faqs: [
    {
      question: "Why does gamma often matter more closer to expiry for near-the-money options?",
      answer:
        "With little time left before expiry, a relatively small move in the underlying around the strike can quickly change whether an option finishes in or out of the money, causing delta to shift more rapidly in simplified pricing models.",
    },
    {
      question: "Does positive gamma mean an option is protected from losses?",
      answer:
        "No. Positive gamma describes how delta changes as the underlying moves; a long option with positive gamma can still expire worthless and lose 100% of its premium if the underlying does not move enough before expiry.",
    },
  ],
  related: [],
};