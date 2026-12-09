import type { Article } from "@/content/article-types";

export const intradayVsSwingTradingArticle: Article = {
  slug: "intraday-vs-swing-trading",
  title: "Intraday Trading vs Swing Trading",
  description:
    "Compare intraday trading and swing trading across holding period, overnight gap risk, transaction costs, and time commitment with a worked rupee example.",
  category: "trading-styles",
  tags: ["intraday trading", "swing trading", "trading styles", "overnight risk", "holding period"],
  featured: false,
  intro:
    "Intraday trading opens and closes all positions within the same trading session, whereas swing trading holds positions across multiple days or weeks to capture broader price swings. Choosing between them trades overnight gap exposure and wider stop distances against higher transaction frequency, intrabar speed, and cost drag, with neither style guaranteeing profit.",
  sections: [
    {
      heading: "Core difference: session boundaries and holding window",
      blocks: [
        {
          type: "paragraph",
          text: "**Intraday trading** restricts every trade to a single regular market day—for example, entering after the market opens and squaring off before the session closes. Because nothing is carried past the closing bell, an intraday trader avoids overnight news shocks and next-morning opening price gaps.",
        },
        {
          type: "paragraph",
          text: "**Swing trading** aims to capture multi-day directional waves between support, resistance, trend pullbacks, or range breakouts. Positions stay open across two or more sessions—and sometimes across weekends—trading off live screen-watching during every minute for exposure to overnight developments.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Margin norms, auto-square-off cut-offs, and charges vary",
          text: "Peak margin rules, cash intraday versus delivery margins, broker auto-square-off deadlines, MTF interest rates, lot sizes, and statutory levies vary across segments and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Side-by-side comparison of intraday and swing trading",
      blocks: [
        {
          type: "table",
          caption: "Key operational differences between intraday trading and swing trading",
          headers: ["Dimension", "Intraday trading", "Swing trading"],
          rows: [
            ["Holding duration", "Minutes to hours within one session; squared off before close", "Two days to several weeks across multiple sessions"],
            ["Overnight gap risk", "None once squared off before market close", "Exposed to overnight earnings, global cues, and opening gaps"],
            ["Typical target and stop size", "Smaller rupee moves per trade, tighter stops", "Larger multi-day swings, wider stops, smaller unit size for same risk"],
            ["Cost and slippage sensitivity", "Very high—frequent trades and small moves amplify friction", "Moderate—fewer trades and larger swings absorb fixed charges more easily"],
            ["Screen-time demand", "Continuous monitoring during market hours", "End-of-day chart review with periodic order checks"],
          ],
        },
        {
          type: "paragraph",
          text: "To study each style in greater depth, see [Intraday Trading Introduction](/learn/specialisations/intraday-trading/intraday-trading-introduction) and [Swing Trading Introduction](/learn/specialisations/swing-trading/swing-trading-introduction). For how session windows shape opening and closing moves, read [Trading Sessions and Market Timings](/learn/beginner/trading-sessions-and-market-timings/trading-sessions-and-market-timings).",
        },
      ],
    },
    {
      heading: "Worked example: cost drag versus overnight gap on hypothetical Cauvery Power Ltd",
      blocks: [
        {
          type: "example",
          title: "Comparing an intraday sequence and a multi-day swing trade on 100 units",
          scenario:
            "Suppose a trader compares two approaches on hypothetical Cauvery Power Ltd (100 units per trade, with an assumed illustrative round-trip charge of ₹120 per completed trade): an intraday approach taking small moves, and a swing approach holding across sessions. Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Intraday small-move cost drag",
              detail:
                "Suppose an intraday long trade enters at ₹300 and exits at ₹302 for a gross gain of (302 − 300) × 100 = ₹200. After ₹120 in round-trip charges, net P&L is 200 − 120 = +₹80 (charges took 60% of the gross gain).",
            },
            {
              label: "Intraday losing trade",
              detail:
                "Suppose a second intraday trade enters long at ₹305 and stops out at ₹298. Gross P&L is (298 − 305) × 100 = −₹700, and net P&L is −700 − 120 = −₹820, leaving the two-trade session at 80 − 820 = −₹740 net.",
            },
            {
              label: "Swing trade favourable multi-day move",
              detail:
                "Suppose a swing trader buys 100 units at ₹300 with a planned stop at ₹288 (1,200 planned risk) and sells four sessions later at ₹322. Gross P&L is (322 − 300) × 100 = +₹2,200, and net P&L is 2,200 − 120 = +₹2,080.",
            },
            {
              label: "Swing trade overnight gap-down losing case",
              detail:
                "Suppose instead overnight news gaps the stock open at ₹280—below the ₹288 stop—where the swing trader exits. Gross P&L is (280 − 300) × 100 = −₹2,000, and net P&L is −2,000 − 120 = −₹2,120—losing ₹920 more than the ₹1,200 planned stop.",
            },
          ],
          interpretation:
            "Intraday trading avoided the overnight gap but suffered heavy percentage fee drag on a ₹2 move, while swing trading captured larger moves when trends held but suffered a worse-than-planned −₹2,120 loss when an overnight gap jumped past the stop.",
        },
      ],
    },
    {
      heading: "Common misunderstandings when choosing a style",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Intraday trading is safer because you close every day in cash.** Removing overnight gaps does not remove fast intrabar spikes, overtrading, or leverage risk.",
            "**Swing trading is effortless passive income.** Multi-day positions still require position sizing, event awareness, and discipline when overnight gaps hit stops.",
            "**You can use the same quantity for intraday and swing setups.** Wider multi-day stops require smaller unit or lot sizes to keep rupee risk consistent.",
            "**Leveraged derivative losses stop at initial margin.** On futures or uncovered options in either style, sharp moves or gaps can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
    {
      heading: "Limits of both trading styles",
      blocks: [
        {
          type: "paragraph",
          text: "Neither intraday nor swing trading creates an edge by itself. Intraday performance can erode rapidly in low-volatility ranges where spreads and charges exceed average bar ranges, while swing performance suffers during choppy, news-driven markets filled with overnight reversals.",
        },
        {
          type: "paragraph",
          text: "For related planning tools, see [What Is the Risk-to-Reward Ratio?](/resources/articles/what-is-risk-to-reward-ratio), [How Does a Stop-Loss Work?](/resources/articles/how-does-a-stop-loss-work), and [Position Sizing Explained](/learn/expert/position-sizing/position-sizing-explained).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational content only",
          text: "Choosing a holding period does not guarantee profitable trades or prevent capital loss. For advice suited to your personal finances, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Intraday trading opens and closes all positions within one session, eliminating overnight gap exposure at the cost of higher fee sensitivity and screen time.",
    "Swing trading holds positions across multiple days or weeks to target wider price swings, accepting overnight and weekend gap risk.",
    "Because swing stops are typically wider than intraday stops, position sizes must be scaled down to keep rupee risk controlled.",
    "Neither style guarantees profit, and leveraged positions in either style can lose more than initial margin or capital put up.",
  ],
  faqs: [
    {
      question: "Which is better for a beginner: intraday trading or swing trading?",
      answer:
        "Neither is automatically better—intraday trading demands rapid decisions and tight cost control, while swing trading requires patience and tolerance for overnight gaps. Beginners often start by studying risk sizing and paper-testing rules before committing capital, or consulting a SEBI-registered investment adviser.",
    },
    {
      question: "What happens if an intraday trade is not closed before the market closes?",
      answer:
        "Brokers run an automated square-off shortly before market close to close open intraday positions at prevailing market prices, which can result in slippage and additional square-off charges.",
    },
    {
      question: "Can a stop-loss protect a swing trade from an overnight gap?",
      answer:
        "No. A stop-loss triggers only after trading resumes at or past the trigger price, so if a stock opens well below your stop after overnight news, the exit fills near the lower opening price.",
    },
  ],
  related: [
  "how-does-a-stop-loss-work",
  "what-is-risk-to-reward-ratio",
],
  lessons: [
    "specialisations/intraday-trading/intraday-trading-introduction",
    "specialisations/swing-trading/swing-trading-introduction",
    "beginner/trading-sessions-and-market-timings/trading-sessions-and-market-timings",
    "expert/position-sizing/position-sizing-explained",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};