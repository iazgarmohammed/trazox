import type { Article } from "@/content/article-types";

export const whatIsBankNiftyArticle: Article = {
  slug: "what-is-bank-nifty",
  title: "What Is BANK NIFTY?",
  description:
    "Learn what BANK NIFTY is, how it tracks banking-sector stocks listed on NSE, how index point changes translate to rupee moves, and its key risks.",
  category: "indices",
  tags: ["bank nifty", "nifty bank", "indices", "nse", "banking sector"],
  featured: false,
  intro:
    "BANK NIFTY (officially Nifty Bank) is a benchmark stock market index that tracks banking-sector companies listed on the National Stock Exchange of India (NSE). It provides a single snapshot of how listed Indian banking stocks are performing, while carrying sector-concentration and derivative-leverage risks that never guarantee returns.",
  sections: [
    {
      heading: "What BANK NIFTY tracks on NSE",
      blocks: [
        {
          type: "paragraph",
          text: "**BANK NIFTY** is a sector-focused equity index published by NSE Indices that tracks banking-sector companies listed on **NSE**. Rather than representing the entire economy across manufacturing, technology, healthcare, and consumer goods, it concentrates strictly on eligible listed banks.",
        },
        {
          type: "paragraph",
          text: "Because banking stocks play a major role in Indian credit growth and market liquidity, market participants watch BANK NIFTY to gauge sentiment toward financial and banking shares. You cannot buy a bare index number directly; instead, exposure occurs through index funds, exchange-traded funds (ETFs), or derivative contracts linked to the index, subject to exchange and broker rules.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Index constituents, weights, and contract rules vary",
          text: "The constituent list, stock weights, periodic rebalancing rules, derivative lot sizes, margin norms, expiry schedules, and transaction charges vary and change over time. Check NSE, SEBI, or your broker for current methodology and contract specifications.",
        },
      ],
    },
    {
      heading: "How BANK NIFTY compares with a broad market index",
      blocks: [
        {
          type: "paragraph",
          text: "Comparing **BANK NIFTY** with a broad benchmark such as **NIFTY 50** clarifies why sector indices behave differently. A broad index spreads exposure across multiple industries, whereas a banking-sector index responds sharply to banking-specific catalysts such as policy interest-rate decisions, deposit and lending trends, credit quality news, and regulatory updates.",
        },
        {
          type: "table",
          caption: "Comparing BANK NIFTY with a broad equity benchmark",
          headers: ["Feature", "BANK NIFTY", "Broad market index (such as NIFTY 50)"],
          rows: [
            ["Sector scope", "Concentrated in banking-sector companies listed on NSE", "Diversified across multiple economic sectors"],
            ["Primary drivers", "Interest-rate expectations, credit growth, banking regulations", "Broad corporate earnings, macro trends, multi-sector flows"],
            ["Concentration profile", "Higher single-sector sensitivity", "Broader industry diversification"],
            ["Derivative participation", "Widely tracked in index futures and options (rules vary)", "Widely tracked in index futures and options (rules vary)"],
          ],
        },
        {
          type: "paragraph",
          text: "To learn more about broad indices and exchanges, see [How Do the NIFTY 50 and SENSEX Work?](/learn/beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work) and [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared).",
        },
      ],
    },
    {
      heading: "Worked example: index point changes and a losing derivative trade",
      blocks: [
        {
          type: "example",
          title: "Hypothetical index move and derivative loss on a banking index contract",
          scenario:
            "Suppose a hypothetical banking index level stands at 40,000 points (an invented illustrative figure, not a live or historical market quote), and assume a hypothetical lot of 15 units. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Percentage move if the hypothetical index rises from 40,000 to 40,600",
              detail:
                "Point change = 40,600 − 40,000 = +600 points. Percentage change = (600 ÷ 40,000) × 100 = +1.5%.",
            },
            {
              label: "Notional exposure for 1 hypothetical lot of 15 units at 40,000",
              detail:
                "Notional value = 40,000 × 15 = ₹6,00,000.",
            },
            {
              label: "Losing long futures case if the hypothetical index drops from 40,000 to 39,400",
              detail:
                "Point change = 39,400 − 40,000 = −600 points. Gross P&L = −600 × 15 = −₹9,000 before charges; if a trader had posted an assumed illustrative margin of ₹7,500, this −₹9,000 loss would exceed the margin put up by ₹1,500.",
            },
            {
              label: "Losing long call option case if a 40,200 call bought at ₹180 expires worthless",
              detail:
                "Upfront premium paid = 180 × 15 = ₹2,700. If the hypothetical index closes at 39,400 at expiry, payoff = max(0, 39,400 − 40,200) = ₹0 and net P&L = (0 − 180) × 15 = −₹2,700 (100% of premium paid lost).",
            },
          ],
          interpretation:
            "Because index contracts represent large notional values, a 1.5% swing translates into sizeable rupee gains or losses—and futures traders or uncovered option sellers can lose more than initial margin or collected premium.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about BANK NIFTY",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**BANK NIFTY reflects the entire Indian stock market.** It tracks banking-sector companies listed on NSE, so non-banking sectors can move very differently on the same day.",
            "**Index derivative losses stop at the initial margin deposited.** Futures traders and uncovered option sellers can lose more than initial margin or collected premium during sharp swings or overnight gaps, whereas a standalone long option buyer can lose at most the upfront premium paid.",
            "**Fixed lot sizes or expiry days never change.** Exchange contract specifications, lot sizes, and expiry calendars are revised periodically and must be checked directly with NSE or your broker.",
            "**Strong past banking rallies guarantee future gains.** Banking stocks remain exposed to credit cycles, interest-rate surprises, and regulatory shifts.",
          ],
        },
      ],
    },
    {
      heading: "Limits and risks of tracking or trading BANK NIFTY",
      blocks: [
        {
          type: "paragraph",
          text: "Single-sector concentration means **BANK NIFTY** can experience sharper swings around monetary policy announcements, banking earnings, or financial-sector news than a multi-sector index. When accessed through leveraged futures or options, rapid intraday moves or overnight gaps can magnify losses quickly.",
        },
        {
          type: "paragraph",
          text: "For related concepts on derivatives and risk control, read [What Are Futures Contracts?](/resources/articles/what-are-futures-contracts), [What Are Call and Put Options?](/resources/articles/what-are-call-and-put-options), and [How Does a Stop-Loss Work?](/resources/articles/how-does-a-stop-loss-work).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational content only",
          text: "This overview explains index structure and risks and does not recommend buying or selling any fund or derivative. For advice suited to your financial goals, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "BANK NIFTY is an NSE index that tracks banking-sector companies listed on the National Stock Exchange.",
    "Because it focuses on a single sector, it is more sensitive to interest-rate and banking-sector developments than a broad multi-sector index.",
    "Standalone long option buyers risk up to the upfront premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current index constituents, weights, lot sizes, margin rules, and expiry schedules with NSE, SEBI, or your broker.",
  ],
  faqs: [
    {
      question: "Can I buy BANK NIFTY shares directly like a single company stock?",
      answer:
        "No. BANK NIFTY is an index calculation rather than an individual company share; market participants access index exposure through index mutual funds, ETFs, or exchange-traded index derivatives.",
    },
    {
      question: "Why can BANK NIFTY move differently from NIFTY 50 on the same day?",
      answer:
        "BANK NIFTY tracks banking-sector companies listed on NSE, whereas NIFTY 50 spans multiple industries, so banking-specific news or rate expectations affect BANK NIFTY more directly.",
    },
    {
      question: "Who can lose more than the amount put up in index futures and options?",
      answer:
        "Futures traders and uncovered option sellers can lose more than initial margin or collected premium on sharp adverse moves, whereas a standalone long option buyer's loss is capped at the upfront premium paid.",
    },
  ],
  related: [
  "what-are-futures-contracts",
  "what-are-call-and-put-options",
],
  lessons: [
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "specialisations/futures-trading/futures-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};