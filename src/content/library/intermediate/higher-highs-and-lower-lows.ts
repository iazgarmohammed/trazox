import type { Lesson } from "@/content/types";

export const higherHighsAndLowerLowsExplained: Lesson = {
  slug: "higher-highs-and-lower-lows-explained",
  title: "Higher Highs and Lower Lows Explained",
  description:
    "Learn how higher highs and lower lows track swing structure in uptrends and downtrends, calculate swing moves and P&L per unit and lot, and see risks.",
  intro:
    "Traders track higher highs and lower lows to describe how price swings progress over time—such as higher highs paired with higher lows during an upward swing sequence, or lower highs paired with lower lows during a downward swing sequence. Swing structure summarizes past price action rather than guaranteeing future direction or profit. This lesson covers swing structure, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "higher-highs-and-lower-lows",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define higher highs, higher lows, lower highs, and lower lows and explain how they describe swing sequences on a chart.",
    "Calculate swing increments, pullback spans, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading along a higher-high or lower-low sequence loses money.",
  ],
  sections: [
    {
      heading: "How higher highs and lower lows frame swings",
      blocks: [
        {
          type: "paragraph",
          text: "Markets move in waves of advances and pullbacks rather than straight lines. Analysts describe those waves using **swing highs** (local peaks) and **swing lows** (local troughs) over a chosen lookback window:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Higher high (HH) and higher low (HL):** A new peak exceeds the prior peak while a subsequent pullback trough stays above the prior trough, a sequence often associated with upward trend structure.",
            "**Lower high (LH) and lower low (LL):** A new trough falls below the prior trough while a rebound peak stays below the prior peak, a sequence often associated with downward trend structure.",
            "**Structure shifts:** A sequence of HH/HL or LH/LL can stall, turn choppy, or reverse when price breaks prior swing boundaries.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Swing definitions and contract rules vary",
          text: "What counts as a swing high or swing low depends on timeframe and lookback window, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around swing highs and lows, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when a swing sequence reverses abruptly.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A sequence of higher highs or lower lows does not guarantee that the next swing will continue or produce a profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Swing calculations and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Measuring the point difference between consecutive swing highs or swing lows quantifies how far a structure advances or retreats. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Swing-to-swing change and long futures P&L per unit",
          expression: "Swing Δ = Level_new − Level_prev;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Level_new", meaning: "Latest swing high or swing low price, in rupees" },
            { symbol: "Level_prev", meaning: "Preceding comparable swing high or swing low price, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Swing progression and losing scenarios on hypothetical Cauvery Steels Ltd",
          scenario:
            "Suppose hypothetical Cauvery Steels Ltd forms a swing low at ₹200, rises to a swing high at ₹230, pulls back to a higher low at ₹212, and advances to a higher high at ₹245. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate higher-low and higher-high increments",
              detail:
                "Higher low change = ₹212 − ₹200 = +₹12 per unit. Higher high change = ₹245 − ₹230 = +₹15 per unit.",
            },
            {
              label: "Losing long futures scenario if price breaks below the ₹212 higher low to ₹198",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹212 expecting the higher-low structure to hold, and price drops to ₹198. Long futures P&L = (₹198 − ₹212) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹212 to ₹245",
              detail:
                "If price instead advances from ₹212 to ₹245 on a 100-unit long futures position, P&L = (₹245 − ₹212) × 100 = +₹3,300 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹198 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹215 call for ₹8 per unit (₹800 outlay) and price closed at ₹198 at expiry. Payoff = max(0, ₹198 − ₹215) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical sequence, the pullback low rose by +₹12 (to ₹212) and the peak rose by +₹15 (to ₹245). Even so, a reversal below ₹212 to ₹198 produced a −₹1,400 loss per lot on the 100-unit long futures trade, while buying a ₹215 call for ₹8 lost 100% of its ₹800 premium at ₹198.",
        },
      ],
    },
    {
      heading: "Limits of swing structure and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Tracking higher highs and lower lows is a straightforward way to read trend structure, but several traps arise in practice.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a trend continues indefinitely:** Even an established HH/HL or LH/LL sequence can end sharply on a catalyst or shift in flow.",
            "**Late entries after extended swings:** Entering after a long run of higher highs can expose a trade to a deep pullback before another swing forms.",
            "**Ignoring seller and short-futures exposure:** Shorting into a rising swing or writing uncovered options without a hedge can produce heavy losses if price surges.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Higher high",
      definition:
        "A swing peak that forms at a higher price level than the preceding swing peak.",
    },
    {
      term: "Lower low",
      definition:
        "A swing trough that forms at a lower price level than the preceding swing trough.",
    },
    {
      term: "Swing high",
      definition:
        "A local price peak on a chart where an upward move pauses and pulls back over subsequent periods.",
    },
    {
      term: "Swing low",
      definition:
        "A local price trough on a chart where a downward move pauses and rebounds over subsequent periods.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a sequence of higher highs and higher lows (or lower highs and lower lows) as a guarantee that the next swing will continue.",
    "Ignoring how timeframe choice changes which peaks and troughs count as swing highs and lows.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Higher highs with higher lows frame upward swing progression, while lower highs with lower lows frame downward swing progression.",
    "Swing structure summarizes past price waves and does not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does a sequence of higher highs and higher lows generally describe on a price chart?",
      options: [
        "Consecutive swing peaks and pullback troughs forming at progressively higher price levels over the lookback window",
        "A positive return on every long trade taken during the period",
        "A fixed dividend paid by the underlying company",
        "Zero price volatility across all sessions",
      ],
      correctIndex: 0,
      explanation:
        "Higher highs and higher lows describe successive peaks and troughs occurring at higher levels over the observed chart window.",
    },
    {
      question:
        "A prior swing low is ₹180 and the next higher low is ₹194. What is the swing-low increase per unit?",
      options: ["+₹14", "−₹14", "+₹374", "+₹180"],
      correctIndex: 0,
      explanation:
        "Swing-low increase is ₹194 − ₹180 = +₹14 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹250 and price drops to ₹237. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹23,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹237 − ₹250 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹10 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹10", "−₹1,000", "−₹100"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹10 × 100 = −₹1,000 per lot.",
    },
    {
      question:
        "Why can a long trade entered during a sequence of higher highs and higher lows still lose money?",
      options: [
        "Because the swing sequence can stall or reverse downward, moving against the long position",
        "Because higher highs prevent prices from falling afterward",
        "Because higher highs protect long trades from losses during price declines",
        "Because swing highs guarantee profit at expiry",
      ],
      correctIndex: 0,
      explanation:
        "Past higher highs and higher lows do not prevent a reversal or pullback that causes losses on a long trade.",
    },
  ],
  faqs: [
    {
      question: "How is a lower high / lower low sequence different from a higher high / higher low sequence?",
      answer:
        "A lower high / lower low sequence has successive troughs falling below prior troughs and rebound peaks staying below prior peaks, whereas a higher high / higher low sequence has successive peaks and troughs rising above prior ones.",
    },
    {
      question: "Does a break below the most recent higher low guarantee a full trend reversal?",
      answer:
        "It signals a shift from the prior higher-low sequence on that chart view, though price can still stabilize, chop sideways, or move in either direction afterward.",
    },
  ],
  related: [],
};