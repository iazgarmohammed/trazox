import type { Lesson } from "@/content/types";

export const whatIsAFinancialMarket: Lesson = {
  slug: "what-is-a-financial-market",
  title: "What Is a Financial Market?",
  description:
    "Learn what a financial market is, why it exists, the main types of markets, and how it connects people who save with those who need funds.",
  intro:
    "A financial market is a place, physical or electronic, where buyers and sellers trade things of financial value such as shares, bonds, currencies and commodities. Before you study any individual market, it helps to understand what all of them are for.",
  level: "beginner",
  module: "introduction-to-financial-markets",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Define a financial market and explain its main purpose.",
    "Describe how markets connect people with spare money to those who need funds.",
    "Name the main types of financial markets and what each one trades.",
    "Explain price discovery and liquidity in simple terms.",
  ],
  sections: [
    {
      heading: "What a financial market does",
      blocks: [
        {
          type: "paragraph",
          text: "A **financial market** is any arrangement through which buyers and sellers trade financial assets. It can be a physical trading floor, but today it is mostly an electronic system that matches orders from many participants.",
        },
        {
          type: "paragraph",
          text: "At the most basic level, a financial market solves one problem. Some people and institutions have money they do not need right now. Others, such as businesses and governments, need more money than they have. A financial market connects the two groups.",
        },
        {
          type: "paragraph",
          text: "In return for their money, savers receive a **financial asset**, which is a claim on future value. A share is part ownership of a company. A bond is a loan to a borrower who promises to pay interest and to repay the amount borrowed.",
        },
        {
          type: "paragraph",
          text: "A financial market does three useful jobs.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Raising capital:** companies and governments obtain funds by selling shares or bonds to many investors, instead of depending on a single lender.",
            "**Price discovery:** the prices at which buyers and sellers actually trade show what the market collectively believes an asset is worth at that moment.",
            "**Liquidity:** a market lets holders turn an asset back into cash without having to find a buyer personally.",
          ],
        },
      ],
    },
    {
      heading: "The main types of financial markets",
      blocks: [
        {
          type: "paragraph",
          text: "Financial markets are usually grouped by what is traded. The groups overlap, and one institution may take part in several of them.",
        },
        {
          type: "table",
          caption: "The main types of financial markets and what each one trades",
          headers: ["Market", "What is traded", "Typical examples"],
          rows: [
            ["Equity market", "Ownership shares in companies", "Shares of listed companies"],
            [
              "Debt (bond) market",
              "Loans packaged as tradable securities",
              "Government securities, corporate bonds",
            ],
            [
              "Money market",
              "Short-term borrowing and lending, usually up to one year",
              "Treasury bills, commercial paper",
            ],
            [
              "Foreign exchange market",
              "One currency against another",
              "Rupee against the US dollar",
            ],
            [
              "Commodity market",
              "Physical goods and contracts based on them",
              "Gold, crude oil, agricultural produce",
            ],
            [
              "Derivatives market",
              "Contracts whose value depends on another asset",
              "Futures and options",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Markets can also be split by timing. In the **primary market**, an issuer sells new securities to investors and receives the money. In the **secondary market**, investors trade existing securities with each other. The lesson [What Is the Stock Market?](/learn/beginner/understanding-the-stock-market/what-is-the-stock-market) explains this difference in detail.",
        },
        {
          type: "paragraph",
          text: "In India, different regulators oversee different markets. Broadly, the Securities and Exchange Board of India (SEBI) regulates the securities markets, including the stock exchanges, and the Reserve Bank of India (RBI) regulates the money market and foreign exchange. Responsibilities can change, so check the regulators' own websites for the current position.",
        },
      ],
    },
    {
      heading: "Worked example: pooling many small amounts",
      blocks: [
        {
          type: "paragraph",
          text: "The simplest way to see why financial markets matter is to follow one company that needs money. The amount it raises depends on two numbers.",
        },
        {
          type: "formula",
          name: "Funds raised",
          expression: "Funds raised = Shares sold × Issue price",
          variables: [
            { symbol: "Shares sold", meaning: "The number of new shares investors buy" },
            { symbol: "Issue price", meaning: "The price paid for each new share, in rupees" },
          ],
        },
        {
          type: "example",
          title: "A company raises ₹5 crore from 2,500 investors",
          scenario:
            "Greenfield Packaging Ltd is a hypothetical company that needs ₹5 crore to build a new factory. It raises the money by selling new shares at ₹100 each. In this example, 2,500 investors each buy 200 shares.",
          steps: [
            {
              label: "Find the number of shares sold",
              detail: "Shares sold = 2,500 investors × 200 shares = 5,00,000 shares.",
            },
            {
              label: "Find what each investor pays",
              detail: "Amount per investor = 200 × ₹100 = ₹20,000.",
            },
            {
              label: "Find the total raised",
              detail:
                "Funds raised = 5,00,000 × ₹100 = ₹5,00,00,000, which is ₹5 crore.",
            },
            {
              label: "Find each investor's share of the offering",
              detail:
                "200 ÷ 5,00,000 = 0.0004, which is 0.04% of the shares sold in this offering. Their share of the whole company is smaller if other shares already existed.",
            },
          ],
          interpretation:
            "Pooling lets a company reach a large sum from many contributions of a size each person can afford, so no single investor carries the whole amount. The investors accept risk in exchange for the possibility of gains. The possibility of loss is real: if the factory fails, the shares can lose much or all of their value.",
        },
      ],
    },
    {
      heading: "Price discovery and liquidity",
      blocks: [
        {
          type: "paragraph",
          text: "Prices in a financial market are not set by a central authority. They emerge from the orders of buyers and sellers. If more participants want to buy than sell at the current price, the price tends to rise until sellers come forward. If more want to sell than buy, it tends to fall. This process is called **price discovery**.",
        },
        {
          type: "paragraph",
          text: "A price is only useful if you can actually trade at it. **Liquidity** describes how easily an asset can be bought or sold at a price close to its last traded price. A share traded actively by thousands of participants is usually more liquid than one that trades only a few times a day.",
        },
        {
          type: "callout",
          tone: "info",
          title: "A price is a record, not a verdict",
          text: "A market price records what buyers and sellers agreed at a particular moment. Looking back, it can turn out to have been too high or too low. Prices can change sharply when new information arrives.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Every market involves risk",
          text: "The value of a financial asset can fall as well as rise, and you can lose some or all of the money you put in. Understanding how markets work does not remove that risk.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Financial market",
      definition:
        "An arrangement through which buyers and sellers trade financial assets.",
    },
    {
      term: "Financial asset",
      definition:
        "A claim on future value, such as a share, a bond or a deposit with a bank.",
    },
    {
      term: "Primary market",
      definition:
        "The market in which an issuer sells new securities and receives the money.",
    },
    {
      term: "Secondary market",
      definition: "The market in which investors trade existing securities with each other.",
    },
    {
      term: "Price discovery",
      definition:
        "The process by which the orders of buyers and sellers produce a market price.",
    },
    {
      term: "Liquidity",
      definition:
        "How easily an asset can be bought or sold at a price close to its last traded price.",
    },
  ],
  commonMistakes: [
    "Thinking a financial market is one building or one website. There are many connected markets, each for different assets.",
    "Assuming a market price is the true or fair value of an asset. It is only the price at which buyers and sellers last agreed to trade.",
    "Treating all financial markets as equally risky. A short-term government security and a single company's share carry very different risks.",
    "Assuming that buying a share means lending money to the company. A shareholder is a part-owner, while a bondholder is a lender.",
  ],
  keyTakeaways: [
    "A financial market connects people who have spare money with those who need funds, and lets them trade financial assets.",
    "Markets raise capital, reveal prices and let holders turn assets back into cash.",
    "Markets are grouped by what they trade: equity, debt, money, foreign exchange, commodity and derivatives.",
    "The primary market creates new securities. The secondary market trades existing ones.",
    "Taking part in any financial market involves risk.",
  ],
  quiz: [
    {
      question: "What is the main purpose of a financial market?",
      options: [
        "To guarantee profits to investors",
        "To connect those with spare funds to those who need funds, and let them trade financial assets",
        "To set the prices of all goods in an economy",
        "To store physical cash for the public",
      ],
      correctIndex: 1,
      explanation:
        "Financial markets link savers and borrowers and let financial assets be traded. They do not guarantee profits.",
    },
    {
      question:
        "Which market deals mainly in short-term borrowing and lending, usually up to one year?",
      options: [
        "Equity market",
        "Money market",
        "Commodity market",
        "Derivatives market",
      ],
      correctIndex: 1,
      explanation:
        "The money market trades short-term instruments such as treasury bills and commercial paper.",
    },
    {
      question:
        "A company sells newly created shares to investors for the first time and receives the money. Which market is this?",
      options: [
        "Secondary market",
        "Primary market",
        "Money market",
        "Foreign exchange market",
      ],
      correctIndex: 1,
      explanation:
        "In the primary market, an issuer sells new securities and receives the money.",
    },
    {
      question:
        "A company sells 3,00,000 new shares at ₹150 each. How much does it raise?",
      options: ["₹45 lakh", "₹4.5 crore", "₹45 crore", "₹4.5 lakh"],
      correctIndex: 1,
      explanation:
        "Funds raised = 3,00,000 × ₹150 = ₹4,50,00,000, which is ₹4.5 crore.",
    },
    {
      question: "What does liquidity describe?",
      options: [
        "How much profit an asset has made",
        "How easily an asset can be bought or sold at a price close to its last traded price",
        "The total value of all of a company's shares",
        "The interest rate on a bond",
      ],
      correctIndex: 1,
      explanation:
        "A liquid asset can be traded quickly without moving the price much.",
    },
    {
      question: "What is price discovery?",
      options: [
        "A regulator fixing the price of each security every day",
        "The process by which buyers' and sellers' orders produce a market price",
        "A broker adding charges to a price",
        "A company hiding its share price from the public",
      ],
      correctIndex: 1,
      explanation:
        "Prices emerge from the interaction of buy and sell orders rather than being fixed by one authority.",
    },
    {
      question: "A bondholder is best described as which of the following?",
      options: [
        "A part-owner of the issuer",
        "A lender to the issuer",
        "A regulator of the issuer",
        "An employee of the issuer",
      ],
      correctIndex: 1,
      explanation:
        "A bond is a loan. The bondholder lends money and expects interest and repayment, whereas a shareholder owns part of the company.",
    },
  ],
  faqs: [
    {
      question: "Is a stock exchange the same as a financial market?",
      answer:
        "A stock exchange is one kind of financial market, a marketplace for trading shares and some other securities. The term financial market is wider and also covers markets for bonds, currencies, commodities and more.",
    },
    {
      question: "Do I need to understand every type of market before learning about shares?",
      answer:
        "No. The Beginner level concentrates on the equity market. Knowing that the other markets exist helps you see where shares fit in.",
    },
  ],
  related: ["beginner/understanding-the-stock-market/what-is-the-stock-market"],
};