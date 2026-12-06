import type { Lesson } from "@/content/types";

export const fibonacciRetracementExplained: Lesson = {
  slug: "fibonacci-retracement-explained",
  title: "Fibonacci Retracement Explained",
  description:
    "Learn how Fibonacci retracement ratios map price pullbacks between a swing high and swing low, calculate levels and P&L per unit and lot, and see risks.",
  intro:
    "Fibonacci retracement plots horizontal price levels between a chosen swing high and swing low using common ratios such as 23.6%, 38.2%, 50.0%, 61.8%, and 78.6% to organize potential pullback zones on a chart. Retracement levels are reference lines derived from past price swings rather than guaranteed price floors, ceilings, or profit triggers. This lesson covers Fibonacci retracement calculations, worked examples, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "fibonacci-retracement",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how Fibonacci retracement levels are anchored between a swing high and a swing low on a chart.",
    "Calculate retracement levels, swing spans, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading around a Fibonacci retracement level loses money.",
  ],
  sections: [
    {
      heading: "How Fibonacci retracement levels work",
      blocks: [
        {
          type: "paragraph",
          text: "**Fibonacci retracement** is a charting tool that divides a vertical price move—measured from a **swing low** to a **swing high** (or from a swing high to a swing low)—by percentage ratios to mark candidate pullback levels.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Common ratios:** Charting tools typically plot 23.6%, 38.2%, 50.0% (a midpoint reference), 61.8%, and 78.6% across the measured swing.",
            "**Pullback framing:** During an upward swing, traders often watch lower retracement levels to see where a pullback pauses; during a downward swing, they watch upper retracement levels to see where a bounce stalls.",
            "**No automatic bounce or cap:** Price can slice straight through any retracement ratio without pausing or reversing.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Swing selection and contract rules vary",
          text: "Different timeframes and traders may anchor Fibonacci levels to different swing highs and lows, and lot sizes, margin rules, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around Fibonacci retracement levels, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price pushes past a retracement level.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A price touch near a Fibonacci retracement level does not guarantee a reversal, continuation, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Retracement formula and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "For an upward move from a swing low to a swing high, a retracement level at ratio r (expressed as a decimal, such as 0.382 or 0.618) sits at Swing High minus r times (Swing High minus Swing Low). Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Upward-swing retracement level and long futures P&L per unit",
          expression: "Level_r = High − r × (High − Low);  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Level_r", meaning: "Retracement price level corresponding to ratio r, in rupees" },
            { symbol: "High", meaning: "Reference swing high price, in rupees" },
            { symbol: "Low", meaning: "Reference swing low price, in rupees" },
            { symbol: "r", meaning: "Retracement ratio as a decimal (for example, 0.382 or 0.618)" },
          ],
        },
        {
          type: "example",
          title: "Fibonacci retracement levels and losing scenarios on hypothetical Cauvery Textiles Ltd",
          scenario:
            "Suppose hypothetical Cauvery Textiles Ltd moves from a swing low of ₹300 to a swing high of ₹400 (a ₹100 swing). Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate 38.2% and 61.8% retracement levels on the ₹300 to ₹400 swing",
              detail:
                "38.2% level = ₹400 − (0.382 × ₹100) = ₹400 − ₹38.20 = ₹361.80. 61.8% level = ₹400 − (0.618 × ₹100) = ₹400 − ₹61.80 = ₹338.20.",
            },
            {
              label: "Losing long futures scenario if price breaks below ₹361.80 to ₹348",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹361.80 expecting a 38.2% pullback bounce, and price falls to ₹348. Long futures P&L = (₹348 − ₹361.80) × 100 = −₹1,380.00 per lot (₹13.80 loss per unit).",
            },
            {
              label: "Bounce comparison if price rebounds from ₹361.80 to ₹376",
              detail:
                "If price instead rebounds from ₹361.80 to ₹376 on a 100-unit long futures entry, P&L = (₹376 − ₹361.80) × 100 = +₹1,420.00 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹348 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹360 call for ₹7 per unit (₹700 outlay) and price closed at ₹348 at expiry. Payoff = max(0, ₹348 − ₹360) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "On this hypothetical ₹300 to ₹400 swing, the 38.2% retracement sits at ₹361.80 and the 61.8% retracement sits at ₹338.20. Entering long at ₹361.80 and seeing price fall to ₹348 produced a −₹1,380.00 loss per lot on the 100-unit futures trade, while buying a ₹360 call for ₹7 lost 100% of its ₹700 premium at ₹348.",
        },
      ],
    },
    {
      heading: "Limits of Fibonacci retracement and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Fibonacci retracements provide neat arithmetic levels on a chart, but several traps can catch traders off guard.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Treating retracement lines as guaranteed support or resistance:** Markets do not obey ratios by law; price can pass right through every level.",
            "**Arbitrary swing points:** Shifting which swing high or swing low is selected changes every retracement price on the chart.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options against a strong trend reversal can cause heavy losses if price moves sharply against the position.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Fibonacci retracement",
      definition:
        "Horizontal chart levels calculated between a swing high and swing low using percentage ratios such as 23.6%, 38.2%, 50.0%, 61.8%, and 78.6%.",
    },
    {
      term: "Swing high",
      definition:
        "A peak price point on a chart where an upward move pauses and turns downward over subsequent periods.",
    },
    {
      term: "Swing low",
      definition:
        "A trough price point on a chart where a downward move pauses and turns upward over subsequent periods.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating Fibonacci retracement levels as guaranteed turning points or price floors.",
    "Forgetting that different swing highs and lows produce different retracement levels on the same chart.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price changes or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Fibonacci retracement plots percentage pullback levels between a swing high and a swing low on a chart.",
    "Retracement ratios summarize price geometry rather than guaranteeing reversals, continuations, or trading profits.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What do Fibonacci retracement levels measure on a price chart?",
      options: [
        "Percentage pullback levels calculated between a chosen swing high and swing low",
        "Guaranteed future interest rates set by the central bank",
        "A company's statutory tax liability",
        "Fixed daily brokerage fees",
      ],
      correctIndex: 0,
      explanation:
        "Fibonacci retracement divides a price move between a swing high and swing low into percentage ratios to mark candidate pullback levels.",
    },
    {
      question:
        "An upward swing runs from a low of ₹200 to a high of ₹300 (a ₹100 swing). What is the 61.8% retracement level measured down from the ₹300 high?",
      options: ["₹238.20", "₹261.80", "₹250.00", "₹138.20"],
      correctIndex: 0,
      explanation:
        "₹300 − (0.618 × ₹100) = ₹300 − ₹61.80 = ₹238.20.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹361.80 and price drops to ₹351.80. What is the P&L per lot before charges?",
      options: ["+₹1,000", "−₹1,000", "−₹10", "+₹35,180"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹351.80 − ₹361.80 = −₹10. Multiplied by 100 units, that is −₹1,000 per lot.",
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
        "Why can a trade entered at a Fibonacci retracement level still lose money?",
      options: [
        "Because price can continue past the retracement level without reversing, moving against the position",
        "Because Fibonacci ratios prevent prices from falling below the swing low",
        "Because long trades earn money whenever price drops",
        "Because retracement levels guarantee a profit at expiry",
      ],
      correctIndex: 0,
      explanation:
        "Retracement levels are reference lines rather than guaranteed floors or ceilings, so price can keep moving past them and cause losses.",
    },
  ],
  faqs: [
    {
      question: "Why do traders watch levels like 38.2%, 50.0%, and 61.8% during a pullback?",
      answer:
        "Traders use those ratios as structured reference points to see where price reacts during a retracement, while recognizing that price can still move past any level.",
    },
    {
      question: "Does a Fibonacci retracement level guarantee that price will bounce?",
      answer:
        "No. Price may pause, bounce, or break right through a retracement level; none of those outcomes is guaranteed.",
    },
  ],
  related: [],
};