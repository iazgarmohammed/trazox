import type { Lesson } from "@/content/types";

export const riskToRewardRatioExplained: Lesson = {
  slug: "risk-to-reward-ratio-explained",
  title: "Risk-to-Reward Ratio Explained",
  description:
  "Learn how risk-to-reward ratios compare planned losses and gains, calculate breakeven win rates, and understand practical trading risks.",
  intro:
    "The risk-to-reward ratio compares the potential loss on a trade if the invalidation stop level is reached against the potential gain if the profit target is reached. Framing trades with a clear risk-to-reward structure links target sizing to required win rates rather than guaranteeing target fills or trading profit. This lesson covers risk-to-reward mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "risk-to-reward-ratio",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Define risk-to-reward ratio and express it clearly both as risk : reward (such as 1 : 2.5) and as reward multiple R.",
    "Calculate planned per-unit risk, planned per-unit reward, breakeven win rate, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a favourable planned risk-to-reward setup still loses money due to low hit rates or stop slippage.",
  ],
  sections: [
    {
      heading: "How risk-to-reward ratio frames a trade setup",
      blocks: [
        {
          type: "paragraph",
          text: "The **risk-to-reward ratio** measures planned rupee risk per unit (from entry to invalidation exit) against planned rupee reward per unit (from entry to profit target):",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Standard ratio notation:** If planned risk is ₹10 per unit and planned reward is ₹25 per unit, the risk-to-reward ratio is 1 : 2.5 (meaning 2.5 units of planned reward for every 1 unit of planned risk).",
            "**Link to breakeven win rate:** Higher reward multiples lower the minimum win rate needed to break even before costs, though distant targets are typically reached less frequently than nearby targets.",
            "**Planned versus realized outcome:** A 1 : 3 setup only describes planned levels before entry; actual outcomes depend on whether target or stop is reached and whether slippage occurs.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Charges, tick sizes, and contract rules vary",
          text: "Brokerage, Securities Transaction Tax (STT), exchange fees, stamp duty, GST, lot sizes, margin rules, and expiry schedules vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When applying risk-to-reward ratios to derivatives—such as futures or options—leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses whenever price gaps past a stop or moves sharply.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Setting a 1 : 2 or 1 : 3 target ratio does not guarantee that price will reach the target or yield a profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Risk-to-reward formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "The reward multiple R divides planned per-unit reward by planned per-unit risk, and the theoretical breakeven win rate (ignoring brokerage, taxes, and slippage) equals 1 ÷ (1 + R). For a single long futures trade before charges, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Reward multiple R, breakeven win rate, and long futures P&L per unit",
          expression: "R = |Target − Entry| ÷ |Entry − Stop|;  WinRate_BE = 1 ÷ (1 + R);  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Entry", meaning: "Planned entry price per unit, in rupees" },
            { symbol: "Stop", meaning: "Planned invalidation exit price per unit, in rupees" },
            { symbol: "Target", meaning: "Planned profit target price per unit, in rupees" },
            { symbol: "R", meaning: "Planned reward units per 1 unit of planned risk (risk : reward = 1 : R)" },
          ],
        },
        {
          type: "example",
          title: "Risk-to-reward setup, breakeven rate, and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader plans a long setup on hypothetical Cauvery Power Ltd at Entry = ₹300, Stop = ₹288, and Target = ₹330, trading 1 hypothetical lot of 100 units. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate planned risk, planned reward, ratio, and breakeven win rate",
              detail:
                "Planned risk = |₹300 − ₹288| = ₹12 per unit (₹1,200 per lot). Planned reward = |₹330 − ₹300| = ₹30 per unit (₹3,000 per lot). R = ₹30 ÷ ₹12 = 2.5 (risk-to-reward ratio 1 : 2.5). Breakeven win rate = 1 ÷ (1 + 2.5) = 1 ÷ 3.5 ≈ 28.57% before costs.",
            },
            {
              label: "Losing long futures scenario if price hits the ₹288 stop level",
              detail:
                "Suppose the trader goes long 1 lot (100 units) of futures at ₹300 and exits at ₹288 after the setup fails. Long futures P&L = (₹288 − ₹300) × 100 = −₹1,200 per lot (₹12 loss per unit)—and four consecutive stop-outs lose −₹4,800.",
            },
            {
              label: "Target hit comparison if price rises from ₹300 to ₹330",
              detail:
                "If price instead reaches ₹330 on the 100-unit long futures position, P&L = (₹330 − ₹300) × 100 = +₹3,000 per lot.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹305 call for ₹8 and price closes at ₹288",
              detail:
                "Payoff = max(0, ₹288 − ₹305) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical setup, a 1 : 2.5 risk-to-reward ratio (₹1,200 planned risk vs ₹3,000 planned reward per lot) corresponds to roughly a 28.57% breakeven win rate before charges. Even with a favourable ratio, hitting the ₹288 stop cost −₹1,200 per lot on long futures, and buying a ₹305 call for ₹8 lost 100% of its ₹800 premium.",
        },
        {
          type: "table",
          caption: "Risk-to-reward ratios and theoretical breakeven win rates (before costs)",
          headers: ["Risk : Reward", "Reward multiple (R)", "Breakeven win rate (before charges)"],
          rows: [
            ["1 : 1.0", "1.0", "50.00%"],
            ["1 : 1.5", "1.5", "40.00%"],
            ["1 : 2.0", "2.0", "33.33%"],
            ["1 : 3.0", "3.0", "25.00%"],
          ],
        },
      ],
    },
    {
      heading: "Limits of risk-to-reward ratios and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Framing trades by risk-to-reward brings structure to exits, yet several common traps distort how ratios work in practice.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Placing unrealistic targets just to inflate the ratio:** Moving a target far beyond logical resistance creates a 1 : 5 ratio on paper while lowering the actual probability of reaching it.",
            "**Setting stops too tight inside normal noise:** Shrinking stop distance artificially inflates the ratio while causing frequent stop-outs from routine price fluctuations.",
            "**Ignoring transaction costs and gap slippage:** Brokerage, taxes, and gaps past the stop increase realized loss and raise the actual win rate required to break even.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Risk-to-reward ratio",
      definition:
        "A comparison of the planned loss if a trade hits its stop level against the planned gain if it reaches its target level.",
    },
    {
      term: "Breakeven win rate",
      definition:
        "The minimum percentage of winning trades required for total gains to equal total losses given a specific risk-to-reward ratio.",
    },
    {
      term: "R-multiple",
      definition:
        "A way of expressing trade profit or loss as a multiple of the initial planned rupee risk (1R).",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Choosing arbitrary, distant profit targets solely to manufacture a high risk-to-reward ratio without considering realistic price movement.",
    "Forgetting that transaction charges, taxes, and slippage require a higher realized win rate than the theoretical pre-cost breakeven formula.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Risk-to-reward ratio compares planned downside risk to invalidation against planned upside reward to target.",
    "Higher reward multiples reduce the theoretical pre-cost breakeven win rate, but distant targets are reached less often and profits are never guaranteed.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does a risk-to-reward ratio of 1 : 3 mean for a planned trade setup?",
      options: [
        "Planned profit to the target is 3 times the planned loss to the invalidation stop",
        "The trade is guaranteed to win 3 out of every 4 times",
        "The trader risks 3 times more money than the target profit",
        "Exchange margin is reduced by one-third",
      ],
      correctIndex: 0,
      explanation:
        "In risk : reward notation, 1 : 3 means 1 unit of planned risk against 3 units of planned reward.",
    },
    {
      question:
        "A setup has a risk-to-reward ratio of 1 : 2 (R = 2.0). What is the theoretical breakeven win rate before transaction charges?",
      options: ["33.33%", "50.00%", "25.00%", "66.67%"],
      correctIndex: 0,
      explanation:
        "Breakeven win rate = 1 ÷ (1 + 2.0) = 1 ÷ 3 ≈ 33.33%.",
    },
    {
      question:
        "A trader enters 1 hypothetical lot of 100 units of long futures at ₹340 with a stop at ₹326, and price hits ₹326. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹32,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹326 − ₹340 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why does setting an extremely distant target to create a 1 : 6 ratio often fail to improve actual trading results?",
      options: [
        "Because very distant targets are reached much less frequently, so the realized win rate may fall below what is needed to break even",
        "Because exchanges cancel orders with targets above 1 : 2",
        "Because distant targets increase the loss when the stop is hit",
        "Because risk-to-reward ratios above 1 : 3 are invalid mathematically",
      ],
      correctIndex: 0,
      explanation:
        "There is a natural trade-off between target distance and hit probability; an unreachable target lowers realized win rate.",
    },
  ],
  faqs: [
    {
      question: "Does a 1 : 3 risk-to-reward ratio guarantee a strategy will be profitable?",
      answer:
        "No. Profitability depends on both the realized reward-to-risk ratio and the realized win rate after transaction costs and slippage; if win rate falls below the breakeven threshold, the strategy still loses money.",
    },
    {
      question: "Why should stop placement come before choosing the target?",
      answer:
        "Because the stop level defines where the trade idea is invalidated and determines unit risk, allowing you to check whether a realistic market target offers adequate reward relative to that risk.",
    },
  ],
  related: [],
};