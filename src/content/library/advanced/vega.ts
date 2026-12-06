import type { Lesson } from "@/content/types";

export const vegaExplained: Lesson = {
  slug: "vega-explained",
  title: "Vega Explained",
  description:
    "Learn how option vega measures sensitivity to implied volatility changes, calculate vega shifts per unit and per lot, and see leverage and loss risks.",
  intro:
    "Vega is one of the option Greeks derived from an option pricing model, estimating how much an option's theoretical value changes for a set shift in implied volatility, holding other model inputs fixed. Because implied volatility reflects market pricing of expected price swings rather than a guarantee of future returns, understanding vega helps clarify how volatility changes affect option positions. This lesson covers vega mechanics, simplified pricing-model illustrations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "vega",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what option vega measures and how vega relates to implied volatility and remaining time to expiry.",
    "Calculate estimated option price shifts from implied volatility changes per unit and per hypothetical lot using simplified pricing-model figures.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option or derivative position loses money even when implied volatility moves.",
  ],
  sections: [
    {
      heading: "What vega measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Vega** is one of the **Greeks**, a set of sensitivity metrics derived from an option pricing model. It estimates how much an option's theoretical price changes for a one-percentage-point (1.00 percentage point) change in **implied volatility**, holding spot price, strike price, time to expiry, and interest rates constant.",
        },
        {
          type: "paragraph",
          text: "Vega values come from a pricing model and depend on inputs such as spot price, strike price, remaining time to expiry, volatility level, and interest rates. All figures in this lesson are simplified illustrations for learning, not exact model outputs or live market quotes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Long call and long put vega:** Standalone long calls and long puts typically show positive vega in pricing models, meaning a rise in implied volatility increases their model value and a drop in implied volatility lowers it, holding other inputs fixed.",
            "**Short call and short put vega:** Short calls and short puts typically show negative vega in pricing models, meaning a rise in implied volatility increases mark-to-market pressure on the short option while a drop reduces model value.",
            "**Time and moneyness pattern:** Longer-dated options generally exhibit larger vega than very short-dated options near expiry because more time remains for price swings to occur.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Vega is a model sensitivity estimate, not a forecast of future volatility, price direction, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options and futures are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. Shifts in implied volatility or underlying price can produce sharp percentage gains or losses on option premiums.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "paragraph",
          text: "Lot sizes, margin requirements, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Vega formula and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "In simplified pricing-model illustrations, multiplying per-unit vega by the change in implied volatility (in percentage points) estimates the option value shift per unit. Multiplying by a hypothetical lot size gives the estimated rupee shift per contract.",
        },
        {
          type: "formula",
          name: "Approximate option value change from vega",
          expression: "ΔOption ≈ Vega × ΔIV",
          variables: [
            { symbol: "ΔOption", meaning: "Estimated change in option price per unit, in rupees" },
            { symbol: "Vega", meaning: "Option vega per 1.00 percentage-point change in implied volatility, in rupees" },
            { symbol: "ΔIV", meaning: "Change in implied volatility (new IV minus old IV), in percentage points" },
          ],
        },
        {
          type: "example",
          title: "Simplified vega illustration on hypothetical Bhavani Energy Ltd",
          scenario:
            "Hypothetical Bhavani Energy Ltd trades at ₹600. Assume a hypothetical lot of 100 units. In a simplified illustration, a trader buys 1 lot of a ₹600 call option priced at ₹18 per unit (₹1,800 upfront cost) with implied volatility at 22% and a model vega of ₹0.45 per 1.00 percentage-point change in IV. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Estimated value shift if IV rises by 4.00 percentage points (to 26%, ΔIV = +4.00)",
              detail: "ΔOption ≈ ₹0.45 × 4.00 = +₹1.80 per unit. Estimated option price ≈ ₹18 + ₹1.80 = ₹19.80 per unit, or +₹180 per lot, holding spot, strike, and time constant.",
            },
            {
              label: "Estimated value shift if IV falls by 6.00 percentage points (to 16%, ΔIV = −6.00)",
              detail: "ΔOption ≈ ₹0.45 × (−6.00) = −₹2.70 per unit. Estimated option price ≈ ₹18 − ₹2.70 = ₹15.30 per unit, or −₹270 per lot, holding other inputs constant.",
            },
            {
              label: "Losing expiry scenario for long call (S_T = ₹585 at expiry)",
              detail: "At expiry, extrinsic value is zero. At ₹585, the ₹600 call has intrinsic value max(0, ₹585 − ₹600) = ₹0 and expires worthless, producing a net loss of −₹18 × 100 = −₹1,800 per lot (100% of premium paid).",
            },
            {
              label: "Losing scenario for an uncovered seller of that call (S_T = ₹660 at expiry)",
              detail: "Suppose an uncovered seller wrote that ₹600 call for ₹18 per unit (₹1,800 collected). If the share surges to ₹660 at expiry, intrinsic obligation = ₹660 − ₹600 = ₹60 per unit. Net P&L = (₹18 − ₹60) × 100 = −₹4,200 per lot.",
            },
          ],
          interpretation:
            "In this simplified illustration, a 4.00 percentage-point IV increase adds an estimated ₹180 per lot before expiry, while a 6.00 percentage-point IV drop trims an estimated ₹270 per lot. Yet finishing at ₹585 at expiry still erases 100% of the long call's ₹1,800 premium, and a surge to ₹660 inflicts a −₹4,200 loss on an uncovered call seller.",
        },
      ],
    },
    {
      heading: "Limits of vega and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Vega helps estimate sensitivity to implied volatility changes under fixed model inputs, but several practical caveats apply.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Vega itself changes:** Vega shifts as underlying price, time to expiry, and volatility levels change, so large IV swings are approximations.",
            "**Expiry leaves zero time value:** At expiration, extrinsic value is zero regardless of earlier vega gains or losses.",
            "**Volatility is not price direction:** Rising implied volatility does not ensure the underlying moves in your favour.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Vega",
      definition:
        "A pricing-model Greek estimating how much an option's theoretical price changes for a one-percentage-point change in implied volatility, holding other inputs constant.",
    },
    {
      term: "Implied volatility",
      definition:
        "The volatility input consistent with an option's market price under an option pricing model.",
    },
    {
      term: "Greeks",
      definition:
        "Sensitivity metrics from an option pricing model showing how option value responds to changes in underlying price, time, volatility, or interest rates.",
    },
    {
      term: "Margin",
      definition:
        "Collateral deposited with a broker or clearing house to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating vega as a fixed rupee number across large implied volatility swings or as time runs out toward expiry.",
    "Underestimating the possibility that a long option may lose its full premium at expiry, even after an earlier rise in implied volatility.",
    "Forgetting that uncovered option sellers can lose more than the premium collected and initial margin on sharp underlying moves.",
    "Forgetting to multiply per-unit vega estimates and premiums by the lot size.",
  ],
  keyTakeaways: [
    "Vega estimates option price sensitivity to changes in implied volatility using simplified pricing-model illustrations.",
    "Long options generally show positive vega and short options generally show negative vega in pricing models, holding other inputs constant.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current contract rules and lot sizes with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does option vega estimate in a simplified pricing-model illustration?",
      options: [
        "How much an option's theoretical price changes for a one-percentage-point change in implied volatility, holding other inputs constant",
        "The guaranteed future return on a derivative contract",
        "The fixed lot size set by an exchange",
        "The total cash dividend paid by the underlying company",
      ],
      correctIndex: 0,
      explanation:
        "Vega measures theoretical option price sensitivity to changes in implied volatility under a pricing model.",
    },
    {
      question:
        "A call option has a model vega of ₹0.35 per 1.00 percentage-point change in implied volatility. If implied volatility rises by 4.00 percentage points in a simplified illustration, what is the estimated price change per unit?",
      options: ["+₹0.35", "+₹1.40", "+₹4.00", "−₹1.40"],
      correctIndex: 1,
      explanation:
        "₹0.35 × 4.00 = +₹1.40 per unit, holding other model inputs constant.",
    },
    {
      question:
        "Using a hypothetical lot of 100 units and a model vega of ₹0.50 per 1.00 percentage-point change in implied volatility, what is the estimated option price change per lot if implied volatility falls by 3.00 percentage points?",
      options: ["+₹150", "−₹150", "−₹1.50", "−₹50"],
      correctIndex: 1,
      explanation:
        "₹0.50 × (−3.00) × 100 units = −₹150 per lot.",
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
        "Uncovered option sellers carry leveraged obligations where sharp underlying price moves can cause losses far exceeding the premium collected and initial margin.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a put option for ₹14 per unit. If the put expires out of the money with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹14", "−₹1,400", "−₹140"],
      correctIndex: 2,
      explanation:
        "An out-of-the-money put expires with zero intrinsic value, losing the full ₹14 × 100 = −₹1,400 per lot.",
    },
    {
      question:
        "Why does a rise in implied volatility during a trade not guarantee a net profit at expiry for a long option buyer?",
      options: [
        "Because at expiry extrinsic value is zero, and if the underlying finishes without enough intrinsic value the buyer can still lose up to the full premium paid",
        "Because higher implied volatility forces the underlying price to fall to zero",
        "Because vega turns negative on every long option at expiry",
        "Because option buyers lose their right to sell or close the contract",
      ],
      correctIndex: 0,
      explanation:
        "Extrinsic value is zero at expiry, and an unfavourable underlying price at expiration can still produce a loss up to the full premium paid.",
    },
  ],
  faqs: [
    {
      question: "Why do longer-dated options often have higher vega than very short-dated options?",
      answer:
        "With more time remaining until expiry, changes in implied volatility have a longer window to influence expected price dispersion in pricing models, holding other inputs constant.",
    },
    {
      question: "Does negative vega on a short option mean the seller profits whenever implied volatility drops?",
      answer:
        "A drop in implied volatility can lower a short option's model value, holding other inputs fixed, but an uncovered short option can still incur heavy losses if the underlying asset moves sharply against the position.",
    },
  ],
  related: [],
};