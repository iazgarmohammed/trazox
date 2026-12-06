import type { Lesson } from "@/content/types";

export const nseAndBseCompared: Lesson = {
  slug: "nse-and-bse-compared",
  title: "NSE and BSE: India's Two Main Stock Exchanges",
  description:
    "Learn how NSE and BSE compare in history, indices and trading activity, why one share can trade on both, and how order book depth affects your cost.",
  intro:
    "India has two main stock exchanges: the National Stock Exchange (NSE) and the BSE, formerly the Bombay Stock Exchange. Many listed companies can be traded on both. This lesson explains how the two compare, why the same share can have a price on each, and why the price you pay can differ between them.",
  level: "beginner",
  module: "nse-and-bse-explained",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Name India's two main stock exchanges and describe when each began.",
    "Describe what the two exchanges have in common and how they differ in practice.",
    "Explain why the same share can have a price on both exchanges, and why those prices are close but not identical.",
    "Calculate the cost difference of buying the same quantity from two different order books.",
  ],
  sections: [
    {
      heading: "Two exchanges, one regulator",
      blocks: [
        {
          type: "paragraph",
          text: "A **stock exchange** is the marketplace where listed shares are traded between investors. [What Is the Stock Market?](/learn/beginner/understanding-the-stock-market/what-is-the-stock-market) explained that this is the secondary market. India has two main exchanges, NSE and BSE. Both are overseen by SEBI, the securities market regulator introduced in [Who Are the Market Participants?](/learn/beginner/market-participants/who-are-the-market-participants).",
        },
        {
          type: "paragraph",
          text: "Both run electronic trading systems in which buyers and sellers are matched through an order book, and both trade more than shares. They also offer derivatives and exchange traded funds, which later modules cover. You do not trade on an exchange directly. You place orders through a broker, which sends them to the exchange you choose or to the one the broker routes to.",
        },
        {
          type: "paragraph",
          text: "A company chooses where to list its shares. It can list on one exchange or on both. When a company is listed on both, there is one company and one set of shares, but there is a separate order book on each exchange.",
        },
      ],
    },
    {
      heading: "A short history",
      blocks: [
        {
          type: "paragraph",
          text: "The two exchanges come from different eras, and that explains a lot about how they are described.",
        },
        {
          type: "table",
          caption: "Key points in the history of BSE and NSE",
          headers: ["Year", "Event"],
          rows: [
            [
              "1875",
              "BSE traces its origins to a brokers' association formed in Bombay. It is widely described as Asia's oldest stock exchange",
            ],
            ["1986", "BSE first compiles the SENSEX index"],
            ["1992", "NSE is incorporated"],
            ["1993", "NSE is recognised as a stock exchange"],
            [
              "1994",
              "NSE begins operations, starting with a wholesale debt segment and followed shortly by equity trading, using electronic screen-based trading from the start",
            ],
            ["1996", "NSE launches the NIFTY 50 index"],
          ],
        },
        {
          type: "paragraph",
          text: "In recent years NSE has generally recorded the larger trading turnover, both in shares and in equity derivatives, while BSE has generally listed the larger number of companies. These are tendencies, not fixed facts, and they can change. Check each exchange's own published statistics instead of relying on any number you read in an article.",
        },
      ],
    },
    {
      heading: "How the two compare",
      blocks: [
        {
          type: "table",
          caption: "NSE and BSE compared (general features, not rankings)",
          headers: ["Feature", "NSE", "BSE"],
          rows: [
            [
              "Origins",
              "Incorporated in 1992 and recognised in 1993. Trading began in 1994",
              "Traces its origins to 1875",
            ],
            [
              "Flagship index",
              "NIFTY 50, made up of 50 companies",
              "SENSEX, made up of 30 companies",
            ],
            ["Regulator", "SEBI", "SEBI"],
            ["Trading system", "Electronic order book", "Electronic order book"],
            [
              "General pattern in recent years",
              "Larger turnover in shares and equity derivatives",
              "Larger number of listed companies",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Notice what the table does not say. Neither exchange is safer or riskier than the other for your money. The risk of a share comes from the company and the market, not from the exchange on which it trades. The next two lessons cover how an exchange matches orders and how the NIFTY 50 and SENSEX are built.",
        },
      ],
    },
    {
      heading: "Worked example: one share, two order books",
      blocks: [
        {
          type: "paragraph",
          text: "Orders on one exchange can only match with orders on that same exchange. A share listed on both therefore has two separate order books, as described in [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread). Their prices tend to stay close because traders who spot a cheaper price on one exchange buy there and sell where it is dearer, which narrows the gap. That does not make the two books identical at every moment. Two formulas compare the cost of buying the same quantity from each.",
        },
        {
          type: "formula",
          name: "Extra cost of the dearer order book",
          expression: "Extra cost = Total cost on Exchange B − Total cost on Exchange A",
          variables: [
            { symbol: "Total cost on Exchange B", meaning: "What the same quantity costs when bought from the order book that turns out dearer, in rupees" },
            { symbol: "Total cost on Exchange A", meaning: "What the same quantity costs from the other order book, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Extra cost as a percentage",
          expression: "Extra cost % = (Extra cost ÷ Total cost on Exchange A) × 100",
          variables: [
            { symbol: "Extra cost", meaning: "The difference in total cost, in rupees" },
            { symbol: "Total cost on Exchange A", meaning: "The cheaper total cost, used as the base for the percentage" },
          ],
        },
        {
          type: "table",
          caption:
            "Hypothetical order books for ABC Ltd on two exchanges (illustrative numbers, not real market data)",
          headers: ["Exchange", "Side", "Price (₹)", "Quantity (shares)"],
          rows: [
            ["Exchange A", "Sell (ask)", "250.00", "2,000"],
            ["Exchange A", "Buy (bid)", "249.95", "1,500"],
            ["Exchange B", "Sell (ask)", "250.05", "300"],
            ["Exchange B", "Sell (ask)", "250.20", "700"],
            ["Exchange B", "Buy (bid)", "249.90", "1,000"],
          ],
        },
        {
          type: "example",
          title: "Buying 1,000 shares of ABC Ltd on each exchange",
          scenario:
            "ABC Ltd is a hypothetical share listed on both of two made-up exchanges, A and B. You compare what a market order for 1,000 shares would cost on each, using the books above. Ignore brokerage and other charges, and assume the books do not change before your order arrives.",
          steps: [
            {
              label: "Compare the spreads",
              detail:
                "Exchange A: 250.00 − 249.95 = ₹0.05. Exchange B: 250.05 − 249.90 = ₹0.15. Exchange B's spread is three times as wide.",
            },
            {
              label: "Cost on Exchange A",
              detail:
                "2,000 shares are waiting at ₹250.00, so the whole order trades there. 1,000 × 250.00 = ₹2,50,000.",
            },
            {
              label: "Cost on Exchange B",
              detail:
                "Only 300 shares wait at ₹250.05, so 300 × 250.05 = ₹75,015. The other 700 trade at ₹250.20: 700 × 250.20 = ₹1,75,140. Total = ₹2,50,155, an average of ₹250.155 per share.",
            },
            {
              label: "Extra cost of Exchange B",
              detail:
                "2,50,155 − 2,50,000 = ₹155. As a percentage, (155 ÷ 2,50,000) × 100 = 0.062%.",
            },
            {
              label: "Repeat with a smaller order of 300 shares",
              detail:
                "Exchange A: 300 × 250.00 = ₹75,000. Exchange B: 300 × 250.05 = ₹75,015. Extra cost = ₹15, which is (15 ÷ 75,000) × 100 = 0.02%.",
            },
          ],
          interpretation:
            "The same share cost ₹155 more on Exchange B for the large order and only ₹15 more for the small one. The gap came from the thinner order book on Exchange B, not from any difference in the company. The result could easily reverse on another day or for another share, so no exchange is cheaper every time. Depth at the moment of your order is what counts.",
        },
      ],
    },
    {
      heading: "Clearing up common confusions",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**An index is not an exchange.** NIFTY 50 and SENSEX are indices published for the companies listed on NSE and BSE respectively. Buying or selling a share is not the same as buying the index.",
            "**The exchange does not make a company better or worse.** Companies of many sizes and qualities are listed on both exchanges.",
            "**The same share is the same share.** A company listed on both exchanges does not issue different shares for each. Check with your broker how it handles orders on each exchange and how your holdings are shown.",
            "**Your broker may choose for you.** Some brokers let you pick the exchange for every order and others route automatically. Find out which applies to your account before you trade.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Where you trade does not reduce risk",
          text: "Choosing NSE or BSE changes the order book your order meets. It does not change what could happen to the price of the share after you buy it.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Stock exchange",
      definition:
        "An organised marketplace where listed securities are traded under a common set of rules.",
    },
    {
      term: "NSE",
      definition:
        "The National Stock Exchange of India, whose flagship index is the NIFTY 50.",
    },
    {
      term: "BSE",
      definition:
        "Formerly the Bombay Stock Exchange, whose flagship index is the SENSEX.",
    },
    {
      term: "Listing",
      definition:
        "Admitting a company's shares to trading on an exchange.",
    },
    {
      term: "Order book",
      definition:
        "The list of waiting buy and sell orders on one exchange, organised by price.",
    },
    {
      term: "Arbitrage",
      definition:
        "Trading to profit from a price difference for the same asset in two places. Such trading tends to keep the prices close.",
    },
  ],
  commonMistakes: [
    "Treating NIFTY 50 and SENSEX as if they were exchanges instead of indices.",
    "Assuming a share on one exchange is a different asset from the same share on the other.",
    "Comparing prices on the two exchanges without comparing the quantity waiting behind each price.",
    "Assuming that the older or larger exchange makes the shares traded on it safer.",
  ],
  keyTakeaways: [
    "India's two main exchanges are BSE, with origins in 1875, and NSE, incorporated in 1992 and trading since 1994.",
    "Both are overseen by SEBI, and both run electronic order books.",
    "A company can be listed on one or both exchanges. A share listed on both has a separate order book on each.",
    "Prices on the two exchanges stay close but not identical, and the cost of a large order depends on order book depth.",
    "The exchange you use does not change the risk of the share itself.",
  ],
  quiz: [
    {
      question: "Which exchange traces its origins to 1875?",
      options: ["NSE", "BSE", "SEBI", "NSDL"],
      correctIndex: 1,
      explanation:
        "BSE traces its origins to 1875. NSE was incorporated in 1992, and SEBI and NSDL are not exchanges.",
    },
    {
      question: "Which of these is the flagship index of NSE?",
      options: [
        "SENSEX",
        "An index published only by SEBI",
        "NIFTY 50",
        "An index published by a depository",
      ],
      correctIndex: 2,
      explanation:
        "The NIFTY 50 is NSE's flagship index. The SENSEX belongs to BSE.",
    },
    {
      question: "How many companies make up the SENSEX?",
      options: ["20", "30", "50", "100"],
      correctIndex: 1,
      explanation:
        "The SENSEX has 30 constituents. The NIFTY 50 has 50.",
    },
    {
      question:
        "A company is listed on both NSE and BSE. Which statement is correct?",
      options: [
        "It can be traded on only one of them",
        "It is two different companies",
        "It has a separate order book on each exchange",
        "SEBI merges both order books into one each morning",
      ],
      correctIndex: 2,
      explanation:
        "Orders on one exchange match only with orders on that exchange, so each exchange has its own order book for the share.",
    },
    {
      question:
        "The best ask for a share is ₹80.00 on Exchange X and ₹80.04 on Exchange Y, with enough shares at that price on both. You buy 500 shares with a market order on each. What is the extra cost on Y?",
      options: ["₹2", "₹0.04", "₹20", "₹200"],
      correctIndex: 2,
      explanation:
        "Extra cost = (80.04 − 80.00) × 500 = ₹20. The ₹0.04 option is the difference per share.",
    },
    {
      question:
        "Buying 500 shares on Exchange X costs ₹40,000 in total, and Exchange Y costs ₹20 more. What is the extra cost as a percentage of X's cost?",
      options: ["0.5%", "0.05%", "0.005%", "5%"],
      correctIndex: 1,
      explanation:
        "(20 ÷ 40,000) × 100 = 0.05%.",
    },
    {
      question:
        "Why do prices for the same share tend to stay close on the two exchanges?",
      options: [
        "SEBI sets the same price on both every day",
        "Traders buy where it is cheaper and sell where it is dearer, which narrows the gap",
        "Both exchanges share a single order book",
        "The company announces a fixed price",
      ],
      correctIndex: 1,
      explanation:
        "Traders who spot a difference act on it, and that activity pulls the two prices together. It does not make them identical at every moment.",
    },
  ],
  faqs: [
    {
      question: "Which exchange should I use for a share listed on both?",
      answer:
        "This lesson cannot say, because it depends on the share and the moment. The useful comparison is the spread and the quantity waiting near the best prices on each exchange. Many brokers show both, and for liquid shares the difference is often small.",
    },
    {
      question: "Can I sell on one exchange a share that I bought on the other?",
      answer:
        "Generally yes, because it is the same share, held in your demat account. Confirm with your broker how it handles this, since broker systems and settings differ.",
    },
  ],
  related: [
    "beginner/how-stock-exchanges-work/how-a-stock-exchange-matches-orders",
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
  ],
};