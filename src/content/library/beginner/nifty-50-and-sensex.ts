import type { Lesson } from "@/content/types";

export const howNifty50AndSensexWork: Lesson = {
  slug: "how-nifty-50-and-sensex-work",
  title: "How Do the NIFTY 50 and SENSEX Work?",
  description:
    "Learn what NIFTY 50 and SENSEX measure, how free-float weighting works, and how to calculate an index value and its percentage change.",
  intro:
    "News bulletins report the market through two numbers: the NIFTY 50 and the SENSEX. Each is a stock index, a single number built from the prices of a chosen group of companies. They are useful summaries and easy to misread, because an index is a calculation, not something you simply buy, and its points are not rupees.",
  level: "beginner",
  module: "understanding-nifty-50-and-sensex",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Define a stock index and say what the NIFTY 50 and the SENSEX each measure.",
    "Explain free-float market capitalisation weighting and why indices use it.",
    "Calculate an index value, a stock's weight and the percentage change in an index.",
    "Explain why a move in index points must be judged against the level of the index.",
  ],
  sections: [
    {
      heading: "What a stock index is",
      blocks: [
        {
          type: "paragraph",
          text: "A **stock index** is a number that summarises the combined price movement of a selected group of shares. The shares in the group are the index's **constituents**. When people say the market rose or fell, they usually mean that a particular index rose or fell. As [What Is the Stock Market?](/learn/beginner/understanding-the-stock-market/what-is-the-stock-market) noted, an index is not the market itself. It is a sample.",
        },
        {
          type: "paragraph",
          text: "An index is a measurement, not a security. You cannot buy the NIFTY 50 directly, in the way you can buy a share. Funds and other products designed to follow an index exist, each with its own costs and risks, and later modules cover them. Indices are used for three main purposes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Summary:** one number describes how a large group of shares has moved.",
            "**Benchmark:** investors and funds compare their own results against an index.",
            "**Basis for products:** index funds and derivatives are built to follow an index.",
          ],
        },
      ],
    },
    {
      heading: "NIFTY 50 and SENSEX at a glance",
      blocks: [
        {
          type: "table",
          caption: "NIFTY 50 and SENSEX compared. Constituents change, so no company lists are shown here",
          headers: ["Feature", "NIFTY 50", "SENSEX"],
          rows: [
            ["Exchange", "NSE", "BSE"],
            ["Number of companies", "50", "30"],
            [
              "Weighting",
              "Free-float market capitalisation",
              "Free-float market capitalisation",
            ],
            [
              "Base date and base value",
              "3 November 1995, value 1,000",
              "1978-79, value 100",
            ],
            ["Launched", "1996", "First compiled in 1986"],
            [
              "How companies are chosen",
              "Large, actively traded companies, ranked by free-float market capitalisation",
              "Large, liquid and representative companies",
            ],
            [
              "Review",
              "Twice a year, in March and September",
              "By an index committee on a regular schedule",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Both indices were first calculated using full market capitalisation and later moved to free float. They cover large companies, so they often move in the same direction on a given day. They hold different companies in different weights, so their percentage moves are rarely identical.",
        },
        {
          type: "paragraph",
          text: "Constituents change at each review, and a company can enter or leave an index. Always read the current list on the official NSE and BSE websites, not from an article.",
        },
      ],
    },
    {
      heading: "How an index value is calculated",
      blocks: [
        {
          type: "paragraph",
          text: "Both indices weight each company by its free-float market capitalisation. [What Is Market Capitalisation?](/learn/beginner/market-capitalisation/what-is-market-capitalisation) explained the free float: only the shares available for the public to trade count. The reason is simple. A company whose shares are mostly held by a few long-term owners should influence the index in proportion to what can actually be traded, not in proportion to its full size.",
        },
        {
          type: "formula",
          name: "Free-float market capitalisation of one stock",
          expression: "Free-float market cap = Price × Shares outstanding × Free-float factor",
          variables: [
            { symbol: "Price", meaning: "The current price of one share, in rupees" },
            { symbol: "Shares outstanding", meaning: "The total number of shares the company has issued" },
            { symbol: "Free-float factor", meaning: "The fraction of shares available for public trading, for example 0.60 for 60%" },
          ],
        },
        {
          type: "formula",
          name: "Index value",
          expression: "Index value = (Total free-float market cap of constituents ÷ Base market cap) × Base value",
          variables: [
            { symbol: "Total free-float market cap", meaning: "The sum of the free-float market capitalisation of every constituent today, in rupees" },
            { symbol: "Base market cap", meaning: "The total free-float market capitalisation fixed for the index's base date, adjusted when needed" },
            { symbol: "Base value", meaning: "The number the index was set to on its base date, for example 1,000 or 100" },
          ],
        },
        {
          type: "formula",
          name: "Weight of a stock",
          expression: "Weight % = (Stock's free-float market cap ÷ Total free-float market cap) × 100",
          variables: [
            { symbol: "Stock's free-float market cap", meaning: "The free-float market capitalisation of one constituent, in rupees" },
            { symbol: "Total free-float market cap", meaning: "The sum for all constituents, in rupees" },
          ],
        },
        {
          type: "paragraph",
          text: "The base market capitalisation is not frozen forever. When a company joins or leaves, or when events such as new share issues change the share count, the index provider adjusts the calculation so that the index level does not jump merely because the group changed. The exact adjustment method is published in each provider's methodology.",
        },
      ],
    },
    {
      heading: "Worked example: a three-stock index",
      blocks: [
        {
          type: "table",
          caption:
            "Hypothetical constituents of Mini Index (illustrative numbers, not real companies or market data)",
          headers: ["Stock", "Price (₹)", "Shares outstanding (crore)", "Free-float factor"],
          rows: [
            ["Alpha Ltd", "500", "20", "0.60"],
            ["Beta Ltd", "200", "50", "0.80"],
            ["Gamma Ltd", "1,000", "10", "0.60"],
          ],
        },
        {
          type: "example",
          title: "Calculating Mini Index and its change over one day",
          scenario:
            "Mini Index is a made-up index with a base market capitalisation of ₹16,000 crore and a base value of 1,000. The next day Alpha's price falls 10% to ₹450, Beta's rises 5% to ₹210 and Gamma's is unchanged. One crore is 1,00,00,000.",
          steps: [
            {
              label: "Free-float market cap of each stock today",
              detail:
                "Alpha: 500 × 20 crore × 0.60 = ₹6,000 crore. Beta: 200 × 50 crore × 0.80 = ₹8,000 crore. Gamma: 1,000 × 10 crore × 0.60 = ₹6,000 crore.",
            },
            {
              label: "Total and index value",
              detail:
                "Total = 6,000 + 8,000 + 6,000 = ₹20,000 crore. Index = (20,000 ÷ 16,000) × 1,000 = 1,250.",
            },
            {
              label: "Weights",
              detail:
                "Alpha: (6,000 ÷ 20,000) × 100 = 30%. Beta: 40%. Gamma: 30%. These add up to 100%.",
            },
            {
              label: "Compare with full market capitalisation",
              detail:
                "Each company has a full market cap of ₹10,000 crore, so each would weigh one-third. Free-float weighting reduces the weights of Alpha and Gamma, where more shares are closely held, and raises Beta's.",
            },
            {
              label: "Free-float market cap after the price moves",
              detail:
                "Alpha: 450 × 20 crore × 0.60 = ₹5,400 crore. Beta: 210 × 50 crore × 0.80 = ₹8,400 crore. Gamma: ₹6,000 crore. Total = ₹19,800 crore.",
            },
            {
              label: "New index value and change",
              detail:
                "Index = (19,800 ÷ 16,000) × 1,000 = 1,237.5. The change is 1,237.5 − 1,250 = −12.5 points, which is (−12.5 ÷ 1,250) × 100 = −1.0%.",
            },
            {
              label: "Cross-check with weights",
              detail:
                "Alpha: 30% × (−10%) = −3.0%. Beta: 40% × (+5%) = +2.0%. Gamma: 30% × 0% = 0%. Total = −1.0%, which matches.",
            },
          ],
          interpretation:
            "Alpha fell 10%, but the index fell only 1%, because Alpha was 30% of the index and Beta's rise offset part of the fall. The index shows the net effect and hides which stocks drove it. It also means that an index can rise while many of its stocks fall, if the stocks with the largest weights rise.",
        },
      ],
    },
    {
      heading: "Reading index moves sensibly",
      blocks: [
        {
          type: "paragraph",
          text: "Index points are not rupees. A rise of 100 points does not mean anything is worth ₹100 more. A point move only becomes meaningful when you compare it with the level of the index.",
        },
        {
          type: "formula",
          name: "Percentage change in an index",
          expression: "Change % = ((New level − Old level) ÷ Old level) × 100",
          variables: [
            { symbol: "New level", meaning: "The index value at the later time" },
            { symbol: "Old level", meaning: "The index value at the earlier time, which is the base for the percentage" },
          ],
        },
        {
          type: "paragraph",
          text: "For example, take two hypothetical indices. A rise of 100 points on an index at 20,000 is (100 ÷ 20,000) × 100 = 0.5%. The same 100 points on an index at 5,000 is (100 ÷ 5,000) × 100 = 2%. This is also why the NIFTY 50 and the SENSEX sit at very different levels: they started from different base values on different dates. Compare their percentage changes, never their levels.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**An index is not the whole market.** It samples large, actively traded companies, and smaller companies can move differently.",
            "**Weights concentrate influence.** A few heavily weighted stocks can account for most of an index's move on a day.",
            "**Composition changes.** The companies in the index today are not the same as ten years ago, so long-term comparisons reflect those changes.",
            "**A level is not a verdict.** A high or low index level does not say whether the market is cheap or expensive.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "An index is a measurement, not a recommendation",
          text: "Describing how an index moved says nothing about where it will go next, and it is not a reason to buy or sell anything.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Index",
      definition:
        "A number summarising the combined price movement of a selected group of shares.",
    },
    {
      term: "Constituent",
      definition: "A company whose shares are part of an index.",
    },
    {
      term: "Free-float factor",
      definition:
        "The fraction of a company's shares that is available for public trading.",
    },
    {
      term: "Free-float market capitalisation",
      definition:
        "Price × shares outstanding × free-float factor.",
    },
    {
      term: "Base value",
      definition:
        "The number the index was set to on its base date, such as 1,000 for the NIFTY 50 and 100 for the SENSEX.",
    },
    {
      term: "Weight",
      definition:
        "A constituent's share of the index's total free-float market capitalisation, as a percentage.",
    },
    {
      term: "Index review",
      definition:
        "The scheduled process of checking which companies belong in the index and replacing those that no longer qualify.",
    },
  ],
  commonMistakes: [
    "Treating an index as the whole market. It is a sample of large companies.",
    "Reading index points as rupees, or without comparing them with the index level.",
    "Comparing the level of the NIFTY 50 with the level of the SENSEX. They have different base values and dates.",
    "Assuming the constituents never change.",
    "Assuming a rising index means every stock in it rose.",
  ],
  keyTakeaways: [
    "An index summarises the price movement of a selected group of shares. It is a measurement, not something you simply buy.",
    "The NIFTY 50 (NSE, 50 companies) and the SENSEX (BSE, 30 companies) both weight companies by free-float market capitalisation.",
    "Index value = (total free-float market cap ÷ base market cap) × base value.",
    "Percentage change, not point change, is the way to compare moves across time and across indices.",
    "A few heavily weighted stocks can drive an index, and the index can rise while many stocks fall.",
  ],
  quiz: [
    {
      question: "How many companies make up the NIFTY 50?",
      options: ["30", "50", "100", "500"],
      correctIndex: 1,
      explanation: "The NIFTY 50 has 50 constituents. The SENSEX has 30.",
    },
    {
      question: "Which exchange publishes the SENSEX?",
      options: ["NSE", "SEBI", "BSE", "RBI"],
      correctIndex: 2,
      explanation:
        "The SENSEX is BSE's flagship index. The NIFTY 50 belongs to NSE.",
    },
    {
      question:
        "A share priced at ₹300 has 10 crore shares outstanding and a free-float factor of 0.5. What is its free-float market capitalisation?",
      options: ["₹3,000 crore", "₹1,500 crore", "₹150 crore", "₹6,000 crore"],
      correctIndex: 1,
      explanation:
        "300 × 10 crore × 0.5 = ₹1,500 crore. The ₹3,000 crore option ignores the free-float factor.",
    },
    {
      question:
        "An index has a total free-float market cap of ₹18,000 crore, a base market cap of ₹12,000 crore and a base value of 1,000. What is the index value?",
      options: ["666.67", "1,800", "1,500", "150"],
      correctIndex: 2,
      explanation:
        "Index = (18,000 ÷ 12,000) × 1,000 = 1,500. The 666.67 option turns the ratio upside down.",
    },
    {
      question:
        "One stock has a free-float market cap of ₹3,000 crore, and all constituents together total ₹24,000 crore. What is its weight?",
      options: ["8%", "12.5%", "125%", "21%"],
      correctIndex: 1,
      explanation: "(3,000 ÷ 24,000) × 100 = 12.5%.",
    },
    {
      question:
        "An index rises from 21,000 to 21,420. What is the percentage change?",
      options: ["0.2%", "1.96%", "2%", "420%"],
      correctIndex: 2,
      explanation:
        "The change is 420 points. (420 ÷ 21,000) × 100 = 2%. The 1.96% option divides by the new level instead of the old one.",
    },
    {
      question: "Why do these indices weight companies by free float?",
      options: [
        "To make every company count equally",
        "So that companies influence the index in proportion to the shares actually available for trading",
        "Because promoters must own no shares",
        "To keep the index level constant",
      ],
      correctIndex: 1,
      explanation:
        "Free-float weighting counts only the shares available to the public, so closely held shares do not overstate a company's influence.",
    },
    {
      question:
        "Which statement about a 100-point rise in an index is correct?",
      options: [
        "It is always a 1% rise",
        "It is a larger percentage move on an index at 5,000 than on one at 20,000",
        "It means every stock gained ₹100",
        "It is a smaller percentage move on an index at 5,000 than on one at 20,000",
      ],
      correctIndex: 1,
      explanation:
        "100 ÷ 5,000 is 2%, while 100 ÷ 20,000 is 0.5%. The same points are a bigger percentage on a lower level.",
    },
  ],
  faqs: [
    {
      question: "Which is better, the NIFTY 50 or the SENSEX?",
      answer:
        "Neither is better. They are different baskets of large companies with different weights, so they usually move in the same direction without moving by the same amount. Which one you follow depends on what you want to compare.",
    },
    {
      question: "Can I invest directly in the NIFTY 50 or the SENSEX?",
      answer:
        "Not in the index itself, because it is a calculation. Funds and other products designed to follow an index exist, and each has its own costs and risks. Later modules explain them.",
    },
    {
      question: "Why is the NIFTY 50 level so different from the SENSEX level?",
      answer:
        "Because they started from different base values on different dates, and they hold different companies. The level has no meaning on its own. Compare percentage changes over the same period.",
    },
  ],
  related: [
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/market-capitalisation/what-is-market-capitalisation",
    "beginner/bull-and-bear-markets/what-are-bull-and-bear-markets",
  ],
};