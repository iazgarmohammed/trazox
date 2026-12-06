import type { Lesson } from "@/content/types";

export const impliedVolatilityExplained: Lesson = {
  slug: "implied-volatility-explained",
  title: "Implied Volatility Explained",
  description:
    "Learn how implied volatility works in option pricing, calculate vega effects per unit and per lot, and see how leverage and losses behave.",
  intro:
    "Implied volatility is a forward-looking volatility figure derived from market option prices through an option pricing model. It reflects what level of future price fluctuation is priced into options right now, rather than a promise of actual future moves or returns. This lesson covers implied volatility mechanics, simplified vega illustrations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "implied-volatility",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what implied volatility is and how it differs from historical volatility and price direction.",
    "Calculate estimated option price shifts from implied volatility changes per unit and per hypothetical lot using simplified pricing-model figures.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option or derivative position loses money even when implied volatility changes.",
  ],
  sections: [
    {
      heading: "What implied volatility represents",
      blocks: [
        {
          type: "paragraph",
          text: "**Implied volatility** (IV) is the volatility value that makes an option pricing model's theoretical price match an option's observed market price, given current spot price, strike price, time to expiry, and interest rates. Because IV comes from a pricing model, any figures in this lesson are simplified illustrations for learning, not exact model outputs or live market quotes.",
        },
        {
          type: "paragraph",
          text: "Unlike **historical volatility**, which measures past return dispersion over a lookback window, implied volatility is extracted from current option prices. Higher implied volatility corresponds to higher option premiums for a given strike and expiry, holding other inputs constant, while lower implied volatility corresponds to lower premiums.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and model assumptions vary",
          text: "Pricing models simplify market behaviour, and contract specifications such as lot sizes, margin rules, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, option sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options and futures are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. Shifts in implied volatility or underlying price can produce sharp percentage changes in option premiums.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Implied volatility is a model-derived input and market pricing measure, not a forecast of future price direction or a guarantee of profit. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Vega sensitivity and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "In option pricing models, **vega** estimates how much an option's theoretical price changes for a one-percentage-point (1.00 percentage point) change in implied volatility, holding other inputs constant. Multiplying per-unit vega by the change in implied volatility—and by a hypothetical lot size—gives a simplified estimate of the rupee shift per contract.",
        },
        {
          type: "formula",
          name: "Approximate option price change from implied volatility",
          expression: "ΔOption ≈ Vega × ΔIV",
          variables: [
            { symbol: "ΔOption", meaning: "Estimated change in option price per unit, in rupees" },
            { symbol: "Vega", meaning: "Option vega per 1.00 percentage-point change in implied volatility, in rupees" },
            { symbol: "ΔIV", meaning: "Change in implied volatility (new IV minus old IV), in percentage points" },
          ],
        },
        {
          type: "formula",
          name: "Lot-level estimated option price change from IV",
          expression: "Lot ΔOption ≈ Vega × ΔIV × Lot size",
          variables: [
            { symbol: "Vega", meaning: "Option vega per 1.00 percentage-point change in implied volatility, in rupees" },
            { symbol: "ΔIV", meaning: "Change in implied volatility, in percentage points" },
            { symbol: "Lot size", meaning: "Number of underlying units in one contract" },
          ],
        },
        {
          type: "example",
          title: "Simplified implied volatility illustration on hypothetical Sahyadri Pharma Ltd",
          scenario:
            "Hypothetical Sahyadri Pharma Ltd trades at ₹900. Assume a hypothetical lot of 100 units. In a simplified illustration, a trader buys 1 lot of a ₹920 call option priced at ₹16 per unit with an implied volatility of 20% and a model vega of ₹0.50 per 1.00 percentage-point move in IV. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Initial option outlay for 1 lot (100 units)",
              detail: "₹16 × 100 units = ₹1,600 upfront premium (maximum loss on the standalone call).",
            },
            {
              label: "Volatility rise scenario (IV rises from 20% to 26%, so ΔIV = +6.00)",
              detail: "ΔOption ≈ ₹0.50 × 6.00 = +₹3.00 per unit. Estimated new call price ≈ ₹16 + ₹3 = ₹19 per unit, or +₹300 per lot, holding spot, strike, and time constant.",
            },
            {
              label: "Volatility drop scenario (IV falls from 20% to 14%, so ΔIV = −6.00)",
              detail: "ΔOption ≈ ₹0.50 × (−6.00) = −₹3.00 per unit. Estimated new call price ≈ ₹16 − ₹3 = ₹13 per unit, or −₹300 per lot, holding other inputs constant.",
            },
            {
              label: "Expiry loss scenario (share closes at ₹905 at expiry)",
              detail: "Even if IV rose during the trade, at expiry extrinsic value is zero. At ₹905, the ₹920 call has intrinsic value max(0, ₹905 − ₹920) = ₹0 and expires worthless, producing a net loss of −₹16 × 100 = −₹1,600 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this simplified illustration, a 6.00 percentage-point rise in IV adds an estimated ₹3 per unit (₹300 per lot) before expiry, while a 6.00 percentage-point drop subtracts an estimated ₹3 per unit. However, if the option is held to expiry below the ₹920 strike, it expires worthless and loses the full ₹1,600 premium regardless of earlier IV swings.",
        },
      ],
    },
    {
      heading: "Limits of implied volatility and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Implied volatility is a useful lens into how options are priced, but treating it as a standalone crystal ball causes frequent mistakes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Not a directional forecast:** High or rising IV reflects larger expected price swings in market option pricing, not whether the underlying will go up or down.",
            "**Crush after events:** Implied volatility often drops after scheduled announcements or events, which can reduce option premiums even if the underlying barely moves.",
            "**Expiry convergence:** Near expiry, time shrinks and option value converges to intrinsic value, limiting how much late IV changes can rescue an out-of-the-money option.",
          ],
        },
        {
          type: "table",
          caption: "Summary of implied volatility concepts (simplified illustrations)",
          headers: ["Concept", "What it reflects", "Key limitation"],
          rows: [
            ["Implied volatility (IV)", "Volatility priced into option premiums via a model", "Not a guaranteed forecast of future price or return"],
            ["Vega", "Estimated option price shift per 1.00 percentage-point IV change", "Changes with spot, strike, time, and IV; model-dependent"],
            ["Expiry payoff", "Intrinsic value minus premium paid (for long option)", "IV before expiry does not prevent full premium loss at expiry if out of the money"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Implied volatility",
      definition:
        "The volatility input that aligns an option pricing model's theoretical value with an option's observed market price.",
    },
    {
      term: "Historical volatility",
      definition:
        "A measure of past return dispersion over a chosen historical lookback period.",
    },
    {
      term: "Vega",
      definition:
        "A pricing-model Greek estimating how much an option's theoretical price changes for a one-percentage-point change in implied volatility.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating implied volatility as a prediction of price direction rather than a model measure of priced volatility.",
    "Assuming an increase in implied volatility protects an option position from losses during the trade.",
    "Forgetting that uncovered option sellers can lose more than the premium collected and initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit vega and premium figures by the lot size when checking rupee impact.",
  ],
  keyTakeaways: [
    "Implied volatility is derived from option prices via a pricing model and is not a guarantee of future price moves or returns.",
    "Vega estimates option price sensitivity to changes in implied volatility in simplified model illustrations.",
    "Long option buyers risk up to the premium paid, while uncovered option sellers and futures traders can lose more than initial margin or collected premium.",
    "Check current contract specifications and rules with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is implied volatility in option pricing?",
      options: [
        "The volatility value consistent with an option's market price under a pricing model",
        "A guaranteed future return on a call or put option",
        "The fixed lot size set by an exchange for a stock",
        "A measure of past dividends paid by a company",
      ],
      correctIndex: 0,
      explanation:
        "Implied volatility is the volatility figure implied by market option prices through an option pricing model.",
    },
    {
      question:
        "A call option has a model vega of ₹0.40 per 1.00 percentage-point change in implied volatility. If implied volatility rises by 5.00 percentage points in a simplified illustration, what is the estimated option price change per unit?",
      options: ["+₹0.40", "+₹2.00", "+₹5.00", "−₹2.00"],
      correctIndex: 1,
      explanation:
        "₹0.40 × 5.00 = +₹2.00 per unit, holding other model inputs constant.",
    },
    {
      question:
        "Using a hypothetical lot of 100 units and a vega of ₹0.25 per 1.00 percentage-point change in implied volatility, what is the estimated option price change per lot if implied volatility falls by 4.00 percentage points?",
      options: ["+₹100", "−₹100", "−₹1.00", "−₹25"],
      correctIndex: 1,
      explanation:
        "₹0.25 × (−4.00) × 100 units = −₹100 per lot.",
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
        "Uncovered option sellers carry leveraged obligations where sharp adverse price moves can cause losses exceeding the premium collected and initial margin.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a put option for ₹12 per unit. If the option expires out of the money with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹12", "−₹120", "−₹1,200"],
      correctIndex: 3,
      explanation:
        "An out-of-the-money put expires with zero intrinsic value at expiry, losing the full ₹12 × 100 = −₹1,200 per lot.",
    },
    {
      question:
        "Which statement about implied volatility is accurate?",
      options: [
        "High implied volatility tells you with certainty whether the underlying stock will rise or fall",
        "Implied volatility is a model-based pricing measure and does not guarantee future price movement or profit",
        "Implied volatility equals zero until the final minute before expiry",
        "Implied volatility removes leverage risk from options positions",
      ],
      correctIndex: 1,
      explanation:
        "Implied volatility reflects option pricing under a model and does not guarantee price direction or trading profit.",
    },
  ],
  faqs: [
    {
      question: "Why does implied volatility often drop after major scheduled news?",
      answer:
        "Before a known event, market pricing may reflect higher expected uncertainty; once the event passes, remaining uncertainty before expiry often declines, which can lower implied volatility and reduce extrinsic option value.",
    },
    {
      question: "Can a long option still lose money if implied volatility increases?",
      answer:
        "Yes. A rise in implied volatility can raise an option's value before expiry, holding other factors constant, but time decay, an unfavourable move in the underlying price, or finishing out of the money at expiry can still cause a loss up to the full premium paid.",
    },
  ],
  related: [],
};