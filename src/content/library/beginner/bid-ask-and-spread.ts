import type { Lesson } from "@/content/types";

export const bidAskAndSpread: Lesson = {
  slug: "what-are-bid-ask-and-spread",
  title: "What Are Bid, Ask and Spread?",
  description:
    "Learn what the bid and ask prices are, how the spread arises, and how to calculate the cost of trading immediately, with a worked rupee example.",
  intro:
    "Every listed stock has two prices at any moment: the price at which buyers are willing to buy and the price at which sellers are willing to sell. They are rarely the same, and the gap between them is a real cost for anyone who wants to trade immediately.",
  level: "beginner",
  module: "bid-ask-and-spread",
  order: 1,
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-03",
  objectives: [
    "Define the bid price, the ask price and the spread.",
    "Explain why a buyer and a seller see different prices at the same moment.",
    "Calculate the spread and the spread as a percentage of the mid-price.",
    "Estimate the cost of buying and then immediately selling a position.",
  ],
  sections: [
    {
      heading: "Two prices for one stock",
      blocks: [
        {
          type: "paragraph",
          text: "When you look at a stock on a trading screen, you usually see one prominent number: the last traded price. That is the price of the most recent trade. It is not necessarily a price at which you can buy or sell right now.",
        },
        {
          type: "paragraph",
          text: "What is actually available right now is described by two prices. The **bid** is the highest price any buyer currently has an order to pay. The **ask**, also called the offer, is the lowest price any seller currently has an order to accept.",
        },
        {
          type: "paragraph",
          text: "These prices come from the exchange's order book, which holds all waiting limit orders. Buyers queue at the bid and sellers queue at the ask. A trade happens only when a buyer and a seller agree on a price, which usually means one side accepts the other side's price.",
        },
        {
          type: "table",
          caption:
            "A hypothetical order book snapshot for XYZ Ltd (illustrative numbers, not real market data)",
          headers: ["Side", "Price (₹)", "Quantity (shares)"],
          rows: [
            ["Sell (ask)", "250.20", "1,000"],
            ["Sell (ask)", "250.15", "700"],
            ["Sell (ask)", "250.10", "400"],
            ["Buy (bid)", "249.90", "500"],
            ["Buy (bid)", "249.85", "800"],
            ["Buy (bid)", "249.80", "1,200"],
          ],
        },
        {
          type: "paragraph",
          text: "In this snapshot the best ask is ₹250.10 and the best bid is ₹249.90. A buyer who wants shares now must pay at least ₹250.10. A seller who wants to sell now must accept no more than ₹249.90.",
        },
      ],
    },
    {
      heading: "Measuring the spread",
      blocks: [
        {
          type: "paragraph",
          text: "The **spread** is the gap between the best ask and the best bid. It is usually quoted in rupees, and sometimes as a percentage of the price, which makes stocks with different prices comparable.",
        },
        {
          type: "formula",
          name: "Spread",
          expression: "Spread = Ask − Bid",
          variables: [
            { symbol: "Ask", meaning: "The lowest price a seller currently accepts" },
            { symbol: "Bid", meaning: "The highest price a buyer currently pays" },
          ],
        },
        {
          type: "formula",
          name: "Mid-price",
          expression: "Mid-price = (Bid + Ask) ÷ 2",
          variables: [
            { symbol: "Bid", meaning: "The best bid price" },
            { symbol: "Ask", meaning: "The best ask price" },
          ],
        },
        {
          type: "formula",
          name: "Spread as a percentage",
          expression: "Spread % = (Spread ÷ Mid-price) × 100",
          variables: [
            { symbol: "Spread", meaning: "Ask − Bid, in rupees" },
            { symbol: "Mid-price", meaning: "The midpoint between bid and ask" },
          ],
        },
      ],
    },
    {
      heading: "Worked example: the cost of trading immediately",
      blocks: [
        {
          type: "example",
          title: "Buying 100 shares and selling them straight away",
          scenario:
            "XYZ Ltd is a hypothetical stock with a best bid of ₹249.90 and a best ask of ₹250.10. You buy 100 shares with a market order, then immediately sell all 100 with a market order. Assume the order book does not change in between.",
          steps: [
            {
              label: "Calculate the spread",
              detail: "Spread = Ask − Bid = 250.10 − 249.90 = ₹0.20 per share.",
            },
            {
              label: "Calculate the mid-price",
              detail: "Mid-price = (249.90 + 250.10) ÷ 2 = ₹250.00.",
            },
            {
              label: "Express the spread as a percentage",
              detail: "Spread % = (0.20 ÷ 250.00) × 100 = 0.08%.",
            },
            {
              label: "Buy 100 shares at the ask",
              detail: "Cost = 100 × 250.10 = ₹25,010.",
            },
            {
              label: "Sell 100 shares at the bid",
              detail: "Proceeds = 100 × 249.90 = ₹24,990.",
            },
            {
              label: "Find the round-trip cost",
              detail:
                "25,010 − 24,990 = ₹20, which equals 100 × ₹0.20. This is before brokerage, taxes and other charges.",
            },
          ],
          interpretation:
            "With no change in the market, you lose ₹20 on a ₹25,010 position, about 0.08%. That ₹20 is the spread: you bought at the higher price and sold at the lower one. The best bid would have to rise to ₹250.10 before you could exit without a price loss.",
        },
      ],
    },
    {
      heading: "Why spreads differ between stocks",
      blocks: [
        {
          type: "paragraph",
          text: "The spread is not fixed. It reflects how easily a stock can be traded at that moment.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Trading activity:** heavily traded stocks have many buyers and sellers competing at nearby prices, which keeps the spread narrow. Rarely traded stocks have fewer orders, so the gap is wider.",
            "**Volatility:** when prices are moving quickly or uncertainty is high, participants become more cautious about the prices they quote, and spreads often widen.",
            "**Timing:** spreads can be wider shortly after the market opens, before orders have settled around a price.",
          ],
        },
        {
          type: "paragraph",
          text: "Size matters too. The best bid and best ask only have a limited quantity waiting. A large order can use up the first price level and continue into the next, so the average price you get can be worse than the best bid or ask.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Market orders and thin order books",
          text: "A market order executes at the best available prices, whatever they are. In a stock with a wide spread or few waiting orders, the price you receive can be noticeably worse than the last traded price. A limit order lets you set the worst price you will accept, though it may not execute at all.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Bid",
      definition: "The highest price a buyer is currently willing to pay.",
    },
    {
      term: "Ask (offer)",
      definition: "The lowest price a seller is currently willing to accept.",
    },
    {
      term: "Spread",
      definition: "The difference between the best ask and the best bid.",
    },
    {
      term: "Mid-price",
      definition: "The midpoint between the best bid and the best ask.",
    },
    {
      term: "Order book",
      definition:
        "The list of waiting buy and sell orders for a security, organised by price.",
    },
  ],
  commonMistakes: [
    "Assuming the last traded price is the price you will get when you place a market order.",
    "Judging the cost of a trade by brokerage alone and ignoring the spread.",
    "Assuming a narrow spread means a large order will execute cheaply, when only a limited quantity is available at the best price.",
  ],
  keyTakeaways: [
    "The bid is what buyers will pay now. The ask is what sellers will accept now. The ask is higher than the bid.",
    "The spread is Ask − Bid, and it is a cost whenever you buy and sell immediately.",
    "Spreads are narrower in actively traded stocks and wider in thinly traded ones.",
    "Large orders can execute at worse prices than the best bid or ask.",
  ],
  quiz: [
    {
      question: "What does the bid price represent?",
      options: [
        "The lowest price a seller will accept",
        "The highest price a buyer is currently willing to pay",
        "The price of the most recent trade",
        "The price at the previous day's close",
      ],
      correctIndex: 1,
      explanation:
        "The bid is the best (highest) price buyers currently have orders for. The lowest price sellers accept is the ask.",
    },
    {
      question: "A stock has a bid of ₹99.50 and an ask of ₹99.70. What is the spread?",
      options: ["₹0.10", "₹0.20", "₹99.60", "₹199.20"],
      correctIndex: 1,
      explanation: "Spread = Ask − Bid = 99.70 − 99.50 = ₹0.20.",
    },
    {
      question:
        "You place a market order to buy. At roughly which price does it start to execute?",
      options: [
        "The best bid",
        "The best ask",
        "The last traded price, always",
        "The mid-price",
      ],
      correctIndex: 1,
      explanation:
        "A market buy order matches with waiting sell orders, so it starts at the best ask and moves to higher prices if the quantity at that price runs out.",
    },
    {
      question: "Which stock is most likely to have the wider spread?",
      options: [
        "A very actively traded large company",
        "A rarely traded stock with few participants",
        "Both are always equal",
        "Neither can have a spread",
      ],
      correctIndex: 1,
      explanation:
        "Fewer participants mean fewer competing orders near the current price, so the gap between bid and ask is usually wider.",
    },
    {
      question:
        "A stock has a bid of ₹400.00 and an ask of ₹400.40. Approximately what is the spread as a percentage of the mid-price?",
      options: ["0.01%", "0.10%", "1.00%", "0.40%"],
      correctIndex: 1,
      explanation:
        "Mid-price = (400.00 + 400.40) ÷ 2 = 400.20. Spread = 0.40. Spread % = (0.40 ÷ 400.20) × 100 ≈ 0.10%.",
    },
  ],
  faqs: [
    {
      question: "Is the spread the same as brokerage?",
      answer:
        "No. The spread comes from the prices at which buyers and sellers are willing to trade. Brokerage is a fee charged by your broker. Both reduce your result, and they are separate costs.",
    },
    {
      question: "Can the bid ever be higher than the ask?",
      answer:
        "In a normal order book, no. If a buy order's price met or exceeded a sell order's price, the two would match and trade. Very actively traded stocks can have spreads of a very small amount, but the best ask normally stays above the best bid.",
    },
  ],
  related: [],
};