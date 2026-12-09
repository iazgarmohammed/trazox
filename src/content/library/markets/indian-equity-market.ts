import type { Market } from "@/content/market-types";

export const indianEquityMarket: Market = {
  slug: "indian-equity-market",
  description:
    "A structural map of the Indian equity market: regulators, exchanges, market participants, the path of a share trade, and key equity risks.",
  intro:
    "The Indian equity market is the regulated ecosystem in which shares of Indian public companies are issued, listed, and traded across primary and secondary venues. This page maps its institutional architecture, the participants involved in every trade, and where to study each piece in depth. It describes market structure only and contains no live prices, company counts, or market size figures.",
  definition:
  "The **Indian equity market** is the regulated securities market where shares of Indian companies are issued and traded on domestic exchanges such as NSE and BSE. SEBI oversees the securities market, while RBI oversees the money and foreign-exchange markets.",
  howItWorks: [
    {
      type: "paragraph",
      text: "Activity in the Indian equity market flows through two connected layers. In the **primary market**, companies raise capital directly by issuing new shares to investors—for example, through an Initial Public Offering (IPO). Once listed, those shares trade continuously among investors in the **secondary market** on regulated stock exchanges, where sale proceeds go to the selling shareholder rather than the company.",
    },
    {
      type: "paragraph",
      text: "Behind every secondary-market transaction sits a chain of market infrastructure institutions and registered intermediaries. An investor places an order through a SEBI-registered **stockbroker**, the broker routes the instruction to an exchange's electronic order book for matching, a **clearing corporation** guarantees trade settlement, and a **depository** updates electronic share balances in the investor's **demat account**.",
    },
    {
      type: "table",
      caption: "Institutional roles across the Indian equity market",
      headers: ["Institution or participant", "Structural role in the market"],
      rows: [
        ["SEBI", "Oversees the Indian securities market, regulates intermediaries, and enforces investor-protection rules"],
        ["RBI", "Oversees the money and foreign-exchange markets and banking payment channels linked to settlement"],
        ["Stock exchanges (NSE and BSE)", "Operate automated electronic order books where listed shares are matched and priced"],
        ["Stockbrokers", "SEBI-registered intermediaries that onboard investors and route orders to exchanges"],
        ["Clearing corporations and depositories", "Clear funds and securities and hold shares electronically in demat accounts"],
        ["Investors", "Domestic retail individuals, domestic institutions, and registered foreign portfolio investors"],
      ],
    },
    {
      type: "paragraph",
      text: "Operational rules—including trading hours, settlement timelines, circuit-limit bands, margin requirements, KYC norms, and statutory charges—are set by SEBI and the exchanges and change over time. Check SEBI, NSE, BSE, or your broker for current procedures. For deeper background, read [What Is the Stock Market?](/learn/beginner/understanding-the-stock-market/what-is-the-stock-market) and [Who Are the Market Participants?](/learn/beginner/market-participants/who-are-the-market-participants).",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Equity prices fluctuate and capital can be lost",
      text: "Regulatory oversight and electronic clearing protect market integrity, but they do not protect investors from price declines. Share values can fall sharply, and you can lose some or all of the capital you invest.",
    },
  ],
  concepts: [
    {
      title: "Regulatory oversight",
      text: "SEBI oversees the Indian securities market—including exchanges, brokers, depositories, and listed companies—while RBI oversees the money and foreign-exchange markets that support banking and cross-border flows.",
    },
    {
      title: "Exchanges and benchmarks",
      text: "India's two principal stock exchanges, NSE and BSE, operate electronic order books and publish benchmark indices such as NIFTY 50 and SENSEX to summarize broad equity-market performance.",    },
    {
      title: "Trading and demat accounts",
      text: "Participating in Indian equities requires a trading account with a registered broker to place exchange orders, a demat account with a depository participant to hold electronic shares, and a linked bank account for funds.",
    },
    {
      title: "Retail and institutional participants",
      text: "Order flow comes from domestic individual investors alongside domestic institutional investors—such as mutual funds and insurers—and registered foreign portfolio investors, creating continuous two-sided liquidity.",
    },
    {
      title: "Clearing and electronic settlement",
      text: "After an order matches on the exchange, a clearing corporation stands between buyer and seller to ensure funds and dematerialized shares change hands reliably under exchange settlement rules.",
    },
  ],
  terminology: [
    { term: "SEBI", definition: "The Securities and Exchange Board of India, which oversees the Indian securities market." },
    { term: "RBI", definition: "The Reserve Bank of India, which oversees India's money and foreign-exchange markets." },
    { term: "Demat account", definition: "An electronic account held through a depository participant to store shares in digital form." },
    { term: "Clearing corporation", definition: "An exchange-linked institution that clears trades and guarantees settlement of funds and shares." },
    { term: "Depository", definition: "An organization that holds securities electronically and processes book-entry transfers." },
    { term: "Primary market", definition: "The market segment where companies issue new shares to raise capital directly from investors." },
    { term: "Secondary market", definition: "The exchange marketplace where investors buy and sell already-listed shares among themselves." },
  ],
  faqs: [
    {
      question: "Who regulates the Indian equity market?",
      answer:
        "The Securities and Exchange Board of India (SEBI) oversees the securities market, while the Reserve Bank of India (RBI) oversees the money and foreign-exchange markets.",
    },
    {
      question: "What accounts are needed to buy shares in India?",
      answer:
        "An investor needs a bank account for funds, a trading account with a SEBI-registered stockbroker to route orders, and a demat account to hold shares electronically, as explained in [Demat and Trading Accounts Explained](/learn/beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained).",
    },
    {
      question: "How is the Indian equity market different from index or stock derivatives?",
      answer:
        "In the cash equity market, buyers pay for ownership of company shares, whereas futures and options are derivative contracts whose value depends on an underlying share or index. Derivatives involve distinct risks, including leverage and contract-expiry risk.",    },
  ],
  lessons: [
    "beginner/understanding-the-stock-market/what-is-the-stock-market",
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/market-participants/who-are-the-market-participants",
    "beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained",
  ],
  related: [],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};