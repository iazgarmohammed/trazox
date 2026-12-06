import type { Lesson } from "@/content/types";

export const marketStructureExplained: Lesson = {
  slug: "market-structure-explained",
  title: "Market Structure Explained",
  description:
    "Learn how swing highs and swing lows define market structure states, calculate swing ranges and P&L per unit and lot, and see trading risks.",
  intro:
    "In technical analysis, market structure describes how price swings—swing highs and swing lows—are arranged over a chosen timeframe, often categorized into upward structure, downward structure, or sideways range structure. Market structure organizes recent price behaviour rather than guaranteeing future direction or profit. This lesson covers market structure concepts, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "market-structure",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how swing highs and swing lows are used to describe upward, downward, and sideways range market structure.",
    "Calculate swing spans, break thresholds, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading around market structure shifts loses money.",
  ],
  sections: [
    {
      heading: "How market structure is read on a chart",
      blocks: [
        {
          type: "paragraph",
          text: "In chart analysis, **market structure** refers to the sequence of **swing highs** (local peaks) and **swing lows** (local troughs) over a chosen lookback period and timeframe:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Upward swing structure:** Price forms higher highs and higher lows across consecutive swings on the selected chart.",
            "**Downward swing structure:** Price forms lower highs and lower lows across consecutive swings on the selected chart.",
            "**Range / balance structure:** Price alternates between roughly comparable highs and lows without advancing or declining along a directional swing sequence.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Timeframes and contract rules vary",
          text: "Market structure can look different across intraday, daily, and weekly timeframes, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around market structure levels or breaks, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price structure shifts unexpectedly.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A market structure reading or break of a swing level does not guarantee future price direction or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Structure measurements and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Measuring the distance between a swing high and a swing low shows the vertical size of a swing leg. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Swing span and long futures P&L per unit",
          expression: "Swing span = Swing high − Swing low;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Swing high", meaning: "Reference local peak price, in rupees" },
            { symbol: "Swing low", meaning: "Reference local trough price, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Swing structure and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose on hypothetical Cauvery Power Ltd a swing low forms at ₹280, a swing high forms at ₹320, a pullback low forms at ₹296, and price later drops below ₹296 to ₹282. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate initial swing span from ₹280 low to ₹320 high",
              detail: "Swing span = ₹320 − ₹280 = ₹40 per unit.",
            },
            {
              label: "Losing long futures scenario if price breaks below ₹296 to ₹282",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹296 on the pullback low, and price breaks lower to ₹282. Long futures P&L = (₹282 − ₹296) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹296 to ₹324",
              detail:
                "If price instead advances from ₹296 to ₹324 on a 100-unit long futures position, P&L = (₹324 − ₹296) × 100 = +₹2,800 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹282 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹300 call for ₹8 per unit (₹800 outlay) and price closed at ₹282 at expiry. Payoff = max(0, ₹282 − ₹300) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the initial swing from ₹280 to ₹320 spanned ₹40 per unit. Breaking below the ₹296 pullback low to ₹282 produced a −₹1,400 loss per lot on the 100-unit long futures trade, while buying a ₹300 call for ₹8 lost 100% of its ₹800 premium at ₹282.",
        },
      ],
    },
    {
      heading: "Limits of market structure and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Market structure helps organize swing sequences on a chart, but several traps can catch traders off guard.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a structure break confirms a lasting trend:** A break past a swing high or low can stall or reverse back into the prior area.",
            "**Ignoring multi-timeframe differences:** A structure break on a short intraday chart can sit inside a larger sideways range on a daily chart.",
            "**Overlooking seller and short-futures exposure:** Taking leveraged short futures or uncovered option positions against a sharp reversal can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Market structure",
      definition:
        "The sequence of swing highs and swing lows over a chosen timeframe used to describe price progression.",
    },
    {
      term: "Swing high",
      definition:
        "A local peak price point where an upward move pauses and pulls back over subsequent periods.",
    },
    {
      term: "Swing low",
      definition:
        "A local trough price point where a downward move pauses and rebounds over subsequent periods.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a market structure label or swing break as a guaranteed forecast of future price direction or profit.",
    "Ignoring how different timeframes can show different swing sequences at the same time.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Market structure tracks how swing highs and swing lows progress over a chosen timeframe.",
    "Structure readings summarize past price swings and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does market structure describe on a price chart?",
      options: [
        "The arrangement and sequence of swing highs and swing lows over a chosen timeframe",
        "A guaranteed future return set by the exchange",
        "A company's annual income tax payment",
        "A fixed commission charged on every trade",
      ],
      correctIndex: 0,
      explanation:
        "Market structure describes how swing highs and swing lows form and progress across a selected timeframe.",
    },
    {
      question:
        "A swing low is at ₹310 and a subsequent swing high is at ₹355. What is the vertical swing span per unit?",
      options: ["₹45", "₹665", "₹310", "₹355"],
      correctIndex: 0,
      explanation:
        "Swing span is swing high minus swing low: ₹355 − ₹310 = ₹45 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹340 and price drops to ₹327. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹32,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹327 − ₹340 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "Why can a break of a swing level on a chart still result in a losing trade?",
      options: [
        "Because price can fail to follow through and reverse back against the position",
        "Because breaking a swing level prevents price from moving downward",
        "Because long trades are protected from losses during price declines",
        "Because swing breaks guarantee a profit at expiry",
      ],
      correctIndex: 0,
      explanation:
        "Breaking a swing level does not lock in continuation; price can stall or reverse and produce losses.",
    },
  ],
  faqs: [
    {
      question: "How does market structure differ from a single indicator like a moving average?",
      answer:
        "Market structure looks directly at price swing highs and swing lows on the chart, whereas a moving average computes a mathematical average of past prices over a lookback window.",
    },
    {
      question: "Why check more than one timeframe when looking at market structure?",
      answer:
        "A swing break on a short timeframe may simply be a minor move inside a larger range or opposing trend on a higher timeframe, though no timeframe guarantees profit.",
    },
  ],
  related: [],
};