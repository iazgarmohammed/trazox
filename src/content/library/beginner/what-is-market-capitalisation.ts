import type { Lesson } from "@/content/types";

export const whatIsMarketCapitalisation: Lesson = {
  slug: "what-is-market-capitalisation",
  title: "What Is Market Capitalisation?",
  description:
    "Learn what market capitalisation is, how to calculate it, what free-float means, and why a high share price does not mean a large company.",
  intro:
    "Market capitalisation is the standard way to measure how big a listed company is. It is easy to calculate, and it is also easy to misread. A share priced at ₹2,000 does not make a company larger than one priced at ₹250, and this lesson shows why.",
  level: "beginner",
  module: "market-capitalisation",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Define market capitalisation and calculate it from a share price and a share count.",
    "Explain free float and calculate free-float market capitalisation.",
    "Explain why share price alone does not show how large a company is.",
    "Describe how companies are grouped into large, mid and small caps and why the labels have limits.",
  ],
  sections: [
    {
      heading: "What market capitalisation measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Market capitalisation**, or market cap, is the total value the stock market currently places on all of a company's shares. You find it by multiplying the price of one share by the number of shares that the company has issued, called its **shares outstanding**.",
        },
        {
          type: "formula",
          name: "Market capitalisation",
          expression: "Market cap = Share price × Shares outstanding",
          variables: [
            { symbol: "Share price", meaning: "The current market price of one share, in rupees" },
            { symbol: "Shares outstanding", meaning: "The total number of shares the company has issued and that are held by shareholders" },
          ],
        },
        {
          type: "paragraph",
          text: "Large rupee amounts in India are written in lakh and crore. One lakh is 1,00,000. One crore is 1,00,00,000, which is 100 lakh. Market caps of listed companies are usually quoted in crores of rupees.",
        },
        {
          type: "paragraph",
          text: "Market cap changes every time the share price changes, even when nothing about the business has changed. It is a measure of size at today's price. It is not the company's profit, the value of its assets, or the price someone would pay to buy the whole company, because a buyer would also take on the company's debt and would often have to pay more than the market price.",
        },
      ],
    },
    {
      heading: "Free-float market capitalisation",
      blocks: [
        {
          type: "paragraph",
          text: "Not every share of a listed company is available for the public to trade. A **promoter** is a person or group that founded or controls the company. Promoters often hold a large block of shares for the long term, and those shares rarely trade. The **free float** is the part of a company's shares that is available for ordinary investors to trade, which excludes long-term strategic holdings like these.",
        },
        {
          type: "formula",
          name: "Free-float shares",
          expression: "Free-float shares = Shares outstanding × Free-float %",
          variables: [
            { symbol: "Shares outstanding", meaning: "All issued shares" },
            { symbol: "Free-float %", meaning: "The percentage of shares available for public trading, for example 100% minus the promoters' holding" },
          ],
        },
        {
          type: "formula",
          name: "Free-float market capitalisation",
          expression: "Free-float market cap = Share price × Free-float shares",
          variables: [
            { symbol: "Share price", meaning: "The current market price of one share, in rupees" },
            { symbol: "Free-float shares", meaning: "The shares available for public trading" },
          ],
        },
        {
          type: "paragraph",
          text: "Free-float market cap is a better guide to how much of a company can actually be traded. This is why many stock market indices weight companies by free-float market cap instead of full market cap. A later module explains how NIFTY 50 and SENSEX are built.",
        },
      ],
    },
    {
      heading: "Worked example: price is not size",
      blocks: [
        {
          type: "example",
          title: "Comparing two hypothetical companies",
          scenario:
            "Alpha Foods Ltd has 40 crore shares outstanding and trades at ₹250. Beta Precision Ltd has 2 crore shares outstanding and trades at ₹2,000. Both are made-up companies. Promoters hold 60% of Alpha Foods. Use the formulas above, and remember that 40 crore means 40,00,00,000.",
          steps: [
            {
              label: "Market cap of Alpha Foods",
              detail: "40 crore × ₹250 = ₹10,000 crore.",
            },
            {
              label: "Market cap of Beta Precision",
              detail: "2 crore × ₹2,000 = ₹4,000 crore.",
            },
            {
              label: "Compare price with size",
              detail:
                "Beta's share price is 2,000 ÷ 250 = 8 times Alpha's. Yet Beta's market cap is (4,000 ÷ 10,000) × 100 = 40% of Alpha's.",
            },
            {
              label: "Find Alpha's free-float shares",
              detail:
                "Free-float % = 100% − 60% = 40%. Free-float shares = 40% × 40 crore = 16 crore.",
            },
            {
              label: "Find Alpha's free-float market cap at ₹250",
              detail: "16 crore × ₹250 = ₹4,000 crore, which is 40% of its full market cap.",
            },
            {
              label: "See what a price fall does",
              detail:
                "If Alpha's price falls to ₹200 and the share count is unchanged, its market cap becomes 40 crore × ₹200 = ₹8,000 crore, and its free-float market cap becomes 16 crore × ₹200 = ₹3,200 crore. The market cap has fallen ((8,000 − 10,000) ÷ 10,000) × 100 = −20%, the same as the fall in price ((200 − 250) ÷ 250) × 100 = −20%.",
            },
          ],
          interpretation:
            "A share price tells you the cost of one share, not the size of the company. Beta has the much higher price but is the smaller company, because it has far fewer shares. Market cap multiplies price by share count, so it can compare companies fairly. When the share count is unchanged, market cap moves by exactly the same percentage as the price.",
        },
      ],
    },
    {
      heading: "Large, mid and small caps",
      blocks: [
        {
          type: "paragraph",
          text: "Companies are often grouped by market cap into **large cap**, **mid cap** and **small cap**. The labels appear in news reports, in index names and in the way mutual funds describe what they invest in.",
        },
        {
          type: "paragraph",
          text: "In India, SEBI's categorisation for mutual fund schemes ranks companies by full market capitalisation instead of using fixed rupee limits. At the time of writing, large caps are the 100 largest listed companies, mid caps are those ranked 101 to 250, and small caps are those ranked 251 and below. The industry body AMFI publishes the current list, and the rules can change, so check the current version before relying on it.",
        },
        {
          type: "paragraph",
          text: "Some general tendencies are useful, though none is a rule.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Larger companies tend to trade more actively, so spreads are often narrower. [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread) explains why.",
            "Smaller companies often have fewer participants and can see larger price swings.",
            "A company's category can change as its market cap rises or falls.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Size is not quality",
          text: "A large cap can fall sharply and a small cap can be well run. The labels describe size at one moment. They are not a measure of safety and not a recommendation to buy or sell anything.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Market capitalisation",
      definition:
        "The total market value of a company's shares, found by multiplying the share price by the shares outstanding.",
    },
    {
      term: "Shares outstanding",
      definition:
        "The total number of shares a company has issued that are held by shareholders.",
    },
    {
      term: "Promoter",
      definition: "A person or group that founded or controls a company.",
    },
    {
      term: "Free float",
      definition:
        "The portion of a company's shares that is available for ordinary investors to trade.",
    },
    {
      term: "Free-float market capitalisation",
      definition:
        "The share price multiplied by the number of free-float shares.",
    },
    {
      term: "Large, mid and small cap",
      definition:
        "Groups of companies based on how large their market capitalisation is.",
    },
    {
      term: "Crore",
      definition: "A unit of 1,00,00,000, or ten million.",
    },
  ],
  commonMistakes: [
    "Judging a company's size by its share price. A high price can come with a small share count.",
    "Treating market cap as the company's profit or the value of its assets. It is the market's current price for the company's shares.",
    "Using full market cap when free-float market cap is the more relevant measure of what can actually trade.",
    "Assuming a large cap cannot fall sharply or that a small cap is a poor company. Size does not measure quality.",
  ],
  keyTakeaways: [
    "Market cap = share price × shares outstanding.",
    "Free-float market cap counts only the shares available for public trading.",
    "A high share price does not mean a large company. Compare market caps instead of prices.",
    "With an unchanged share count, market cap moves by the same percentage as the price.",
    "Large, mid and small cap labels describe size at one moment and are not recommendations.",
  ],
  quiz: [
    {
      question: "How is market capitalisation calculated?",
      options: [
        "Annual profit ÷ share price",
        "Share price × shares outstanding",
        "Share price ÷ shares outstanding",
        "Total assets − total debt",
      ],
      correctIndex: 1,
      explanation:
        "Market cap is the share price multiplied by the number of shares outstanding.",
    },
    {
      question:
        "A company has 5 crore shares outstanding, trading at ₹120. What is its market cap?",
      options: ["₹60 crore", "₹6 crore", "₹600 crore", "₹6,000 crore"],
      correctIndex: 2,
      explanation: "5 crore × ₹120 = ₹600 crore.",
    },
    {
      question:
        "The same company (5 crore shares, ₹120 price) has promoters holding 55%. What is its free-float market cap?",
      options: ["₹330 crore", "₹600 crore", "₹45 crore", "₹270 crore"],
      correctIndex: 3,
      explanation:
        "Free-float % = 45%. Free-float shares = 45% × 5 crore = 2.25 crore. 2.25 crore × ₹120 = ₹270 crore. The ₹330 crore option wrongly uses the promoters' 55%.",
    },
    {
      question:
        "Company X has a price of ₹80 and 10 crore shares. Company Y has a price of ₹400 and 1 crore shares. Which is larger by market cap?",
      options: [
        "Company X, with ₹800 crore",
        "Company Y, with ₹400 crore",
        "Company Y, because its price is higher",
        "They are equal",
      ],
      correctIndex: 0,
      explanation:
        "X: 80 × 10 crore = ₹800 crore. Y: 400 × 1 crore = ₹400 crore. A higher price does not mean a larger company.",
    },
    {
      question:
        "A share price rises from ₹50 to ₹60 and the number of shares does not change. By what percentage does the market cap rise?",
      options: ["10%", "16.67%", "60%", "20%"],
      correctIndex: 3,
      explanation:
        "((60 − 50) ÷ 50) × 100 = 20%. The 16.67% option divides by the new price instead of the old one.",
    },
    {
      question: "Which statement about market cap is correct?",
      options: [
        "It equals the total profit the company has ever made",
        "It reflects the current market price of all outstanding shares",
        "It is fixed once a year by SEBI",
        "It includes the company's borrowings",
      ],
      correctIndex: 1,
      explanation:
        "Market cap changes with the share price and counts only the value of the shares, not the company's debt.",
    },
    {
      question: "What is the free float?",
      options: [
        "The shares held by promoters for the long term",
        "New shares a company plans to issue",
        "The part of a company's shares available for ordinary investors to trade",
        "Shares held in a mutual fund's portfolio",
      ],
      correctIndex: 2,
      explanation:
        "Free float excludes long-term strategic holdings, such as promoters' shares, and counts the shares that are available for trading.",
    },
  ],
  faqs: [
    {
      question: "Is a higher market cap better?",
      answer:
        "No. Market cap measures the size of a company at the current share price. It says nothing about whether the company is well run, profitable or fairly priced, and large companies can fall as well as small ones.",
    },
    {
      question: "Why do market cap figures differ between websites?",
      answer:
        "Sources may use the price at different times, count shares outstanding differently, or report full market cap in one place and free-float market cap in another. Check which measure a source is using and when it was calculated.",
    },
  ],
  related: [
    "beginner/understanding-the-stock-market/what-is-the-stock-market",
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
  ],
};