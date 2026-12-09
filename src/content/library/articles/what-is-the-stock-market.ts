import type { Article } from "@/content/article-types";

export const whatIsTheStockMarketArticle: Article = {
  slug: "what-is-the-stock-market",
  title: "What Is the Stock Market?",
  description:
    "Learn what the stock market is, how primary and secondary markets work on NSE and BSE, see a worked share example, and understand market risks.",
  category: "basics",
  tags: ["stock market", "shares", "equity", "nse", "bse", "investing"],
  featured: false,
  intro:
    "The stock market is an organized system of exchanges and participants where shares of publicly listed companies are issued, bought, and sold. It helps businesses raise long-term capital and lets investors trade ownership stakes at transparent prices, while carrying price fluctuation and capital-loss risks without guaranteeing returns.",
  sections: [
    {
      heading: "What the stock market does in plain terms",
      blocks: [
        {
          type: "paragraph",
          text: "A **share** (or **equity**) represents a unit of ownership in a company. The **stock market** brings together companies seeking capital, investors looking to deploy savings, and regulated **stock exchanges**—such as **NSE** (National Stock Exchange) and **BSE** (Bombay Stock Exchange) in India—that match buy and sell orders under transparent rules.",
        },
        {
          type: "paragraph",
          text: "Rather than a single physical building where people shout prices, modern stock markets operate through electronic order books. Registered **stockbrokers** route orders from individuals and institutions to the exchange, while **depositories** hold shares electronically in a **Demat account**.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Market timings, settlement rules, and charges vary",
          text: "Trading session timings, settlement cycles, circuit-limit bands, margin rules, and statutory taxes or brokerage charges vary across segments and change over time. Verify current details with NSE, BSE, SEBI, or your broker.",
        },
      ],
    },
    {
      heading: "Primary market versus secondary market",
      blocks: [
        {
          type: "paragraph",
          text: "The stock market operates in two connected stages: the **primary market**, where a company first issues new shares to investors—such as through an **Initial Public Offering (IPO)**—to raise funds directly for the business, and the **secondary market**, where existing shares trade between investors on an exchange without cash going to the company on every trade.",
        },
        {
          type: "table",
          caption: "Comparing the primary market and the secondary market",
          headers: ["Dimension", "Primary market", "Secondary market"],
          rows: [
            ["Main purpose", "Companies issue new shares to raise capital", "Investors buy and sell existing listed shares"],
            ["Who receives the money", "The issuing company (or selling shareholders in an offer)", "The investor who sold the shares on the exchange"],
            ["How prices are set", "Issue price or book-building band set before listing", "Continuous supply and demand on the exchange order book"],
            ["Typical role for investors", "Subscribing to new public offerings", "Ongoing trading, portfolio building, and exiting positions"],
          ],
        },
        {
          type: "paragraph",
          text: "To explore market structure and accounts in more depth, read [What Is the Stock Market?](/learn/beginner/understanding-the-stock-market/what-is-the-stock-market), [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared), and [Demat and Trading Accounts Explained](/learn/beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained).",
        },
      ],
    },
    {
      heading: "Worked example: buying shares, price swings, and a losing outcome",
      blocks: [
        {
          type: "example",
          title: "Owning 50 shares of hypothetical Cauvery Power Ltd across two scenarios",
          scenario:
            "Suppose an investor buys 50 shares of hypothetical Cauvery Power Ltd on the secondary market at ₹400 per share, with an assumed illustrative round-trip transaction cost of ₹80. Ignore actual tax slabs and statutory rates.",
          steps: [
            {
              label: "Initial capital deployed",
              detail: "Purchase value = 50 × 400 = ₹20,000 before charges.",
            },
            {
              label: "Losing case if business outlook weakens and shares are sold at ₹340",
              detail:
                "Sale value = 50 × 340 = ₹17,000. Gross P&L = 17,000 − 20,000 = −₹3,000, and net P&L after ₹80 charges = −3,000 − 80 = −₹3,080 (−15.4% on ₹20,000).",
            },
            {
              label: "Favourable comparison if company performance improves and shares are sold at ₹460",
              detail:
                "Sale value = 50 × 460 = ₹23,000. Gross P&L = 23,000 − 20,000 = +₹3,000, and net P&L after ₹80 charges = 3,000 − 80 = +₹2,920.",
            },
          ],
          interpretation:
            "Share prices reflect shifting expectations of company earnings and market sentiment. While rising prices can grow capital, falling prices or weak earnings can reduce share value and create real losses.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about the stock market",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Every daily share trade sends money directly to the company.** Once shares list on the secondary market, trades transfer shares and cash between buyers and sellers rather than funding the company directly.",
            "**The stock market is a shortcut to quick gains.** Share prices fluctuate daily, and short-term trading or unresearched bets can lead to steep losses.",
            "**A low share price means a company is cheap or safe.** A ₹20 share can be overvalued or financially distressed, while a ₹2,000 share can represent a profitable business—total valuation depends on shares outstanding and earnings.",
            "**Using leverage in stocks or derivatives caps loss at your initial deposit.** In leveraged products such as futures or uncovered options, losses can exceed initial margin or capital put up.",
          ],
        },
      ],
    },
    {
      heading: "Limits and risks of participating in the stock market",
      blocks: [
        {
          type: "paragraph",
          text: "Equity markets involve **market risk** (broad index downturns), **company-specific risk** (poor earnings, governance issues, or sector disruption), and **liquidity risk** (wide bid-ask spreads in thinly traded shares). Even diversified share portfolios can experience prolonged drawdowns.",
        },
        {
          type: "paragraph",
          text: "For related foundational guides, see [What Is Investment Risk?](/learn/beginner/introduction-to-risk/what-is-investment-risk), [Trading vs Investing: What Is the Difference?](/learn/beginner/trading-vs-investing/trading-vs-investing-explained), and [What Is NIFTY 50?](/resources/articles/what-is-nifty-50).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational content only",
          text: "This article explains how the stock market works and does not recommend buying or selling any share or fund. For advice suited to your personal finances, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "The stock market connects companies raising capital with investors buying and selling ownership shares through regulated exchanges such as NSE and BSE.",
    "New shares are issued in the primary market (such as IPOs), while existing shares trade among investors in the secondary market.",
    "Share prices move with supply, demand, and business expectations, meaning investors can lose money when prices fall.",
    "Verify current market rules with NSE, BSE, SEBI, or your broker, and consult a SEBI-registered investment adviser for personal guidance.",
  ],
  faqs: [
    {
      question: "How do I participate in the Indian stock market?",
      answer:
        "Investors open a trading account and a Demat account through a SEBI-registered broker and depository participant to place orders on exchanges like NSE and BSE, subject to KYC and exchange rules.",
    },
    {
      question: "Does a company earn money every time its shares trade on NSE or BSE?",
      answer:
        "No. A company raises money when it issues shares in the primary market; subsequent secondary-market trades occur between buyers and sellers.",
    },
    {
      question: "Can you lose money in the stock market?",
      answer:
        "Yes. Share prices can decline due to company performance, sector headwinds, or broad market downturns, resulting in capital loss if sold below purchase price—and leveraged derivative positions can lose more than initial margin.",
    },
  ],
  related: [
    "what-is-nifty-50",
    "what-is-bank-nifty",
    "how-does-a-stop-loss-work",
  ],
  lessons: [
    "beginner/understanding-the-stock-market/what-is-the-stock-market",
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained",
    "beginner/introduction-to-risk/what-is-investment-risk",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};