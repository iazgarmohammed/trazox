import type { Lesson } from "@/content/types";

export const introductionToDerivativesExplained: Lesson = {
  slug: "introduction-to-derivatives-explained",
  title: "Introduction to Derivatives Explained",
  description:
    "Learn what financial derivatives are, calculate contract payoff and leverage impact per unit and per lot, and see who faces uncapped loss risk.",
  intro:
    "A derivative is a financial contract whose value comes from an underlying asset, such as a share, index, commodity, or currency. Because derivatives use leverage, small price changes in the underlying can create large percentage gains or losses. This lesson covers core derivative concepts, worked payoff calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "introduction-to-derivatives",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define a derivative and explain how its value links to an underlying asset and expiry date.",
    "Calculate payoff, profit or loss, and breakeven per unit and per hypothetical lot across rising and falling prices.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a derivative trade loses money.",
  ],
  sections: [
    {
      heading: "What derivatives are and how they work",
      blocks: [
        {
          type: "paragraph",
          text: "A **derivative** is a contract whose value is derived from the price of an **underlying asset**, such as an equity share, stock index, commodity, interest rate, or currency. Instead of buying or selling the underlying asset outright in the cash market today, participants enter a contract tied to future settlement or rights over a set period ending on an **expiry date**.",
        },
        {
          type: "paragraph",
          text: "Common building blocks include **futures contracts**—standardized agreements to buy or sell at a set price on a future date—and **options contracts**, where a **call option** gives the buyer the right (not the obligation) to buy at a **strike price** and a **put option** gives the buyer the right (not the obligation) to sell at a strike price. The option buyer pays an upfront **premium**, while futures traders and option sellers post **margin** collateral.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract terms and market rules vary",
          text: "Lot sizes, margin rules, settlement procedures, expiry calendars, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications.",
        },
      ],
    },
    {
      heading: "Leverage, loss exposure, and seller risk",
      blocks: [
        {
          type: "paragraph",
          text: "Derivatives are leveraged instruments because a modest upfront outlay or margin deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses relative to the capital put up.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront for that option. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Derivatives do not offer a path to easy gains or outcomes without risk. Nothing in this lesson is a recommendation to buy, sell, or trade any derivative contract or strategy.",
        },
      ],
    },
    {
      heading: "Payoff formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange fees, a long futures position's profit or loss per unit is the exit or settlement price minus the entry price, while a long call option's net profit or loss at expiry is the greater of zero or settlement price minus strike price, minus the premium paid.",
        },
        {
          type: "formula",
          name: "Long futures profit or loss per unit",
          expression: "Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long call net profit at expiry",
          expression: "Long call net profit = max(0, S_T − K) − P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying settlement price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Derivative payoff illustration on hypothetical Chola Logistics Ltd",
          scenario:
            "Hypothetical Chola Logistics Ltd trades at ₹250. Assume a hypothetical lot of 100 units. Trader A goes long 1 lot of futures at ₹250. Trader B buys 1 lot of a ₹250 call option at a premium of ₹10 per unit. Ignore brokerage, taxes, margin details, and other charges.",
          steps: [
            {
              label: "Notional exposure and option outlay per lot (100 units)",
              detail:
                "Trader A's futures contract represents ₹250 × 100 = ₹25,000 notional value. Trader B pays ₹10 × 100 = ₹1,000 upfront premium (maximum loss on the option).",
            },
            {
              label: "Upward move scenario (price at ₹275)",
              detail:
                "Trader A's long futures P&L = (₹275 − ₹250) × 100 = +₹2,500 per lot. Trader B's long call payoff = ₹275 − ₹250 = ₹25 per unit; net profit = (₹25 − ₹10) × 100 = +₹1,500 per lot.",
            },
            {
              label: "Downward move scenario (loss scenario: price at ₹230)",
              detail:
                "Trader A's long futures P&L = (₹230 − ₹250) × 100 = −₹2,000 per lot (₹20 loss per unit). Trader B's long call has payoff max(0, ₹230 − ₹250) = ₹0 and expires worthless, losing −₹10 × 100 = −₹1,000 per lot (100% of premium paid).",
            },
            {
              label: "Steep drop comparison (price falls to ₹180)",
              detail:
                "At ₹180, Trader A's long futures loss expands to (₹180 − ₹250) × 100 = −₹7,000 per lot, whereas Trader B's long call loss stays at −₹1,000 per lot.",
            },
          ],
          interpretation:
            "At ₹275, the futures trade gained ₹2,500 while the long call netted ₹1,500 after paying ₹1,000 upfront. At ₹230, the call lost 100% of its ₹1,000 cost while the futures position lost ₹2,000—and if the share dropped to ₹180, the futures loss reached ₹7,000 while the call buyer's loss remained ₹1,000.",
        },
      ],
    },
    {
      heading: "Common pitfalls when learning derivatives",
      blocks: [
        {
          type: "paragraph",
          text: "New learners often trip over how leverage, contract expiries, and obligations interact across derivative instruments.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Focusing only on small margin or premium outlays:** A small outlay can still lead to a 100% option loss or a large futures loss relative to initial margin.",
            "**Ignoring expiry dates:** Unlike shares held without an expiry date, derivative contracts expire and settle on scheduled dates.",
            "**Overlooking seller and short obligations:** Collecting a premium or posting margin does not protect against sharp adverse price swings.",
          ],
        },
        {
          type: "table",
          caption: "Overview of common derivative positions (before charges)",
          headers: ["Position type", "Core feature", "Buyer / holder loss limit", "Adverse price direction"],
          rows: [
            ["Long futures", "Binding agreement to buy at futures price", "Can lose more than initial margin", "Falling underlying price"],
            ["Short futures", "Binding agreement to sell at futures price", "Can lose more than initial margin", "Rising underlying price (theoretically uncapped)"],
            ["Long call or put", "Right (not obligation) to buy or sell at strike", "Capped at premium paid (for standalone option)", "Price below strike + premium (call) or above strike − premium (put)"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Derivative",
      definition:
        "A financial contract whose value is derived from an underlying asset, such as a share, index, commodity, or currency.",
    },
    {
      term: "Underlying asset",
      definition:
        "The financial instrument, index, commodity, or currency on which a derivative contract is based.",
    },
    {
      term: "Expiry date",
      definition:
        "The final scheduled date on which a derivative contract remains active before expiration and settlement.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required by exchanges and brokers to cover potential losses on derivative positions.",
    },
    {
      term: "Premium",
      definition:
        "The price paid by an option buyer to an option seller for the rights granted by the option contract.",
    },
  ],
  commonMistakes: [
    "Confusing a derivative contract with owning the underlying share outright without an expiry date.",
    "Underestimating the possibility that a long option may lose its full premium when it expires worthless.",
    "Assuming futures or uncovered short options have small losses just because initial margin looks modest.",
    "Forgetting to multiply per-unit price changes by the lot size when calculating rupee exposure.",
  ],
  keyTakeaways: [
    "A derivative derives its value from an underlying asset and operates over a fixed term up to an expiry date.",
    "Leverage magnifies percentage gains and losses relative to the premium or margin committed.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and contract specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is a financial derivative?",
      options: [
        "A contract whose value is derived from an underlying asset such as a share, index, commodity, or currency",
        "A share certificate that has no expiry date and pays fixed interest",
        "A government tax collected on every equity trade",
        "A savings account with a fixed interest rate",
      ],
      correctIndex: 0,
      explanation:
        "A derivative is a contract whose value depends on an underlying asset rather than being a standalone equity share or deposit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of a futures contract at ₹400 and exits at ₹382. What is the P&L per lot before charges?",
      options: ["+₹1,800", "−₹1,800", "−₹18", "+₹38,200"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹382 − ₹400 = −₹18. Multiplied by 100 units, that is −₹1,800 per lot.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option at a strike of ₹200 for a premium of ₹8 per unit. If the share closes at ₹224 at expiry, what is the net profit per lot before charges?",
      options: ["+₹2,400", "+₹1,600", "−₹800", "+₹3,200"],
      correctIndex: 1,
      explanation:
        "Expiry payoff per unit is ₹224 − ₹200 = ₹24. Subtracting the ₹8 premium gives ₹16 per unit, or ₹16 × 100 = +₹1,600 per lot.",
    },
    {
      question:
        "Which participant can lose more than initial margin or collected premium on sharp adverse price moves?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "Futures traders and uncovered option sellers",
        "An investor holding no derivative positions",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp adverse moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "If a standalone long call bought for ₹14 per unit on a hypothetical lot of 100 units expires with zero intrinsic value, what is the buyer's net loss per lot before charges?",
      options: ["₹0", "−₹14", "−₹1,400", "−₹140"],
      correctIndex: 2,
      explanation:
        "A call expiring with zero intrinsic value loses the full premium paid: −₹14 × 100 = −₹1,400 per lot.",
    },
    {
      question:
        "Why does leverage matter in derivative contracts?",
      options: [
        "A relatively small outlay or margin deposit controls a larger notional contract value, magnifying percentage gains and losses",
        "Leverage prevents prices from moving against a position",
        "Leverage eliminates the need for margin on futures contracts",
        "Leverage makes every option contract expire in the money",
      ],
      correctIndex: 0,
      explanation:
        "Leverage ties a smaller capital outlay or margin deposit to a larger notional position, magnifying percentage gains and losses.",
    },
  ],
  faqs: [
    {
      question: "Do all derivatives trade on an exchange?",
      answer:
        "No. Many futures and options trade on organized exchanges with standardized terms and clearing arrangements, while other derivative agreements—such as over-the-counter forwards or swaps—are negotiated bilaterally or under specific market frameworks.",
    },
    {
      question: "Can a long option buyer lose more than the option premium paid on that contract?",
      answer:
        "For a standalone long option contract, the loss on that option is limited to the premium paid upfront (excluding transaction charges), whereas futures traders and uncovered option sellers can face losses exceeding initial margin or collected premium.",
    },
  ],
  related: [],
};