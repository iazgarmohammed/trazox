import type { Lesson } from "@/content/types";

export const rhoExplained: Lesson = {
  slug: "rho-explained",
  title: "Rho Explained",
  description:
    "Learn how option rho measures interest-rate sensitivity, calculate rho shifts per unit and per lot, and see leverage and loss risks.",
  intro:
    "Rho is one of the option Greeks derived from an option pricing model, measuring how much an option's theoretical value changes when interest rates shift by a set amount. In everyday trading, interest-rate changes are often smaller drivers than spot price or volatility, yet understanding rho completes how model inputs interact. This lesson covers rho mechanics, simplified pricing-model illustrations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "rho",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what option rho measures and why call and put rho values often differ in sign.",
    "Calculate estimated option value shifts from interest-rate changes per unit and per hypothetical lot using simplified pricing-model figures.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option or derivative position loses money regardless of small interest-rate shifts.",
  ],
  sections: [
    {
      heading: "What rho measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Rho** is one of the **Greeks**, a set of sensitivity metrics calculated from an option pricing model. It estimates how much an option's theoretical price changes for a one-percentage-point (1.00 percentage point) change in the model interest rate, holding other inputs constant.",
        },
        {
          type: "paragraph",
          text: "Rho values come from a pricing model and depend on inputs such as spot price, strike price, time to expiry, volatility, and interest rates. All numbers in this lesson are simplified illustrations for learning, not exact model outputs or live market quotes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Call rho:** In standard pricing models, long calls often have positive rho because higher interest rates can raise forward prices and discount future payments differently, holding other inputs fixed.",
            "**Put rho:** Long puts often have negative rho in standard pricing models as higher rates tend to reduce theoretical put values, holding other inputs fixed.",
            "**Maturity sensitivity:** Longer-dated options generally show larger magnitude rho than very short-dated options because discounting and forward effects apply over a longer window.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Rho is a model sensitivity estimate, not a forecast of interest rates, price direction, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options and futures are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. Price moves in the underlying asset typically outweigh small interest-rate changes in day-to-day option gains and losses.",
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
      heading: "Rho formula and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "In simplified pricing-model illustrations, multiplying per-unit rho by the change in interest rate (in percentage points) estimates the change in option value per unit. Multiplying by a hypothetical lot size scales that estimate to one contract.",
        },
        {
          type: "formula",
          name: "Approximate option price change from rho",
          expression: "ΔOption ≈ Rho × Δr",
          variables: [
            { symbol: "ΔOption", meaning: "Estimated change in option price per unit, in rupees" },
            { symbol: "Rho", meaning: "Option rho per 1.00 percentage-point interest-rate shift, in rupees" },
            { symbol: "Δr", meaning: "Change in model interest rate (new rate minus old rate), in percentage points" },
          ],
        },
        {
          type: "example",
          title: "Simplified rho illustration on hypothetical Cauvery Steels Ltd",
          scenario:
            "Hypothetical Cauvery Steels Ltd trades at ₹500. Assume a hypothetical lot of 100 units. In a simplified illustration, a call option trades at ₹25 per unit with a model rho of +₹0.30 per 1.00 percentage-point rate shift, and a put option trades at ₹20 per unit with a model rho of −₹0.25 per 1.00 percentage-point rate shift. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Estimated call price shift if model rate rises by 2.00 percentage points (Δr = +2.00)",
              detail: "ΔOption ≈ +₹0.30 × 2.00 = +₹0.60 per unit, or +₹0.60 × 100 = +₹60 per lot, holding spot, strike, time, and volatility constant.",
            },
            {
              label: "Estimated put price shift if model rate rises by 2.00 percentage points (Δr = +2.00)",
              detail: "ΔOption ≈ −₹0.25 × 2.00 = −₹0.50 per unit, or −₹0.50 × 100 = −₹50 per lot, holding other inputs constant.",
            },
            {
              label: "Losing scenario for long call if underlying falls to ₹480 at expiry",
              detail: "Even if interest rates rose, at expiry extrinsic value is zero. If the share closes at ₹480 against a ₹500 call strike, intrinsic value is max(0, ₹480 − ₹500) = ₹0 and the long call loses −₹25 × 100 = −₹2,500 per lot (100% of premium paid).",
            },
            {
              label: "Losing scenario for uncovered short call if underlying surges to ₹560 at expiry",
              detail: "An uncovered seller of that ₹500 call at ₹25 faces an intrinsic obligation of ₹560 − ₹500 = ₹60 per unit. Net P&L = (₹25 − ₹60) × 100 = −₹3,500 per lot—showing how underlying price movement dominates small rho shifts.",
            },
          ],
          interpretation:
            "In this simplified illustration, a 2.00 percentage-point rate increase adds an estimated ₹60 per lot on the call and trims an estimated ₹50 per lot on the put. Yet a drop to ₹480 still wipes out 100% of the long call's ₹2,500 cost, and a surge to ₹560 inflicts a ₹3,500 loss on an uncovered call seller.",
        },
      ],
    },
    {
      heading: "Practical limits of rho",
      blocks: [
        {
          type: "paragraph",
          text: "Rho is helpful for rounding out a pricing-model view of option sensitivities, but it has clear practical limits.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Usually smaller daily impact:** For short-dated options, underlying price changes, time decay, and volatility shifts typically move option premiums far more than small rate changes.",
            "**Model-dependent figures:** Actual sensitivity depends on pricing-model assumptions and market conditions.",
            "**Does not cap downside risk:** A favourable rho sign does not prevent a long option from expiring worthless or protect an uncovered seller from sharp price jumps.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Rho",
      definition:
        "A pricing-model Greek estimating how much an option's theoretical price changes for a one-percentage-point change in the interest rate.",
    },
    {
      term: "Greeks",
      definition:
        "Sensitivity metrics from an option pricing model showing how option value responds to changes in underlying price, time, volatility, or interest rates.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit paid by an option buyer and received by an option seller for an option contract.",
    },
    {
      term: "Margin",
      definition:
        "Collateral deposited with a broker or clearing house to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating rho as a primary short-term profit driver when underlying price, volatility, and time decay usually have a much larger impact.",
    "Assuming a positive call rho protects a long call against losses when the underlying price falls.",
    "Forgetting that uncovered option sellers can lose more than the premium collected and initial margin on sharp underlying moves.",
    "Forgetting to multiply per-unit rho estimates and premiums by the lot size.",
  ],
  keyTakeaways: [
    "Rho estimates option price sensitivity to interest-rate changes in a pricing model using simplified illustrations.",
    "Long calls often show positive rho and long puts often show negative rho in standard models, holding other inputs constant.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Always verify current contract rules and lot sizes with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does option rho estimate in a simplified pricing-model illustration?",
      options: [
        "How much an option's theoretical price changes for a one-percentage-point change in the interest rate, holding other inputs constant",
        "The exact dividend paid by the underlying company each quarter",
        "The estimated intrinsic value of a long option at expiry",
        "The lot size fixed by the exchange",
      ],
      correctIndex: 0,
      explanation:
        "Rho measures theoretical option price sensitivity to interest-rate changes under a pricing model.",
    },
    {
      question:
        "A call option has a model rho of +₹0.40 per 1.00 percentage-point interest-rate rise. If the model rate rises by 1.50 percentage points in a simplified illustration, what is the estimated price change per unit?",
      options: ["+₹0.40", "+₹0.60", "+₹1.50", "−₹0.60"],
      correctIndex: 1,
      explanation:
        "+₹0.40 × 1.50 = +₹0.60 per unit, holding other model inputs constant.",
    },
    {
      question:
        "Using a hypothetical lot of 100 units and a model rho of −₹0.20 per 1.00 percentage-point rate shift, what is the estimated option value change per lot if the rate rises by 2.00 percentage points?",
      options: ["+₹40", "−₹40", "−₹0.40", "−₹20"],
      correctIndex: 1,
      explanation:
        "−₹0.20 × 2.00 × 100 units = −₹40 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹15 per unit. If the option expires out of the money with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹15", "−₹1,500", "−₹150"],
      correctIndex: 2,
      explanation:
        "An out-of-the-money call expires with zero intrinsic value, losing the full ₹15 × 100 = −₹1,500 per lot.",
    },
    {
      question:
        "Why is rho often a smaller factor for short-dated retail options than underlying price or volatility?",
      options: [
        "Because short time horizons and modest rate moves typically have a smaller pricing-model effect than spot price swings, time decay, or volatility shifts",
        "Because interest rates never change",
        "Because rho only applies to cash equity shares",
        "Because options expire immediately when interest rates change",
      ],
      correctIndex: 0,
      explanation:
        "Short time to expiry and small rate shifts generally produce smaller model price changes than moves in the underlying asset, volatility, or remaining time.",
    },
  ],
  faqs: [
    {
      question: "Why do traders focus less on rho than on delta, theta, or vega?",
      answer:
        "For shorter-dated options, changes in underlying price, passing time, and implied volatility usually move option premiums more noticeably than small interest-rate adjustments, though rho remains part of complete option pricing models.",
    },
    {
      question: "Does a higher interest rate protect a call option from losses?",
      answer:
        "No. A long call can still lose up to 100% of its premium if the underlying price does not move high enough before expiry, and an uncovered short call can suffer large or uncapped losses if the underlying surges.",
    },
  ],
  related: [],
};