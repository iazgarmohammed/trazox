import type { Lesson } from "@/content/types";

export const trendlinesExplained: Lesson = {
  slug: "trendlines-explained",
  title: "Trendlines Explained",
  description:
    "Learn how upward and downward trendlines connect swing points on charts, calculate slope and P&L per unit and lot, and see breakout and leverage risks.",
  intro:
    "A trendline is a straight reference line drawn across consecutive swing lows during an upward swing sequence or consecutive swing highs during a downward swing sequence to visualize slope and recent boundaries. Trendlines organize historical price swings rather than guaranteeing that a line will hold or produce a profit. This lesson covers trendline construction, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "trendlines",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how upward and downward trendlines are drawn across swing lows and swing highs on a chart.",
    "Calculate trendline price changes per period, line distances, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading along or across a trendline loses money.",
  ],
  sections: [
    {
      heading: "How trendlines are drawn on charts",
      blocks: [
        {
          type: "paragraph",
          text: "In chart analysis, a **trendline** connects two or more reference swing points over a lookback period and projects forward as a visual guide:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Upward trendline:** Drawn across successive swing lows where each trough sits higher than the prior trough over the selected window.",
            "**Downward trendline:** Drawn across successive swing highs where each peak sits lower than the prior peak over the selected window.",
            "**Line breaks and retests:** Price can trade near a trendline, break across it, or test the opposite side of the line without following a fixed rule.",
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
          text: "Different traders and timeframes may anchor trendlines to different swing points, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around trendline touches or breaks, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price breaks cleanly past a trendline.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A trendline bounce or break does not guarantee future price direction or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Trendline slope and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Trendline slope per period is the change in price between two anchor points divided by the number of periods between them. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Trendline slope per period and long futures P&L per unit",
          expression: "Slope = (P_2 − P_1) ÷ Δt;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "P_2, P_1", meaning: "Second and first anchor swing prices on the trendline, in rupees" },
            { symbol: "Δt", meaning: "Number of chart periods between anchor point 1 and anchor point 2" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Trendline slope and losing scenarios on hypothetical Cauvery Steels Ltd",
          scenario:
            "Suppose on hypothetical Cauvery Steels Ltd an upward trendline connects a swing low of ₹200 at period 1 to a higher swing low of ₹220 at period 5 (Δt = 4 periods), and a long futures position is entered near the line at ₹224. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate trendline slope per period",
              detail: "Slope = (₹220 − ₹200) ÷ 4 = ₹20 ÷ 4 = +₹5.00 per period.",
            },
            {
              label: "Losing long futures scenario if price breaks below the line to ₹210",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹224 expecting the upward trendline to hold, and price drops to ₹210. Long futures P&L = (₹210 − ₹224) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Upward continuation comparison if price rises from ₹224 to ₹239",
              detail:
                "If price instead advances from ₹224 to ₹239 on a 100-unit long futures position, P&L = (₹239 − ₹224) × 100 = +₹1,500 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹210 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹225 call for ₹7 per unit (₹700 outlay) and price closed at ₹210 at expiry. Payoff = max(0, ₹210 − ₹225) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the trendline rises by +₹5.00 per period from ₹200 to ₹220 over four periods. Entering long at ₹224 and seeing price break down to ₹210 produced a −₹1,400 loss per lot on the 100-unit long futures trade, while buying a ₹225 call for ₹7 lost 100% of its ₹700 premium at ₹210.",
        },
      ],
    },
    {
      heading: "Limits of trendlines and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Trendlines provide clear visual structure on a chart, but several traps can cause losses when traders rely on them mechanically.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a trendline cannot break:** Price can slice below an upward trendline or above a downward trendline when momentum shifts.",
            "**Forcing lines onto noisy swings:** Drawing a line through poorly aligned points or ignoring wicks/closes consistently can create unreliable reference levels.",
            "**Overlooking seller and short-futures exposure:** Shorting into a rising move or writing uncovered options near a trendline can cause heavy losses if price moves sharply against the position.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Trendline",
      definition:
        "A straight reference line drawn across successive swing highs or swing lows on a chart to frame recent directional price swings.",
    },
    {
      term: "Upward trendline",
      definition:
        "A upward-sloping line connecting higher swing lows over a chart period.",
    },
    {
      term: "Downward trendline",
      definition:
        "A downward-sloping line connecting lower swing highs over a chart period.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a trendline as a fixed floor or ceiling that price will always respect.",
    "Ignoring how changing the timeframe or anchor swing points alters the trendline's slope and position.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Trendlines connect swing lows on rising sequences or swing highs on falling sequences to frame chart structure.",
    "Trendlines summarize historical price swings and do not guarantee future price direction, bounces, or profits.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How is an upward trendline typically drawn on a price chart?",
      options: [
        "Across successive higher swing lows over the observed window",
        "Across guaranteed future closing prices set by the exchange",
        "From the company's tax rate to its contract lot size",
        "Horizontally at a fixed dividend yield",
      ],
      correctIndex: 0,
      explanation:
        "An upward trendline connects successive swing lows over a chosen period to frame rising swing structure.",
    },
    {
      question:
        "An upward trendline connects a swing low of ₹180 at bar 2 to a swing low of ₹192 at bar 6. What is the slope per bar?",
      options: ["+₹3.00 per bar", "+₹12.00 per bar", "−₹3.00 per bar", "+₹48.00 per bar"],
      correctIndex: 0,
      explanation:
        "Slope = (₹192 − ₹180) ÷ (6 − 2) = ₹12 ÷ 4 = +₹3.00 per bar.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹270 and price drops to ₹257. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹25,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹257 − ₹270 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "Why can a long trade taken near an upward trendline still lose money?",
      options: [
        "Because price can break below the trendline and keep falling, moving against the long position",
        "Because trendlines legally prevent prices from falling below the line",
        "Because long trades are protected from losses when prices drop",
        "Because trendlines guarantee a profit at expiry",
      ],
      correctIndex: 0,
      explanation:
        "A trendline is a reference line rather than a guaranteed price floor; price can break downward and cause losses.",
    },
  ],
  faqs: [
    {
      question: "How many points are needed to draw a trendline?",
      answer:
        "Two swing points establish a straight line between them, and additional touches along that line can show whether price repeatedly reacts near it, though no number of touches guarantees a future hold.",
    },
    {
      question: "Does breaking a trendline guarantee a full reversal into the opposite trend?",
      answer:
        "No. Breaking a trendline can lead to continuation, sideways consolidation, a retest, or a reversal; none of those outcomes is guaranteed.",
    },
  ],
  related: [],
};