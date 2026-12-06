import type { Lesson } from "@/content/types";

export const thetaExplained: Lesson = {
  slug: "theta-explained",
  title: "Theta Explained",
  description:
    "Learn how option theta measures time decay, calculate theta shifts per unit and per lot, and see how leverage and loss risks behave.",
  intro:
    "Theta is one of the option Greeks calculated from an option pricing model, estimating how much an option's theoretical value changes as time passes toward expiry, holding other inputs constant. Because extrinsic value erodes over time, understanding theta helps explain why time works differently for option buyers and option sellers. This lesson covers theta mechanics, simplified pricing-model illustrations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "theta",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what option theta measures and how time decay relates to extrinsic value and expiry.",
    "Calculate estimated option value changes from time decay per unit and per hypothetical lot using simplified pricing-model figures.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option buyer or option seller loses money despite or across time decay.",
  ],
  sections: [
    {
      heading: "What theta measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Theta** is one of the **Greeks**, a set of sensitivity metrics derived from an option pricing model. It estimates how much an option's theoretical price changes per day (or per unit of time) as the **expiry date** draws closer, holding spot price, strike price, volatility, and interest rates constant.",
        },
        {
          type: "paragraph",
          text: "Because theta comes from a pricing model, all numbers in this lesson are simplified illustrations for learning, not exact model outputs or live market quotes. Extrinsic value erodes toward zero by expiry, so standalone long options typically show negative theta in simplified models—meaning passing time reduces their model value when other inputs stay fixed—while short options often show positive theta in model estimates.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Conventions and contract rules vary",
          text: "Whether theta is expressed per calendar day or per trading day, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. Time decay can erode a long option's premium steadily or rapidly near expiry even when the underlying asset does not fall.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Positive or negative theta does not guarantee a net profit or protect against large losses. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Theta formula and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "In simplified pricing-model illustrations, multiplying per-unit daily theta by the number of days elapsed estimates the change in option value per unit, holding other inputs fixed. Multiplying by a hypothetical lot size gives the estimated rupee shift per contract.",
        },
        {
          type: "formula",
          name: "Approximate option value change from theta",
          expression: "ΔOption ≈ Theta × Δt",
          variables: [
            { symbol: "ΔOption", meaning: "Estimated change in option price per unit, in rupees" },
            { symbol: "Theta", meaning: "Option theta per day per unit from a pricing model, in rupees" },
            { symbol: "Δt", meaning: "Elapsed time in days, holding other model inputs constant" },
          ],
        },
        {
          type: "example",
          title: "Simplified theta illustration on hypothetical Cauvery Agro Ltd",
          scenario:
            "Hypothetical Cauvery Agro Ltd trades at ₹400. Assume a hypothetical lot of 100 units. In a simplified illustration, a long ₹400 call option is priced at ₹14 per unit (₹1,400 per lot) with a model theta of −₹0.50 per day per unit, holding spot, strike, volatility, and rates constant. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Estimated value shift over 4 days with share unchanged at ₹400",
              detail: "ΔOption ≈ (−₹0.50) × 4 = −₹2.00 per unit. Estimated option price ≈ ₹14 − ₹2 = ₹12 per unit, or −₹200 per lot.",
            },
            {
              label: "Losing scenario for long call if share stays at ₹400 into expiry",
              detail: "If the share closes at ₹400 at expiry, the ₹400 call has intrinsic value max(0, ₹400 − ₹400) = ₹0 and expires worthless, producing a net loss of −₹14 × 100 = −₹1,400 per lot (100% of premium paid).",
            },
            {
              label: "Losing scenario for an uncovered seller of that call if share surges to ₹450",
              detail: "Suppose an uncovered writer sold that ₹400 call at ₹14 per unit (₹1,400 collected). Even if time decay helped earlier, a surge to ₹450 at expiry creates an intrinsic obligation of ₹450 − ₹400 = ₹50 per unit. Net P&L = (₹14 − ₹50) × 100 = −₹3,600 per lot.",
            },
          ],
          interpretation:
            "In this simplified illustration, four days with no share move reduced the long call's estimated value by ₹200 per lot, and finishing at ₹400 at expiry wiped out the entire ₹1,400 premium. At the same time, an uncovered call writer collecting ₹14 per unit faced a −₹3,600 loss when the share jumped to ₹450, showing that price jumps can overwhelm time decay.",
        },
      ],
    },
    {
      heading: "Limits of theta and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Theta isolates time passage under fixed model inputs, so treating it in isolation misses key market realities.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Other inputs move simultaneously:** A favourable jump in the underlying price or implied volatility can outweigh daily theta decay on a long option, just as an adverse jump can outweigh positive theta on a short option.",
            "**Non-linear path toward expiry:** Extrinsic value does not always decline in a straight line across every strike and remaining maturity.",
            "**Seller tail risk remains:** Collecting time decay on an uncovered short option does not cap losses when the underlying gaps sharply.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Theta",
      definition:
        "A pricing-model Greek estimating how much an option's theoretical price changes as time passes toward expiry, holding other inputs constant.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's premium above its intrinsic value, reflecting remaining time to expiry and expected volatility.",
    },
    {
      term: "Greeks",
      definition:
        "Sensitivity metrics derived from an option pricing model showing how option value responds to changes in underlying price, time, volatility, or interest rates.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required by exchanges and brokers to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming a long option will not lose value simply because the underlying price stays flat instead of falling.",
    "Assuming positive model theta on a short option means steady gains without sharp adverse price risk.",
    "Forgetting that uncovered option sellers can lose far more than the premium collected and initial margin on sharp underlying moves.",
    "Forgetting to multiply per-unit theta estimates and premiums by the lot size.",
  ],
  keyTakeaways: [
    "Theta estimates how an option's theoretical price shifts as time passes toward expiry under simplified pricing-model assumptions.",
    "Extrinsic value erodes toward zero by expiry, which can cause a long option to lose value or expire worthless even if the underlying does not drop.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Always verify current contract rules and lot sizes with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does option theta estimate in a simplified pricing-model illustration?",
      options: [
        "How much an option's theoretical price changes as time passes toward expiry, holding other inputs constant",
        "The guaranteed future return on a derivative trade",
        "The fixed lot size set by an exchange",
        "The dividend paid by the underlying company",
      ],
      correctIndex: 0,
      explanation:
        "Theta measures theoretical option price sensitivity to passing time toward expiry under a pricing model.",
    },
    {
      question:
        "A long option has a simplified model theta of −₹0.40 per day per unit. Holding other inputs constant, what is the estimated value change per unit over 5 days?",
      options: ["+₹2.00", "−₹2.00", "−₹0.40", "−₹5.00"],
      correctIndex: 1,
      explanation:
        "(−₹0.40) × 5 = −₹2.00 per unit, holding other model inputs constant.",
    },
    {
      question:
        "Using a hypothetical lot of 100 units and a simplified model theta of −₹0.30 per day per unit, what is the estimated value change per lot over 3 days, holding other inputs constant?",
      options: ["−₹0.90", "−₹90", "+₹90", "−₹30"],
      correctIndex: 1,
      explanation:
        "(−₹0.30) × 3 × 100 units = −₹90 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹16 per unit. If the call expires out of the money with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹16", "−₹1,600", "−₹160"],
      correctIndex: 2,
      explanation:
        "A call expiring out of the money has zero intrinsic value at expiry, losing the full ₹16 × 100 = −₹1,600 per lot.",
    },
    {
      question:
        "What happens to an option's extrinsic value as time passes toward the expiry date?",
      options: [
        "It erodes toward zero by expiry",
        "It grows without limit as time runs out",
        "It becomes equal to the contract lot size",
        "It prevents any loss on a short option",
      ],
      correctIndex: 0,
      explanation:
        "Extrinsic value reflects remaining time and expected movement and erodes toward zero as expiry arrives.",
    },
  ],
  faqs: [
    {
      question: "Can a long option lose money even if the underlying share price does not fall?",
      answer:
        "Yes. If the underlying stays flat or moves too little before expiry, extrinsic value erodes toward zero and the option can lose value or expire worthless.",
    },
    {
      question: "Does positive model theta on a short option mean the seller is safe from large losses?",
      answer:
        "No. An uncovered short option can still suffer sharp or theoretically uncapped losses if the underlying asset moves strongly against the short position.",
    },
  ],
  related: [],
};