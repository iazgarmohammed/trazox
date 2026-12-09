import type { Market } from "@/content/market-types";

export const sensexMarket: Market = {
  slug: "sensex",
  description:
    "A map of SENSEX: how BSE's flagship 30-company index is weighted by free-float market capitalisation, how index funds and derivatives track it, and its risks.",
  intro:
    "SENSEX is the flagship stock market index published by BSE that tracks 30 companies weighted by free-float market capitalisation. This page maps how the index is constructed, how market participants gain exposure to it, and where to study each concept in depth. It describes structure only and contains no live index levels, constituent names, or contract specifications.",
  definition:
    "**SENSEX** is a benchmark equity index published by **BSE** that tracks **30 companies** weighted by **free-float market capitalisation**. First compiled in **1986** with a **base year of 1978-79** and a **base value of 100**, its constituents are reviewed periodically to reflect eligible listed companies.",
  howItWorks: [
    {
      type: "paragraph",
      text: "An **index** summarizes the combined price movement of a defined basket of listed shares in a single number. **SENSEX** is published by [BSE](/markets/bse) and tracks **30 companies**; it was first compiled in **1986** using a **base year of 1978-79** and a **base value of 100**. Rather than staying static permanently, its constituents are reviewed periodically under published index methodology.",
    },
    {
      type: "paragraph",
      text: "SENSEX is weighted by **free-float market capitalisation**, which multiplies each company's share price by the number of shares considered available for public trading rather than counting locked-in promoter or strategic holdings. Because of this weighting, larger free-float companies exert a bigger influence on index movements than smaller constituents. For a full walkthrough of Indian benchmarks, read [How Do the NIFTY 50 and SENSEX Work?](/learn/beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work).",
    },
    {
      type: "table",
      caption: "Key structural features of SENSEX",
      headers: ["Structural element", "How SENSEX is defined"],
      rows: [
        ["Index publisher", "Published by BSE"],
        ["Basket size", "30 companies"],
        ["Weighting method", "Free-float market capitalisation"],
        ["Base reference", "Base year 1978-79 with a base value of 100; first compiled in 1986"],
        ["Maintenance", "Constituents are reviewed periodically"],
      ],
    },
    {
      type: "paragraph",
      text: "You cannot buy an index number directly in the cash equity market. Instead, investors and traders access SENSEX through passive index mutual funds and exchange-traded funds (ETFs) that replicate the basket, or through exchange-traded index futures and options. Derivative lot sizes, margin rules, expiry schedules, and transaction charges vary and change over time—check BSE, SEBI, or your broker for current rules.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Equity downturns and derivative leverage risk",
      text: "Broad equity indices can fall sharply during market downturns, reducing the value of index funds and ETFs. When accessed through leveraged index futures or options, losses can exceed initial margin or capital put up, and nothing here guarantees returns.",
    },
  ],
  concepts: [
    {
      title: "Free-float market capitalisation",
      text: "Free-float market capitalisation counts only shares readily available for public trading in the open market. Weighting the 30 companies by free-float value means companies with larger publicly tradable value carry greater weight in daily index moves.",
    },
    {
      title: "Base year and compilation history",
      text: "First compiled in 1986 with a base year of 1978-79 and a base value of 100, SENSEX provides a continuous historical reference scale against which later index levels are measured.",
    },
    {
      title: "Periodic constituent reviews",
      text: "Index eligibility and liquidity rules are applied during periodic reviews, where companies that no longer meet inclusion criteria are replaced by eligible candidates so the 30-company basket stays representative.",
    },
    {
      title: "Index funds and ETFs",
      text: "Index mutual funds and exchange-traded funds aim to mirror the performance of SENSEX by holding its underlying basket in matching proportions, subject to fund expenses and tracking error.",
    },
    {
      title: "Index futures and options",
      text: "Exchange-traded futures and options linked to SENSEX allow hedging or directional exposure without buying all 30 shares individually, but leverage magnifies losses rapidly when the index moves against a position.",
    },
  ],
  terminology: [
    { term: "Benchmark index", definition: "A standard market index used to measure broad market performance and evaluate fund returns." },
    { term: "Free-float market capitalisation", definition: "Share price multiplied by the number of shares available for public trading." },
    { term: "Base value", definition: "The starting index level assigned to the base period as a long-term reference point." },
    { term: "Index review", definition: "A scheduled evaluation in which index constituents are added or removed under published criteria." },
    { term: "Index ETF", definition: "An exchange-traded fund designed to track the return of a specific stock market index." },
    { term: "Tracking error", definition: "The divergence between an index fund's actual return and the benchmark index's return." },
  ],
  faqs: [
    {
      question: "How is SENSEX weighted?",
      answer:
        "SENSEX tracks 30 companies published by BSE and is weighted by free-float market capitalisation, meaning companies with larger publicly available share values have greater impact on index movements.",
    },
    {
      question: "What are the base year and base value of SENSEX?",
      answer:
        "SENSEX was first compiled in 1986 with a base year of 1978-79 and a base value of 100, as explained in [How Do the NIFTY 50 and SENSEX Work?](/learn/beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work).",
    },
    {
      question: "How is SENSEX different from NIFTY 50?",
      answer:
        "SENSEX is published by [BSE](/markets/bse) and tracks 30 companies, whereas [NIFTY 50](/markets/nifty-50) is published by [NSE](/markets/nse) and tracks 50 companies, both using free-float market capitalisation weighting.",
    },
  ],
  lessons: [
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
    "beginner/market-capitalisation/what-is-market-capitalisation",
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/introduction-to-risk/what-is-investment-risk",
  ],
  related: ["nifty-50", "bse", "indian-equity-market"],
  // Development only until reviewed. After you have checked every statement,
  // set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};