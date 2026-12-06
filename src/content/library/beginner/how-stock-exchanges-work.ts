import type { Lesson } from "@/content/types";

export const howAStockExchangeWorks: Lesson = {
  slug: "how-a-stock-exchange-matches-orders",
  title: "How Does a Stock Exchange Work?",
  description:
    "Learn how a stock exchange matches buy and sell orders using price-time priority, with a step-by-step example of how trades move the price.",
  intro:
    "A stock exchange does not buy or sell shares itself. It runs the system that collects every participant's orders and matches buyers with sellers under fixed rules. Knowing those rules explains why your order trades at the price it does, why prices move, and why your place in the queue matters.",
  level: "beginner",
  module: "how-stock-exchanges-work",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Describe what a stock exchange does and what it does not do.",
    "Explain price-time priority and how the trade price is decided.",
    "Follow a sequence of orders through an order book and calculate trade values and fill ratios.",
    "Explain how trades move the price, using the mid-price.",
  ],
  sections: [
    {
      heading: "What an exchange does",
      blocks: [
        {
          type: "paragraph",
          text: "A **stock exchange** is an organised marketplace where buyers and sellers trade listed securities under a common set of rules. It is a venue and a rulebook. It does not buy or sell shares for its own account, and it does not decide what a share is worth. [What Is the Stock Market?](/learn/beginner/understanding-the-stock-market/what-is-the-stock-market) introduced the secondary market, and the exchange is where that market operates. Its main jobs are the following.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Running the trading system:** an electronic system collects orders from brokers and matches them.",
            "**Setting trading rules:** which order types are allowed, how orders are ranked, and when trading starts and stops.",
            "**Listing companies:** a company's shares can trade only after the exchange admits them under its listing requirements and the regulator's rules.",
            "**Publishing prices:** the last traded price, the best bid and ask and the volume are shown to every participant, so that everyone sees the same information.",
            "**Watching for misconduct:** surveillance systems monitor trading for unusual patterns.",
          ],
        },
        {
          type: "paragraph",
          text: "Just as important is what an exchange does not do. It does not hold your shares, because a depository does. It does not manage the settlement of trades, because a clearing corporation does. Both roles are described in [Who Are the Market Participants?](/learn/beginner/market-participants/who-are-the-market-participants). It also does not give advice and does not promise you a particular price.",
        },
      ],
    },
    {
      heading: "How orders are matched",
      blocks: [
        {
          type: "paragraph",
          text: "Every order that reaches the exchange either trades at once or waits in the order book described in [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread). The book ranks waiting orders by two rules, applied in this order.",
        },
        {
          type: "list",
          style: "number",
          items: [
            "**Price:** on the buy side the highest price goes first. On the sell side the lowest price goes first.",
            "**Time:** among orders at the same price, the one that arrived earlier goes first. The size of the order does not matter.",
          ],
        },
        {
          type: "paragraph",
          text: "Together these rules are called **price-time priority**. When a new order arrives, the system checks it against the opposite side of the book. A buy order can trade with a sell order when the buy price is equal to or higher than the sell price. The trade happens at the price of the order that was already waiting, not at the price of the new order. This is why a limit order can trade at a better price than its limit, as shown in [What Are the Main Order Types?](/learn/beginner/market-orders-and-order-types/what-are-the-main-order-types).",
        },
        {
          type: "formula",
          name: "Quantity traded",
          expression: "Quantity traded = Smaller of (Buy quantity, Sell quantity)",
          variables: [
            { symbol: "Buy quantity", meaning: "The number of shares the buy order still wants" },
            { symbol: "Sell quantity", meaning: "The number of shares the sell order still offers" },
          ],
        },
        {
          type: "formula",
          name: "Trade value",
          expression: "Trade value = Trade price × Quantity traded",
          variables: [
            { symbol: "Trade price", meaning: "The price of the waiting order, in rupees per share" },
            { symbol: "Quantity traded", meaning: "The number of shares that traded" },
          ],
        },
        {
          type: "formula",
          name: "Change in the mid-price",
          expression: "Mid-price change % = ((New mid-price − Old mid-price) ÷ Old mid-price) × 100",
          variables: [
            { symbol: "Mid-price", meaning: "(Best bid + Best ask) ÷ 2, in rupees" },
            { symbol: "Old mid-price", meaning: "The mid-price before the orders arrived, which is the base for the percentage" },
          ],
        },
        {
          type: "paragraph",
          text: "The **last traded price** is the price of the most recent trade. It changes whenever a trade happens at a different price. It records what just happened and is not necessarily a price at which you can trade now.",
        },
      ],
    },
    {
      heading: "Worked example: two orders arrive",
      blocks: [
        {
          type: "table",
          caption:
            "Hypothetical order book for QRS Ltd before any new order (illustrative numbers, not real market data)",
          headers: ["Side", "Price (₹)", "Quantity (shares)", "Queue position"],
          rows: [
            ["Sell (ask)", "100.20", "300", "First at this price"],
            ["Sell (ask)", "100.20", "200", "Second at this price"],
            ["Sell (ask)", "100.30", "800", "Only order at this price"],
            ["Sell (ask)", "100.50", "600", "Only order at this price"],
            ["Buy (bid)", "100.00", "400", "Only order at this price"],
          ],
        },
        {
          type: "example",
          title: "A market buy for 450 shares, then a limit buy for 1,000 shares",
          scenario:
            "Two new buy orders reach the book one after the other. Order 1 is a market buy for 450 shares. Order 2 is a limit buy for 1,000 shares at ₹100.30. Ignore brokerage and other charges.",
          steps: [
            {
              label: "Start with the book as it is",
              detail:
                "Best bid ₹100.00, best ask ₹100.20, so the spread is ₹0.20. Mid-price = (100.00 + 100.20) ÷ 2 = ₹100.10.",
            },
            {
              label: "Order 1 starts at the best ask",
              detail:
                "A market buy takes the lowest ask. Two orders wait at ₹100.20. The first in the queue trades first: 300 shares. The remaining 150 shares come from the second order, which is left with 50.",
            },
            {
              label: "Value of Order 1",
              detail:
                "Every share trades at ₹100.20, the price of the waiting orders. 450 × 100.20 = ₹45,090. The last traded price is now ₹100.20.",
            },
            {
              label: "Order 2 takes what its limit allows",
              detail:
                "A limit of ₹100.30 can trade with asks at ₹100.30 or lower. First the 50 shares left at ₹100.20: 50 × 100.20 = ₹5,010. Then 800 shares at ₹100.30: 800 × 100.30 = ₹80,240.",
            },
            {
              label: "Total for Order 2",
              detail:
                "850 shares for ₹5,010 + ₹80,240 = ₹85,250, an average of ₹100.29. Fill ratio = (850 ÷ 1,000) × 100 = 85%.",
            },
            {
              label: "The rest of Order 2 waits",
              detail:
                "The next ask is ₹100.50, above the limit of ₹100.30, so the other 150 shares rest in the book as a bid at ₹100.30. That is now the best bid, ahead of the bid at ₹100.00.",
            },
            {
              label: "Find the new mid-price and how far it moved",
              detail:
                "Best bid ₹100.30, best ask ₹100.50, so mid-price = ₹100.40. Change = ((100.40 − 100.10) ÷ 100.10) × 100 ≈ 0.30%. The spread is still ₹0.20, but it now sits higher.",
            },
          ],
          interpretation:
            "Nobody announced a new price. Buyers used up the sellers at ₹100.20 and ₹100.30, and the cheapest remaining seller is now at ₹100.50. The queue rule decided which seller was filled first, and size gave no advantage. Order 2 had a limit of ₹100.30 but 50 of its shares traded at the better price of ₹100.20.",
        },
      ],
    },
    {
      heading: "Keeping trading orderly",
      blocks: [
        {
          type: "paragraph",
          text: "Exchanges also operate safeguards designed to keep trading orderly. The details are set by the exchanges and by SEBI, and they change over time, so this lesson describes the ideas without quoting any limits.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Price limits:** a limit on how far a share's price can move within a trading day. A share that reaches its limit may be unable to trade at prices beyond it.",
            "**Trading halts:** an exchange can pause trading in a share, or in the whole market, in certain situations.",
            "**Disclosure:** listed companies must publish important information, so that it becomes available to every participant at the same time.",
          ],
        },
        {
          type: "paragraph",
          text: "These safeguards matter to you in one practical way: they can prevent you from trading when you want to. An exit cannot happen at a price the exchange does not allow, which is one reason an exit is never guaranteed, as discussed in [How Do Stop-Loss Orders Work?](/learn/beginner/stop-loss-orders/how-stop-loss-orders-work).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Matching rules explain mechanics, not direction",
          text: "Knowing how orders are matched explains how a trade happens. It does not tell you whether a price will rise or fall next.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Stock exchange",
      definition:
        "An organised marketplace where buyers and sellers trade listed securities under a common set of rules.",
    },
    {
      term: "Order book",
      definition:
        "The list of waiting buy and sell orders, organised by price and then by arrival time.",
    },
    {
      term: "Price-time priority",
      definition:
        "The rule that better-priced orders go first, and that orders at the same price go in the order they arrived.",
    },
    {
      term: "Resting order",
      definition:
        "An order that waits in the book because it cannot yet trade at its price.",
    },
    {
      term: "Last traded price",
      definition: "The price of the most recent trade in a security.",
    },
    {
      term: "Mid-price",
      definition: "The midpoint between the best bid and the best ask.",
    },
    {
      term: "Surveillance",
      definition:
        "Monitoring of trading by the exchange to spot unusual or improper activity.",
    },
  ],
  commonMistakes: [
    "Believing the exchange sets the price of a share. Prices emerge from the orders of buyers and sellers.",
    "Assuming a larger order goes ahead in the queue. At the same price, the earlier order goes first.",
    "Treating the last traded price as the price you will get.",
    "Assuming the exchange takes the other side of your trade or protects you from losses.",
    "Assuming a placed order has traded. It may be waiting, part-filled or cancelled.",
  ],
  keyTakeaways: [
    "An exchange runs the order book and its rules. It does not hold your shares, manage settlement or set the price.",
    "Orders are ranked by price first and then by arrival time.",
    "A trade happens at the price of the waiting order, so a new order can get a better price than its limit.",
    "Trade value = trade price × quantity traded, and the fill ratio compares what traded with what you asked for.",
    "Trades move the price when they use up the orders at the best prices.",
  ],
  quiz: [
    {
      question:
        "Two buy orders are waiting at different prices. Which goes first?",
      options: [
        "The one with the larger quantity",
        "The one with the higher price",
        "The one placed through the bigger broker",
        "The one with the lower price",
      ],
      correctIndex: 1,
      explanation:
        "On the buy side the highest price has priority. Quantity does not decide the order of the queue.",
    },
    {
      question:
        "Two sell orders wait at the same price. Which is filled first?",
      options: [
        "The one that arrived earlier",
        "The larger one",
        "The smaller one",
        "They are always filled together",
      ],
      correctIndex: 0,
      explanation:
        "Among orders at the same price, time priority applies. The earlier order goes first.",
    },
    {
      question:
        "A limit buy at ₹100.30 meets a waiting sell order at ₹100.20. At what price does the trade happen?",
      options: ["₹100.30", "₹100.25", "₹100.20", "₹100.10"],
      correctIndex: 2,
      explanation:
        "The trade happens at the price of the order that was already waiting, which is ₹100.20.",
    },
    {
      question: "What is the trade value of 250 shares at ₹84.40?",
      options: ["₹2,110", "₹21,010", "₹33,760", "₹21,100"],
      correctIndex: 3,
      explanation:
        "Trade value = 84.40 × 250 = ₹21,100.",
    },
    {
      question:
        "A limit buy order for 800 shares has 600 shares filled. What is the fill ratio?",
      options: ["60%", "75%", "133%", "25%"],
      correctIndex: 1,
      explanation: "(600 ÷ 800) × 100 = 75%.",
    },
    {
      question:
        "The best bid and ask are ₹50.00 and ₹50.20. After trades they become ₹50.40 and ₹50.60. By roughly what percentage did the mid-price rise?",
      options: ["0.40%", "8%", "0.08%", "0.80%"],
      correctIndex: 3,
      explanation:
        "The mid-price went from 50.10 to 50.50. ((50.50 − 50.10) ÷ 50.10) × 100 ≈ 0.80%.",
    },
    {
      question: "Which of these is not a job of the stock exchange?",
      options: [
        "Running the order book",
        "Applying the matching rules",
        "Publishing the last traded price",
        "Holding your shares in electronic form",
      ],
      correctIndex: 3,
      explanation:
        "A depository holds your shares in electronic form. The exchange runs the market.",
    },
    {
      question:
        "Why can a market order trade at several different prices?",
      options: [
        "The exchange adds a random charge",
        "It walks up the book when the quantity at the best price is not enough",
        "Market orders ignore the order book",
        "Brokers split every order into equal parts",
      ],
      correctIndex: 1,
      explanation:
        "A large market order uses up the quantity at the best price and then continues to the next price level.",
    },
  ],
  faqs: [
    {
      question: "Does the exchange take the other side of my trade?",
      answer:
        "In the usual case your trade is with another participant whose order was waiting in the book. The exchange provides the system and the rules, and a clearing corporation manages settlement, as described earlier in this module.",
    },
    {
      question: "Why did my order trade at a better price than my limit?",
      answer:
        "Because a trade happens at the price of the waiting order. A limit is only the worst price you accept, so if the book offered a better price when your order arrived, you got it.",
    },
  ],
  related: [
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
    "beginner/market-orders-and-order-types/what-are-the-main-order-types",
  ],
};