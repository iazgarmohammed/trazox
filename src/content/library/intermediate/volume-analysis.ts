import type { Lesson } from "@/content/types";

export const volumeAnalysisExplained: Lesson = {
  slug: "volume-analysis-explained",
  title: "Volume Analysis Explained",
  description:
    "Learn how trading volume measures participation alongside price charts, calculate volume changes and P&L per unit and lot, and see risks.",
  intro:
    "Volume analysis examines the number of shares or contracts traded over a given period alongside price movement to see how much activity accompanied a price swing. Volume records past market participation rather than guaranteeing future price direction or profit. This lesson covers volume mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "volume-analysis",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain what trading volume measures and how comparing volume across periods helps contextualize price moves without predicting direction.",
    "Calculate period volume changes, percentage volume shifts, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading around volume spikes or quiet sessions loses money.",
  ],
  sections: [
    {
      heading: "What trading volume shows alongside price",
      blocks: [
        {
          type: "paragraph",
          text: "**Trading volume** is the total number of shares or contracts traded during a specified period—such as a candle bar, trading session, or week.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Participation level:** Higher volume over a period reflects more traded units during that window; lower volume reflects thinner activity.",
            "**Volume with price swings:** Traders compare volume during advances, pullbacks, or range moves against recent average volume to see whether activity was elevated or quiet.",
            "**Not a directional vote by itself:** Every executed trade has both a buyer and a seller, so high volume on a bar shows active exchange of shares or contracts—not a guarantee of where price goes next.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Data feeds and contract rules vary",
          text: "Volume reporting conventions across cash and derivative segments, lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around volume moves, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price reverses abruptly after an active bar.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "High or low trading volume does not guarantee price continuation, reversal, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Volume change and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Comparing current volume against a prior session or average shows how much participation changed. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Percentage volume change and long futures P&L per unit",
          expression: "% ΔVolume = ((V_t − V_{t−1}) ÷ V_{t−1}) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "V_t", meaning: "Trading volume in the current period, in units or contracts" },
            { symbol: "V_{t−1}", meaning: "Prior period or reference average volume, in units or contracts" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Volume comparison and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose on hypothetical Cauvery Power Ltd, prior-session volume is 40,000 shares and current-session volume rises to 60,000 shares while price moves from ₹300 to ₹312 before pulling back to ₹298. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate percentage volume change from 40,000 to 60,000",
              detail:
                "% ΔVolume = ((60,000 − 40,000) ÷ 40,000) × 100 = (20,000 ÷ 40,000) × 100 = +50.0%.",
            },
            {
              label: "Losing long futures scenario if price reverses to ₹298 after a ₹312 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹312 during the active move, and price reverses to ₹298. Long futures P&L = (₹298 − ₹312) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Upward continuation comparison if price rises from ₹312 to ₹326",
              detail:
                "If price instead advances from ₹312 to ₹326 on a 100-unit long futures position, P&L = (₹326 − ₹312) × 100 = +₹1,400 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹298 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹315 call for ₹7 per unit (₹700 outlay) and price closed at ₹298 at expiry. Payoff = max(0, ₹298 − ₹315) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, volume increased +50.0% from 40,000 to 60,000. Even with higher participation, entering long at ₹312 and seeing price drop to ₹298 produced a −₹1,400 loss per lot on the 100-unit long futures trade, while buying a ₹315 call for ₹7 lost 100% of its ₹700 premium at ₹298.",
        },
      ],
    },
    {
      heading: "Limits of volume analysis and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Volume adds helpful context on market activity, but treating volume readings as guarantees leads to common mistakes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a volume spike guarantees continuation:** High volume can accompany a climax, profit-taking, or reversal just as easily as continuation.",
            "**Trading illiquid or thin contracts without accounting for wide spreads:** Low volume can coincide with wider bid-ask spreads and slippage when entering or exiting.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options against a sharp move on heavy volume can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Trading volume",
      definition:
        "The total number of shares or contracts traded during a specified time window.",
    },
    {
      term: "Liquidity",
      definition:
        "How readily an asset or contract can be bought or sold at transparent prices without large price impact.",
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
    "Treating a volume increase as a guaranteed signal of future price direction or trading profit.",
    "Ignoring bid-ask spreads and execution slippage in thinly traded contracts or quiet periods.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Trading volume counts the number of shares or contracts traded over a period, reflecting market participation rather than guaranteed price direction.",
    "Volume context does not guarantee future price continuation, reversals, or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does trading volume measure over a given period?",
      options: [
        "The total number of shares or contracts traded during that period",
        "A positive trading result earned by buyers during that period",
        "The fixed dividend yield paid by the exchange",
        "The statutory tax rate on futures trades",
      ],
      correctIndex: 0,
      explanation:
        "Trading volume measures how many shares or contracts changed hands over a chosen timeframe.",
    },
    {
      question:
        "Volume rises from 50,000 units in the prior period to 65,000 units in the current period. What is the percentage increase in volume?",
      options: ["+30.0%", "+15.0%", "+23.1%", "+130.0%"],
      correctIndex: 0,
      explanation:
        "((65,000 − 50,000) ÷ 50,000) × 100 = (15,000 ÷ 50,000) × 100 = +30.0%.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹280 and price drops to ₹266. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹26,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹266 − ₹280 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why can a trade entered on a session with higher volume still lose money?",
      options: [
        "Because higher volume only shows more trading activity and does not prevent price from reversing against the position",
        "Because higher volume legally forces prices to stay above entry",
        "Because active sessions protect long futures positions from losses",
        "Because volume eliminates market risk",
      ],
      correctIndex: 0,
      explanation:
        "Active volume does not lock in price direction; price can reverse sharply and cause losses on the trade.",
    },
  ],
  faqs: [
    {
      question: "Does higher volume always mean buyers are winning over sellers?",
      answer:
        "No. Every trade has a buyer and a seller; higher volume indicates greater participation during that window, while price action shows how prices moved as those trades occurred.",
    },
    {
      question: "How can low volume affect trade execution?",
      answer:
        "Lower liquidity can be accompanied by wider bid-ask spreads or greater slippage when entering or exiting positions.",
    },
  ],
  related: [],
};