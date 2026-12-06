import type { Lesson } from "@/content/types";

export const positionSizingExplained: Lesson = {
  slug: "position-sizing-explained",
  title: "Position Sizing Explained",
  description:
    "Learn how position sizing calculates unit and lot quantities from account risk budgets and stop distances, calculate P&L per unit and lot, and see risks.",
  intro:
    "Position sizing determines how many shares, contracts, or lots to take on a trade based on total account capital, a chosen per-trade risk budget, and the per-unit distance between entry and invalidation exit. Proper sizing aligns potential loss with an account's risk tolerance rather than guaranteeing trade wins or preventing market gaps. This lesson covers position sizing mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "position-sizing",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how fixed-fractional position sizing links account equity, per-trade risk percentage, and per-unit stop distance.",
    "Calculate maximum units, rounded lot counts, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where oversized lots or price gaps past a planned stop produce larger-than-planned losses.",
  ],
  sections: [
    {
      heading: "How position sizing links risk budget to trade quantity",
      blocks: [
        {
          type: "paragraph",
          text: "**Position sizing** answers how large a position to open before entering a trade, scaling quantity inversely with per-unit stop distance so wider stops take fewer units and tighter stops take more units:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Account risk budget:** Defining a fixed rupee amount or small percentage of account equity (for example, 1% to 2%) allocated to a single trade's planned invalidation.",
            "**Per-unit stop distance:** Measuring the rupee difference between planned entry price and planned invalidation price.",
            "**Lot-size rounding in derivatives:** Because exchange-traded futures and options trade in discrete contract lot sizes, calculated units must be rounded down to whole lots—and if 1 lot already exceeds the risk budget, the trade is skipped under strict sizing rules.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Lot sizes, margins, and contract rules vary",
          text: "Contract lot sizes, tick values, initial and exposure margin requirements, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "In derivatives—such as futures or options—position sizing is critical because leverage allows a relatively small **premium** or **margin** deposit to control a larger notional contract value. Sizing by margin availability alone rather than stop distance and notional exposure can cause severe drawdowns.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or overnight gaps beyond a planned stop—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Position sizing controls planned unit exposure but does not guarantee trade profitability or protect against price gaps past a stop level. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Position sizing formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Rupee risk budget equals account capital multiplied by risk percentage, and maximum units equal rupee risk budget divided by per-unit stop distance (then divided by lot size and rounded down for derivative contracts). Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Risk budget, unit and lot quantity, and long futures P&L per unit",
          expression: "Risk_₹ = Capital × Risk %;  Units = Risk_₹ ÷ |Entry − Stop|;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Capital", meaning: "Total trading account equity, in rupees" },
            { symbol: "Risk %", meaning: "Chosen maximum planned loss fraction per trade" },
            { symbol: "Entry, Stop", meaning: "Planned entry and invalidation exit prices per unit, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Calculating lot size and gap-loss scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader has ₹2,00,000 of hypothetical capital, sets a 1.5% per-trade risk budget, and plans a long futures trade on hypothetical Cauvery Power Ltd at ₹320 with an invalidation stop at ₹305 (₹15 per-unit stop distance). Assume a hypothetical lot size of 100 units. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate rupee risk budget, maximum units, and whole lots",
              detail:
                "Risk_₹ = ₹2,00,000 × 1.5% = ₹3,000. Max units = ₹3,000 ÷ |₹320 − ₹305| = ₹3,000 ÷ ₹15 = 200 units. At 100 units per lot, position size = 200 ÷ 100 = 2 lots.",
            },
            {
              label: "Planned losing futures scenario if price hits ₹305 stop cleanly",
              detail:
                "Long futures P&L across 2 lots (200 units) = (₹305 − ₹320) × 200 = −₹3,000 (−1.5% of ₹2,00,000 capital, matching the risk budget).",
            },
            {
              label: "Adverse gap-loss scenario if price gaps down to ₹298 before exit",
              detail:
                "If price gaps past the ₹305 stop to ₹298, actual loss = (₹298 − ₹320) × 200 = −₹4,400 (−2.2% of capital)—exceeding the planned ₹3,000 budget due to gap slippage.",
            },
            {
              label: "Losing long call scenario if a trader buys 2 lots (200 units) of a ₹325 call for ₹8 and price closes at ₹298",
              detail:
                "Payoff = max(0, ₹298 − ₹325) = ₹0; net loss = −₹8 × 200 = −₹1,600 across 2 lots (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, a ₹3,000 risk budget (1.5% of ₹2,00,000) divided by a ₹15 stop distance sized the trade at 2 lots (200 units). A clean stop exit at ₹305 lost the planned −₹3,000, whereas an adverse gap to ₹298 expanded the loss to −₹4,400, and buying 2 lots of a ₹325 call at ₹8 lost 100% of its ₹1,600 upfront premium.",
        },
      ],
    },
    {
      heading: "Limits of position sizing and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Formula-based sizing brings discipline to risk management, yet practical traps can undermine it.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Rounding up instead of rounding down:** If 1.6 lots fit a risk budget, rounding up to 2 lots increases planned loss by 25% above the stated cap.",
            "**Ignoring correlated open positions:** Sizing three correlated trades at 2% risk each creates a combined 6% directional risk if all three move together.",
            "**Assuming a stop price guarantees an exact fill:** Overnight gaps or sudden illiquidity can execute exits worse than the planned stop price.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Position sizing",
      definition:
        "The calculation of how many shares, contracts, or lots to trade based on account equity, risk tolerance, and per-unit stop distance.",
    },
    {
      term: "Fixed-fractional sizing",
      definition:
        "A position-sizing method that risks a constant percentage of current account equity on each trade.",
    },
    {
      term: "Stop distance",
      definition:
        "The absolute rupee difference per unit between the planned entry price and the planned invalidation exit price.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Choosing lot quantity based on how many lots available margin allows rather than planned rupee risk per trade.",
    "Rounding fractional lot calculations up instead of down, exceeding the intended risk cap.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Position sizing divides a predefined rupee risk budget by per-unit stop distance to determine appropriate unit and lot quantities.",
    "Proper position sizing structures planned downside exposure but does not prevent price gaps or guarantee profitable trades.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How does fixed-fractional position sizing determine the number of units to trade?",
      options: [
        "By dividing the chosen rupee risk budget by the per-unit distance between entry and stop price",
        "By using 100% of available broker leverage on every setup",
        "By multiplying the stock price by the dividend yield",
        "By trading the same fixed lot count regardless of stop width",
      ],
      correctIndex: 0,
      explanation:
        "Units = Rupee Risk Budget ÷ |Entry − Stop|, adjusting position size inversely to stop distance.",
    },
    {
      question:
        "An account has ₹1,50,000 in capital and risks 2% per trade (₹3,000) with a ₹10 per-unit stop distance. How many whole lots of 100 units can be traded?",
      options: ["3 lots", "30 lots", "15 lots", "1 lot"],
      correctIndex: 0,
      explanation:
        "Max units = ₹3,000 ÷ ₹10 = 300 units. At 100 units per lot, 300 ÷ 100 = 3 whole lots.",
    },
    {
      question:
        "A trader holds 2 hypothetical lots (200 units) of long futures entered at ₹300, and price drops to ₹293. What is the P&L across both lots before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹700", "−₹14"],
      correctIndex: 1,
      explanation:
        "Per-unit P&L is ₹293 − ₹300 = −₹7. Across 200 units, total P&L is −₹7 × 200 = −₹1,400.",
    },
    {
      question:
        "Which participant can lose more than the premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "Futures traders and uncovered option sellers",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp underlying price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why can a trade still lose more than the planned risk budget even when position size was calculated properly?",
      options: [
        "Because overnight gaps or sudden illiquidity can push execution prices past the planned stop level",
        "Because position sizing formulas forbid using stop levels",
        "Because exchanges double lot sizes after order entry",
        "Because smaller lot sizes increase per-unit volatility",
      ],
      correctIndex: 0,
      explanation:
        "Stop orders do not guarantee an exact fill price when the market gaps or moves rapidly through the stop level.",
    },
  ],
  faqs: [
    {
      question: "What should a trader do if a calculated position size is less than 1 full derivative lot?",
      answer:
        "Under strict fixed-risk sizing rules, if 1 minimum contract lot already carries more rupee risk than the predefined risk budget, the trader skips the trade or uses a defined-risk structure whose maximum cost fits within the budget.",
    },
    {
      question: "Why does a wider stop distance require a smaller position size?",
      answer:
        "Because each unit can lose more rupees before reaching the invalidation level; reducing unit count keeps total rupee risk constant across wide and tight setups.",
    },
  ],
  related: [],
};