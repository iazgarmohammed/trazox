import type { Lesson } from "@/content/types";

export const fearAndGreedExplained: Lesson = {
  slug: "fear-and-greed-explained",
  title: "Fear and Greed Explained",
  description:
    "Learn how fear and greed affect market sentiment and individual decisions, calculate emotional trade P&L per unit and lot, and see leverage risks.",
  intro:
    "Fear and greed describe two primary emotional forces that influence both broad market sentiment—such as panic selling during sharp declines or euphoric buying during rapid rallies—and individual order execution. Recognizing emotional swings helps frame objective risk boundaries rather than guaranteeing contrarian reversals or trading profit. This lesson covers fear and greed dynamics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "fear-and-greed",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how fear and greed show up in both broad market swings and individual trade execution.",
    "Calculate chasing slippage, drawdown impact, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where acting on fear or greed—or fading sentiment extremes too early—loses money.",
  ],
  sections: [
    {
      heading: "How fear and greed shape market behaviour",
      blocks: [
        {
          type: "paragraph",
          text: "**Fear** and **greed** drive recurring behavioural patterns in financial markets, affecting both collective price swings and individual position management:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Greed-driven chasing and over-sizing:** Rapid rallies can tempt traders to enter late after extended moves, increase lot sizes beyond plan, or hold past profit targets without risk boundaries.",
            "**Fear-driven panic and hesitation:** Sharp sell-offs can trigger rushed exits at poor prices, or freeze a trader from closing a losing position when a predefined invalidation level is hit.",
            "**Market-wide sentiment swings:** Elevated volatility, wide price gaps, and heavy volume often accompany emotional extremes, yet extreme sentiment can persist longer than contrarian traders expect.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Sentiment gauges and contract rules vary",
          text: "Sentiment indices, volatility measures, circuit filters, lot sizes, margin requirements, expiry schedules, and transaction charges vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When trading derivatives—such as futures or options—during emotional market swings, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses during sudden panic drops or short-covering spikes.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Sentiment extremes, rapid rallies, or panic sell-offs do not guarantee an immediate reversal, bounce, or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Chasing cost and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Chasing an extended move shifts the entry price farther away from a planned reference level, increasing rupee risk per unit. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Added entry cost from chasing and long futures P&L per unit",
          expression: "Chasing premium = F_actual − F_planned;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "F_actual", meaning: "Actual chased entry price per unit, in rupees" },
            { symbol: "F_planned", meaning: "Originally planned entry price per unit, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Greed-driven late entry and fear-driven exit on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader originally planned to buy 1 hypothetical lot of 100 units of Cauvery Power Ltd futures at ₹300, missed the entry, and chased the rally at ₹318 out of fear of missing out. When price subsequently pulled back to ₹302, fear of further loss prompted an exit at ₹302. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate added entry cost from chasing ₹318 instead of ₹300",
              detail:
                "Chasing premium = ₹318 − ₹300 = ₹18 per unit (₹1,800 extra cost across 100 units).",
            },
            {
              label: "Calculate losing long futures P&L from ₹318 entry to ₹302 exit",
              detail:
                "Long futures P&L = (₹302 − ₹318) × 100 = −₹1,600 per lot (₹16 loss per unit)—even though ₹302 is still above the original ₹300 level.",
            },
            {
              label: "Compare with a disciplined ₹300 entry exited at ₹302",
              detail:
                "If entered at ₹300 and exited at ₹302 on 100 units, P&L = (₹302 − ₹300) × 100 = +₹200 per lot.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹320 call for ₹8 at the peak and price closes at ₹302",
              detail:
                "Payoff = max(0, ₹302 − ₹320) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, entering ₹18 higher out of greed and fear of missing out turned a +₹200 move above ₹300 into a −₹1,600 loss per lot on the 100-unit long futures position, while chasing with a ₹320 call at ₹8 lost 100% of its ₹800 premium.",
        },
      ],
    },
    {
      heading: "Limits of sentiment reading and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Understanding fear and greed helps identify behavioural pitfalls, yet trying to time emotional extremes brings its own hazards.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Catching a falling knife:** Buying aggressively during a panic sell-off solely because fear feels extreme can lead to steep losses if prices keep dropping.",
            "**Shorting a runaway rally too early:** Selling futures or writing uncovered calls because prices look euphoric exposes the position to severe losses if the rally extends.",
            "**Changing lot sizes mid-session:** Scaling up out of greed after wins or out of fear to win back losses breaks risk consistency.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Fear and greed",
      definition:
        "The emotional impulses of panic/aversion to loss (fear) and over-optimism/desire for rapid gain (greed) that influence market swings and trading decisions.",
    },
    {
      term: "Contrarian trading",
      definition:
        "Taking positions opposite to prevailing market sentiment, which carries the risk that strong trends or panics continue further than expected.",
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
    "Chasing extended price rallies late out of greed or fear of missing out without predefined risk limits.",
    "Trying to fade panic sell-offs or euphoric rallies with oversized leveraged positions before any risk boundary is defined.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Fear and greed amplify both broad market swings and individual mistakes such as chasing late entries or abandoning exit rules.",
    "Recognizing emotional extremes does not guarantee reversal timing or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How does greed commonly distort individual trade execution?",
      options: [
        "By tempting traders to chase extended moves late, oversize lots, or skip profit and risk rules",
        "By guaranteeing that late entries always close in profit",
        "By lowering exchange margin requirements during rallies",
        "By preventing prices from pulling back after a spike",
      ],
      correctIndex: 0,
      explanation:
        "Greed and fear of missing out often push traders into chasing extended moves or taking larger positions than planned.",
    },
    {
      question:
        "A trader planned to enter at ₹240 but chased a spike to enter at ₹254 on 1 hypothetical lot of 100 units. How much extra entry cost per lot did chasing add?",
      options: ["₹1,400", "₹14", "₹25,400", "₹2,800"],
      correctIndex: 0,
      explanation:
        "(₹254 − ₹240) × 100 = ₹14 × 100 = ₹1,400 per lot.",
    },
    {
      question:
        "A trader chases 1 hypothetical lot of 100 units of long futures at ₹330 and exits during a pullback at ₹316. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹31,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹316 − ₹330 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why is buying aggressively during a panic sell-off risky even when fear appears high?",
      options: [
        "Because prices can continue falling much further than expected, creating heavy losses on premature long entries",
        "Because panic sell-offs legally require prices to rebound the next day",
        "Because high volatility protects long futures trades from losses",
        "Because sentiment indicators guarantee exact market bottoms",
      ],
      correctIndex: 0,
      explanation:
        "High fear does not mark a guaranteed bottom; prices can keep sliding and cause substantial losses.",
    },
  ],
  faqs: [
    {
      question: "Does extreme market fear or greed guarantee an immediate price reversal?",
      answer:
        "No. Emotional rallies and panic sell-offs can persist longer than expected, and no sentiment reading guarantees when a move will stop or reverse.",
    },
    {
      question: "How can traders reduce the impact of fear and greed on order execution?",
      answer:
        "By defining entry prices, position sizes, and invalidation exit levels before entering a trade and sticking to predefined session loss limits, while recognizing that losses can still occur.",
    },
  ],
  related: [],
};