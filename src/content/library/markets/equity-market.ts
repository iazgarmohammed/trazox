import type { Market } from "@/content/market-types";

export const equityMarket: Market = {
  slug: "equity-market",
  description:
    "A map of the equity market: how shares are issued and traded, who takes part, the key ideas you will meet and where to learn each one in depth.",
  intro:
    "The equity market is where ownership shares in companies are issued and traded. This page maps how it is organised, the ideas you will meet most often and where to learn each one in depth. It describes how the market works and contains no live prices or index levels.",
  definition:
    "The **equity market** is the market in which shares, which represent part-ownership of a company, are issued to investors and then traded between them. It is also called the stock market or the share market. A shareholder has a claim that rises or falls with the company's fortunes and with how other investors value it.",
  howItWorks: [
    {
      type: "paragraph",
      text: "The equity market works in two stages. In the **primary market** a company sells new shares to investors and receives the money, for example when it first offers its shares to the public. In the **secondary market** investors trade existing shares with each other on a stock exchange, and the money goes to the selling investor, not to the company. Almost everything people mean by trading shares happens in the secondary market. [What Is the Stock Market?](/learn/beginner/understanding-the-stock-market/what-is-the-stock-market) explains the two stages with a worked example.",
    },
    {
      type: "paragraph",
      text: "In the secondary market, prices come from the orders of buyers and sellers. An exchange collects orders from brokers and matches them using fixed rules, and the price changes as orders use up the quantity waiting at the best prices. Nobody sets the price of a share, and it can fall as well as rise.",
    },
    {
      type: "table",
      caption: "Who does what when an investor buys a share on an exchange",
      headers: ["Participant", "Role"],
      rows: [
        ["Investor", "Decides what to buy and places the order"],
        ["Broker", "A registered intermediary that sends the order to the exchange"],
        ["Stock exchange", "Runs the order book and matches buy and sell orders"],
        ["Clearing corporation", "Manages the settlement of the trade"],
        ["Depository", "Holds the shares in electronic form in the investor's demat account"],
      ],
    },
    {
      type: "paragraph",
      text: "A trade is only the visible part. Before it, the buyer needs a trading account and a demat account, and after it, settlement moves money and shares between the two sides. The exact procedures are set by the exchanges and SEBI and change over time, so check your broker's documentation for the current arrangements.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Share prices can fall as well as rise",
      text: "You can lose some or all of the money you invest in shares. Nothing on this page suggests that any share will rise.",
    },
  ],
  concepts: [
    {
      title: "Shares and ownership",
      text: "A share is a unit of ownership. Shareholders are part-owners, may receive a share of profits that the company chooses to pay out as dividends, and carry the risk that the company does badly. Dividends are not guaranteed.",
    },
    {
      title: "Listing",
      text: "A company's shares can trade on an exchange only after they are listed, which requires meeting the exchange's and the regulator's requirements. A company may list on one exchange or on both of India's main exchanges, as [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared) explains.",
    },
    {
      title: "Order types",
      text: "The type of order you place decides whether your trade happens immediately, only at a price you set, or only after a trigger is reached. [What Are the Main Order Types?](/learn/beginner/market-orders-and-order-types/what-are-the-main-order-types) compares them.",
    },
    {
      title: "Market capitalisation",
      text: "Market capitalisation is the share price multiplied by the number of shares outstanding. It measures the size of a company at today's price, and a high share price does not mean a large company. [What Is Market Capitalisation?](/learn/beginner/market-capitalisation/what-is-market-capitalisation) shows why.",
    },
    {
      title: "Liquidity",
      text: "Liquidity describes how easily a share can be bought or sold at a price close to its last traded price. Thinly traded shares can be costly to trade and hard to exit. [What Are Volume and Liquidity?](/learn/beginner/volume-and-liquidity/what-are-volume-and-liquidity) explains how to measure it.",
    },
    {
      title: "Risk",
      text: "Equity investors face market-wide risk and company-specific risk, among others. Spreading money across several holdings reduces some of these risks but not a broad market fall. [What Is Investment Risk?](/learn/beginner/introduction-to-risk/what-is-investment-risk) covers the main kinds.",
    },
  ],
  terminology: [
    { term: "Share", definition: "A unit of ownership in a company." },
    { term: "Shareholder", definition: "A person or institution that owns one or more shares of a company." },
    { term: "Listed company", definition: "A company whose shares can be bought and sold on a stock exchange." },
    { term: "Primary market", definition: "The market in which a company sells new shares and receives the money." },
    { term: "Secondary market", definition: "The market in which investors trade existing shares with each other." },
    { term: "Dividend", definition: "A portion of profits that a company may choose to distribute to its shareholders." },
    { term: "Market capitalisation", definition: "The share price multiplied by the number of shares outstanding." },
  ],
  faqs: [
    {
      question: "Is the equity market the same as the stock market?",
      answer:
        "In everyday use, yes. Both mean the market for company shares. 'Equity' is the more formal word for ownership in a company.",
    },
    {
      question: "How much money do I need to take part?",
      answer:
        "It depends on the price of the share and the quantity you choose, and costs weigh more heavily on small amounts. Money that you cannot afford to lose should not be put at risk.",
    },
    {
      question: "Is the equity market the same as the derivatives market?",
      answer:
        "No. Futures and options are contracts whose value depends on an underlying asset such as a share or an index. They carry additional risks and are covered in the [Advanced level](/learn/advanced) after the foundations.",
    },
  ],
  lessons: [
    "beginner/understanding-the-stock-market/what-is-the-stock-market",
    "beginner/market-participants/who-are-the-market-participants",
    "beginner/market-orders-and-order-types/what-are-the-main-order-types",
    "beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained",
  ],
  related: [],
  // Development only until reviewed. After you have checked every statement,
  // set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};