import type { Lesson } from "@/content/types";

export const channelsExplained: Lesson = {
  slug: "channels-explained",
  title: "Channels Explained",
  description:
    "Learn how price channels map upper and lower trend boundaries, calculate channel width and position P&L, and see breakout and leverage risks.",
  intro:
    "Price channels plot two parallel or sloping boundary lines around price movement to show a recent corridor between an upper boundary and a lower boundary. They help organize historical price swings rather than guaranteeing that price will stay inside the channel or produce a profit. This lesson covers channel types, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "channels",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Identify horizontal, ascending, and descending price channels and their upper and lower boundaries.",
    "Calculate channel width, target or stop distances, and profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading inside or across a price channel loses money.",
  ],
  sections: [
    {
      heading: "What price channels show on a chart",
      blocks: [
        {
          type: "paragraph",
          text: "A **price channel** is a chart structure formed by two boundary lines—an **upper channel line** and a **lower channel line**—that frame recent price highs and lows over a chosen lookback window.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Horizontal channel:** Both boundaries run roughly flat, framing a sideways trading range between support and resistance.",
            "**Ascending channel:** Both boundaries slope upward over time, framing higher highs and higher lows over that window.",
            "**Descending channel:** Both boundaries slope downward over time, framing lower highs and lower lows over that window.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart conventions and contract rules vary",
          text: "Boundary placement can vary across chart timeframes and traders, and lot sizes, margin rules, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around price channels, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses, especially if price exits a channel abruptly.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Channel boundaries do not lock in price floors or ceilings, and trading inside or outside a channel does not guarantee profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Channel width and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "At any point along a channel, channel width per unit is the upper boundary level minus the lower boundary level. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures position is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Channel width and long futures P&L per unit",
          expression: "Channel width = Upper − Lower;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Upper", meaning: "Upper channel boundary price, in rupees" },
            { symbol: "Lower", meaning: "Lower channel boundary price, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Channel width and losing scenarios on hypothetical Cauvery Cables Ltd",
          scenario:
            "Suppose a horizontal channel on hypothetical Cauvery Cables Ltd has an upper boundary at ₹330 and a lower boundary at ₹300. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Channel width per unit",
              detail: "Channel width = ₹330 − ₹300 = ₹30 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops below the channel to ₹288",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures near the lower boundary at ₹300, and price breaks down to ₹288. Long futures P&L = (₹288 − ₹300) × 100 = −₹1,200 per lot (₹12 loss per unit).",
            },
            {
              label: "Move toward the upper boundary comparison (price rises to ₹324)",
              detail:
                "If price instead rises from ₹300 to ₹324 on a 100-unit long futures position, P&L = (₹324 − ₹300) × 100 = +₹2,400 per lot.",
            },
            {
              label: "Losing long call scenario if price drops to ₹288 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹305 call for ₹8 per unit (₹800 outlay) and price closed at ₹288 at expiry. Payoff = max(0, ₹288 − ₹305) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "This hypothetical channel spans ₹30 per unit from ₹300 to ₹330. While a rise to ₹324 on a ₹300 long futures entry would yield +₹2,400 per lot, a breakdown to ₹288 produced a −₹1,200 loss on the 100-unit long futures position or a −₹800 full-premium loss on the ₹305 long call.",
        },
      ],
    },
    {
      heading: "Limits of price channels and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Channel lines are visual guides drawn from historical prices, so treating them as rigid rules creates common mistakes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming price cannot break out or break down:** Channels often hold for a while and then break sharply on new information or flow.",
            "**Subjective boundary drawing:** Two analysts can draw slightly different trendlines across the same chart depending on wicks and lookback windows.",
            "**Ignoring seller and short-futures exposure:** Shorting a channel top or writing uncovered options near a boundary can lead to heavy losses if price trends past the line.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Price channel",
      definition:
        "A chart structure bounded by upper and lower lines that frame recent price movement over a lookback period.",
    },
    {
      term: "Ascending channel",
      definition:
        "A price channel whose upper and lower boundaries slope upward over the observed period.",
    },
    {
      term: "Descending channel",
      definition:
        "A price channel whose upper and lower boundaries slope downward over the observed period.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating upper and lower channel lines as guaranteed price ceilings or floors that cannot be breached.",
    "Forgetting that channel boundaries are drawn from past price swings and can shift as new data arrives.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Price channels frame recent price movement between an upper boundary and a lower boundary, running horizontally or sloping up or down.",
    "Channels summarize past price structure and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What characterizes an ascending price channel on a chart?",
      options: [
        "Both upper and lower channel boundaries slope upward over the observed window",
        "Price is guaranteed to rise without any pullbacks",
        "The exchange fixes a daily dividend on the stock",
        "Option premiums drop to zero every day",
      ],
      correctIndex: 0,
      explanation:
        "An ascending channel has upward-sloping upper and lower boundaries framing higher price swings over the observed period.",
    },
    {
      question:
        "A horizontal channel has an upper boundary at ₹460 and a lower boundary at ₹420. What is the channel width per unit?",
      options: ["₹40", "₹880", "₹420", "₹20"],
      correctIndex: 0,
      explanation:
        "Channel width is Upper minus Lower: ₹460 − ₹420 = ₹40 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹420 near the lower boundary, and price drops to ₹406. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹40,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹406 − ₹420 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Futures traders and uncovered option sellers carry leveraged obligations where sharp underlying price moves can exceed initial margin or collected premium.",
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
        "Why can a trade entered near a lower channel boundary still lose money?",
      options: [
        "Because price can break below the lower boundary and keep falling, moving against the long position",
        "Because lower channel boundaries prevent prices from falling below the line",
        "Because long futures positions gain when prices fall",
        "Because channels eliminate market risk",
      ],
      correctIndex: 0,
      explanation:
        "A lower channel line is not an unbreakable floor; price can break downward and cause losses on a long position.",
    },
  ],
  faqs: [
    {
      question: "How is a horizontal channel different from an ascending or descending channel?",
      answer:
        "A horizontal channel has roughly flat upper and lower boundaries representing a sideways range, whereas an ascending channel slopes upward and a descending channel slopes downward.",
    },
    {
      question: "Does price reaching the top of a channel mean it must reverse downward?",
      answer:
        "No. Price can reverse near the upper boundary or break above it into a new upward move; neither outcome is guaranteed.",
    },
  ],
  related: [],
};