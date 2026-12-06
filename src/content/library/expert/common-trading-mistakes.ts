import type { Lesson } from "@/content/types";

export const commonTradingMistakesExplained: Lesson = {
  slug: "common-trading-mistakes-explained",
  title: "Common Trading Mistakes Explained",
  description:
    "Learn recurring execution, sizing, and leverage mistakes in trading, calculate drawdown recovery and P&L per unit and lot, and see risks.",
  intro:
    "Many avoidable trading losses stem from recurring behavioural and risk-management errors—such as oversizing leveraged positions, widening or ignoring exit thresholds, chasing sudden moves, and averaging down into losing derivatives. Understanding how these mistakes compound risk helps frame disciplined process rules rather than guaranteeing profit or eliminating market losses. This lesson covers common trading pitfalls, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "common-trading-mistakes",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify recurring trading mistakes involving position sizing, leverage, emotional chasing, and averaging down on losing positions.",
    "Calculate drawdown percentages, required recovery percentages, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where adding to a losing trade or ignoring exit boundaries magnifies losses.",
  ],
  sections: [
    {
      heading: "Recurring mistakes in active and derivative trading",
      blocks: [
        {
          type: "paragraph",
          text: "**Common trading mistakes** often arise not from a single indicator setting, but from inconsistent risk sizing and impulsive reactions during live price swings:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Oversizing leveraged positions:** Taking too many lots relative to account capital so a routine adverse move inflicts an outsized drawdown.",
            "**Moving or ignoring planned exits:** Holding onto a losing position past the planned invalidation level or adding more lots to lower the average entry price while price keeps moving against the trade.",
            "**Chasing extended moves or trading without a plan:** Entering after a sharp spike without defining maximum acceptable loss or accounting for liquidity and volatility.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Margins, lot sizes, and contract rules vary",
          text: "Lot sizes, margin requirements, expiry schedules, circuit limits, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "In derivatives—such as futures or options—leverage amplifies the impact of every execution mistake because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or adding to losing positions—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Avoiding common execution mistakes does not guarantee trading profit or prevent market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Drawdown math and worked losing example",
      blocks: [
        {
          type: "paragraph",
          text: "Because percentage losses shrink the capital base, recovering from a drawdown requires a larger percentage gain on the remaining balance: Recovery % = (Drawdown ÷ Remaining Capital) × 100. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Drawdown recovery percentage and long futures P&L per unit",
          expression: "Recovery % = (Loss ÷ (Capital_0 − Loss)) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Loss", meaning: "Rupee drawdown incurred on the account, in rupees" },
            { symbol: "Capital_0", meaning: "Starting account capital before the drawdown, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Averaging down into a losing trade on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader with ₹50,000 of hypothetical capital goes long 1 hypothetical lot of 100 units of Cauvery Power Ltd futures at ₹320. When price drops to ₹306, instead of exiting, the trader adds 2 more lots (200 units) at ₹306, bringing total position size to 3 lots (300 units) before price falls further to ₹296. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate loss if the trader had exited the single lot at ₹306",
              detail:
                "Single-lot P&L at ₹306 = (₹306 − ₹320) × 100 = −₹1,400 (−2.8% of ₹50,000 capital).",
            },
            {
              label: "Calculate combined loss at ₹296 after adding 2 lots at ₹306",
              detail:
                "Lot 1 P&L = (₹296 − ₹320) × 100 = −₹2,400. Lots 2 and 3 P&L = (₹296 − ₹306) × 200 = −₹2,000. Combined loss = −₹2,400 + (−₹2,000) = −₹4,400 (−8.8% of ₹50,000 capital).",
            },
            {
              label: "Calculate percentage gain needed on remaining ₹45,600 to recover ₹4,400",
              detail:
                "Remaining capital = ₹50,000 − ₹4,400 = ₹45,600. Recovery % = (₹4,400 ÷ ₹45,600) × 100 ≈ +9.65%.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹325 call for ₹8 and price closes at ₹296",
              detail:
                "Payoff = max(0, ₹296 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, adding 2 lots to a losing long futures position multiplied a −₹1,400 single-lot loss into a −₹4,400 loss (−8.8% of ₹50,000), requiring about a +9.65% return on the remaining ₹45,600 just to break even.",
        },
      ],
    },
    {
      heading: "How to spot discipline drift early",
      blocks: [
        {
          type: "paragraph",
          text: "Recognising warning signs in trade logs helps catch recurring process errors before they escalate.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Asymmetric loss sizes:** A handful of oversized losing trades wiping out many smaller disciplined gains.",
            "**Revenge trading after a loss:** Entering immediate unplanned trades to win back a recent loss.",
            "**Overlooking seller and short-futures tail risk:** Writing uncovered options or increasing short futures size during fast rallies can trigger margin calls and steep losses.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Drawdown",
      definition:
        "The peak-to-trough decline in account equity or strategy value over a specified period.",
    },
    {
      term: "Averaging down",
      definition:
        "Adding to an existing losing position at a lower price (for a long trade), which lowers the average entry price while increasing total unit exposure.",
    },
    {
      term: "Revenge trading",
      definition:
        "Placing impulsive trades immediately after a loss in an attempt to recover money quickly without following predefined rules.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Adding to losing leveraged futures or uncovered short option positions instead of respecting predefined loss limits.",
    "Taking oversized lot quantities that turn normal market fluctuations into severe account drawdowns.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Oversizing leveraged trades, ignoring exit levels, and averaging down into losing positions rapidly compound drawdowns.",
    "Percentage losses require larger percentage gains on remaining capital to break even, and disciplined rules do not guarantee trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Why is adding extra lots to a losing leveraged futures position hazardous?",
      options: [
        "It increases total unit exposure so every further adverse rupee move multiplies losses faster",
        "It guarantees that the market must bounce back to the new average price",
        "It eliminates exchange margin requirements on the added lots",
        "It converts a futures contract into a low-risk savings product",
      ],
      correctIndex: 0,
      explanation:
        "Adding lots increases contract quantity, magnifying losses if price keeps moving against the position.",
    },
    {
      question:
        "An account starts at ₹1,00,000 and suffers a ₹20,000 drawdown (leaving ₹80,000). What percentage gain on ₹80,000 is needed to recover back to ₹1,00,000?",
      options: ["25.0%", "20.0%", "10.0%", "80.0%"],
      correctIndex: 0,
      explanation:
        "(₹20,000 ÷ ₹80,000) × 100 = 25.0%.",
    },
    {
      question:
        "A trader holds 2 hypothetical lots (200 units total) of long futures entered at ₹350, and price drops to ₹338. What is the total P&L across both lots before charges?",
      options: ["+₹2,400", "−₹2,400", "−₹1,200", "−₹24"],
      correctIndex: 1,
      explanation:
        "Per-unit P&L is ₹338 − ₹350 = −₹12. Across 200 units, total P&L is −₹12 × 200 = −₹2,400.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹9 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹9", "−₹900", "−₹90"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹9 × 100 = −₹900 per lot.",
    },
    {
      question:
        "What is revenge trading?",
      options: [
        "Placing impulsive, unplanned trades right after a loss to try to win money back quickly",
        "Checking exchange contract specifications before placing an order",
        "Holding unallocated cash reserves alongside open trades",
        "Testing rules on historical data before live execution",
      ],
      correctIndex: 0,
      explanation:
        "Revenge trading refers to emotional, unplanned trading immediately after a loss, which often compounds risk.",
    },
  ],
  faqs: [
    {
      question: "Why does recovering from a loss require a higher percentage gain than the percentage lost?",
      answer:
        "Because the recovery gain is calculated on a smaller remaining capital base after the loss has been deducted.",
    },
    {
      question: "Does following a checklist of risk rules guarantee a profitable month?",
      answer:
        "No. Risk and execution rules help control position sizing and process consistency, but market moves remain uncertain and losses can still occur.",
    },
  ],
  related: [],
};