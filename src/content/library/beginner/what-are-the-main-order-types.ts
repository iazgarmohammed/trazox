import type { Lesson } from "@/content/types";

export const whatAreTheMainOrderTypes: Lesson = {
  slug: "what-are-the-main-order-types",
  title: "What Are the Main Order Types?",
  description:
    "Learn the four main order types (market, limit, stop-loss limit and stop-loss market), how long orders stay active, and how each one meets the order book.",
  intro:
    "Every trade starts with an order, an instruction to your broker. The type of order you choose decides whether your trade happens immediately, only at a price you set, or only after the market reaches a trigger. This lesson gives an overview of the main types, and the next two lessons go deeper on limit orders and stop-loss orders.",
  level: "beginner",
  module: "market-orders-and-order-types",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "List the parts of an order and explain what the order type controls.",
    "Describe market, limit, stop-loss limit and stop-loss market orders.",
    "Explain how long an order can stay active and what a partial fill is.",
    "Work out what happens to four different orders placed against the same order book.",
  ],
  sections: [
    {
      heading: "What an order is",
      blocks: [
        {
          type: "paragraph",
          text: "An **order** is an instruction you give your broker to buy or sell a security. The broker sends it to the exchange, where it joins the order book described in [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread). Your order then sits alongside orders from every other participant, as explained in [Who Are the Market Participants?](/learn/beginner/market-participants/who-are-the-market-participants).",
        },
        {
          type: "paragraph",
          text: "Every order is made up of a few parts.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Instrument:** which security you want to trade.",
            "**Side:** whether you are buying or selling.",
            "**Quantity:** how many shares.",
            "**Order type:** how the order should behave, for example trade now at any price, or trade only at a price you name.",
            "**Price:** needed for some order types, such as a limit price or a trigger price.",
            "**Validity:** how long the order should stay active.",
          ],
        },
        {
          type: "paragraph",
          text: "Of these, the order type matters most, because it decides how your order interacts with the prices already waiting in the book. Exchanges usually rank waiting orders by price first and then by the time they arrived. The highest bid and the lowest ask come first, and among orders at the same price the earlier one is filled first. This is called **price-time priority**.",
        },
        {
          type: "formula",
          name: "Order value",
          expression: "Order value = Quantity × Price",
          variables: [
            { symbol: "Quantity", meaning: "The number of shares in the order" },
            { symbol: "Price", meaning: "The price per share at which the shares trade, in rupees" },
          ],
        },
      ],
    },
    {
      heading: "The four core order types",
      blocks: [
        {
          type: "paragraph",
          text: "Most platforms offer these four types. They differ in what you control and what you give up.",
        },
        {
          type: "table",
          caption: "The four core order types",
          headers: ["Order type", "What it does", "What you control", "What is uncertain"],
          rows: [
            [
              "Market",
              "Trades immediately at the best prices available",
              "That it trades now",
              "The price you get",
            ],
            [
              "Limit",
              "Trades only at your limit price or better",
              "The worst price you accept",
              "Whether, and how fully, it trades",
            ],
            [
              "Stop-loss limit (SL)",
              "Becomes a limit order once the market reaches your trigger price",
              "The trigger price and the limit price",
              "Whether the limit order trades after it is triggered",
            ],
            [
              "Stop-loss market (SL-M)",
              "Becomes a market order once the market reaches your trigger price",
              "The trigger price",
              "The price at which it trades after it is triggered",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "A **market order** says: trade now, whatever the price. A **limit order** says: trade only at this price or better, where better means a lower price when buying and a higher price when selling. Limit orders and market orders are compared in detail in [Limit Orders vs Market Orders](/learn/beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders).",
        },
        {
          type: "paragraph",
          text: "The two **stop-loss** types are conditional. They stay dormant until the market trades at your **trigger price**, and only then do they turn into a live order. They are most often used to try to limit a loss on a position you already hold, which is covered in [How Do Stop-Loss Orders Work?](/learn/beginner/stop-loss-orders/how-stop-loss-orders-work).",
        },
        {
          type: "paragraph",
          text: "Which order types are available depends on the exchange, the market segment and your broker. Some brokers offer extra types built from these four. Check your broker's list instead of assuming.",
        },
      ],
    },
    {
      heading: "How long an order stays active",
      blocks: [
        {
          type: "paragraph",
          text: "Validity tells the exchange how long to keep an order alive. Two settings are common.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Day order:** stays active until the end of the trading day. Any part not filled by then is cancelled.",
            "**Immediate or cancel (IOC):** trades whatever quantity it can straight away and cancels the rest. It never waits in the book.",
          ],
        },
        {
          type: "paragraph",
          text: "Some brokers also offer orders that stay active across several days, for example until a trigger is reached or a date passes. These are broker features with their own conditions, so read your broker's terms before relying on one.",
        },
        {
          type: "paragraph",
          text: "An order does not always trade in full. If only part of your quantity can trade, you get a **partial fill**. For example, if you place a limit buy for 500 shares and only 300 can trade at your price, you hold 300 shares and the other 200 stay in the book as a waiting order, or are cancelled if the order was an IOC.",
        },
      ],
    },
    {
      heading: "Worked example: four orders on one order book",
      blocks: [
        {
          type: "paragraph",
          text: "This example reuses the hypothetical order book from the lesson on bid, ask and spread. It is illustrative and not real market data.",
        },
        {
          type: "table",
          caption: "Hypothetical order book for XYZ Ltd (illustrative numbers)",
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
          type: "example",
          title: "Four orders placed one after another",
          scenario:
            "You place four orders in this order, with the book otherwise unchanged. Order 1 is a market buy for 200 shares. Order 2 is a limit buy for 200 shares at ₹249.90. Order 3 is a limit buy for 200 shares at ₹250.50. Order 4 is a stop-loss market sell for shares you already own, with a trigger price of ₹249.00.",
          steps: [
            {
              label: "Order 1: the market buy trades at once",
              detail:
                "The best ask is ₹250.10 with 400 shares waiting, so all 200 shares trade at ₹250.10. Order value = 200 × 250.10 = ₹50,020. That leaves 200 shares at ₹250.10 in the book.",
            },
            {
              label: "Order 2: the limit buy waits",
              detail:
                "Your limit of ₹249.90 is below the best ask of ₹250.10, so nothing can trade yet. The order joins the bids at ₹249.90, behind the 500 shares already waiting there.",
            },
            {
              label: "Estimate Order 2's wait",
              detail:
                "Because earlier orders at the same price are filled first, at least 500 + 200 = 700 shares must trade at ₹249.90 before your order is completely filled.",
            },
            {
              label: "Order 3: a limit above the market still trades at the market price",
              detail:
                "Your limit of ₹250.50 is above the best ask, so the order trades immediately. It matches the waiting sell orders, so the 200 remaining shares at ₹250.10 trade at ₹250.10, not at ₹250.50. Order value = 200 × 250.10 = ₹50,020.",
            },
            {
              label: "Order 4: the stop-loss stays dormant",
              detail:
                "The price has not traded at ₹249.00, so the stop-loss market order has not been triggered. It is not in the order book and has not been sent to market.",
            },
            {
              label: "Add up what happened",
              detail:
                "Orders 1 and 3 together bought 400 shares for 50,020 + 50,020 = ₹1,00,040, an average of ₹250.10. Order 2 is waiting and Order 4 is dormant.",
            },
          ],
          interpretation:
            "Two orders with different limits ended up with the same result, because a limit price is the worst price you will accept, not the price you will necessarily get. The order that set a limit below the market gained price control but waited in a queue. The stop-loss did nothing until its trigger was reached.",
        },
      ],
    },
    {
      heading: "Using order types carefully",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Check before you confirm.** Mistakes such as the wrong side, an extra zero in the quantity or a misplaced decimal in the price are easy to make and cannot be undone once the order has traded.",
            "**Read the order status.** A placed order may be pending, partly filled, fully filled, cancelled or rejected, and each means something different.",
            "**Remember the spread.** Even a market order has a cost, because a buyer starts at the ask and a seller at the bid.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "An order type is a tool, not protection",
          text: "No order type removes the risk of loss. Prices can move before your order trades, and conditional orders may not behave as you hoped in fast markets.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Order",
      definition: "An instruction to a broker to buy or sell a security.",
    },
    {
      term: "Market order",
      definition: "An order to trade immediately at the best prices available.",
    },
    {
      term: "Limit order",
      definition:
        "An order to trade only at a stated price or better.",
    },
    {
      term: "Trigger price",
      definition:
        "The price at which a stop-loss order becomes a live order.",
    },
    {
      term: "Stop-loss limit (SL)",
      definition:
        "A conditional order that becomes a limit order once the trigger price is reached.",
    },
    {
      term: "Stop-loss market (SL-M)",
      definition:
        "A conditional order that becomes a market order once the trigger price is reached.",
    },
    {
      term: "Immediate or cancel (IOC)",
      definition:
        "A validity setting that trades what it can straight away and cancels the rest.",
    },
    {
      term: "Partial fill",
      definition: "A trade of only part of the quantity in an order.",
    },
  ],
  commonMistakes: [
    "Assuming a limit price is the price you will get. A limit is the worst price you accept, and the order can trade at a better one.",
    "Assuming every order trades in full or at all. Limit orders can wait, trade partly or never trade.",
    "Placing a stop-loss and assuming it is already working. It is dormant until the trigger price is reached.",
    "Confirming an order without checking side, quantity and price.",
  ],
  keyTakeaways: [
    "An order has an instrument, a side, a quantity, an order type, sometimes a price, and a validity.",
    "A market order prioritises trading now over the price. A limit order prioritises the price over trading.",
    "Stop-loss orders are conditional. They do nothing until the trigger price is reached.",
    "Orders at the same price are generally filled in the order they arrived.",
    "Order availability and rules vary by exchange, segment and broker, so check your broker's own documentation.",
  ],
  quiz: [
    {
      question:
        "Which part of an order tells the exchange how the order should behave, such as trading at any price or only at a stated price?",
      options: ["Quantity", "Side", "Order type", "Instrument"],
      correctIndex: 2,
      explanation:
        "The order type controls the behaviour. Quantity, side and instrument say what and how much to trade.",
    },
    {
      question:
        "A limit buy at ₹250.50 is placed when the best ask is ₹250.10 with enough shares available. At what price does it trade?",
      options: ["₹250.50", "₹250.30", "₹250.10", "It does not trade"],
      correctIndex: 2,
      explanation:
        "The limit is the highest price you accept. The order matches the waiting sell orders and trades at their price of ₹250.10.",
    },
    {
      question: "What is the order value of 150 shares at ₹320.40?",
      options: ["₹4,806", "₹48,060", "₹48,600", "₹47,960"],
      correctIndex: 1,
      explanation:
        "Order value = 150 × 320.40 = ₹48,060. The ₹48,600 option swaps digits.",
    },
    {
      question:
        "Two buy limit orders sit at ₹249.90. Yours arrived at 10:02 and another at 10:05. When a seller arrives at that price, which is filled first?",
      options: [
        "Yours, because it arrived earlier",
        "The other one, because it arrived later",
        "Whichever is larger, no matter when it arrived",
        "They are always filled together",
      ],
      correctIndex: 0,
      explanation:
        "Among orders at the same price, the earlier order is filled first. This is time priority.",
    },
    {
      question: "What does an immediate or cancel (IOC) order do?",
      options: [
        "Waits in the book until the end of the day",
        "Trades whatever it can straight away and cancels the rest",
        "Waits for a trigger price",
        "Converts itself into a market order tomorrow",
      ],
      correctIndex: 1,
      explanation:
        "An IOC never waits in the book. Any part that cannot trade immediately is cancelled.",
    },
    {
      question:
        "A sell stop-loss market order has a trigger of ₹249.00, and the best bid is ₹249.90. What is its status?",
      options: [
        "It trades at once at ₹249.90",
        "It is rejected because the trigger is lower than the bid",
        "It rests in the book as a buy order",
        "It stays dormant until the price trades at its trigger",
      ],
      correctIndex: 3,
      explanation:
        "A stop-loss order only becomes a live order after the trigger price is reached. Until then it is not in the order book.",
    },
    {
      question:
        "A Day order for 500 shares has 300 shares filled by the end of the trading day. What happens to the other 200?",
      options: [
        "They stay active automatically for the next day",
        "They are bought at the next day's opening price",
        "They are cancelled when the day's validity ends",
        "They turn into a market order",
      ],
      correctIndex: 2,
      explanation:
        "A Day order lasts until the end of the trading day. Any unfilled part is cancelled.",
    },
  ],
  faqs: [
    {
      question: "Which order type should a beginner use?",
      answer:
        "This lesson cannot tell you that, because it depends on the stock, the market conditions and what you want from the trade. The next lessons explain the trade-offs so that you can judge for yourself, and a SEBI-registered adviser can help with your own situation.",
    },
    {
      question: "Can I cancel an order after placing it?",
      answer:
        "You can usually cancel or modify an order that has not yet traded. Any part that has already traded cannot be cancelled. Check the order status first, because a fast-moving order may have traded by the time you try to cancel it.",
    },
  ],
  related: [
    "beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders",
    "beginner/stop-loss-orders/how-stop-loss-orders-work",
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
  ],
};