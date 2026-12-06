import type { Lesson } from "@/content/types";

export const breakoutsAndBreakdownsExplained: Lesson = {
  slug: "breakouts-and-breakdowns-explained",
  title: "Breakouts and Breakdowns Explained",
  description:
    "Learn how breakouts and breakdowns work around price ranges, calculate P&L per unit and per lot, and see false-move and leverage risks.",
  intro:
    "A breakout occurs when price moves above a defined resistance level or trading range, while a breakdown occurs when price moves below a defined support level or trading range. Watching range boundaries helps organize price structure, though price moves above or below a level can reverse quickly. This lesson covers breakout and breakdown mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "breakouts-and-breakdowns",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define breakouts and breakdowns and contrast sustained range moves with failed moves or reversals.",
    "Calculate entry thresholds, price moves, and profit or loss per unit and per hypothetical lot across breakout and breakdown scenarios.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading a breakout or breakdown loses money.",
  ],
  sections: [
    {
      heading: "What breakouts and breakdowns mean",
      blocks: [
        {
          type: "paragraph",
          text: "Traders use **breakout** and **breakdown** to describe price movement across a previously observed price boundary, such as a multi-session high (resistance) or multi-session low (support):",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Breakout:** Price moves above an established resistance level or upper range boundary.",
            "**Breakdown:** Price moves below an established support level or lower range boundary.",
            "**Failed move / reversal:** Price briefly crosses a resistance or support level and then moves back inside the prior range or past the opposite side.",
          ],
        },
        {
          type: "paragraph",
          text: "Crossing a reference line on a chart is a price event, not a promise that the move will continue. All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract terms and market rules vary",
          text: "Lot sizes, margin requirements, expiry schedules, settlement procedures, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around breakouts or breakdowns, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses, especially when a breakout or breakdown reverses quickly.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A breakout or breakdown does not guarantee continuation or profit, and failed moves happen regularly. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "P&L formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange fees, long futures profit or loss per unit is exit price minus entry price, and short futures profit or loss per unit is entry price minus exit price. For a long option at expiry, net profit or loss per unit is expiry intrinsic value minus premium paid.",
        },
        {
          type: "formula",
          name: "Long and short futures P&L per unit",
          expression: "Long P&L = S_exit − F_entry;  Short P&L = F_entry − S_exit",
          variables: [
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Failed breakout and breakdown scenarios on hypothetical Vaigai Textiles Ltd",
          scenario:
            "Hypothetical Vaigai Textiles Ltd trades in a range between ₹240 (support) and ₹260 (resistance). Assume a hypothetical lot of 100 units. Trader A goes long 1 lot of futures at ₹262 on a breakout above ₹260, and Trader B enters 1 lot of a ₹240 put option at ₹7 per unit (₹700 outlay) on a breakdown below ₹240. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Failed breakout loss for Trader A (futures drop back to ₹253)",
              detail:
                "Price reverses below the ₹262 entry to ₹253. Long futures P&L = (₹253 − ₹262) × 100 = −₹900 per lot (₹9 loss per unit).",
            },
            {
              label: "Sustained breakout comparison for Trader A (futures rise to ₹274)",
              detail:
                "If price instead advances to ₹274, Trader A's long futures P&L = (₹274 − ₹262) × 100 = +₹1,200 per lot.",
            },
            {
              label: "Failed breakdown loss for Trader B (share rebounds to ₹246 at expiry)",
              detail:
                "At ₹246, the ₹240 put has intrinsic value max(0, ₹240 − ₹246) = ₹0 and expires worthless, producing a net loss of −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
            {
              label: "Sustained breakdown outcome for Trader B (share falls to ₹225 at expiry)",
              detail:
                "At ₹225, the ₹240 put has intrinsic value ₹240 − ₹225 = ₹15 per unit. Net profit = (₹15 − ₹7) × 100 = +₹800 per lot.",
            },
          ],
          interpretation:
            "In this hypothetical range of ₹240 to ₹260, both breakout and breakdown trades can profit if price keeps moving—such as +₹1,200 at ₹274 or +₹800 at ₹225—but both can lose when price reverses back into the range (−₹900 on the long futures trade at ₹253 and −₹700 on the long put at ₹246).",
        },
      ],
    },
    {
      heading: "Common pitfalls with breakouts and breakdowns",
      blocks: [
        {
          type: "paragraph",
          text: "Entering immediately when price crosses a line without accounting for reversals or leverage creates frequent traps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Treating every level cross as a confirmed trend:** Price can cross resistance or support briefly and reverse back inside the prior range.",
            "**Ignoring gap risk and slippage:** Fast moves around levels can fill orders worse than expected and widen losses on leveraged positions.",
            "**Overlooking seller and short-futures risk:** Shorting a breakdown or writing options near range edges exposes leveraged accounts to sharp losses if price snaps back.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Breakout",
      definition:
        "A price move above a previously observed resistance level or upper trading range.",
    },
    {
      term: "Breakdown",
      definition:
        "A price move below a previously observed support level or lower trading range.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit of an option contract paid by the buyer and received by the seller.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming price crossing above resistance or below support guarantees a sustained move in that direction.",
    "Ignoring how quickly a reversal back inside a range turns a breakout or breakdown trade into a loss.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A breakout is a move above resistance or a range high, while a breakdown is a move below support or a range low.",
    "Breakouts and breakdowns can reverse or stall, so they do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is a breakout in price-action terminology?",
      options: [
        "A move above a previously observed resistance level or upper trading range",
        "A positive trading result at the end of a trading session",
        "A permanent freeze on trading in a stock",
        "A fixed brokerage rebate on derivative trades",
      ],
      correctIndex: 0,
      explanation:
        "A breakout refers to price moving above an established resistance level or upper range boundary.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures on a breakout at ₹510, and price reverses to ₹502. What is the P&L per lot before charges?",
      options: ["+₹800", "−₹800", "−₹8", "+₹50,200"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹502 − ₹510 = −₹8. Multiplied by 100 units, that is −₹800 per lot.",
    },
    {
      question:
        "What is a breakdown?",
      options: [
        "A price move below a previously observed support level or lower trading range",
        "An automatic settlement of all option contracts at noon",
        "A reduction in contract lot size by the exchange",
        "A situation where option premiums cannot fall",
      ],
      correctIndex: 0,
      explanation:
        "A breakdown occurs when price moves below an established support level or lower range boundary.",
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
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹300 put for ₹8 per unit on a breakdown, and the share closes at ₹305 at expiry. What is the net loss per lot before charges?",
      options: ["₹0", "−₹500", "−₹800", "−₹8"],
      correctIndex: 2,
      explanation:
        "At ₹305, the ₹300 put has ₹0 intrinsic value and expires worthless, losing the full ₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why can a breakout trade lose money even after price crosses above resistance?",
      options: [
        "Because price can fail to hold above the level and reverse downward, moving against the long position",
        "Because resistance levels force prices to drop to zero immediately",
        "Because long trades pay a penalty whenever price crosses a prior high",
        "Because breakouts never occur in real markets",
      ],
      correctIndex: 0,
      explanation:
        "Price can cross above resistance and then pull back or reverse, producing a loss on a long trade entered on the move.",
    },
  ],
  faqs: [
    {
      question: "Does a breakout above resistance mean the price cannot fall back below that level?",
      answer:
        "No. Price frequently moves above or below a prior high or low and then pulls back inside the previous range or reverses.",
    },
    {
      question: "How is a breakdown different from a breakout?",
      answer:
        "A breakout is a move above an upper boundary or resistance level, whereas a breakdown is a move below a lower boundary or support level.",
    },
  ],
  related: [],
};