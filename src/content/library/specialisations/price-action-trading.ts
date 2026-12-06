import type { Lesson } from "@/content/types";

export const priceActionTradingIntroduction: Lesson = {
  slug: "price-action-trading-introduction",
  title: "Price Action Trading Introduction",
  description:
  "Read candlesticks, swing highs and lows, support, resistance and breakouts, with practical P&L and risk examples.",
  intro:
    "Price action trading analyzes raw price movement—through candlestick anatomy, swing highs and lows, support and resistance zones, and breakout or rejection behaviour—without relying on lagging derivative indicators. Reading naked price structure helps define clear entry and invalidation levels rather than guaranteeing trend continuations or bounce holds. This lesson covers price action trading fundamentals, worked calculations, leverage risks, and losing scenarios.",
  level: "specialisations",
  module: "price-action-trading",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Interpret the four core components of a candlestick (open, high, low, close) and what body-to-wick proportions show about buying and selling pressure.",
    "Identify swing highs, swing lows, support and resistance zones, and trend structure (uptrend, downtrend, range).",
    "Calculate candlestick range, body-to-range ratio, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
  ],
  sections: [
    {
      heading: "Core building blocks of price action trading",
      blocks: [
        {
          type: "paragraph",
          text: "**Price action trading** focuses directly on how buyers and sellers move price across time rather than smoothing data through oscillators or moving averages:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Candlestick anatomy:** Each candle displays the Open, High, Low, and Close (OHLC); large bodies show strong directional commitment, while long upper or lower wicks show rejection from price extremes.",
            "**Market trend structure:** An uptrend forms higher highs (HH) and higher lows (HL), a downtrend forms lower highs (LH) and lower lows (LL), and a sideways range oscillates between horizontal boundaries.",
            "**Support and resistance zones:** Price areas—not exact single-paisa lines—where prior buying demand repeatedly slowed declines (support) or selling supply repeatedly capped rallies (resistance).",
            "**Breakouts, retests, and rejections:** Price action traders watch whether price closes decisively beyond a boundary (breakout), pulls back to hold that broken level (retest), or fails back inside the range (false breakout).",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart intervals, session closes, and contract rules vary",
          text: "Intraday candle boundaries, exchange official closing price calculations, lot sizes, initial and exposure margin rules, expiry schedules, and transaction charges vary across segments and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When executing price action setups using derivatives—such as futures or options—leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Candlestick patterns and support zones can fail abruptly during news or low-liquidity swings.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—such as a support zone breaking cleanly without bouncing—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Seeing a rejection wick, breakout candle, or support zone does not guarantee a price bounce, trend continuation, or profitable trade. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Candlestick anatomy formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "A candle's total range equals High minus Low, its real body equals |Close − Open|, and its body-to-range percentage divides real body by total range times 100. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Candlestick range, body ratio, and long futures P&L per unit",
          expression: "Range = High − Low;  Body % = (|Close − Open| ÷ Range) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "High, Low", meaning: "Highest and lowest prices reached during the candle period, in rupees" },
            { symbol: "Open, Close", meaning: "Opening and closing prices of the candle period, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Support rejection candle and failed bounce on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd pulls back to a prior support zone around ₹300–₹305 and prints a daily candle with Open = ₹306, Low = ₹298, High = ₹318, and Close = ₹316. A trader enters 1 hypothetical lot of 100 units of long futures at ₹316 on the next open, placing an invalidation stop below the candle low at ₹297. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate candle total range, real body, and body-to-range percentage",
              detail:
                "Range = ₹318 − ₹298 = ₹20 per unit. Real body = |₹316 − ₹306| = ₹10 per unit. Body % = (₹10 ÷ ₹20) × 100 = 50.0%, with an ₹8 lower wick (₹306 − ₹298) showing initial rejection below ₹300.",
            },
            {
              label: "Losing long futures scenario if support gives way and price drops to ₹297",
              detail:
                "Suppose follow-through buying fails and price breaks below the ₹298 low to exit at ₹297. Long futures P&L = (₹297 − ₹316) × 100 = −₹1,900 per lot (₹19 loss per unit).",
            },
            {
              label: "Favourable follow-through comparison if price instead rallies from ₹316 to ₹340",
              detail:
                "If bullish price action instead continues upward from ₹316 to ₹340, long futures P&L = (₹340 − ₹316) × 100 = +₹2,400 per lot.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹320 call for ₹8 and price closes at ₹297",
              detail:
                "Payoff = max(0, ₹297 − ₹320) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the ₹20-range candle with a 50.0% bullish body and ₹8 lower wick framed a clear invalidation level below ₹298. When price broke down to ₹297 instead of rallying, the 100-unit long futures trade lost −₹1,900 and an alternative ₹320 call at ₹8 lost 100% of its ₹800 upfront premium.",
        },
        {
          type: "table",
          caption: "Reading basic price action signals and their failure modes",
          headers: ["Price action feature", "What it reflects", "Common failure mode"],
          rows: [
            ["Long lower wick at support", "Sellers pushed price down intrabar, but buyers bid it back up before the close", "Subsequent candle breaks below the wick low and resumes selling"],
            ["Wide-body breakout candle", "Strong directional imbalance closing near the high/low of the bar", "False breakout that reverses sharply back inside the prior range"],
            ["Higher highs & higher lows", "Buyers stepping in at progressively higher pullback levels", "A lower low forms, invalidating the uptrend sequence"],
          ],
        },
      ],
    },
    {
      heading: "Limits of price action trading and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Price action trading keeps charts clean and focused on price, yet subjective pattern reading creates common traps:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Trading single candles without context:** A bullish pin bar or engulfing candle in the middle of a choppy range carries far less clarity than one at a major multi-week support zone.",
            "**Entering before candle close:** Intraday candles frequently form dramatic wicks mid-bar only to close near their lows before the period ends.",
            "**Treating support and resistance as exact single prices:** Institutional orders cluster across zones rather than one exact rupee tick, so minor overshoots are common.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Price action trading",
      definition:
        "A trading approach that bases entry, exit, and risk decisions on raw price movements, candlestick structure, swing points, and support/resistance zones rather than lagging indicators.",
    },
    {
      term: "Candlestick wick (shadow)",
      definition:
        "The thin vertical line above or below a candlestick's real body showing the highest and lowest prices traded during that interval.",
    },
    {
      term: "Support and resistance zones",
      definition:
        "Price regions where historical buying pressure has tended to halt declines (support) or selling pressure has tended to halt advances (resistance).",
    },
    {
      term: "False breakout",
      definition:
        "A move in which price briefly trades beyond a support, resistance, or range boundary before failing back inside the prior range.",
    },
  ],
  commonMistakes: [
    "Acting on an unclosed candle mid-session before confirming how buyers and sellers actually settle the period.",
    "Ignoring broader trend structure and volume context when trading isolated candlestick shapes.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Price action trading reads raw OHLC candlestick structure, swing sequences, and support/resistance zones to define entries and invalidation levels.",
    "Waiting for candle closes and evaluating higher-timeframe structure improves clarity, yet no price pattern guarantees a bounce or breakout.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does a long lower wick on a candlestick primarily indicate about that trading period?",
      options: [
        "Price traded substantially lower during the interval before buyers pushed the close back up toward the upper portion of the range",
        "Price never moved below the opening price during the interval",
        "The stock is guaranteed to rally on the next session",
        "Exchange margin requirements were reduced during that bar",
      ],
      correctIndex: 0,
      explanation:
        "A long lower wick shows intrabar downward pressure followed by buying rejection off the session low.",
    },
    {
      question:
        "A daily candle has Open = ₹400, High = ₹425, Low = ₹395, and Close = ₹418. What is the candle's total range and real body?",
      options: [
        "Total range = ₹30, real body = ₹18",
        "Total range = ₹18, real body = ₹30",
        "Total range = ₹25, real body = ₹5",
        "Total range = ₹30, real body = ₹25",
      ],
      correctIndex: 0,
      explanation:
        "Total range = High − Low = ₹425 − ₹395 = ₹30. Real body = |Close − Open| = |₹418 − ₹400| = ₹18.",
    },
    {
      question:
        "A trader enters 1 hypothetical lot of 100 units of long futures at ₹340 on a breakout candle and exits at ₹326 when the breakout fails. What is the P&L per lot before charges?",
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
        "Why do price action traders usually wait for a candle to close before confirming a breakout or rejection pattern?",
      options: [
        "Because mid-bar price swings can reverse before the period ends, turning an apparent breakout into a long rejection wick",
        "Because exchanges prohibit placing orders before the final minute of a candle",
        "Because waiting for a candle close eliminates bid-ask spreads",
        "Because closed candles always move in the same direction on the next bar",
      ],
      correctIndex: 0,
      explanation:
        "Until the candle closes, its final body and wick structure is incomplete and can reverse completely.",
    },
  ],
  faqs: [
    {
      question: "Does price action trading prohibit using volume or moving averages completely?",
      answer:
        "No. While pure price action focuses primarily on candlesticks, swing structure, and support/resistance zones, many traders check volume alongside price to see whether breakouts or rejections attract participation.",
    },
    {
      question: "Why do support and resistance work better as zones than exact single-rupee lines?",
      answer:
        "Buy and sell orders from different market participants sit across a cluster of nearby prices, so price often stalls slightly ahead of or slightly beyond a prior swing level.",
    },
  ],
  related: [],
};