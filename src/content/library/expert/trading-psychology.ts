import type { Lesson } from "@/content/types";

export const tradingPsychologyExplained: Lesson = {
  slug: "trading-psychology-explained",
  title: "Trading Psychology Explained",
  description:
    "Learn how cognitive biases and emotional reactions influence trade execution and risk decisions, calculate bias-driven P&L per unit and lot, and see risks.",
  intro:
    "Trading psychology examines the cognitive biases, emotional reactions, and decision-making habits—such as loss aversion, confirmation bias, recency bias, and overconfidence—that affect how traders apply rules under uncertainty. Understanding psychological patterns supports consistent rule execution rather than guaranteeing profitable trades or eliminating market risk. This lesson covers trading psychology mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "trading-psychology",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify key cognitive biases in trading—loss aversion, confirmation bias, recency bias, and overconfidence—and how each distorts execution.",
    "Calculate the rupee impact of asymmetric loss-holding versus early profit-cutting and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where cognitive biases cause traders to hold losers too long or oversize after recent wins.",
  ],
  sections: [
    {
      heading: "Cognitive biases that shape trading decisions",
      blocks: [
        {
          type: "paragraph",
          text: "**Trading psychology** studies how human mental shortcuts and emotions react to uncertain outcomes and real-time account fluctuations:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Loss aversion and the disposition effect:** Selling winning positions prematurely to lock in a small gain while holding losing positions past planned stops to avoid realizing a loss.",
            "**Confirmation bias:** Searching selectively for news or chart signals that support an existing position while ignoring evidence that invalidates the setup.",
            "**Recency bias:** Assuming the last two or three market sessions or trade outcomes will repeat indefinitely, leading to oversized bets after wins or hesitation after losses.",
            "**Overconfidence:** Attributing favourable market conditions to personal infallibility and relaxing position-sizing or stop-loss boundaries.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Safeguards, order tools, and contract rules vary",
          text: "Automated bracket orders, daily loss lockouts, lot sizes, margin requirements, expiry schedules, and transaction charges vary across brokers and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "In derivatives—such as futures or options—psychological biases carry heightened financial consequences because leverage lets a relatively small **premium** or **margin** deposit control exposure to a larger notional contract value.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—especially when loss aversion delays an exit—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Awareness of cognitive biases helps structure habits and checklists but does not guarantee profitable trades or eliminate market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Disposition effect and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "When the disposition effect causes a trader to cut winners at a fraction of planned target while letting losers run past planned stops, net P&L equals the sum of those asymmetric realized outcomes (ignoring brokerage, taxes, and exchange fees). For a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Combined asymmetric P&L and long futures P&L per unit",
          expression: "Net P&L = Σ P&L_wins + Σ P&L_losses;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Σ P&L_wins", meaning: "Sum of realized gains across winning trades, in rupees" },
            { symbol: "Σ P&L_losses", meaning: "Sum of realized losses (negative values) across losing trades, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Cutting winners early versus holding losers on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader plans trades on hypothetical Cauvery Power Ltd (1 hypothetical lot = 100 units) with a ₹10 per-unit stop (₹1,000 planned risk) and a ₹20 per-unit target (₹2,000 planned reward). Over three long futures trades: Trade 1 enters at ₹300 and is closed early out of fear at ₹306 (+₹600); Trade 2 enters at ₹310 and is closed early at ₹315 (+₹500); Trade 3 enters at ₹320, ignores the ₹310 stop out of hope, and finally exits at ₹297 (−₹2,300). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate the two early-exited winning trades",
              detail:
                "Trade 1 P&L = (₹306 − ₹300) × 100 = +₹600. Trade 2 P&L = (₹315 − ₹310) × 100 = +₹500. Total wins = +₹1,100 across two winning trades (66.7% win rate).",
            },
            {
              label: "Calculate the single losing trade where the ₹310 stop was skipped",
              detail:
                "Trade 3 P&L = (₹297 − ₹320) × 100 = −₹2,300 per lot (₹23 loss per unit—more than double the ₹1,000 planned risk).",
            },
            {
              label: "Calculate combined 3-trade P&L and compare with disciplined stop adherence",
              detail:
                "Actual Net P&L = +₹600 + ₹500 − ₹2,300 = −₹1,200 (a net loss despite winning 2 out of 3 trades). Had Trade 3 respected its ₹310 stop (−₹1,000), net P&L would have been +₹1,100 − ₹1,000 = +₹100.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹325 call for ₹8 and price closes at ₹297",
              detail:
                "Payoff = max(0, ₹297 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical illustration, the disposition effect—taking small early gains (+₹600 and +₹500) while holding a loser past its stop (−₹2,300)—produced a −₹1,200 net loss even with a 66.7% win rate, while buying a ₹325 call for ₹8 lost 100% of its ₹800 upfront premium.",
        },
      ],
    },
    {
      heading: "Building habits that counter cognitive biases",
      blocks: [
        {
          type: "paragraph",
          text: "Structured pre-trade and post-trade routines help bridge the gap between knowing about cognitive biases and acting objectively under pressure.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Pre-committed bracket or stop rules:** Define invalidation and target levels before order entry so exit decisions are not negotiated mid-move.",
            "**Checklist verification:** Confirm that every setup requirement is met before entering, countering confirmation bias and FOMO.",
            "**Process-focused trade reviews:** Audit whether stop and sizing rules were followed across a multi-week sample rather than reacting emotionally to the most recent trade.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Trading psychology",
      definition:
        "The study of how cognitive biases, emotions, and behavioural habits influence trade execution, risk management, and decision consistency.",
    },
    {
      term: "Disposition effect",
      definition:
        "The tendency to sell winning positions too early to lock in gains while holding losing positions too long in hopes of avoiding a realized loss.",
    },
    {
      term: "Confirmation bias",
      definition:
        "The tendency to seek out or emphasize information that supports an existing view or open position while discounting contradictory evidence.",
    },
    {
      term: "Recency bias",
      definition:
        "Overweighting the most recent trade results or market sessions when estimating what will happen next.",
    },
  ],
  commonMistakes: [
    "Closing winning trades at tiny gains out of fear of giveback while letting losing trades run past planned invalidation stops.",
    "Increasing position size immediately after a winning streak due to overconfidence or recency bias.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Cognitive biases such as loss aversion, confirmation bias, recency bias, and overconfidence routinely distort entry, exit, and sizing decisions.",
    "Understanding trading psychology supports rule-based consistency but does not guarantee profitable trades or eliminate market risk.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the disposition effect in trading psychology?",
      options: [
        "Selling winning trades prematurely to lock in small profits while holding losing trades past planned stops to avoid realizing a loss",
        "Always exiting losing trades at the exact planned stop level",
        "Using fixed-fractional position sizing on every setup",
        "Eliminating bid-ask spreads during volatile sessions",
      ],
      correctIndex: 0,
      explanation:
        "The disposition effect describes asymmetric risk-taking: becoming risk-averse on gains and risk-seeking on losses.",
    },
    {
      question:
        "A trader wins +₹500 and +₹600 on two trades cut early, then holds a loser past its stop for −₹2,400. What is the net P&L across all three trades before charges?",
      options: ["−₹1,300", "+₹1,100", "−₹2,400", "+₹1,300"],
      correctIndex: 0,
      explanation:
        "+₹500 + ₹600 − ₹2,400 = −₹1,300 net loss despite winning two of three trades.",
    },
    {
      question:
        "Due to confirmation bias, a trader holds 1 hypothetical lot of 100 units of long futures entered at ₹340 and exits late at ₹326. What is the P&L per lot before charges?",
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
        "How does recency bias typically distort position sizing?",
      options: [
        "By causing traders to oversize positions after a short winning streak or freeze up after a few recent losses",
        "By keeping lot sizes constant across an entire year",
        "By forcing exchanges to lower margin after three winning sessions",
        "By guaranteeing that recent price trends continue indefinitely",
      ],
      correctIndex: 0,
      explanation:
        "Recency bias overweights recent outcomes as if they predict the next trade, leading to impulsive sizing changes.",
    },
  ],
  faqs: [
    {
      question: "How does confirmation bias affect a trader who already holds an open position?",
      answer:
        "It leads the trader to focus on bullish headlines or supportive indicators while rationalizing away bearish price action or stop-loss triggers.",
    },
    {
      question: "Can studying trading psychology eliminate losses?",
      answer:
        "No. Financial markets involve uncertainty and losses remain part of trading; psychological discipline helps keep losses bounded by predefined rules rather than amplified by impulsive decisions.",
    },
  ],
  related: [],
};