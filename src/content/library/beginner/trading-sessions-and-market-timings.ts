import type { Lesson } from "@/content/types";

export const tradingSessionsAndMarketTimings: Lesson = {
  slug: "trading-sessions-and-market-timings",
  title: "Trading Sessions and Market Timings",
  description:
    "Learn how Indian equity trading sessions work across pre-open, continuous trading, closing, and post-close windows, see price-gap math, and understand risks.",
  intro:
    "Indian stock exchanges organize each regular trading day into structured windows—including a pre-open call auction, the main continuous trading session, closing price determination, and a brief post-close window—so opening and closing prices are discovered orderly rather than through chaotic first-second orders. Knowing how each session works helps you time order placement and manage overnight gap risk rather than guaranteeing better fill prices or trading profit. This lesson covers session structure, worked opening-gap and P&L calculations, risk considerations, and losing scenarios.",
  level: "beginner",
  module: "trading-sessions-and-market-timings",
  order: 19,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify the main phases of a regular Indian equity trading day: pre-open, normal continuous market, closing session, and post-close window.",
    "Calculate overnight price gaps, percentage gap moves, and profit or loss per share and across a holding on hypothetical data.",
    "Explain why orders placed outside market hours (After Market Orders) or during volatile opening and closing minutes face execution slippage.",
    "Evaluate scenarios where overnight news creates an adverse opening gap and results in a loss.",
  ],
  sections: [
    {
      heading: "Phases of a regular Indian equity trading day",
      blocks: [
        {
          type: "paragraph",
          text: "On regular Monday-to-Friday business days (excluding declared exchange holidays), Indian equity exchanges divide the day into distinct **trading sessions** in Indian Standard Time (IST):",
        },
        {
          type: "table",
          caption: "Standard Indian equity market session structure (IST)",
          headers: ["Session phase", "Typical window (IST)", "What happens"],
          rows: [
            ["Pre-open session", "9:00 AM to 9:15 AM", "Orders are collected and matched at a single equilibrium opening price to reduce opening volatility"],
            ["Normal (continuous) session", "9:15 AM to 3:30 PM", "Main live trading window where buy and sell orders match continuously in real time"],
            ["Closing / auction phase", "From 3:30 PM onward", "Official closing price is determined via weighted average or closing auction rules depending on segment"],
            ["Post-close session", "Brief window before 4:00 PM", "Limited window where orders can execute only at the day's official closing price"],
          ],
        },
        {
          type: "paragraph",
          text: "The **pre-open session** (9:00 AM to 9:15 AM) splits into an initial order-entry window (with a random closure in the final minutes), an order-matching phase that discovers a single opening price, and a brief buffer before continuous trading begins at 9:15 AM. Equity derivatives (F&O), currency, and commodity segments follow their own exchange-notified session hours.",
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or investment advice.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Exchange session rules and segment timings change over time",
          text: "Exact sub-window cut-offs, Closing Auction Session (CAS) rules for F&O stocks, equity derivatives closing extensions, broker After Market Order (AMO) cut-offs, and special holiday sessions (such as Diwali Muhurat trading) are set by exchanges and regulators and change over time. Check NSE, BSE, SEBI, or your broker for current session timings.",
        },
      ],
    },
    {
      heading: "Volatility, overnight gaps, and downside risk",
      blocks: [
        {
          type: "paragraph",
          text: "Order-book liquidity and price movement are not uniform throughout the day. The opening minutes after 9:15 AM and the final minutes before 3:30 PM often see heavier volume, wider bid-ask spreads, and faster price swings as participants react to overnight global cues or square off intraday positions.",
        },
        {
          type: "paragraph",
          text: "Even though the regular cash market closes at 3:30 PM, company earnings, global market moves, and macroeconomic news continue overnight. When news arrives after the close, a stock can open the next morning significantly above or below its prior close—creating an **overnight gap** that jumps right past a stop-loss level. In cash equity using own funds, a buyer's maximum loss is 100% of the invested amount, whereas holding leveraged products—such as Margin Trading Facility (MTF), futures, or uncovered options—can cause losses larger than initial margin or collected premium.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Placing orders during specific hours or using pre-open and post-close windows does not guarantee favourable execution prices or prevent overnight gap losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Overnight gap and P&L formulas with worked example",
      blocks: [
        {
          type: "paragraph",
          text: "An overnight price gap in rupees equals today's opening price minus yesterday's closing price, and gap percentage divides that rupee difference by yesterday's closing price times 100. Ignoring brokerage, taxes, and statutory fees, profit or loss on a share holding equals (exit price minus entry price) multiplied by shares held.",
        },
        {
          type: "formula",
          name: "Overnight gap, gap percentage, and equity P&L",
          expression: "Gap = P_open − P_prev_close;  Gap % = (Gap ÷ P_prev_close) × 100;  P&L = (P_exit − P_entry) × Shares",
          variables: [
            { symbol: "P_open", meaning: "Next session opening price per share, in rupees" },
            { symbol: "P_prev_close", meaning: "Previous session official closing price per share, in rupees" },
            { symbol: "P_entry, P_exit", meaning: "Purchase price and sale price per share, in rupees" },
            { symbol: "Shares", meaning: "Number of shares held" },
          ],
        },
        {
          type: "example",
          title: "Overnight gap-down loss versus favourable open on hypothetical Cauvery Foods Ltd",
          scenario:
            "Suppose an investor buys 100 shares of hypothetical Cauvery Foods Ltd at ₹320 per share (₹32,000 outlay) during the afternoon continuous session, and the stock closes at ₹320 at 3:30 PM. After market hours, the company announces lower-than-expected quarterly margins. Ignore brokerage, taxes, and depository charges.",
          steps: [
            {
              label: "Calculate overnight gap-down when the stock opens at ₹296 the next morning",
              detail:
                "Gap = ₹296 − ₹320 = −₹24 per share. Gap % = (−₹24 ÷ ₹320) × 100 = −7.50%.",
            },
            {
              label: "Calculate losing P&L if the investor exits at the ₹296 open",
              detail:
                "P&L = (₹296 − ₹320) × 100 = −₹24 × 100 = −₹2,400 (−7.50% loss on the ₹32,000 outlay)—even if a stop-loss order had been placed at ₹310, because no trading occurred between ₹320 and ₹296.",
            },
            {
              label: "Favourable opening gap comparison if news had lifted the open to ₹336",
              detail:
                "If positive news had instead pushed the pre-open equilibrium price to ₹336 (+₹16 gap, or +5.00%), selling 100 shares at ₹336 would have yielded (+₹16) × 100 = +₹1,600.",
            },
          ],
          interpretation:
            "In this hypothetical example, overnight news caused the pre-open auction to discover an opening price of ₹296 (−7.50% below the ₹320 prior close), producing an immediate −₹2,400 loss on 100 shares that bypassed any intermediate stop level.",
        },
      ],
    },
    {
      heading: "Practical timing considerations for beginners",
      blocks: [
        {
          type: "paragraph",
          text: "Understanding how each session behaves helps beginners avoid common order-placement mistakes:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Avoid unpriced market orders right at 9:15 AM:** Spreads can be wide in the first few minutes of continuous trading; using limit orders defines the worst price you are willing to accept.",
            "**Understand After Market Orders (AMOs):** Orders placed after market hours sit with your broker until the next trading day's pre-open or normal session and execute only if price and liquidity match.",
            "**Check broker intraday auto-square-off cut-offs:** Brokers close open intraday leveraged positions shortly before the 3:30 PM cash close (often around 3:15 PM to 3:20 PM), which can trigger automatic exits and charges if positions are left open.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Pre-open session",
      definition:
        "The 9:00 AM to 9:15 AM IST call-auction window on Indian exchanges that collects orders and discovers a single opening price before continuous trading begins.",
    },
    {
      term: "Continuous trading session",
      definition:
        "The main 9:15 AM to 3:30 PM IST equity market session in which buy and sell orders match continuously in real time.",
    },
    {
      term: "Overnight gap",
      definition:
        "A jump between one trading day's official closing price and the next trading day's opening price caused by news or order imbalances while the market was closed.",
    },
    {
      term: "After Market Order (AMO)",
      definition:
        "An order submitted through a broker outside regular market hours to be queued for the next trading session.",
    },
  ],
  commonMistakes: [
    "Placing market orders right at the 9:15 AM open without checking bid-ask spreads and early volatility.",
    "Assuming an After Market Order (AMO) executes immediately at night rather than waiting until the next trading session opens.",
    "Assuming a stop-loss order prevents losses when a stock gaps down overnight past the stop price.",
    "Leaving intraday leveraged trades open near 3:15 PM without knowing the broker's auto-square-off deadline and fees.",
  ],
  keyTakeaways: [
    "Indian cash equities trade in a 9:00 AM–9:15 AM pre-open session, a 9:15 AM–3:30 PM continuous session, followed by closing price determination and a brief post-close window.",
    "Opening and closing minutes typically carry higher volatility and wider spreads, while overnight news can create price gaps between sessions.",
    "Understanding market timings helps manage order execution and gap exposure, though no timing rule guarantees profitable trades.",
    "Verify current segment hours, closing auction rules, holiday calendars, and broker auto-square-off cut-offs with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the primary purpose of the 9:00 AM to 9:15 AM IST pre-open session on Indian stock exchanges?",
      options: [
        "To collect orders and discover a single equilibrium opening price before continuous trading starts at 9:15 AM",
        "To allow investors to trade continuously for 24 hours",
        "To guarantee that all limit orders execute at yesterday's closing price",
        "To settle mutual fund dividends",
      ],
      correctIndex: 0,
      explanation:
        "The pre-open call auction absorbs overnight order imbalances to establish an orderly opening price at 9:15 AM.",
    },
    {
      question:
        "What are the standard normal continuous trading hours (IST) for the Indian equity cash market on regular business days?",
      options: [
        "9:15 AM to 3:30 PM",
        "9:00 AM to 5:00 PM",
        "10:00 AM to 4:30 PM",
        "8:30 AM to 2:30 PM",
      ],
      correctIndex: 0,
      explanation:
        "Regular continuous trading in the NSE and BSE equity cash segment runs from 9:15 AM to 3:30 PM IST.",
    },
    {
      question:
        "A stock closes at ₹400 at 3:30 PM and opens the next morning at ₹376. What is the overnight gap in rupees and percentage?",
      options: [
        "−₹24 per share (−6.00%)",
        "+₹24 per share (+6.00%)",
        "−₹24 per share (−6.38%)",
        "−₹16 per share (−4.00%)",
      ],
      correctIndex: 0,
      explanation:
        "Gap = ₹376 − ₹400 = −₹24. Gap % = (−₹24 ÷ ₹400) × 100 = −6.00%.",
    },
    {
      question:
        "An investor buys 100 shares at ₹310, and the stock gaps down overnight to open at ₹296 where the investor sells. What is the P&L before charges?",
      options: ["−₹1,400", "+₹1,400", "−₹14", "−₹29,600"],
      correctIndex: 0,
      explanation:
        "(₹296 − ₹310) × 100 = −₹14 × 100 = −₹1,400.",
    },
    {
      question:
        "Why is placing an unpriced market order immediately at 9:15 AM risky for a beginner?",
      options: [
        "Because bid-ask spreads can be wide and prices can swing sharply in the opening minutes, leading to unexpected fill prices",
        "Because market orders are banned by SEBI after 9:15 AM",
        "Because market orders execute only at the previous day's low price",
        "Because brokerage charges are ten times higher at 9:15 AM",
      ],
      correctIndex: 0,
      explanation:
        "Early-session volatility and thinner initial order books can cause market orders to fill at unfavourable prices compared with limit orders.",
    },
  ],
  faqs: [
    {
      question: "Are the Indian stock exchanges open on Saturdays and Sundays?",
      answer:
        "No. NSE and BSE are closed on Saturdays, Sundays, and declared exchange holidays, except on rare exchange-announced special sessions such as Diwali Muhurat trading.",
    },
    {
      question: "Do equity futures and options close at the exact same time as cash shares?",
      answer:
        "Not always. Exchanges set specific closing and auction schedules for cash stocks, F&O contracts, and expiring contracts that can differ slightly and are updated via exchange circulars.",
    },
  ],
  related: [
  "beginner/understanding-the-stock-market/what-is-the-stock-market",
  "beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders",
  "beginner/stop-loss-orders/how-stop-loss-orders-work",
],
};