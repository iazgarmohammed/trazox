import type { Lesson } from "@/content/types";

export const whatIsTheStockMarket: Lesson = {
  slug: "what-is-the-stock-market",
  title: "What Is the Stock Market?",
  description:
    "Learn what a share is, how companies raise money in the primary market, and how investors trade shares with each other in the secondary market.",
  intro:
    "The stock market is where shares of companies are issued and traded. It is often talked about as if it were a single thing, but it works in two stages, and understanding the difference explains who actually receives your money when you buy a share.",
  level: "beginner",
  module: "understanding-the-stock-market",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Explain what a share is and what owning one means.",
    "Distinguish the primary market from the secondary market.",
    "Explain why a trade between two investors does not give money to the company.",
    "Calculate the profit and the percentage change on a simple share trade.",
  ],
  sections: [
    {
      heading: "Shares and ownership",
      blocks: [
        {
          type: "paragraph",
          text: "A company can be owned by one person or by thousands. When ownership is divided into small equal units, each unit is a **share**. Whoever holds a share is a **shareholder**, a part-owner of the company in proportion to the number of shares held.",
        },
        {
          type: "paragraph",
          text: "A **listed company** is one whose shares can be bought and sold on a stock exchange. Not every company is listed. A company becomes listed by meeting the requirements of the exchange and of the regulator, the Securities and Exchange Board of India (SEBI), and by offering its shares to the public.",
        },
        {
          type: "paragraph",
          text: "Owning a share does not mean you manage the company or own its assets directly. Shareholders usually have a claim on profits that the company chooses to distribute, called **dividends**, and the right to vote on certain matters. Dividends are not guaranteed. Shareholders also carry risk: if the company does badly, the share price can fall, and in the worst case the shares can become almost worthless.",
        },
      ],
    },
    {
      heading: "Two stages: the primary and secondary markets",
      blocks: [
        {
          type: "paragraph",
          text: "Shares are created and sold in two different settings.",
        },
        {
          type: "table",
          caption: "The primary market compared with the secondary market",
          headers: ["Feature", "Primary market", "Secondary market"],
          rows: [
            [
              "Who sells",
              "The company issuing new shares",
              "Existing shareholders",
            ],
            [
              "Who buys",
              "Investors applying for the new shares",
              "Other investors",
            ],
            [
              "Who receives the money",
              "The company, for newly issued shares",
              "The selling shareholder",
            ],
            [
              "Where it happens",
              "An offer such as an initial public offering (IPO)",
              "A stock exchange such as NSE or BSE",
            ],
            [
              "How the price is set",
              "In advance, either as a fixed price or within a price band",
              "Continuously, by buyers and sellers",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "When a company first offers its shares to the public, this is called an **initial public offering (IPO)**. After the IPO the shares are listed, and from then on buying and selling happens between investors on the exchange. A company can raise more money later by issuing further new shares, which is again a primary market transaction.",
        },
        {
          type: "paragraph",
          text: "Some IPOs also include an **offer for sale**, in which existing shareholders sell part of their holding to the public. For that part of the offer, the selling shareholders receive the money, not the company.",
        },
        {
          type: "paragraph",
          text: "This is the point many beginners miss. When you buy a listed share on the exchange, you are almost always buying it from another investor, not from the company. The company does not receive your money. The earlier lesson [What Is a Financial Market?](/learn/beginner/introduction-to-financial-markets/what-is-a-financial-market) introduces the primary and secondary split.",
        },
      ],
    },
    {
      heading: "Worked example: a trade between two investors",
      blocks: [
        {
          type: "paragraph",
          text: "Two simple formulas are enough to measure the result of a share trade.",
        },
        {
          type: "formula",
          name: "Profit or loss on a trade",
          expression: "Profit = (Selling price − Buying price) × Number of shares",
          variables: [
            { symbol: "Selling price", meaning: "The price per share when sold, in rupees" },
            { symbol: "Buying price", meaning: "The price per share when bought, in rupees" },
            { symbol: "Number of shares", meaning: "How many shares were traded" },
          ],
        },
        {
          type: "formula",
          name: "Percentage change in price",
          expression: "Change % = ((New price − Old price) ÷ Old price) × 100",
          variables: [
            { symbol: "New price", meaning: "The later price per share" },
            { symbol: "Old price", meaning: "The earlier price per share, which is the base for the percentage" },
          ],
        },
        {
          type: "example",
          title: "Meera sells 50 shares to Arjun on the exchange",
          scenario:
            "Sunrise Textiles Ltd is a hypothetical listed company. Meera bought 50 of its shares on the exchange some time ago at ₹200 each. The shares now trade at ₹240, and she sells all 50 to Arjun through the exchange. Ignore brokerage, taxes and other charges.",
          steps: [
            {
              label: "Find what Meera originally paid",
              detail: "50 × ₹200 = ₹10,000.",
            },
            {
              label: "Find what Arjun pays",
              detail: "50 × ₹240 = ₹12,000.",
            },
            {
              label: "Find Meera's profit",
              detail: "₹12,000 − ₹10,000 = ₹2,000. Using the formula: (240 − 200) × 50 = ₹2,000.",
            },
            {
              label: "Find the percentage change in the price",
              detail: "((240 − 200) ÷ 200) × 100 = 20%.",
            },
            {
              label: "Check how much the company receives",
              detail:
                "₹0. The ₹12,000 goes to Meera, the seller, and not to Sunrise Textiles Ltd.",
            },
          ],
          interpretation:
            "Meera gained 20% on her holding before costs. Arjun now owns the shares and carries the risk that the price falls from ₹240. The company's own finances were not changed by this trade, although a persistently rising or falling share price can affect how the market views the company and how easily it can raise money later.",
        },
      ],
    },
    {
      heading: "Why share prices move",
      blocks: [
        {
          type: "paragraph",
          text: "In the secondary market, a share's price is set by supply and demand. If more investors want to buy than sell at the current price, buyers must offer more to find sellers, and the price tends to rise. If more want to sell than buy, the price tends to fall.",
        },
        {
          type: "paragraph",
          text: "What changes that balance is a change in what investors expect about the company's future. Common influences include the following.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Company news:** results, new products, changes in management or in the amount the company owes.",
            "**Industry conditions:** regulation, demand or costs that affect a whole sector.",
            "**The wider economy:** interest rates, inflation and growth.",
            "**Sentiment:** the general mood of investors, which can push prices up or down in the short term even when little has changed at the company itself.",
          ],
        },
        {
          type: "paragraph",
          text: "News reports often say that the market rose or fell. This usually refers to an index, a measure that tracks a group of shares. An index is not the market itself. A later module on NIFTY 50 and SENSEX explains how indices work.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Prices can fall as well as rise",
          text: "Share prices can fall sharply and may not recover. Nothing in this lesson suggests that any share will rise, and all numbers are hypothetical.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Share",
      definition: "A unit of ownership in a company.",
    },
    {
      term: "Shareholder",
      definition:
        "A person or institution that owns one or more shares of a company.",
    },
    {
      term: "Listed company",
      definition:
        "A company whose shares can be bought and sold on a stock exchange.",
    },
    {
      term: "Initial public offering (IPO)",
      definition:
        "The first time a company offers its shares to the public.",
    },
    {
      term: "Primary market",
      definition:
        "The market in which new securities are sold by the issuer.",
    },
    {
      term: "Secondary market",
      definition:
        "The market in which existing securities are traded between investors.",
    },
    {
      term: "Dividend",
      definition:
        "A portion of profits that a company may choose to distribute to its shareholders.",
    },
  ],
  commonMistakes: [
    "Believing that buying a share on the exchange puts money into the company. In the secondary market the money goes to the selling shareholder.",
    "Treating the stock market and the economy as the same thing. Share prices reflect investors' expectations, which can differ from current economic conditions.",
    "Assuming a share is a good investment because its price has risen. Past price movement does not tell you what it will do next.",
    "Assuming dividends are guaranteed. Companies decide whether and how much to pay, and can reduce or stop dividends.",
  ],
  keyTakeaways: [
    "A share is a unit of ownership in a company, and a shareholder is a part-owner.",
    "In the primary market a company sells new shares and receives the money. In the secondary market investors trade existing shares with one another.",
    "Profit on a trade is (selling price − buying price) × shares. Percentage change is the price change divided by the old price.",
    "Prices move with supply and demand, which respond to changing expectations. They can fall as well as rise.",
  ],
  quiz: [
    {
      question:
        "A company issues entirely new shares in an IPO. Who receives the money paid for those new shares?",
      options: [
        "The company",
        "The stock exchange",
        "SEBI",
        "Existing shareholders",
      ],
      correctIndex: 0,
      explanation:
        "In a fresh issue the company creates new shares and receives the money. Only in an offer for sale do existing shareholders receive the money.",
    },
    {
      question:
        "You buy 100 shares of a listed company on the stock exchange. In the usual case, who receives your payment?",
      options: [
        "The company",
        "The investor who sold the shares",
        "The regulator",
        "The government",
      ],
      correctIndex: 1,
      explanation:
        "Trading on the exchange takes place in the secondary market, so the payment goes to the seller of the shares.",
    },
    {
      question:
        "Rohan buys shares at ₹80 each and sells them at ₹92 each. What is his percentage gain, ignoring costs?",
      options: ["12%", "15%", "13.04%", "8%"],
      correctIndex: 1,
      explanation:
        "Change % = ((92 − 80) ÷ 80) × 100 = 15%. The 13.04% option wrongly divides by the new price instead of the old price.",
    },
    {
      question:
        "Priya bought 40 shares at ₹130 and sells them at ₹150. What is her profit before costs?",
      options: ["₹20", "₹800", "₹6,000", "₹5,200"],
      correctIndex: 1,
      explanation:
        "Profit = (150 − 130) × 40 = ₹800. ₹6,000 is the sale value and ₹5,200 is the purchase cost.",
    },
    {
      question:
        "What mainly sets the price of a listed share from moment to moment?",
      options: [
        "A daily announcement by the company",
        "The balance of buy and sell orders from investors",
        "A fixed formula set by SEBI",
        "The company's annual profit alone",
      ],
      correctIndex: 1,
      explanation:
        "In the secondary market, supply and demand from investors' orders determine the price.",
    },
    {
      question: "What is a dividend?",
      options: [
        "A fee paid to a broker",
        "A portion of profits a company may choose to distribute to shareholders",
        "The price at which an IPO opens",
        "A tax on selling shares",
      ],
      correctIndex: 1,
      explanation:
        "Dividends are paid out of profits at the company's discretion. They are not guaranteed.",
    },
  ],
  faqs: [
    {
      question: "Is the stock market a physical place?",
      answer:
        "No. Stock exchanges such as NSE and BSE run electronic trading systems. Investors place orders through brokers, and the exchange's system matches buyers and sellers.",
    },
    {
      question: "Can I buy shares directly from a company?",
      answer:
        "Generally only when the company offers new shares, for example in an IPO. Otherwise shares are bought through a broker on the exchange from other investors. Opening the accounts needed for this is covered in a later module on demat and trading accounts.",
    },
  ],
  related: [
    "beginner/introduction-to-financial-markets/what-is-a-financial-market",
    "beginner/bull-and-bear-markets/what-are-bull-and-bear-markets",
  ],
};