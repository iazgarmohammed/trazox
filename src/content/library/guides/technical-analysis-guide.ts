import type { Guide } from "@/content/guide-types";

export const technicalAnalysisGuide: Guide = {
  slug: "technical-analysis-guide",
  title: "Technical Analysis Guide",
  description:
    "An ordered path through technical analysis: price action, support and resistance, trendlines, chart patterns, indicators, volume, and failure cases.",
  intro:
    "Price charts can make past market moves look neat in hindsight, yet real-time chart reading involves ambiguity, false signals, and risk of loss. This guide gives you an ordered path through technical analysis concepts, how to read them alongside their limits, and where each idea fits in TRAZOX lessons. Nothing in this guide claims any indicator or pattern predicts price, promises profit, or recommends buying or selling.",
  audience:
    "Adult Indian learners who know basic market terms and want a structured sequence through chart structure, patterns, indicators, and failure limits.",
  sections: [
    {
      heading: "How to use this guide",
      blocks: [
        {
          type: "paragraph",
          text: "This guide sets out an order for working through TRAZOX lessons on technical analysis so you build foundational chart habits before looking at layered indicators or setups. Read the sections and the reading path in order first, then revisit individual lessons whenever you want to review a concept or worked example.",
        },
        {
          type: "paragraph",
          text: "Treat chart tools as structured ways to organize historical price and volume data, not as crystal balls or instructions to trade. Whenever a term is unfamiliar, check the [glossary](/resources/glossary) or open the linked lesson for a full explanation.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Chart tools carry risk and never guarantee outcomes",
          text: "No chart pattern, trendline, or indicator predicts future prices or eliminates the risk of loss. Prices can move sharply against a chart setup, and in leveraged futures or uncovered options, losses can exceed initial margin or collected premium.",
        },
      ],
    },
    {
      heading: "Step 1: Start with candles, timeframes, and raw price structure",
      blocks: [
        {
          type: "paragraph",
          text: "Begin by reading raw price behaviour before adding any overlay or oscillator. A **candlestick** summarizes four prices—open, high, low, and close—over a chosen **timeframe**, showing where buyers and sellers opened, pushed, and finished that period. Comparing a shorter timeframe against a longer timeframe helps put a single move into wider context without turning short-term noise into a certainty.",
        },
        {
          type: "paragraph",
          text: "Even on a clean chart, execution details matter: bid-ask spreads, slippage, and order book depth sit behind every tick on the screen, and market rules, circuit limits, and charges vary across exchanges and segments and change over time. Check NSE, BSE, SEBI, or your broker for current operational rules.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "What four price points does a candlestick summarize over a chosen timeframe?",
            "Why can a move look decisive on a short timeframe while sitting inside a broader range on a longer timeframe?",
            "Why does a chart price alone not capture bid-ask spread, slippage, or trading charges?",
          ],
        },
      ],
    },
    {
      heading: "Step 2: Map support, resistance, ranges, and trendlines",
      blocks: [
        {
          type: "paragraph",
          text: "Once you can read candles and timeframes, examine where price has repeatedly paused, reversed, or moved directionally. **Support** refers to price zones where buying interest has previously appeared or stabilized declines, while **resistance** refers to zones where selling pressure has previously capped advances or prompted pullbacks.",
        },
        {
          type: "paragraph",
          text: "Markets often alternate between **trending** phases (making higher highs and higher lows or lower highs and lower lows) and **trading ranges** (oscillating between upper and lower boundaries). Drawing **trendlines** or range levels involves subjective judgment—different traders can draw slightly different lines on the same chart, and a level that held twice can break cleanly on the third test.",
        },
        {
          type: "table",
          caption: "Chart structures, what learners look for, and core limits",
          headers: ["Chart structure", "How it is described", "Key limit to remember"],
          rows: [
            ["Support and resistance", "Price zones where prior reactions or pauses clustered", "Zones are not brick walls; price can pierce through on news or thin liquidity"],
            ["Trading range", "Price moving back and forth between upper and lower bounds", "Breakouts can fail and snap back into the range, trapping breakout entries"],
            ["Trendline", "A line connecting series of swing highs or swing lows", "Subjective to draw and broken regularly when momentum shifts or gaps occur"],
          ],
        },
      ],
    },
    {
      heading: "Step 3: Study chart patterns alongside their failure cases",
      blocks: [
        {
          type: "paragraph",
          text: "Next, look at **chart patterns**—visual groupings of swings such as triangles, flags, channels, or double tops and bottoms that traders use to describe price compression or reversal attempts. Naming a shape on a historical chart is far easier than knowing in real time whether price will follow through or reverse.",
        },
        {
          type: "paragraph",
          text: "Every pattern has limits: symmetry is often approximate, overnight gaps can skip right past a pattern boundary, and **false breakouts** happen frequently when price briefly pokes past a boundary and falls back inside. Always pair pattern study with concrete risk limits rather than assuming a pattern completes as drawn.",
        },
        {
          type: "example",
          title: "Hypothetical range breakout failure on hypothetical Sabarmati Cements",
          scenario:
            "Suppose shares of hypothetical Sabarmati Cements trade in a range between ₹280 support and ₹300 resistance (all names and prices are invented). A trader buys 100 shares at ₹302 on an apparent breakout above ₹300 with a stop-loss at ₹294, assuming an illustrative round-trip cost of ₹80.",
          steps: [
            {
              label: "Initial breakout position and planned stop distance",
              detail:
                "Entry = ₹302 for 100 shares (₹30,200 notional). Stop-loss = ₹294, giving a per-share stop distance of 302 − 294 = ₹8 and a planned gross loss of 8 × 100 = ₹800.",
            },
            {
              label: "Failure case when the breakout reverses back below ₹300 to hit ₹294",
              detail:
                "Price fails to hold above ₹300, falls back through the range top, and exits at ₹294: gross P&L = (294 − 302) × 100 = −₹800, and net P&L after ₹80 cost = −800 − 80 = −₹880.",
            },
            {
              label: "Worse gap-down failure if price opens at ₹286 instead of ₹294",
              detail:
                "If adverse news gaps the stock down to ₹286 past the ₹294 stop, gross P&L = (286 − 302) × 100 = −16 × 100 = −₹1,600, and net P&L after ₹80 cost = −1,600 − 80 = −₹1,680.",
            },
          ],
          interpretation:
            "A breakout above ₹300 does not guarantee continued upside; when momentum fades or a gap occurs, a failed breakout produces a loss—and can exceed the planned stop if price gaps past it.",
        },
      ],
    },
    {
      heading: "Step 4: Learn indicators and volume without treating them as signals",
      blocks: [
        {
          type: "paragraph",
          text: "After reading raw price swings, move to **technical indicators**—mathematical formulas applied to past prices (and sometimes volume), such as moving averages or momentum oscillators—and **volume** (the number of shares or contracts traded over a period). Moving averages smooth past prices to show average direction over a lookback window, while oscillators compare recent price changes against a recent window.",
        },
        {
          type: "paragraph",
          text: "Because most indicators are calculated from past prices, they are inherently **lagging** or range-bound in their math; they do not predict future prices. In a strong trend an oscillator can stay 'overbought' or 'oversold' far longer than expected, while in a choppy sideways market a moving average crossover can whipsaw repeatedly with small losses and recurring costs.",
        },
        {
          type: "formula",
          name: "Simple moving average (SMA) over N periods",
          expression: "SMA = (P1 + P2 + ... + Pn) ÷ N",
          variables: [
            { symbol: "P1 ... Pn", meaning: "Closing prices across the N most recent periods, in rupees" },
            { symbol: "N", meaning: "Number of periods included in the moving average calculation" },
          ],
        },
        {
          type: "example",
          title: "Hypothetical 5-period SMA calculation and whipsaw failure",
          scenario:
            "Consider five hypothetical daily closing prices for a stock: ₹100, ₹104, ₹102, ₹108, and ₹106. Suppose a trader buys 50 shares at ₹106 when price sits above the moving average, sets a stop-loss at ₹102, and faces ₹60 in illustrative round-trip costs.",
          steps: [
            {
              label: "Sum of the 5 closing prices and 5-period SMA",
              detail:
                "Sum = 100 + 104 + 102 + 108 + 106 = 520. SMA = 520 ÷ 5 = ₹104.00 (check: 104 × 5 = 520).",
            },
            {
              label: "Whipsaw loss if price drops back to ₹102 and stops out",
              detail:
                "Gross P&L on 50 shares = (102 − 106) × 50 = −4 × 50 = −₹200. Net P&L after ₹60 cost = −200 − 60 = −₹260.",
            },
            {
              label: "Why indicator-only rules can struggle in choppy markets",
              detail:
                "If choppy prices repeatedly cross above and below a short moving average without a sustained trend, small losses plus recurring round-trip costs accumulate across consecutive trades.",
            },
          ],
          interpretation:
            "A moving average summarizes past closes (₹104.00 here) and smooths noise, but it does not prevent reversals, whipsaws, or losses when price rolls over.",
        },
      ],
    },
    {
      heading: "Step 5: Integrate chart reading with risk rules and market context",
      blocks: [
        {
          type: "paragraph",
          text: "Technical analysis is only one piece of market study. Chart levels and indicators do not account for company fundamentals, sudden corporate announcements, macroeconomic shifts, or how much capital you can afford to lose on a single idea.",
        },
        {
          type: "paragraph",
          text: "Before acting on any chart concept in practice, connect your study to the [Risk Management Guide](/resources/guides/risk-management-guide) and the [Stock Market Beginner Guide](/resources/guides/stock-market-beginner-guide). Keep any early practice small, test ideas across full market conditions rather than a few cherry-picked examples, and never treat short-term results as proof of skill.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Candlesticks, timeframes, support and resistance, chart patterns, volume, and indicators organize historical market data—none of them predicts future prices.",
    "Chart patterns and trendlines involve subjective interpretation and can fail through false breakouts, reversals, or overnight gaps.",
    "Moving averages and oscillators are derived from past data and can whipsaw in sideways markets or stay extended during strong trends.",
    "Volume and liquidity help gauge participation, but higher volume does not guarantee price direction or execution quality.",
    "Always pair chart study with position sizing, stop-loss awareness, and realistic cost checks, and verify exchange or broker rules directly.",
    "Nothing in this guide guarantees profit or acts as investment advice; consult a SEBI-registered investment adviser for personal guidance.",
  ],
  readingPath: [
    {
      lesson: "intermediate/support-and-resistance/support-and-resistance-explained",
      why: "Learn how prior price reactions form support and resistance zones and why those zones can break.",
    },
    {
      lesson: "intermediate/chart-patterns/chart-patterns-explained",
      why: "Examine common continuation and reversal chart shapes along with their failure and false-signal risks.",
    },
    {
      lesson: "intermediate/volume-analysis/volume-analysis-explained",
      why: "See how trading volume accompanies price moves and why volume alone does not guarantee direction.",
    },
    {
      lesson: "intermediate/moving-averages/moving-averages-explained",
      why: "Learn how moving averages smooth past prices and why they lag or whipsaw in choppy conditions.",
    },
    {
      lesson: "expert/position-sizing/position-sizing-explained",
      why: "Connect chart stop levels to unit size so a failed chart setup stays within a planned rupee risk limit.",
    },
  ],
  faqs: [
    {
      question: "Do technical indicators or chart patterns predict future prices?",
      answer:
        "No. Chart patterns, trendlines, and technical indicators summarize or transform past price and volume data; they do not predict future prices or guarantee profitable trades.",
    },
    {
      question: "Why do chart setups and indicators fail in real trading?",
      answer:
        "Setups can fail due to false breakouts, sudden news or overnight gaps, thin liquidity, sideways chop causing whipsaws, and trading costs—none of which any indicator or pattern removes.",
    },
    {
      question: "Does this guide recommend specific chart strategies or trades?",
      answer:
        "No. It presents no strategy or indicator as guaranteed or recommended and is strictly educational; consult a SEBI-registered investment adviser for advice suited to your personal situation.",
    },
  ],
  related: ["stock-market-beginner-guide", "risk-management-guide"],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};