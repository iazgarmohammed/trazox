import type { Lesson } from "@/content/types";

export const futuresVsOptionsExplained: Lesson = {
  slug: "futures-vs-options-explained",
  title: "Futures vs Options Explained",
  description:
    "Compare futures and options contracts, calculate payoffs per unit and per lot, and see how leverage and loss risks differ across positions.",
  intro:
    "Futures and options are both derivative contracts tied to an underlying asset, yet their payoff shapes, obligations, and risk profiles work very differently. A futures contract creates a binding commitment to buy or sell, while an option gives the buyer a choice and places obligations on the seller. This lesson compares both instruments, shows worked payoff calculations, and outlines where losses occur.",
  level: "advanced",
  module: "futures-vs-options",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Compare the core obligations, payoff asymmetry, and upfront cash flows of futures and options contracts.",
    "Calculate futures and options profit or loss per unit and per hypothetical lot across rising and falling prices.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged positions.",
    "Examine scenarios where a futures or options position loses money.",
  ],
  sections: [
    {
      heading: "Core differences between futures and options",
      blocks: [
        {
          type: "paragraph",
          text: "Both **futures contracts** and **options contracts** derive value from an **underlying asset**, such as a stock or index, and expire on a fixed **expiry date**. The main structural difference lies in **obligation versus optionality**. Both the buyer and seller of a futures contract hold binding commitments. By contrast, an **option buyer** pays an upfront **premium** for a right—to buy for a **call option** or to sell for a **put option**—without an obligation to exercise, while an **option seller** (or writer) receives the premium upfront and takes on the corresponding obligation.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Linear versus asymmetric payoff:** Futures profit or loss moves linearly with the price difference between exit and entry, whereas long options have a capped loss of premium paid and an asymmetric payoff profile.",
            "**Upfront cost and margin:** Option buyers pay the option premium upfront, whereas futures traders and option sellers post **margin** collateral.",
            "**Time decay:** An option's **extrinsic value** (time value) erodes toward zero as expiry approaches; futures do not have an option premium or option time decay.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules vary and change over time",
          text: "Lot sizes, margin rules, expiry schedules, settlement procedures, and transaction charges differ across contracts and are updated periodically by exchanges and regulators. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage and who can lose more than premium or margin",
      blocks: [
        {
          type: "paragraph",
          text: "Both futures and options are leveraged instruments because a relatively small outlay or margin deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone option buyer can lose at most the **premium** paid upfront. By contrast, both long and short futures traders—as well as uncovered option sellers—can lose far more than their initial margin or premium collected if the market moves sharply against them and margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces large losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Neither futures nor options guarantee profits, and neither instrument is automatically safer or better for every situation. Nothing in this lesson is a recommendation to buy, sell, or trade any derivative.",
        },
      ],
    },
    {
      heading: "Payoff formulas and worked comparison",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange fees, long futures profit or loss per unit is the exit price minus the entry price. At expiry, a long call's net profit or loss per unit is the greater of zero or expiry price minus strike price, minus the call premium paid.",
        },
        {
          type: "formula",
          name: "Long futures profit or loss per unit",
          expression: "Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "S_exit", meaning: "Exit or expiry price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long call net profit at expiry",
          expression: "Long call net profit = max(0, S_T − K) − P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Comparing long futures and a long call on hypothetical Malnad Alloys Ltd",
          scenario:
            "Hypothetical Malnad Alloys Ltd trades at ₹500. Assume a hypothetical lot of 100 units. Trader A goes long 1 lot of futures at ₹500. Trader B buys 1 lot of a ₹500 call option at a premium of ₹20 per unit. Both evaluate outcomes at a price of ₹540 (up move) or ₹470 (down move). Ignore brokerage, taxes, margin, and other charges.",
          steps: [
            {
              label: "Initial cash outlay comparison per lot (100 units)",
              detail:
                "Trader B pays an option premium of ₹20 × 100 = ₹2,000 upfront (maximum loss on the option). Trader A enters a ₹50,000 notional futures contract (₹500 × 100) backed by margin rather than an option premium.",
            },
            {
              label: "Upward move scenario (price at ₹540)",
              detail:
                "Trader A's long futures P&L = (₹540 − ₹500) × 100 = +₹4,000 per lot. Trader B's long call payoff = max(0, ₹540 − ₹500) = ₹40 per unit; net profit = (₹40 − ₹20) × 100 = +₹2,000 per lot.",
            },
            {
              label: "Downward move scenario (loss scenario: price at ₹470)",
              detail:
                "Trader A's long futures P&L = (₹470 − ₹500) × 100 = −₹3,000 per lot (₹30 loss per unit). Trader B's long call has payoff max(0, ₹470 − ₹500) = ₹0 and expires worthless, losing −₹20 × 100 = −₹2,000 per lot (100% of the premium paid).",
            },
            {
              label: "Sharp drop comparison (price falls to ₹410)",
              detail:
                "At ₹410, Trader A's long futures loss grows to (₹410 − ₹500) × 100 = −₹9,000 per lot, whereas Trader B's long call loss remains capped at −₹2,000 per lot.",
            },
          ],
          interpretation:
            "At ₹540, the futures position gained ₹4,000 while the long call netted ₹2,000 after subtracting its ₹20 premium. At ₹470, the call lost its full ₹2,000 premium while the futures position lost ₹3,000—and at ₹410 the futures loss expanded to ₹9,000 while the call buyer's loss stayed at ₹2,000.",
        },
        {
          type: "table",
          caption: "Futures versus options comparison (before charges)",
          headers: ["Dimension", "Futures contract", "Options contract"],
          rows: [
            ["Obligation at expiry", "Binding commitment for both sides", "Right for buyer; obligation for seller if assigned"],
            ["Upfront premium", "None; margin collateral required", "Buyer pays premium; seller collects premium and posts margin"],
            ["Buyer loss limit", "Can lose more than initial margin", "Capped at premium paid (for standalone long option)"],
            ["Seller / short risk", "Large or theoretically uncapped if price rises", "Uncovered call seller faces theoretically uncapped loss if price rises"],
          ],
        },
      ],
    },
    {
      heading: "Common pitfalls when choosing or comparing contracts",
      blocks: [
        {
          type: "paragraph",
          text: "Choosing between futures and options without matching the instrument to your risk tolerance and horizon is a frequent source of avoidable errors.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Underestimating the maximum loss on a long option:** A long option buyer can lose 100% of the premium paid if the option expires worthless.",
            "**Ignoring margin and gap risk on futures:** A small per-unit drop multiplied by a lot size can quickly exceed initial margin.",
            "**Treating uncovered option selling as safe:** Collecting a premium does not eliminate large or uncapped loss potential when prices move sharply.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Futures contract",
      definition:
        "A standardized exchange-traded agreement obligating two parties to buy or sell an underlying asset at a set price on a future expiry date.",
    },
    {
      term: "Options contract",
      definition:
        "A contract giving the buyer the right, but not the obligation, to buy (call) or sell (put) an underlying asset at a set strike price on or before expiry.",
    },
    {
      term: "Premium",
      definition:
        "The price paid by an option buyer to an option seller for the rights conveyed by the option contract.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted to cover potential losses on leveraged derivative positions, required for futures traders and option sellers.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's premium above its intrinsic value, driven by remaining time to expiry and expected price volatility.",
    },
  ],
  commonMistakes: [
    "Treating futures and options as interchangeable simply because both track the same underlying asset.",
    "Forgetting that a long option can lose 100% of the premium paid even if the underlying moves only modestly below the strike at expiry.",
    "Underestimating how quickly losses on futures or uncovered short options can exceed initial margin or collected premium.",
    "Comparing per-unit prices without accounting for lot sizes and total rupee exposure.",
  ],
  keyTakeaways: [
    "Futures impose binding obligations on both sides, while options give buyers a right without obligation and place obligations on sellers.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Worked comparisons show how option premiums reduce downside loss on a drop but subtract from upside net gain on a rise.",
    "Always check current lot sizes, margin rules, and contract terms with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is a key difference between a futures contract and an options contract?",
      options: [
        "Futures are binding commitments for both sides, whereas an option gives the buyer a right without an obligation to exercise",
        "Options have no fixed expiry, whereas futures have fixed expiry dates",
        "Futures require paying a non-refundable option premium upfront",
        "Options have no strike price or expiry date",
      ],
      correctIndex: 0,
      explanation:
        "Futures obligate both counterparties, while an option gives the buyer a right—not an obligation—and places an obligation on the seller.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option at a strike of ₹300 for a premium of ₹12 per unit. If the underlying closes at ₹320 at expiry, what is the net profit per lot before charges?",
      options: ["+₹2,000", "+₹800", "−₹1,200", "+₹3,200"],
      correctIndex: 1,
      explanation:
        "Payoff per unit is ₹320 − ₹300 = ₹20. Subtracting the ₹12 premium gives ₹8 per unit, or ₹8 × 100 = +₹800 per lot. +₹2,000 forgets to subtract the premium.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of a futures contract at ₹650 and the price drops to ₹625. What is the P&L per lot before charges?",
      options: ["+₹2,500", "−₹2,500", "−₹25", "+₹62,500"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹625 − ₹650 = −₹25. Multiplied by 100 units, that is −₹2,500 per lot.",
    },
    {
      question:
        "Who can lose more than initial margin or collected premium on sharp adverse price moves?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "Futures traders and uncovered option sellers",
        "A trader holding no positions",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers carry leveraged obligations where sharp adverse moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "If a standalone long call option bought for ₹15 per unit on a hypothetical lot of 100 units finishes out of the money at expiry, what is the buyer's net loss per lot before charges?",
      options: ["₹0", "−₹15", "−₹1,500", "−₹150"],
      correctIndex: 2,
      explanation:
        "An out-of-the-money call expires with zero payoff at expiry, so the buyer loses the full ₹15 × 100 = −₹1,500 per lot.",
    },
    {
      question:
        "Which statement about option time value (extrinsic value) versus futures is accurate?",
      options: [
        "Options have extrinsic value that erodes toward zero as expiry approaches, whereas futures do not have an option premium or option time decay",
        "Futures have higher option extrinsic value than calls and puts",
        "Option extrinsic value increases indefinitely after expiry",
        "Neither futures nor options are affected by price changes in the underlying asset",
      ],
      correctIndex: 0,
      explanation:
        "Extrinsic value is part of an option's premium and decays toward zero at expiry, whereas futures are forward-style derivative commitments rather than options.",
    },
  ],
  faqs: [
    {
      question: "Is a call option always less risky in rupees than a futures contract?",
      answer:
        "A standalone long call's loss is capped at the premium paid, whereas a futures contract can lose more than initial margin. However, a long call can still lose 100% of its premium quickly if the underlying does not move enough before expiry, and an uncovered short call carries severe upside loss risk.",
    },
    {
      question: "Why do traders sometimes pick futures over a long option when expecting a price move?",
      answer:
        "Futures do not charge an upfront option premium or suffer from option time decay, so gains start from the entry price rather than after overcoming a premium cost. The trade-off is binding two-sided obligation, margin requirements, and larger potential losses if the price moves against the position.",
    },
  ],
  related: [],
};