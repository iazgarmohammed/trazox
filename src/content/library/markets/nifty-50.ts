import type { Market } from "@/content/market-types";

export const nifty50Market: Market = {
  slug: "nifty-50",
  description:
    "A map of NIFTY 50: how NSE's flagship 50-company index is weighted by free-float market capitalisation, how index funds and derivatives track it, and its risks.",
  intro:
    "NIFTY 50 is the flagship stock market index published by the National Stock Exchange of India (NSE) that tracks 50 companies weighted by free-float market capitalisation. This page maps how the index is constructed, how market participants gain exposure to it, and where to study each concept in depth. It describes structure only and contains no live index levels, constituent names, or contract specifications.",
  definition:
    "**NIFTY 50** is a benchmark equity index published by **NSE** that tracks **50 companies** weighted by **free-float market capitalisation**. Constructed with a **base date of 3 November 1995** and a **base value of 1,000**, its constituents change at periodic reviews to reflect eligible listed companies.",
  howItWorks: [
    {
      type: "paragraph",
      text: "An **index** summarizes the combined price movement of a defined basket of shares in a single number. **NIFTY 50** is published by the National Stock Exchange of India (NSE) and tracks **50 companies** using a **base date of 3 November 1995** and a **base value of 1,000**. Rather than staying static permanently, its constituents change at periodic reviews under published index methodology.",
    },
    {
      type: "paragraph",
      text: "NIFTY 50 is weighted by **free-float market capitalisation**, which multiplies each company's share price by the number of shares considered available for public trading rather than counting locked-in promoter or strategic holdings. Because of this weighting, larger free-float companies exert a bigger influence on index movements than smaller constituents. For a full walkthrough of Indian benchmarks, read [How Do the NIFTY 50 and SENSEX Work?](/learn/beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work).",
    },
    {
      type: "table",
      caption: "Key structural features of NIFTY 50",
      headers: ["Structural element", "How NIFTY 50 is defined"],
      rows: [
        ["Index publisher", "Published by NSE"],
        ["Basket size", "50 companies"],
        ["Weighting method", "Free-float market capitalisation"],
        ["Base reference", "Base date 3 November 1995 with a base value of 1,000"],
        ["Maintenance", "Constituents change at periodic reviews"],
      ],
    },
    {
      type: "paragraph",
      text: "You cannot buy an index number directly in the cash equity market. Instead, investors and traders access NIFTY 50 through passive index mutual funds and exchange-traded funds (ETFs) that replicate the basket, or through exchange-traded index futures and options. Derivative lot sizes, margin rules, expiry schedules, and transaction charges vary and change over time—check NSE, SEBI, or your broker for current rules.",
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
      text: "Free-float market capitalisation counts only shares readily available for public trading in the open market. Weighting the 50 companies by free-float value means companies with larger publicly tradable value carry greater weight in daily index moves.",
    },
    {
      title: "Base date and base value",
      text: "NIFTY 50 uses a base date of 3 November 1995 and a base value of 1,000 as its reference anchor. Comparing later index levels against that base shows how the combined free-float value of the basket has evolved over time.",
    },
    {
      title: "Periodic index reviews",
      text: "Index eligibility and liquidity rules are applied during periodic reviews, where companies that no longer qualify are replaced by eligible candidates so the basket continues to reflect the market.",
    },
    {
      title: "Index funds and ETFs",
      text: "Index funds and exchange-traded funds aim to mirror the performance of NIFTY 50 by holding its underlying basket in matching proportions, subject to fund expenses and tracking error.",
    },
    {
      title: "Index futures and options",
      text: "Exchange-traded futures and options linked to NIFTY 50 allow hedging or directional exposure without buying all 50 shares individually, but leverage magnifies losses rapidly when the index moves against a position.",
    },
  ],
  terminology: [
    { term: "Benchmark index", definition: "A standard market index used to measure broad market performance and evaluate fund returns." },
    { term: "Free-float market capitalisation", definition: "Share price multiplied by the number of shares available for public trading." },
    { term: "Base value", definition: "The starting index level assigned on the base date as a long-term reference point." },
    { term: "Index review", definition: "A scheduled evaluation in which index constituents are added or removed under published criteria." },
    { term: "Index ETF", definition: "An exchange-traded fund designed to track the return of a specific stock market index." },
    { term: "Tracking error", definition: "The divergence between an index fund's actual return and the benchmark index's return." },
  ],
  faqs: [
    {
      question: "How is NIFTY 50 weighted?",
      answer:
        "NIFTY 50 tracks 50 companies published by NSE and is weighted by free-float market capitalisation, meaning companies with larger publicly available share values have greater impact on index movements.",
    },
    {
      question: "What are the base date and base value of NIFTY 50?",
      answer:
        "NIFTY 50 has a base date of 3 November 1995 and a base value of 1,000, as explained in [How Do the NIFTY 50 and SENSEX Work?](/learn/beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work).",
    },
    {
      question: "How is NIFTY 50 different from SENSEX and BANK NIFTY?",
      answer:
  "NIFTY 50 is published by NSE and tracks 50 companies across sectors, whereas SENSEX is published by BSE and tracks 30 companies. BANK NIFTY tracks banking-sector companies listed on NSE.",
    },
  ],
  lessons: [
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
    "beginner/market-capitalisation/what-is-market-capitalisation",
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/introduction-to-risk/what-is-investment-risk",
  ],
  related: ["bank-nifty"],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};