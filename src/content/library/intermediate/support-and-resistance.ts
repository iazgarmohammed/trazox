import type { Lesson } from "@/content/types";

export const supportAndResistanceExplained: Lesson = {
  slug: "support-and-resistance-explained",
  title: "Support and Resistance Explained",
  description:
    "Learn how support and resistance price zones form on charts, calculate level distances and P&L per unit and lot, and see breakout and leverage risks.",
  intro:
    "Support and resistance are price levels or zones where historical price declines or advances have previously paused or turned. Reading support and resistance helps organize chart levels and risk boundaries rather than guaranteeing that a level will hold or produce a profit. This lesson covers support and resistance mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "support-and-resistance",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how support and resistance zones form from historical price swings and why they are often treated as zones rather than single razor-thin numbers.",
    "Calculate level distances, zone widths, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading around support or resistance loses money.",
  ],
  sections: [
    {
      heading: "How support and resistance work on charts",
      blocks: [
        {
          type: "paragraph",
          text: "**Support** and **resistance** describe historical price areas on a chart where buying or selling interest previously slowed or reversed price movement:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Support:** A price level or zone below current price where prior downward moves stalled or bounced.",
            "**Resistance:** A price level or zone above current price where prior upward moves stalled or pulled back.",
            "**Zones and role shifts:** Because prices often test areas across candle wicks and bodies rather than exact single ticks, traders frequently view them as zones; a broken support or resistance area sometimes becomes a reference level on the opposite side, though never by guarantee.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart levels and contract rules vary",
          text: "Support and resistance placement varies across timeframes and traders, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around support or resistance levels, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price breaks cleanly past a level.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A support or resistance level does not guarantee a bounce, rejection, breakout, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Level distances and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Measuring the rupee distance between current price and a support or resistance reference level shows how far price must move to reach that boundary. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Distance to level and long futures P&L per unit",
          expression: "Distance = |Reference − Price|;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Reference", meaning: "Support or resistance reference level, in rupees" },
            { symbol: "Price", meaning: "Current or entry price per unit, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Support and resistance distances and losing scenarios on hypothetical Cauvery Alloys Ltd",
          scenario:
            "Suppose hypothetical Cauvery Alloys Ltd has a support level at ₹300, a resistance level at ₹340, and a long futures entry near support at ₹304. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate span between support and resistance and distance from ₹304 to ₹340",
              detail:
                "Support-to-resistance span = ₹340 − ₹300 = ₹40 per unit. Distance from ₹304 entry to ₹340 resistance = ₹340 − ₹304 = ₹36 per unit.",
            },
            {
              label: "Losing long futures scenario if support breaks down to ₹290",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹304 expecting support at ₹300 to hold, and price breaks lower to ₹290. Long futures P&L = (₹290 − ₹304) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Rebound comparison if price rises from ₹304 to ₹328",
              detail:
                "If price instead rebounds from ₹304 to ₹328 on a 100-unit long futures position, P&L = (₹328 − ₹304) × 100 = +₹2,400 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹290 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹310 call for ₹7 per unit (₹700 outlay) and price closed at ₹290 at expiry. Payoff = max(0, ₹290 − ₹310) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical setup, ₹300 support and ₹340 resistance sit ₹40 apart. Going long at ₹304 and seeing price break below support to ₹290 produced a −₹1,400 loss per lot on the 100-unit long futures trade, while buying a ₹310 call for ₹7 lost 100% of its ₹700 premium at ₹290.",
        },
      ],
    },
    {
      heading: "Limits of support and resistance and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Support and resistance levels are practical visual landmarks, yet treating them as unbreakable barriers creates frequent mistakes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming support or resistance cannot break:** Price can move cleanly through a level on strong volume or news and keep going.",
            "**Placing stops right at an obvious tick without room for noise:** Brief wicks across a level can trigger exits before or without a sustained move.",
            "**Overlooking seller and short-futures exposure:** Shorting into resistance or writing uncovered options near a boundary can cause steep losses if price breaks past the level.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Support",
      definition:
        "A price level or zone where prior downward price moves have paused or rebounded.",
    },
    {
      term: "Resistance",
      definition:
        "A price level or zone where prior upward price moves have paused or pulled back.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit of an option contract paid by the buyer and received by the seller.",
    },
  ],
  commonMistakes: [
    "Treating support and resistance lines as guaranteed floors or ceilings that price cannot cross.",
    "Ignoring timeframe context when reading how significant a support or resistance area is.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Support marks price areas where declines previously paused or bounced; resistance marks price areas where advances previously paused or pulled back.",
    "Support and resistance summarize past price reactions and do not guarantee future bounces, breakouts, or profits.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is a resistance level or zone on a price chart?",
      options: [
        "A price area where prior upward price moves have paused or pulled back",
        "A guaranteed price floor set by law",
        "A fixed annual dividend paid by the exchange",
        "A zero-loss trading rule",
      ],
      correctIndex: 0,
      explanation:
        "Resistance refers to a price area where previous upward moves slowed down or reversed downward.",
    },
    {
      question:
        "A stock has support at ₹260 and resistance at ₹295. What is the rupee span between support and resistance per unit?",
      options: ["₹35", "₹555", "₹260", "₹295"],
      correctIndex: 0,
      explanation:
        "Span between resistance and support is ₹295 − ₹260 = ₹35 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures near support at ₹265 and price drops to ₹252. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹25,200"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹252 − ₹265 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "Why can a trade entered near a support level still lose money?",
      options: [
        "Because price can break below support and keep falling, moving against the long position",
        "Because support levels prevent prices from falling below the line",
        "Because long trades are protected from losses when prices drop",
        "Because support levels guarantee a profit at expiry",
      ],
      correctIndex: 0,
      explanation:
        "Support is not an unbreakable floor; if selling pressure overwhelms buying interest, price can break lower and cause losses.",
    },
  ],
  faqs: [
    {
      question: "Why do traders often talk about support and resistance zones instead of exact prices?",
      answer:
        "Because price swings, candle wicks, and order flow often cluster around an area rather than turning at the exact same rupee figure every time.",
    },
    {
      question: "Does price reaching a support level guarantee a bounce?",
      answer:
        "No. Price may bounce, stall sideways, or break downward through support; none of those outcomes is guaranteed.",
    },
  ],
  related: [],
};