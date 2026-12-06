import type { Lesson } from "@/content/types";

export const revengeTradingExplained: Lesson = {
  slug: "revenge-trading-explained",
  title: "Revenge Trading Explained",
  description:
    "Learn how revenge trading leads to impulsive, oversized orders right after a loss, calculate compounded drawdown and P&L per unit and lot, and see risks.",
  intro:
    "Revenge trading is the impulsive placement of unplanned or oversized trades immediately after a loss in an emotional attempt to recover money quickly. Stepping away after a loss protects process discipline rather than guaranteeing future wins or preventing market risk. This lesson covers revenge trading mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "revenge-trading",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Define revenge trading and recognize its typical behavioural triggers, including impulsive re-entry and abrupt lot-size escalation.",
    "Calculate compounded session losses, percentage capital erosion, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where chasing a quick recovery turns a routine loss into a severe account drawdown.",
  ],
  sections: [
    {
      heading: "How revenge trading escalates losses",
      blocks: [
        {
          type: "paragraph",
          text: "**Revenge trading** occurs when frustration or urgency after a losing trade overrides predefined entry, exit, and position-sizing rules:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Immediate unplanned re-entry:** Jumping back into the same instrument seconds or minutes after a stop-out without waiting for a valid setup.",
            "**Doubling or tripling lot size:** Increasing contract quantity so a smaller price move might erase the earlier loss—which instead multiplies losses if the move continues.",
            "**Dropping stop-loss boundaries:** Refusing to accept a second consecutive loss and holding an unhedged leveraged trade while losses deepen.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Risk controls and contract rules vary",
          text: "Broker kill-switches, daily loss lockouts, lot sizes, margin requirements, expiry schedules, and transaction charges vary across platforms and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Revenge trading in derivatives—such as futures or options—is particularly destructive because leverage lets a relatively small **premium** or **margin** deposit control a larger notional contract value. Escalating lot size after a loss multiplies leverage right when emotional judgment is impaired.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront per trade (though repeated impulsive option buys still drain account capital). By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—especially after sizing up—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Using cooldown timers or daily loss caps enforces discipline but does not guarantee profitable trades or prevent market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Compounded session loss and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "When a trader escalates from initial size Q_1 to revenge size Q_2 after an initial loss, total session P&L equals the sum of both trades' P&L (ignoring brokerage, taxes, and exchange fees). For a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Combined session P&L after size escalation and long futures P&L per unit",
          expression: "Session P&L = P&L_1 + P&L_2;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "P&L_1", meaning: "Profit or loss on the initial planned trade, in rupees" },
            { symbol: "P&L_2", meaning: "Profit or loss on the subsequent revenge trade, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Initial loss followed by an oversized revenge trade on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader with ₹50,000 of hypothetical capital enters 1 hypothetical lot (100 units) of Cauvery Power Ltd long futures at ₹320 with a planned stop at ₹308. Price hits ₹308 for a −₹1,200 loss. Frustrated, the trader immediately enters 3 lots (300 units) of long futures at ₹307 without a setup, and price falls further to ₹295. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate initial planned trade loss on 1 lot (100 units)",
              detail:
                "P&L_1 = (₹308 − ₹320) × 100 = −₹1,200 (−2.4% of ₹50,000 capital).",
            },
            {
              label: "Calculate revenge trade loss on 3 lots (300 units) from ₹307 to ₹295",
              detail:
                "P&L_2 = (₹295 − ₹307) × 300 = −₹12 × 300 = −₹3,600 (−7.2% of ₹50,000 capital).",
            },
            {
              label: "Calculate combined session loss across both trades",
              detail:
                "Session P&L = −₹1,200 + (−₹3,600) = −₹4,800 (−9.6% of ₹50,000 capital—four times the original −₹1,200 loss).",
            },
            {
              label: "Losing long call scenario if a trader buys 3 lots (300 units) of a ₹310 call for ₹8 and price closes at ₹295",
              detail:
                "Payoff = max(0, ₹295 − ₹310) = ₹0; net loss = −₹8 × 300 = −₹2,400 across 3 lots (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, stepping away after the −₹1,200 stop-out would have kept the session drawdown at −2.4%. Tripling size to 3 lots out of frustration turned a −₹1,200 loss into −₹4,800 (−9.6% of capital), while impulsively buying 3 lots of a ₹310 call at ₹8 lost 100% of its ₹2,400 upfront premium.",
        },
      ],
    },
    {
      heading: "Safeguards against revenge trading",
      blocks: [
        {
          type: "paragraph",
          text: "Pre-committed operational rules stop emotional impulses before orders reach the market.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Hard daily loss limit:** End trading for the day automatically if cumulative session losses reach a preset rupee or percentage cap.",
            "**Mandatory post-loss pause:** Step away from the terminal for a fixed cooldown period after any stop-out before evaluating a new chart setup.",
            "**Fixed position-sizing rule:** Never increase lot size immediately following a losing trade.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Revenge trading",
      definition:
        "Placing impulsive, unplanned, or oversized trades immediately after a loss in an emotional effort to recover money quickly.",
    },
    {
      term: "Daily loss limit",
      definition:
        "A predefined maximum rupee or percentage loss threshold at which a trader stops placing new trades for the remainder of the session.",
    },
    {
      term: "Cooldown period",
      definition:
        "A scheduled pause after a losing trade or streak during which no new orders are entered.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Doubling or tripling lot size right after a loss in an attempt to break even on a small bounce.",
    "Re-entering the same instrument immediately after a stop-out without waiting for a valid setup.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Revenge trading replaces disciplined rules with emotional urgency, often combining impulsive entries with oversized leverage.",
    "Hard daily loss limits and mandatory cooldown pauses help prevent single losses from spiralling, though they do not guarantee profitable trading.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What defines revenge trading?",
      options: [
        "Placing impulsive, unplanned, or oversized trades right after a loss in an emotional attempt to win money back quickly",
        "Following a pre-written checklist after a scheduled cooldown period",
        "Reducing position size during high market volatility",
        "Reviewing historical trade logs over the weekend",
      ],
      correctIndex: 0,
      explanation:
        "Revenge trading is driven by emotional urgency after a loss, leading to unplanned entries or oversized positions.",
    },
    {
      question:
        "A trader loses −₹1,000 on an initial trade, then impulsively enters 2 hypothetical lots (200 units) of long futures at ₹310 and exits at ₹297. What is the combined loss across both trades before charges?",
      options: ["−₹3,600", "−₹2,600", "−₹1,300", "+₹1,600"],
      correctIndex: 0,
      explanation:
        "Second trade P&L = (₹297 − ₹310) × 200 = −₹2,600. Combined loss = −₹1,000 + (−₹2,600) = −₹3,600.",
    },
    {
      question:
        "On a single revenge trade of 1 hypothetical lot (100 units) of long futures entered at ₹280 and exited at ₹266, what is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹26,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹266 − ₹280 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "A trader impulsively buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Which rule is most effective at stopping revenge trading during a losing session?",
      options: [
        "Enforcing a hard daily loss cap that stops order placement for the rest of the session once hit",
        "Increasing lot size after every losing trade until a win occurs",
        "Removing all stop-loss exit levels so trades never close at a loss",
        "Trading every 1-minute candle until the close",
      ],
      correctIndex: 0,
      explanation:
        "A hard daily loss limit cuts off emotional order placement before losses escalate further.",
    },
  ],
  faqs: [
    {
      question: "Why do traders often increase their lot size right after a loss?",
      answer:
        "Out of frustration and urgency to recover the loss on a smaller price move—not realizing that larger size equally magnifies losses if price moves against them again.",
    },
    {
      question: "Does taking a cooldown break after a loss guarantee the next trade will win?",
      answer:
        "No. A cooldown break helps restore calm, rule-based decision-making, but market movements remain uncertain and losses can still happen.",
    },
  ],
  related: [],
};