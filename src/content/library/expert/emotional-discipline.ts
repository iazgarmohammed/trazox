import type { Lesson } from "@/content/types";

export const emotionalDisciplineExplained: Lesson = {
  slug: "emotional-discipline-explained",
  title: "Emotional Discipline Explained",
  description:
    "Learn how emotional discipline keeps execution aligned with predefined risk limits, calculate rule-based vs impulsive P&L per unit and lot, and see risks.",
  intro:
    "Emotional discipline in trading is the ability to follow predefined entry, exit, and position-sizing rules consistently despite fear, greed, frustration, or overconfidence during live price swings. Emotional control helps prevent impulsive sizing and revenge trades rather than guaranteeing profitable outcomes or eliminating market risk. This lesson covers emotional discipline mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "emotional-discipline",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how emotional impulses such as fear of missing out (FOMO), loss aversion, and overconfidence distort rule-based execution.",
    "Calculate planned risk versus impulsive loss escalation and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where abandoning a predefined exit or loss limit magnifies losses.",
  ],
  sections: [
    {
      heading: "How emotions affect trading decisions",
      blocks: [
        {
          type: "paragraph",
          text: "**Emotional discipline** means executing a pre-committed trading and risk plan rather than reacting impulsively to real-time profit-and-loss ticks:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Fear of missing out (FOMO):** Chasing an extended move late without a defined invalidation level because price appears to be running away.",
            "**Loss aversion and hope:** Refusing to exit when price crosses a planned stop boundary in hopes the market will bounce back.",
            "**Overconfidence after wins:** Increasing lot sizes abruptly after a streak of gains, exposing the account to a single sharp reversal.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Rules, safeguards, and contract terms vary",
          text: "Risk-management tools such as daily loss limits, cooling-off rules, lot sizes, margin requirements, expiry schedules, and transaction charges vary across brokers and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When trading leveraged derivatives—such as futures or options—emotional lapses carry heightened consequences because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses whenever a trader freezes or doubles down.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or holding past planned exits—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Staying calm and following a written plan does not guarantee profitable trades or prevent market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Planned risk versus impulsive hold P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Planned rupee risk equals per-unit stop distance multiplied by units traded, while actual loss ratio compares realized loss against planned risk. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Planned rupee risk and long futures P&L per unit",
          expression: "Planned risk = |Entry − Stop| × Units;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Entry", meaning: "Entry price per unit, in rupees" },
            { symbol: "Stop", meaning: "Predefined exit or invalidation price per unit, in rupees" },
            { symbol: "Units", meaning: "Total contract units held across lots" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Planned exit versus impulsive hold on hypothetical Cauvery Steels Ltd",
          scenario:
            "Suppose a trader enters 1 hypothetical lot of 100 units of Cauvery Steels Ltd long futures at ₹340 with a predefined exit level at ₹330 (₹10 per-unit planned risk). Price drops to ₹330, the trader hesitates and holds, and price falls further to ₹312. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate planned loss if exited at ₹330",
              detail:
                "Planned loss = (₹330 − ₹340) × 100 = −₹1,000 per lot (₹10 loss per unit).",
            },
            {
              label: "Calculate actual loss after holding down to ₹312",
              detail:
                "Actual loss = (₹312 − ₹340) × 100 = −₹2,800 per lot (₹28 loss per unit)—2.8 times the planned −₹1,000 risk.",
            },
            {
              label: "Favourable move comparison if price had risen from ₹340 to ₹356",
              detail:
                "If price had instead moved from ₹340 to ₹356 on the 100-unit long futures position, P&L = (₹356 − ₹340) × 100 = +₹1,600 per lot.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹345 call for ₹8 and price closes at ₹312",
              detail:
                "Payoff = max(0, ₹312 − ₹345) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, exiting at the predefined ₹330 boundary would have capped the futures loss at −₹1,000 per lot. Hesitating until ₹312 turned a controlled −₹1,000 loss into −₹2,800 per lot, while buying a ₹345 call for ₹8 lost 100% of its ₹800 upfront premium.",
        },
      ],
    },
    {
      heading: "Practices that support emotional discipline",
      blocks: [
        {
          type: "paragraph",
          text: "Structured routines reduce reliance on willpower during fast-moving markets.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Pre-trade written parameters:** Define entry, invalidation level, and lot size before submitting an order.",
            "**Daily loss and trade-count limits:** Stop trading for the session once a predefined daily loss cap is reached to prevent revenge trading.",
            "**Post-session trade review:** Log whether rules were followed separately from whether the trade won or lost, so lucky rule-breaks are not rewarded.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Emotional discipline",
      definition:
        "Consistently following predefined trading, risk-sizing, and exit rules without letting fear, greed, or frustration override the plan.",
    },
    {
      term: "Loss aversion",
      definition:
        "The behavioural tendency to feel the pain of realizing a loss more strongly than an equivalent gain, often causing traders to hold losing trades too long.",
    },
    {
      term: "FOMO (fear of missing out)",
      definition:
        "The urge to enter a rapidly moving market late without planned risk boundaries out of anxiety about missing a move.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Widening or cancelling a predefined exit level because a position is currently showing an unrealized loss.",
    "Increasing position size immediately after a winning streak or trying to win back a loss on the next trade.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Emotional discipline keeps position sizing and exits aligned with predefined risk limits during live price swings.",
    "Discipline prevents impulsive loss escalation but does not guarantee profitable trades or eliminate market risk.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does emotional discipline mean in active trading?",
      options: [
        "Following predefined entry, sizing, and exit rules consistently despite fear, greed, or frustration",
        "Guaranteeing that every trade closes in profit",
        "Holding losing leveraged positions indefinitely until they turn profitable",
        "Eliminating exchange margin requirements",
      ],
      correctIndex: 0,
      explanation:
        "Emotional discipline is about adhering to pre-planned risk and execution rules rather than reacting impulsively.",
    },
    {
      question:
        "A trader enters 1 hypothetical lot of 100 units at ₹250 with a predefined exit at ₹241. What is the planned rupee risk before charges?",
      options: ["₹900", "₹9", "₹24,100", "₹1,800"],
      correctIndex: 0,
      explanation:
        "Planned risk = |₹250 − ₹241| × 100 = ₹9 × 100 = ₹900 per lot.",
    },
    {
      question:
        "A trader holds 1 hypothetical lot of 100 units of long futures entered at ₹300, skips a planned ₹290 exit, and finally exits at ₹283. What is the realized P&L per lot before charges?",
      options: ["+₹1,700", "−₹1,700", "−₹1,000", "−₹17"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹283 − ₹300 = −₹17. Multiplied by 100 units, that is −₹1,700 per lot.",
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
        "Why is judging a trade solely by whether it made money risky for long-term discipline?",
      options: [
        "Because breaking risk rules can occasionally end in a lucky gain, reinforcing habits that cause severe losses later",
        "Because profitable trades never involve market risk",
        "Because exchanges penalize traders who follow written plans",
        "Because following a stop level guarantees future profits",
      ],
      correctIndex: 0,
      explanation:
        "Evaluating process adherence separately from short-term P&L prevents lucky rule-breaks from becoming dangerous habits.",
    },
  ],
  faqs: [
    {
      question: "Why do traders often hesitate to close a losing position at their planned exit?",
      answer:
        "Loss aversion makes realizing a definite loss uncomfortable, tempting traders to hold on in hopes of a rebound—even though price can keep moving against them.",
    },
    {
      question: "Does strong emotional discipline guarantee profitable trading?",
      answer:
        "No. Emotional discipline keeps execution aligned with risk boundaries, but market price movements remain uncertain and losses still occur.",
    },
  ],
  related: [],
};