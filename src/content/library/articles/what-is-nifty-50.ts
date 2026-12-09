import type { Article } from "@/content/article-types";

export const whatIsNifty50Article: Article = {
  slug: "what-is-nifty-50",
  title: "What Is NIFTY 50?",
  description:
    "Learn what NIFTY 50 is, how free-float market capitalisation weighting works, see a worked index example, and understand index and derivative risks.",
  category: "indices",
  tags: ["nifty 50", "indices", "nse", "free float", "benchmark"],
  featured: false,
  intro:
    "NIFTY 50 is a benchmark stock market index published by the National Stock Exchange of India (NSE) that tracks 50 companies weighted by free-float market capitalisation. It serves as a broad barometer of Indian equity market movement, while remaining subject to equity volatility and derivative leverage risks without guaranteeing returns.",
  sections: [
    {
      heading: "What NIFTY 50 measures and its foundational structure",
      blocks: [
        {
          type: "paragraph",
          text: "**NIFTY 50** is a flagship equity index published by **NSE** that tracks **50 companies** listed on the exchange. It was constructed with a **base date of 3 November 1995** and a **base value of 1,000**, allowing long-term changes in the basket to be tracked consistently relative to that starting benchmark.",
        },
        {
          type: "paragraph",
          text: "Rather than remaining frozen forever, the index updates its basket at scheduled **index reviews**, where constituents can be added or removed according to published eligibility and liquidity methodology. You cannot purchase an index number directly; instead, market participants gain exposure through index funds, exchange-traded funds (ETFs), or exchange-traded index derivatives, subject to exchange and broker rules.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Constituents, weights, and contract rules vary",
          text: "Individual constituent names, sector weights, review schedules, derivative lot sizes, margin rules, expiry calendars, and transaction charges vary and change over time. Check NSE, SEBI, or your broker for current methodology and contract specifications.",
        },
      ],
    },
    {
      heading: "How free-float market capitalisation weighting works",
      blocks: [
        {
          type: "paragraph",
          text: "NIFTY 50 is weighted by **free-float market capitalisation** rather than total market capitalisation or equal weights. **Total market capitalisation** multiplies a company's share price by all issued shares, whereas **free-float market capitalisation** counts only shares readily available for public trading in the market, excluding locked-in promoter or strategic holdings under index rules.",
        },
        {
          type: "formula",
          name: "Free-float market capitalisation of a company",
          expression: "Free-float market cap = Share price × Free-float shares",
          variables: [
            { symbol: "Share price", meaning: "Market price per share of the company, in rupees" },
            { symbol: "Free-float shares", meaning: "Number of shares considered available for public trading under index methodology" },
          ],
        },
        {
          type: "paragraph",
          text: "Because weights depend on free-float market capitalisation, larger free-float companies exert a bigger pull on daily index points than smaller constituents. For deeper coverage of Indian equity benchmarks, read [How Do the NIFTY 50 and SENSEX Work?](/learn/beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work), [What Is Market Capitalisation?](/learn/beginner/market-capitalisation/what-is-market-capitalisation), and [What Is BANK NIFTY?](/resources/articles/what-is-bank-nifty).",
        },
      ],
    },
    {
      heading: "Worked example: free-float weighting and a losing derivative trade",
      blocks: [
        {
          type: "example",
          title: "Free-float index weight and a losing index derivative trade",
          scenario:
            "Suppose a simplified two-company hypothetical index uses free-float market capitalisation (all company names, share counts, prices, and index points are invented for illustration). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Company A free-float market capitalisation",
              detail:
                "Hypothetical Company A trades at ₹500 per share with 1,00,00,000 total shares and 60% free float (60,00,000 free-float shares): 500 × 60,00,000 = ₹3,00,00,00,000 (₹300 crore).",
            },
            {
              label: "Company B free-float market capitalisation and index weights",
              detail:
                "Hypothetical Company B trades at ₹250 per share with 2,00,00,000 total shares and 40% free float (80,00,000 free-float shares): 250 × 80,00,000 = ₹2,00,00,00,000 (₹200 crore). Combined free-float value = 300 + 200 = ₹500 crore, giving Company A a (300 ÷ 500) × 100 = 60% weight and Company B a (200 ÷ 500) × 100 = 40% weight.",
            },
            {
              label: "Losing long index futures case on a hypothetical 20,000 index level",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 25 units on a hypothetical index futures contract at 20,000 (notional value = 20,000 × 25 = ₹5,00,000) with an assumed illustrative margin of ₹5,000, and the hypothetical index drops to 19,700 (−300 points): gross P&L = −300 × 25 = −₹7,500—exceeding the ₹5,000 margin put up by ₹2,500.",
            },
            {
              label: "Losing long call option case on the same drop",
              detail:
                "If a trader instead bought 1 hypothetical lot of 25 units of a 20,100 call option at ₹90 per unit (90 × 25 = ₹2,250 upfront premium) and the hypothetical index closed at 19,700 at expiry, payoff = max(0, 19,700 − 20,100) = ₹0 and net P&L = (0 − 90) × 25 = −₹2,250 (100% of premium paid lost).",
            },
          ],
          interpretation:
            "Free-float weighting ties index movement to publicly tradable market value, while index derivatives multiply point swings by the contract lot size—allowing futures traders and uncovered option sellers to lose more than initial margin or collected premium.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about NIFTY 50",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**All 50 companies move the index equally.** Because NIFTY 50 is weighted by free-float market capitalisation, large free-float constituents move the index far more than smaller ones.",
            "**The 50 companies in NIFTY 50 never change.** Constituents change periodically at index reviews when companies enter or exit based on published criteria.",
            "**Index derivative losses stop at initial margin.** Futures traders and uncovered option sellers can lose more than initial margin or collected premium during sharp drops or overnight gaps, whereas a standalone long option buyer can lose at most the upfront premium paid.",
            "**Long-term index history guarantees gains over every holding period.** Equity indices can experience prolonged drawdowns and sharp declines.",
          ],
        },
      ],
    },
    {
      heading: "Limits and risks of using NIFTY 50",
      blocks: [
        {
          type: "paragraph",
          text: "Because **NIFTY 50** tracks 50 large companies weighted by free-float market capitalisation, it does not represent small-cap or mid-cap stocks directly, and heavily weighted sectors or companies can dominate index swings. Trading leveraged index futures or options adds rapid drawdown risk if position sizes are too large.",
        },
        {
          type: "paragraph",
          text: "For related concepts, explore [What Are Futures Contracts?](/resources/articles/what-are-futures-contracts), [What Are Call and Put Options?](/resources/articles/what-are-call-and-put-options), and [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational information only",
          text: "This article explains how NIFTY 50 is structured and does not recommend buying or selling any fund or derivative. For advice suited to your financial situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "NIFTY 50 is published by NSE, tracks 50 companies, and is weighted by free-float market capitalisation.",
    "It uses a base date of 3 November 1995 with a base value of 1,000, and its constituents change at periodic reviews.",
    "Standalone long option buyers risk up to the upfront premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current index methodology, lot sizes, margin rules, and charges with NSE, SEBI, or your broker.",
  ],
  faqs: [
    {
      question: "How is NIFTY 50 weighted?",
      answer:
        "NIFTY 50 is weighted by free-float market capitalisation, meaning companies with larger publicly tradable market values carry greater weight in index movements.",
    },
    {
      question: "Do the 50 companies in NIFTY 50 stay the same forever?",
      answer:
        "No. NSE reviews the index periodically under its published methodology, adding eligible companies and removing companies that no longer meet inclusion criteria.",
    },
    {
      question: "Who can lose more than the amount put up when trading index derivatives?",
      answer:
        "Futures traders and uncovered option sellers can lose more than initial margin or collected premium on sharp adverse moves, whereas a standalone long option buyer's maximum loss is capped at the upfront premium paid.",
    },
  ],
  related: [
    "what-is-bank-nifty",
    "what-are-futures-contracts",
    "what-are-call-and-put-options",
  ],
  lessons: [
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
    "beginner/market-capitalisation/what-is-market-capitalisation",
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};