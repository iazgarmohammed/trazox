import type { Lesson } from "@/content/types";

export const intradayTradingIntroduction: Lesson = {
  slug: "intraday-trading-introduction",
  title: "Intraday Trading Introduction",
  description:
  "Understand same-session trading, calculate net P&L after fees and slippage, and examine leverage and execution risks.",
  intro:
    "Intraday trading involves opening and closing financial positions within the same regular trading session so no exposure is carried overnight. Closing before the session ends eliminates overnight gap exposure rather than guaranteeing profitable trades or protecting against fast intrabar swings and cost drag. This lesson covers intraday trading mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "specialisations",
  module: "intraday-trading",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain the core structure of intraday trading, including same-day square-off, broker auto-square-off cut-offs, and absence of overnight carry.",
    "Identify why intraday liquidity, bid-ask spreads, and round-trip transaction costs heavily influence small-target trades.",
    "Calculate gross intraday P&L, net P&L after charges, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
  ],
  sections: [
    {
      heading: "How intraday trading works within a single session",
      blocks: [
        {
          type: "paragraph",
          text: "**Intraday trading** restricts holding periods strictly to a single market session (for example, between 9:15 AM and 3:30 PM IST in Indian cash equities), closing every long or short position before the closing bell:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Same-day entry and exit:** Positions opened during the session are squared off before market close, avoiding overnight news and opening-gap exposure.",
            "**Intraday margin and broker auto-square-off:** Brokers enforce peak margin norms and typically close open intraday positions automatically 10 to 20 minutes before market close (often incurring auto-square-off fees if not closed manually).",
            "**High sensitivity to friction:** Because intraday price swings are smaller than multi-week trends, bid-ask spreads, slippage, brokerage, Securities Transaction Tax (STT), exchange fees, stamp duty, and GST take up a larger share of gross moves.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Margin norms, auto-square-off times, and contract rules vary",
          text: "Peak margin requirements, cash intraday versus F&O margin rules, broker auto-square-off cut-offs, lot sizes, expiry schedules, and statutory charges vary across segments and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Many intraday traders operate in derivatives—such as futures or options—or use intraday margin facilities where a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. High turnover combined with leverage amplifies percentage drawdowns rapidly during volatile intrabar spikes.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront per contract. By contrast, futures traders (both long and short) and uncovered option sellers hold leveraged obligations where sharp adverse intrabar moves—such as sudden index spikes or liquidity air-pockets—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Trading intraday to avoid overnight gaps does not guarantee profitable trades or prevent sharp intrabar losses and fee erosion. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Intraday net P&L and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Gross intraday P&L equals (exit price minus entry price) multiplied by quantity for a long trade (or entry minus exit for a short trade), while net P&L subtracts all round-trip brokerage, statutory taxes, and slippage. Ignoring charges on a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Intraday gross P&L, net P&L after charges, and long futures P&L per unit",
          expression: "Gross P&L_long = (P_exit − P_entry) × Qty;  Net P&L = Gross P&L − Charges;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "P_entry, P_exit", meaning: "Intraday entry and exit prices per unit, in rupees" },
            { symbol: "Qty", meaning: "Total units traded (lots × lot size for derivatives)" },
            { symbol: "Charges", meaning: "Total round-trip brokerage, statutory levies, and exchange fees, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Intraday cost drag and losing futures and call trades on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose an intraday trader trades 1 hypothetical lot (100 units) per position on Cauvery Power Ltd with an assumed illustrative round-trip charge of ₹120 per trade: Trade 1 goes long futures at ₹300 and exits at ₹302 (+₹200 gross); Trade 2 goes long futures at ₹305 and exits at ₹291 after an afternoon sell-off (−₹1,400 gross); Trade 3 buys 1 lot of a ₹300 call for ₹8 per unit and closes at ₹291 near the session close with ₹0 value (−₹800 gross). Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Calculate Trade 1 small-win gross P&L versus net P&L after ₹120 charges",
              detail:
                "Gross P&L = (₹302 − ₹300) × 100 = +₹200. After deducting ₹120 in round-trip charges, Net P&L = +₹200 − ₹120 = +₹80 (charges consumed 60% of the gross move).",
            },
            {
              label: "Calculate losing Trade 2 long futures stop-out and losing Trade 3 intraday call",
              detail:
                "Trade 2 long futures P&L = (₹291 − ₹305) × 100 = −₹1,400 per lot (₹14 loss per unit), or −₹1,520 net after ₹120 charges. Trade 3 call payoff = ₹0; gross loss = −₹8 × 100 = −₹800 per lot (100% of premium paid), or −₹920 net after ₹120 charges.",
            },
            {
              label: "Calculate combined 3-trade intraday session net P&L",
              detail:
                "Session Net P&L = +₹80 − ₹1,520 − ₹920 = −₹2,360 across the three intraday trades.",
            },
          ],
          interpretation:
            "In this hypothetical session, a +₹2 per-unit win (+₹200 gross) shrank to +₹80 net after ₹120 charges, while an afternoon drop to ₹291 produced a −₹1,400 gross (−₹1,520 net) long futures loss and a −₹800 gross (−₹920 net) full-premium call loss—leaving a −₹2,360 session drawdown.",
        },
        {
          type: "table",
          caption: "Comparing intraday trading with multi-day swing/positional trading",
          headers: ["Dimension", "Intraday trading", "Multi-day swing / positional"],
          rows: [
            ["Holding window", "Minutes to hours; closed before the same day's market close", "Days to weeks across multiple market sessions"],
            ["Overnight gap exposure", "None (all positions closed before the bell)", "Exposed to overnight news and next-morning opening gaps"],
            ["Cost sensitivity", "Very high—smaller average price moves make spread and taxes critical", "Moderate—larger target moves absorb fixed per-order fees more easily"],
            ["Decision pace", "Fast real-time monitoring with strict intraday loss limits", "Slower end-of-day or multi-hour chart evaluation"],
          ],
        },
      ],
    },
    {
      heading: "Limits of intraday trading and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Active intraday execution carries distinct operational and behavioural hazards:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Overtrading small fluctuations:** Placing dozens of low-conviction trades in a single afternoon compounds transaction charges and slippage rapidly.",
            "**Turning a losing intraday trade into an unplanned overnight hold:** Refusing to exit at the planned intraday stop and converting a leveraged trade into overnight carry exposes the account to gap risk.",
            "**Ignoring broker auto-square-off deadlines:** Holding positions past the broker's intraday cut-off triggers automatic market orders at prevailing spreads plus extra square-off charges.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Intraday trading",
      definition:
        "Buying and selling financial instruments within the same trading day so that all positions are closed prior to market close.",
    },
    {
      term: "Auto-square-off",
      definition:
        "The automatic closing of open intraday positions by a broker shortly before the end of the trading session if the trader has not exited manually.",
    },
    {
      term: "Cost drag",
      definition:
        "The reduction in net trading returns caused by cumulative brokerage, statutory taxes, exchange fees, and bid-ask slippage.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative or intraday positions.",
    },
  ],
  commonMistakes: [
    "Ignoring how brokerage, STT, stamp duty, GST, and bid-ask spreads erode small intraday price targets.",
    "Refusing to take a planned intraday stop-loss and carrying a losing trade overnight without a plan.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Intraday trading opens and closes all positions within the same market session, eliminating overnight gap exposure.",
    "Smaller intrabar price moves make transaction costs, bid-ask spreads, and strict daily loss limits critical, and profitability is never guaranteed.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current peak margin rules, broker auto-square-off timings, lot sizes, and statutory charges with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the defining feature of intraday trading?",
      options: [
        "All positions are opened and closed within the same trading session so no exposure is held overnight",
        "Shares must be held for at least one full calendar year",
        "Brokers refund all losses if a trade closes before 3:30 PM",
        "Overnight price gaps still occur on closed intraday positions",
      ],
      correctIndex: 0,
      explanation:
        "Intraday trading squares off every open position before the session ends, avoiding overnight carry.",
    },
    {
      question:
        "An intraday trader goes long 1 hypothetical lot of 100 units of futures at ₹310 and exits at ₹313 (+₹300 gross), paying ₹120 in round-trip charges. What is the net P&L?",
      options: ["+₹180", "+₹300", "+₹420", "−₹180"],
      correctIndex: 0,
      explanation:
        "Net P&L = +₹300 − ₹120 = +₹180.",
    },
    {
      question:
        "An intraday trader goes long 1 hypothetical lot of 100 units of futures at ₹340 and exits at ₹326 during an afternoon drop. What is the gross P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹32,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹326 − ₹340 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "An intraday trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value at the close, what is the gross loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why do transaction charges and bid-ask spreads matter even more in intraday trading than in multi-month investing?",
      options: [
        "Because intraday price swings are smaller and trade frequency is higher, so fixed friction consumes a much larger share of gross gains",
        "Because exchanges charge 50% tax on intraday trades",
        "Because intraday traders never use limit orders",
        "Because bid-ask spreads disappear after 10:00 AM",
      ],
      correctIndex: 0,
      explanation:
        "Higher turnover across smaller price moves increases cumulative cost drag relative to gross price differences.",
    },
  ],
  faqs: [
    {
      question: "What happens if I forget to close an intraday position before market close?",
      answer:
        "Brokers run an automated square-off process shortly before market close (typically around 3:15 PM to 3:20 PM IST for cash intraday) to close open intraday positions at prevailing market prices, often with an additional auto-square-off fee.",
    },
    {
      question: "Does avoiding overnight gaps guarantee that intraday trading is safer than swing trading?",
      answer:
        "No. While intraday trading removes overnight gap exposure, fast intrabar volatility, leverage, high trade frequency, and cost drag can still cause rapid account drawdowns.",
    },
  ],
  related: [],
};