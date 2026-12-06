import type { Lesson } from "@/content/types";

export const optionPremiumExplained: Lesson = {
  slug: "option-premium-explained",
  title: "Option Premium Explained",
  description:
    "Learn how option premiums split into intrinsic and extrinsic value, calculate payoffs per unit and per lot, and see leverage and loss risks.",
  intro:
    "An option premium is the price per unit paid by an option buyer and received by an option seller for entering an option contract. It combines intrinsic value—immediate exercise value relative to the strike—and extrinsic value, which reflects remaining time and expected price movement. This lesson covers option premium mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "option-premium",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define option premium and explain how it divides into intrinsic value and extrinsic (time) value.",
    "Calculate premium cost, breakeven price, and net profit or loss per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option buyer loses part or all of the premium paid.",
  ],
  sections: [
    {
      heading: "What option premium is and how it splits",
      blocks: [
        {
          type: "paragraph",
          text: "**Option premium** is the market price per unit of an option contract. The buyer pays this premium upfront to acquire the right—not the obligation—to buy (for a **call option**) or sell (for a **put option**) the **underlying asset** at a fixed **strike price** on or before the **expiry date**. The seller (or writer) receives the premium upfront and takes on the obligation to meet the contract terms if assigned.",
        },
        {
          type: "paragraph",
          text: "An option premium can be split into two parts: **intrinsic value**—the immediate exercise value relative to the current underlying price, floored at zero—and **extrinsic value** (time value), which reflects remaining time until expiry and expectations of future price movement. As expiry approaches, extrinsic value erodes toward zero.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and pricing vary",
          text: "Lot sizes, strike intervals, margin rules, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because paying a relatively small option premium or posting **margin** controls exposure to a larger notional value of the underlying asset. A modest move in the underlying can produce a sharp percentage gain or loss on the option premium.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Paying a lower or higher option premium does not guarantee profit or prevent losses. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Premium decomposition and payoff worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange fees, extrinsic value equals option premium minus intrinsic value. At expiry, a long call's net profit or loss per unit equals its expiry intrinsic value minus the premium paid.",
        },
        {
          type: "formula",
          name: "Extrinsic value from option premium",
          expression: "Extrinsic value = Premium − Intrinsic value",
          variables: [
            { symbol: "Premium", meaning: "Market price of the option contract per unit, in rupees" },
            { symbol: "Intrinsic value", meaning: "max(0, S − K) for a call or max(0, K − S) for a put, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long call net profit and breakeven at expiry",
          expression: "Long call net profit = max(0, S_T − K) − P_c;  Breakeven = K + P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Premium breakdown and expiry payoff on hypothetical Cauvery Textiles Ltd",
          scenario:
            "Hypothetical Cauvery Textiles Ltd trades at ₹400. Assume a hypothetical lot of 100 units. A trader buys 1 lot of a ₹380 call option at a premium of ₹29 per unit. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Split the ₹29 premium into intrinsic and extrinsic value at ₹400 spot",
              detail:
                "Intrinsic value = max(0, ₹400 − ₹380) = ₹20 per unit. Extrinsic value = ₹29 − ₹20 = ₹9 per unit. Total upfront premium for 1 lot of 100 units = ₹29 × 100 = ₹2,900 (maximum loss on the standalone call).",
            },
            {
              label: "Breakeven price at expiry",
              detail: "Breakeven = ₹380 + ₹29 = ₹409 per unit.",
            },
            {
              label: "Favourable expiry scenario (S_T = ₹420)",
              detail:
                "Call intrinsic value = max(0, ₹420 − ₹380) = ₹40 per unit. Net profit = (₹40 − ₹29) × 100 = +₹1,100 per lot.",
            },
            {
              label: "Losing expiry scenario (S_T = ₹392)",
              detail:
                "At ₹392, the ₹380 call has intrinsic value ₹392 − ₹380 = ₹12 per unit (₹1,200 per lot). Because ₹29 per unit was paid upfront, net profit or loss = (₹12 − ₹29) × 100 = −₹1,700 per lot. If the share instead closed at ₹375, intrinsic value would be ₹0 and the buyer would lose the full −₹2,900 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "At ₹400, ₹20 of the ₹29 premium was intrinsic value and ₹9 was extrinsic value. When the share finished at ₹392, the call still had ₹12 of intrinsic value per unit, but the buyer lost ₹1,700 per lot because the price did not clear the ₹409 breakeven. Meanwhile, an uncovered seller of that ₹380 call at ₹29 would face growing losses if the share surged sharply above ₹409.",
        },
      ],
    },
    {
      heading: "Common pitfalls with option premiums",
      blocks: [
        {
          type: "paragraph",
          text: "Focusing only on the sticker price of an option premium without checking intrinsic value, breakeven, and lot size leads to common errors.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a cheap premium means low risk:** A low rupee premium can still result in a 100% loss of the capital committed if the option expires without enough intrinsic value.",
            "**Ignoring extrinsic erosion:** Paying a high proportion of extrinsic value means time decay works against a long option as expiry nears.",
            "**Overlooking seller and futures exposure:** Collecting a premium or posting margin on leveraged positions does not cap losses when adverse moves are sharp.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Option premium",
      definition:
        "The market price per unit of an option contract, paid upfront by the buyer and received upfront by the seller.",
    },
    {
      term: "Intrinsic value",
      definition:
        "The immediate exercise value of an option relative to the underlying price and strike price, floored at zero.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option premium above intrinsic value, reflecting remaining time to expiry and expected price movement.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required by exchanges and brokers to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating option premium as a guaranteed payout rather than the price paid for a right (or received for an obligation).",
    "Underestimating the possibility that an option with a lower rupee premium may lose 100% of its cost.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "Option premium is the contract price per unit, made up of intrinsic value plus extrinsic (time) value.",
    "Long call breakeven at expiry is strike price plus call premium paid.",
    "Standalone option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Always verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What are the two components of an option premium before expiry?",
      options: [
        "Intrinsic value and extrinsic value",
        "Brokerage fee and dividend yield",
        "Share capital and retained earnings",
        "Initial margin and maintenance margin",
      ],
      correctIndex: 0,
      explanation:
        "An option's premium consists of intrinsic value (immediate exercise value floored at zero) plus extrinsic value.",
    },
    {
      question:
        "A call option has a strike price of ₹500 and trades at a premium of ₹24 when the underlying share is at ₹515. What is its extrinsic value per unit?",
      options: ["₹15", "₹9", "₹24", "₹39"],
      correctIndex: 1,
      explanation:
        "Intrinsic value is ₹515 − ₹500 = ₹15. Extrinsic value is premium minus intrinsic value: ₹24 − ₹15 = ₹9 per unit.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹500 call for ₹24 per unit. What is the maximum loss on this standalone call before charges?",
      options: ["₹24", "−₹240", "−₹2,400", "₹0"],
      correctIndex: 2,
      explanation:
        "For a standalone long call, maximum loss before charges is the total premium paid: −₹24 × 100 = −₹2,400 per lot.",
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
        "Uncovered option sellers carry leveraged obligations where sharp price moves can cause losses far exceeding the premium collected and initial margin.",
    },
    {
      question:
        "A long call is bought at a strike of ₹700 for ₹18 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹682", "₹718", "₹700", "₹736"],
      correctIndex: 1,
      explanation:
        "Long call breakeven at expiry is strike plus call premium paid: ₹700 + ₹18 = ₹718.",
    },
    {
      question:
        "If a standalone long put bought for ₹8 per unit on a hypothetical lot of 100 units expires out of the money with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "An out-of-the-money put expires with zero intrinsic value, losing the full ₹8 × 100 = −₹800 per lot.",
    },
  ],
  faqs: [
    {
      question: "Why does an option with a lower premium sometimes carry a higher chance of expiring worthless?",
      answer:
        "For a given expiry, a lower premium often belongs to a strike further out of the money, meaning the underlying asset needs a larger price move before expiry to reach intrinsic value and breakeven.",
    },
    {
      question: "Does the option seller keep the entire premium collected in every outcome?",
      answer:
        "The seller receives the premium upfront, but if the underlying moves past the strike against the short position, assignment or settlement obligations can create losses larger than the premium collected.",
    },
  ],
  related: [],
};