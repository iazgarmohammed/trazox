import type { Lesson } from "@/content/types";

export const maximumDrawdownExplained: Lesson = {
  slug: "maximum-drawdown-explained",
  title: "Maximum Drawdown Explained",
  description:
    "Learn how maximum drawdown measures the largest peak-to-trough decline in capital, calculate drawdown and recovery math and P&L per unit and lot, and see risks.",
  intro:
    "Maximum drawdown (MDD) measures the largest percentage or rupee decline from an equity peak to a subsequent trough over a chosen evaluation window before a new peak is reached. Tracking maximum drawdown highlights downside pain and capital erosion rather than guaranteeing future risk caps or trading profit. This lesson covers maximum drawdown mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "maximum-drawdown",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Define maximum drawdown (MDD) and distinguish between peak-to-trough decline and recovery to a new equity high.",
    "Calculate rupee drawdown, percentage maximum drawdown, recovery percentage required, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where leveraged positions or losing streaks produce deep drawdowns.",
  ],
  sections: [
    {
      heading: "How maximum drawdown measures downside risk",
      blocks: [
        {
          type: "paragraph",
          text: "**Maximum drawdown (MDD)** captures the worst observed drop from a cumulative high-water mark (peak) to a subsequent low point (trough) across an account, strategy, or asset series:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Peak-to-trough measurement:** Drawdown starts when equity falls below its prior running peak and ends only when a new equity peak above that prior high is reached.",
            "**Largest drop in the window:** While several minor drawdowns may occur, maximum drawdown is the single deepest peak-to-trough drop recorded during the period.",
            "**Backward-looking sample metric:** Past maximum drawdown shows what occurred in that specific sample; future drawdowns can exceed historical peaks.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Measurement frequency and contract rules vary",
          text: "Intraday mark-to-market drawdowns can be deeper than end-of-day closing equity snapshots, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When trading leveraged derivatives—such as futures or options—drawdowns can accelerate rapidly because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A low historical maximum drawdown or strict risk rule does not guarantee protection against larger future losses or assure trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Maximum drawdown formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Percentage maximum drawdown divides the largest peak-to-trough rupee drop by the peak equity value, while percentage recovery required from the trough equals rupee drawdown divided by trough equity times 100. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Maximum drawdown percentage, recovery percentage, and long futures P&L per unit",
          expression: "MDD % = ((Peak − Trough) ÷ Peak) × 100;  Recovery % = ((Peak − Trough) ÷ Trough) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Peak", meaning: "Highest cumulative account equity prior to the decline, in rupees" },
            { symbol: "Trough", meaning: "Lowest cumulative account equity reached after that peak before recovery, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Tracking equity peaks, troughs, and a losing futures trade on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a hypothetical trading account begins at ₹1,00,000, rises to a peak of ₹1,10,000, then suffers consecutive losses down to a trough of ₹88,000 before recovering to ₹1,02,000. Inside that drawdown, one trade goes long 1 hypothetical lot of 100 units of Cauvery Power Ltd futures at ₹320 and exits at ₹304. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate maximum drawdown in rupees and percentage from ₹1,10,000 peak to ₹88,000 trough",
              detail:
                "Rupee MDD = ₹1,10,000 − ₹88,000 = ₹22,000. MDD % = (₹22,000 ÷ ₹1,10,000) × 100 = 20.0%.",
            },
            {
              label: "Calculate percentage gain needed from ₹88,000 trough to reclaim the ₹1,10,000 peak",
              detail:
                "Recovery % = (₹22,000 ÷ ₹88,000) × 100 = +25.0% (note that recovering to ₹1,02,000 leaves the account still in drawdown below its ₹1,10,000 peak).",
            },
            {
              label: "Calculate losing long futures trade inside the drawdown",
              detail:
                "Long futures P&L from ₹320 to ₹304 = (₹304 − ₹320) × 100 = −₹1,600 per lot (₹16 loss per unit).",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹325 call for ₹8 and price closes at ₹304",
              detail:
                "Payoff = max(0, ₹304 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical sequence, a ₹22,000 drop from the ₹1,10,000 high-water mark produced a 20.0% maximum drawdown and required a +25.0% gain from the ₹88,000 trough just to reach breakeven at ₹1,10,000, while the sample long futures trade lost −₹1,600 per lot and the alternative ₹325 call lost 100% of its ₹800 premium.",
        },
      ],
    },
    {
      heading: "Limits of maximum drawdown and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Maximum drawdown is a vital measure of historical downside stress, yet interpreting it narrowly causes common errors.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming the worst past drawdown cannot be exceeded:** Live markets or higher leverage can produce deeper drawdowns than any past backtest window showed.",
            "**Ignoring drawdown duration:** Two strategies can share a 15% maximum drawdown, yet one recovers in weeks while another stays underwater for years.",
            "**Checking only end-of-day equity on leveraged positions:** Intraday adverse spikes can trigger margin shortfalls even if prices partially recover before the close.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Maximum drawdown (MDD)",
      definition:
        "The largest peak-to-trough percentage or rupee decline in cumulative account or portfolio value over a measured period before a new peak is achieved.",
    },
    {
      term: "High-water mark",
      definition:
        "The highest cumulative equity value reached by an account or strategy up to a given point in time.",
    },
    {
      term: "Drawdown duration",
      definition:
        "The time elapsed from an equity peak through its trough until the account recovers to a new high-water mark.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a strategy's historical maximum drawdown as a guaranteed ceiling on future losses.",
    "Overlooking how larger percentage gains are required to recover from deep percentage drawdowns.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Maximum drawdown measures the deepest peak-to-trough decline in account equity over an evaluation period.",
    "Historical maximum drawdown summarizes past downside swings and does not guarantee future loss limits or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How is percentage maximum drawdown defined?",
      options: [
        "The largest percentage drop from a cumulative equity peak to a subsequent trough before a new peak is reached",
        "The average profit earned on winning trades only",
        "The fixed margin deposit required by an exchange",
        "The total brokerage paid over a calendar year",
      ],
      correctIndex: 0,
      explanation:
        "Maximum drawdown measures the deepest peak-to-trough decline relative to the peak equity value.",
    },
    {
      question:
        "An account peaks at ₹2,00,000 and falls to a trough of ₹1,50,000. What is the maximum drawdown percentage?",
      options: ["25.0%", "33.3%", "50.0%", "15.0%"],
      correctIndex: 0,
      explanation:
        "((₹2,00,000 − ₹1,50,000) ÷ ₹2,00,000) × 100 = (₹50,000 ÷ ₹2,00,000) × 100 = 25.0%.",
    },
    {
      question:
        "During a drawdown, a trader goes long 1 hypothetical lot of 100 units of futures at ₹300 and exits at ₹286. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹28,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹286 − ₹300 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why can live trading experience a deeper maximum drawdown than a historical backtest?",
      options: [
        "Because future market volatility, losing streaks, slippage, or higher leverage can exceed the worst conditions in the historical sample",
        "Because backtests always record zero losing trades",
        "Because exchanges guarantee that historical drawdowns cannot be exceeded",
        "Because percentage losses never compound on a shrinking account",
      ],
      correctIndex: 0,
      explanation:
        "Past samples do not bound future market stress, so unseen losing streaks or execution friction can produce deeper drawdowns.",
    },
  ],
  faqs: [
    {
      question: "When does a drawdown period officially end?",
      answer:
        "A drawdown ends when cumulative equity rises back above the prior high-water mark peak that preceded the decline.",
    },
    {
      question: "How does leverage affect maximum drawdown?",
      answer:
        "Higher leverage increases position size relative to account equity, magnifying both upward swings and peak-to-trough percentage drawdowns during adverse moves.",
    },
  ],
  related: [],
};