import type { Lesson } from "@/content/types";

export const priceActionExplained: Lesson = {
  slug: "price-action-explained",
  title: "Price Action Explained",
  description:
    "Learn how price action reads raw price movement, swings, and key levels without lagging indicators, calculate P&L per unit and lot, and see risks.",
  intro:
    "Price action is the direct observation of how an asset's price moves over time—across candles, swing highs, swing lows, and support or resistance zones—without relying heavily on derived indicators. Reading raw price movement helps organize chart context and risk levels rather than guaranteeing future price direction or profit. This lesson covers price action mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "price-action",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define price action and explain how it reads candlesticks, swing points, and support or resistance levels directly from price charts.",
    "Calculate price moves, risk-to-reward distances, and profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a trade based on price action loses money.",
  ],
  sections: [
    {
      heading: "What price action focuses on",
      blocks: [
        {
          type: "paragraph",
          text: "**Price action** refers to studying raw price movement on a chart—open, high, low, and close across consecutive bars—to observe how buyers and sellers have moved price over time.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Candlestick structure:** Real bodies and wicks show net session progress and intrabar price rejections.",
            "**Swing points and market structure:** Sequences of higher highs, higher lows, lower highs, and lower lows frame directional swings versus sideways ranges.",
            "**Support and resistance zones:** Prior turning areas and breakout or breakdown thresholds serve as concrete reference levels for planning exits and stops.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart interpretation and contract rules vary",
          text: "Different traders may mark swing levels and zones differently across timeframes, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—using price action, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price moves abruptly against a chart level.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Reading price action does not guarantee future price direction, level holds, or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Price action distances and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Price-action traders often measure the rupee distance between an entry price and a reference invalidation level before entering. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Reference risk distance and long futures P&L per unit",
          expression: "Risk distance = |Entry − Stop_ref|;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Entry", meaning: "Planned or actual entry price per unit, in rupees" },
            { symbol: "Stop_ref", meaning: "Reference price level where the setup is invalidated, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Price-action levels and losing scenarios on hypothetical Cauvery Steels Ltd",
          scenario:
            "Suppose hypothetical Cauvery Steels Ltd bounces from a support zone around ₹340 to ₹352, with a reference invalidation level below support at ₹338. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate reference risk distance from ₹352 entry to ₹338 level",
              detail: "Risk distance = |₹352 − ₹338| = ₹14 per unit (₹1,400 across 100 units).",
            },
            {
              label: "Losing long futures scenario if price drops through support to ₹338",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹352, and price reverses down to ₹338. Long futures P&L = (₹338 − ₹352) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹352 to ₹370",
              detail:
                "If price instead advances from ₹352 to ₹370 on a 100-unit long futures position, P&L = (₹370 − ₹352) × 100 = +₹1,800 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹338 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹355 call for ₹8 per unit (₹800 outlay) and price closed at ₹338 at expiry. Payoff = max(0, ₹338 − ₹355) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, entering at ₹352 against a ₹338 invalidation level framed a ₹14 per-unit risk distance. When price dropped to ₹338, the 100-unit long futures position lost −₹1,400 per lot, while buying a ₹355 call for ₹8 lost 100% of its ₹800 premium.",
        },
      ],
    },
    {
      heading: "Limits of price action and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Price action avoids indicator lag by looking straight at price, yet subjective chart reading carries its own pitfalls.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Subjective level placement:** Different traders may draw support, resistance, or trendlines at slightly different prices on the same chart.",
            "**Overnight gaps and fast spikes:** News or order imbalances can push price straight past a reference level without giving an exit at the planned price.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options around price-action levels exposes leveraged accounts to sharp losses if price surges.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Price action",
      definition:
        "The direct analysis of raw price movement over time—such as candles, swing highs, swing lows, and support or resistance levels—without relying primarily on derived indicators.",
    },
    {
      term: "Support",
      definition:
        "A price area where prior downward moves have paused or rebounded.",
    },
    {
      term: "Resistance",
      definition:
        "A price area where prior upward moves have paused or pulled back.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming raw price action removes uncertainty or guarantees that support and resistance levels will hold.",
    "Ignoring slippage or gap risk when prices move rapidly past a planned exit level.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Price action studies raw price movement—candlesticks, swing structure, and support or resistance zones—directly on a chart.",
    "Price action organizes market structure and reference levels rather than guaranteeing future price direction or profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does price action analysis primarily focus on?",
      options: [
        "Raw price movement on charts—such as candlesticks, swing points, and support or resistance levels",
        "Guaranteed future dividend payouts set by the exchange",
        "A company's audited tax balance sheet only",
        "Fixed savings account interest rates",
      ],
      correctIndex: 0,
      explanation:
        "Price action studies direct price behavior across bars, swings, and key chart levels without relying primarily on lagging indicators.",
    },
    {
      question:
        "A trader plans a long entry at ₹415 with a reference invalidation level at ₹399. What is the reference risk distance per unit?",
      options: ["₹16", "₹814", "₹415", "₹399"],
      correctIndex: 0,
      explanation:
        "Reference risk distance is |₹415 − ₹399| = ₹16 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹300 and price drops to ₹287. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹28,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹287 − ₹300 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹7 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹7", "−₹700", "−₹70"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹7 × 100 = −₹700 per lot.",
    },
    {
      question:
        "Why can a trade based on price action still lose money?",
      options: [
        "Because past price swings and levels do not guarantee future price movement, and price can break through levels against the position",
        "Because price action prevents prices from falling below support",
        "Because long trades are protected from losses when prices drop",
        "Because clean charts eliminate market risk",
      ],
      correctIndex: 0,
      explanation:
        "Price action organizes historical price data rather than guaranteeing future outcomes, so adverse moves can produce losses.",
    },
  ],
  faqs: [
    {
      question: "Does price action mean you can never look at volume or moving averages?",
      answer:
        "No. Many traders combine raw price action with volume or a simple reference indicator, though pure price action emphasizes reading candles, swings, and levels first.",
    },
    {
      question: "Why can two price-action traders see different setups on the same chart?",
      answer:
        "Because selecting which swing highs, swing lows, or support and resistance zones matter most involves judgment and depends on the chosen timeframe.",
    },
  ],
  related: [],
};