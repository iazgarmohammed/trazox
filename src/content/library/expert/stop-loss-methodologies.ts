import type { Lesson } from "@/content/types";

export const stopLossMethodologiesExplained: Lesson = {
  slug: "stop-loss-methodologies-explained",
  title: "Stop-Loss Methodologies Explained",
  description:
  "Compare percentage, chart-based, volatility, and trailing stops, with stop-level calculations, P&L examples, and execution risks.",
  intro:
    "A stop-loss methodology is a predefined rule for exiting a trade when price movement or time invalidates the setup, using fixed percentages, chart structure levels, volatility multiples, or trailing thresholds. Defining an exit methodology structures downside management rather than guaranteeing exact fill prices or preventing gap losses. This lesson covers stop-loss methodologies, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "stop-loss-methodologies",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Compare major stop-loss methodologies: fixed-percentage, chart-structure, volatility-based (ATR), trailing, and time-based stops.",
    "Calculate volatility-based and percentage stop levels, planned per-lot risk, and realized P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where stop-loss orders suffer slippage, stop-hunting noise, or overnight gap losses.",
  ],
  sections: [
    {
      heading: "Major stop-loss methodologies compared",
      blocks: [
        {
          type: "paragraph",
          text: "**Stop-loss methodologies** define objective exit triggers before a position is opened so exit decisions are not left to hesitation during live price swings:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Chart-structure stop:** Placed just beyond a swing low, support zone, or range boundary where the technical premise of the trade fails.",
            "**Volatility-based stop (ATR multiple):** Placed at a multiple of Average True Range (ATR) away from entry so normal intrabar price noise is less likely to trigger premature exits.",
            "**Fixed-percentage or rupee stop:** Placed at a constant percentage or rupee distance from entry to standardize unit risk.",
            "**Trailing and time-based stops:** Trailing stops advance behind favourable price swings to protect open gains, while time-based stops exit trades that fail to move within an expected window.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Order types, triggers, and contract rules vary",
          text: "Stop-loss limit (SL) versus stop-loss market (SL-M) order availability, trigger price rules, circuit limits, lot sizes, margin rules, and transaction charges vary across segments and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When trading derivatives—such as futures or options—stop-loss placement is vital because leverage lets a relatively small **premium** or **margin** deposit control exposure to a larger notional contract value. However, a stop order is an order-trigger mechanism, not an insurance policy against sudden price jumps.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or overnight gaps past a stop trigger—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Placing a stop-loss order does not guarantee execution at the stop price, prevent overnight gap losses, or assure trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Stop-level formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "For a long position, a volatility-based stop subtracts a chosen multiple k of Average True Range (ATR) from entry price, and a trailing stop subtracts the trailing offset from the highest price reached since entry. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Volatility-based long stop, trailing long stop, and long futures P&L per unit",
          expression: "Stop_ATR = Entry − (k × ATR);  Stop_trail = High_since_entry − Offset;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Entry", meaning: "Long entry price per unit, in rupees" },
            { symbol: "k, ATR", meaning: "Chosen volatility multiplier and Average True Range per unit, in rupees" },
            { symbol: "High_since_entry", meaning: "Highest price reached after entry, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Volatility stop, trailing stop, and gap slippage on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader enters 1 hypothetical lot of 100 units of Cauvery Power Ltd long futures at ₹320 when ATR = ₹7, using a k = 2.0 ATR stop methodology (2.0 × ₹7 = ₹14 stop distance). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate initial volatility stop level and planned rupee risk per lot",
              detail:
                "Stop_ATR = ₹320 − (2.0 × ₹7) = ₹320 − ₹14 = ₹306. Planned risk per lot = (₹306 − ₹320) × 100 = −₹1,400.",
            },
            {
              label: "Losing futures scenario if price drops through ₹306 and fills with slippage at ₹303",
              detail:
                "Suppose price drops past ₹306 during a fast sell-off and exits at ₹303. Realized long futures P&L = (₹303 − ₹320) × 100 = −₹1,700 per lot (₹17 loss per unit—₹300 worse than the ₹1,400 planned stop).",
            },
            {
              label: "Trailing stop comparison if price first rallies to ₹344 before pulling back",
              detail:
                "If price instead rallies from ₹320 to ₹344 and a ₹14 trailing offset moves the stop up to ₹344 − ₹14 = ₹330, a pullback exiting at ₹330 yields (₹330 − ₹320) × 100 = +₹1,000 per lot.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹325 call for ₹8 and price closes at ₹303",
              detail:
                "Payoff = max(0, ₹303 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, a 2.0 × ATR methodology placed the initial stop at ₹306 (₹1,400 planned risk per lot). Fast slippage to ₹303 widened the futures loss to −₹1,700 per lot, whereas a rally to ₹344 allowed a ₹14 trailing stop to exit at ₹330 for +₹1,000, and buying a ₹325 call at ₹8 lost 100% of its ₹800 premium.",
        },
        {
          type: "table",
          caption: "Comparison of stop-loss methodologies",
          headers: ["Methodology", "How trigger is set", "Primary trade-off"],
          rows: [
            ["Chart-structure", "Beyond a key swing high/low or range boundary", "Can require wide stops if structure points are distant"],
            ["Volatility (ATR)", "Entry ± (k × ATR)", "Adapts to market noise, but wider ATR requires smaller lot size"],
            ["Fixed-percentage", "Fixed % away from entry price", "Simple to compute, but may ignore chart levels or volatility"],
            ["Trailing stop", "Moves dynamically behind favourable price highs/lows", "Protects open gains, but normal pullbacks can exit trends early"],
          ],
        },
      ],
    },
    {
      heading: "Limits of stop-loss methodologies and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Structured stop rules bring clarity to exits, yet mechanical pitfalls still cause unexpected losses.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Stop-limit orders failing to fill in fast drops:** If price gaps past the limit price of a stop-limit order, the order may remain unfilled while losses deepen.",
            "**Placing stops right at obvious round numbers:** Crowded levels often see brief intrabar sweeps before price reverses.",
            "**Widening stops after entry:** Moving a stop farther away once price approaches it breaks position-sizing math and inflates realized drawdowns.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Stop-loss order",
      definition:
        "A conditional order designed to close an open position once price reaches a specified trigger level to limit further loss.",
    },
    {
      term: "Average True Range (ATR)",
      definition:
        "A volatility indicator measuring the average high-to-low price range per bar, including any gap from the prior close.",
    },
    {
      term: "Trailing stop",
      definition:
        "A dynamic exit level that moves in the direction of a favourable price trend by a fixed rupee, percentage, or volatility offset while never moving backward.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming a stop-loss order guarantees an exact fill at the trigger price during overnight gaps or illiquid spikes.",
    "Setting ultra-tight stops inside normal intrabar volatility noise without adjusting position size.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Stop-loss methodologies—structure, ATR volatility, fixed-percentage, trailing, and time-based—define objective exit triggers before trade entry.",
    "Stop orders structure exit discipline but do not guarantee exact execution prices, prevent overnight gap losses, or assure trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How does a volatility-based (ATR) stop-loss methodology adapt to changing market conditions?",
      options: [
        "It scales stop distance with Average True Range so wider stops are used in volatile markets and tighter stops in quieter markets",
        "It guarantees that price will never cross the trigger level",
        "It fixes the stop at exactly ₹1 away from entry in every stock",
        "It eliminates overnight gap risk on futures contracts",
      ],
      correctIndex: 0,
      explanation:
        "Multiplying ATR by a chosen factor k adjusts stop distance to recent price fluctuation size.",
    },
    {
      question:
        "A trader enters a long position at ₹400 when ATR is ₹6 and uses a 2.5 × ATR stop methodology. What is the initial stop trigger price?",
      options: ["₹385", "₹394", "₹415", "₹375"],
      correctIndex: 0,
      explanation:
        "Stop = ₹400 − (2.5 × ₹6) = ₹400 − ₹15 = ₹385.",
    },
    {
      question:
        "A trader holds 1 hypothetical lot of 100 units of long futures entered at ₹350 with a stop at ₹338, and slippage fills the exit at ₹336. What is the realized P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹1,200", "−₹14"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹336 − ₹350 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "What is a key risk of using a stop-limit order during a sudden market gap?",
      options: [
        "If price gaps past the limit price, the order may not execute at all, leaving the position open as losses grow",
        "The exchange automatically doubles the position size",
        "A stop-limit order converts a futures contract into cash with zero loss",
        "Stop-limit orders always fill at the entry price",
      ],
      correctIndex: 0,
      explanation:
        "A stop-limit order only fills at the specified limit price or better; if the market gaps past that limit, the order remains unfilled.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a fixed stop and a trailing stop?",
      answer:
        "A fixed stop remains at its initial trigger price until exited or adjusted manually, whereas a trailing stop automatically shifts in the direction of favourable price movement by a set offset to lock in part of open gains.",
    },
    {
      question: "Can a stop-loss order prevent losses caused by an overnight price gap?",
      answer:
        "No. Stop orders only trigger when trading resumes at or beyond the stop level, so an overnight gap past the stop price will execute at the prevailing post-gap market price.",
    },
  ],
  related: [],
};