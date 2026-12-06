import type { Lesson } from "@/content/types";

export const stocksSharesAndEquity: Lesson = {
  slug: "stocks-shares-and-equity",
  title: "Stocks, Shares, and Equity",
  description:
    "Learn what stocks, shares, and equity mean in plain English, how ownership percentage and rupee value are calculated, and the risks of owning company shares.",
  intro:
    "Stocks, shares, and equity all describe ownership in a company, viewed from slightly different angles: equity is the ownership stake itself, stock is the general asset class of company ownership, and shares are the individual units you buy or hold. Owning shares gives a proportional claim on a company's residual assets and potential earnings rather than guaranteeing dividends or price appreciation. This lesson covers core definitions, worked ownership and P&L calculations, risk differences, and losing scenarios.",
  level: "beginner",
  module: "stocks-shares-and-equity",
  order: 17,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Distinguish clearly between equity, stock, and shares in everyday Indian market usage.",
    "Calculate ownership percentage, total holding value, and profit or loss per share and across a holding on hypothetical data.",
    "Explain why equity shareholders rank behind lenders and bondholders if a company is wound up.",
    "Evaluate scenarios where share prices fall and investors lose money.",
  ],
  sections: [
    {
      heading: "How stocks, shares, and equity fit together",
      blocks: [
        {
          type: "paragraph",
          text: "People often use **stocks**, **shares**, and **equity** interchangeably, yet each term highlights a specific aspect of business ownership:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Equity:** The ownership interest in a company—the residual value left over after subtracting total liabilities from total assets.",
            "**Stock:** The broad category of financial instruments representing ownership across one or more companies (for example, saying 'investing in stocks').",
            "**Shares:** The specific, countable units into which a company's equity capital is divided (for example, buying 50 shares of a listed company).",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or investment advice.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Share classes, face value, and charges vary",
          text: "Face value, voting rights (such as ordinary shares versus Differential Voting Rights shares), dividend policies, brokerage, Securities Transaction Tax (STT), and depository charges vary across companies and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Rights, ranking, and downside risk of equity ownership",
      blocks: [
        {
          type: "paragraph",
          text: "When you buy equity shares on a stock exchange, you become a part-owner of the business rather than a lender. Unlike a fixed deposit or corporate bond that promises a scheduled interest coupon and principal repayment, equity shares carry **no guaranteed return**.",
        },
        {
          type: "paragraph",
          text: "In a company's capital structure, equity shareholders sit at the bottom of the repayment waterfall: if a business faces financial distress or liquidation, secured lenders, banks, bondholders, and suppliers must be paid first before equity shareholders receive anything. For a cash-market equity buyer using their own funds without borrowing, the maximum loss is 100% of the capital invested if the share price falls to zero—whereas anyone trading leveraged derivatives on stocks (such as futures or uncovered options) can lose more than initial margin or collected premium.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no investment recommendation",
          text: "Buying shares of a profitable or well-known company does not guarantee dividends or a rising share price. Nothing in this lesson is a recommendation to buy, sell, or hold any security.",
        },
      ],
    },
    {
      heading: "Ownership share and P&L formulas with worked example",
      blocks: [
        {
          type: "paragraph",
          text: "An investor's percentage ownership equals shares held divided by total outstanding shares of the company times 100, and total holding value equals shares held multiplied by current share price. Ignoring brokerage, taxes, and statutory fees, profit or loss equals (exit price minus purchase price) multiplied by shares held.",
        },
        {
          type: "formula",
          name: "Ownership percentage, holding value, and equity P&L",
          expression: "Ownership % = (Shares_held ÷ Total_shares) × 100;  P&L = (P_exit − P_entry) × Shares_held",
          variables: [
            { symbol: "Shares_held", meaning: "Number of shares owned by the investor" },
            { symbol: "Total_shares", meaning: "Total issued and outstanding shares of the company" },
            { symbol: "P_entry, P_exit", meaning: "Purchase price and sale (or current) price per share, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Ownership stake and losing share price scenario on hypothetical Cauvery Foods Ltd",
          scenario:
            "Suppose hypothetical Cauvery Foods Ltd has 10,00,000 total outstanding shares. An investor buys 250 shares at ₹320 per share (a ₹80,000 initial outlay). Ignore brokerage, taxes, and depository charges.",
          steps: [
            {
              label: "Calculate ownership percentage and initial holding value",
              detail:
                "Ownership % = (250 ÷ 10,00,000) × 100 = 0.025% of the company. Initial holding value = 250 × ₹320 = ₹80,000.",
            },
            {
              label: "Losing scenario if earnings disappoint and the share price falls to ₹264",
              detail:
                "Suppose the share price drops to ₹264. Per-share loss = ₹264 − ₹320 = −₹56 per share. Total holding value = 250 × ₹264 = ₹66,000, giving a loss of −₹56 × 250 = −₹14,000 (−17.5% of the ₹80,000 outlay).",
            },
            {
              label: "Favourable scenario comparison if the share price instead rises to ₹368",
              detail:
                "If the share price instead rises from ₹320 to ₹368, per-share gain = ₹368 − ₹320 = +₹48, and total gain = +₹48 × 250 = +₹12,000 (+15.0%).",
            },
          ],
          interpretation:
            "In this hypothetical example, owning 250 of 10,00,000 shares gave a 0.025% equity stake worth ₹80,000 at entry. Because share prices move with business performance and market demand, a drop to ₹264 reduced holding value to ₹66,000 (−₹14,000 loss), whereas a rise to ₹368 would have generated +₹12,000.",
        },
        {
          type: "table",
          caption: "Comparing stocks, shares, and equity at a glance",
          headers: ["Term", "Plain-English meaning", "Example in practice"],
          rows: [
            ["Equity", "Ownership stake in a company (assets minus liabilities)", "Founders and public investors together hold 100% of a company's equity"],
            ["Stock", "General asset class of company ownership securities", "Allocating part of savings to Indian stocks alongside fixed deposits"],
            ["Shares", "Individual, countable units of a company's equity", "Buying 250 shares of Cauvery Foods Ltd at ₹320 per share"],
          ],
        },
      ],
    },
    {
      heading: "Common beginner misconceptions about shares",
      blocks: [
        {
          type: "paragraph",
          text: "Understanding how shares work helps avoid several frequent beginner assumptions.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Confusing a low share price with a cheap company:** A ₹40 share is not automatically cheaper than a ₹1,200 share because total company value depends on share price multiplied by total outstanding shares.",
            "**Expecting regular dividends like bank interest:** Companies only pay dividends when the board declares them from profits or reserves, and dividends can be reduced or skipped.",
            "**Assuming stock exchanges guarantee company performance:** Listing on NSE or BSE means the company met listing and disclosure rules—not that its share price will go up.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Equity",
      definition:
        "Ownership interest in a company, representing the residual claim on assets after all debts and liabilities are paid.",
    },
    {
      term: "Stock",
      definition:
        "The general financial asset class consisting of ownership securities issued by corporations.",
    },
    {
      term: "Share",
      definition:
        "A single, standardized unit of ownership in a company's equity capital.",
    },
    {
      term: "Dividend",
      definition:
        "A portion of a company's profits or reserves distributed to shareholders if declared by the board of directors.",
    },
  ],
  commonMistakes: [
    "Judging whether a stock is expensive or cheap purely by its per-share price without checking total outstanding shares and business fundamentals.",
    "Treating equity dividends as guaranteed fixed income similar to bank deposit interest.",
    "Assuming that a share price cannot fall sharply simply because a company is listed on a major exchange.",
    "Forgetting to include brokerage, STT, stamp duty, GST, and depository fees when calculating net buy and sell amounts.",
  ],
  keyTakeaways: [
    "Equity is the ownership stake in a company, stock is the broad asset class, and shares are the individual units bought and held by investors.",
    "Equity shareholders participate in potential upside through price changes and optional dividends, while bearing full downside risk if share prices fall.",
    "In a winding-up, lenders and bondholders are paid ahead of equity shareholders, and no return is guaranteed.",
    "Verify current listing details, corporate actions, and transaction charges with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How do the terms equity, stock, and shares relate to one another?",
      options: [
        "Equity is the ownership stake in a business, stock is the general asset class, and shares are the individual countable units of ownership",
        "Shares are government bonds, stock is a bank deposit, and equity is a loan",
        "Equity guarantees fixed interest, while shares never change in price",
        "Stock can only be bought by banks, while individuals can only buy bonds",
      ],
      correctIndex: 0,
      explanation:
        "All three refer to company ownership from different perspectives: the stake (equity), the asset class (stock), and the individual units (shares).",
    },
    {
      question:
        "A company has 5,00,000 total outstanding shares, and an investor buys 1,000 shares. What percentage of the company's equity does the investor own?",
      options: ["0.20%", "2.00%", "0.02%", "5.00%"],
      correctIndex: 0,
      explanation:
        "(1,000 ÷ 5,00,000) × 100 = 0.20%.",
    },
    {
      question:
        "An investor buys 150 shares at ₹400 per share and later sells them at ₹352 per share. What is the profit or loss before charges?",
      options: ["−₹7,200", "+₹7,200", "−₹48", "−₹52,800"],
      correctIndex: 0,
      explanation:
        "(₹352 − ₹400) × 150 = −₹48 × 150 = −₹7,200.",
    },
    {
      question:
        "Where do ordinary equity shareholders stand if a company is liquidated and its assets are sold to pay claims?",
      options: [
        "Behind secured lenders, banks, bondholders, and other creditors",
        "Ahead of all banks and secured lenders",
        "Guaranteed a full refund of their stock exchange purchase price",
        "Equal to government tax authorities",
      ],
      correctIndex: 0,
      explanation:
        "Equity represents a residual claim, so debt holders and creditors are paid before shareholders receive anything.",
    },
    {
      question:
        "Why is a share trading at ₹50 not automatically cheaper than a share of another company trading at ₹500?",
      options: [
        "Because each company divides its equity into a different total number of shares, so per-share price alone does not show total business valuation",
        "Because exchanges set all share prices to equal value every month",
        "Because ₹50 shares always pay ten times higher dividends",
        "Because ₹500 shares cannot fall in price",
      ],
      correctIndex: 0,
      explanation:
        "Share price depends on how many shares the company has issued; comparing per-share prices without share count and earnings is misleading.",
    },
  ],
  faqs: [
    {
      question: "Do I have to buy a minimum lot of shares when investing in cash equity on NSE or BSE?",
      answer:
        "In the regular cash equity segment on NSE and BSE, investors can generally buy even 1 single share, unlike equity futures and options which trade in standardized contract lot sizes.",
    },
    {
      question: "Are companies required to pay dividends to equity shareholders every year?",
      answer:
        "No. Dividends are optional distributions declared by a company's board of directors (and approved where required) based on profits, cash needs, and company policy.",
    },
  ],
  related: [
  "beginner/understanding-the-stock-market/what-is-the-stock-market",
  "beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained",
  "beginner/market-capitalisation/what-is-market-capitalisation",
],
};