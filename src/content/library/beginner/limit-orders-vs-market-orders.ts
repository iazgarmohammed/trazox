import type { Lesson } from "@/content/types";

export const limitOrdersVsMarketOrders: Lesson = {
  slug: "limit-orders-vs-market-orders",
  title: "Limit Orders vs Market Orders",
  description:
    "Compare limit and market orders: certainty of execution versus control of price, with a worked example of slippage, partial fills and unfilled orders.",
  intro:
    "Every order forces a trade-off. You can be certain your order trades, or you can be certain of the worst price you pay, but in a moving market you cannot be fully certain of both. A market order chooses certainty of execution. A limit order chooses control of price.",
  level: "beginner",
  module: "limit-orders-and-market-orders",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Explain the trade-off between certainty of execution and control of price.",
    "Describe how a market order moves through the order book and what slippage is.",
    "Describe how a limit order can trade immediately, trade partly, wait or never trade.",
    "Calculate an average fill price, slippage cost and fill ratio.",
  ],
  sections: [
    {
      heading: "The trade-off: certainty or control",
      blocks: [
        {
          type: "paragraph",
          text: "The overview in [What Are the Main Order Types?](/learn/beginner/market-orders-and-order-types/what-are-the-main-order-types) introduced both orders. Here we compare them on one question: what is certain, and what is not?",
        },
        {
          type: "table",
          caption: "Market orders and limit orders compared",
          headers: ["Feature", "Market order", "Limit order"],
          rows: [
            ["Certain", "That it trades, if there are sellers or buyers", "The worst price you will accept"],
            ["Uncertain", "The price you pay or receive", "Whether it trades, and how much of it"],
            [
              "Main risk",
              "Paying more, or receiving less, than the price you saw",
              "Not trading at all while the price moves away",
            ],
            [
              "Most affected by",
              "Wide spreads and thin order books",
              "Fast price moves in your favoured direction",
            ],
            [
              "Where it ends up",
              "Fully filled, usually at several prices",
              "Filled, partly filled, waiting, or never filled",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Neither order is better in general. Which one suits a trade depends on how much you care about the exact price, how much you care about getting the trade done, and how liquid the stock is at that moment.",
        },
      ],
    },
    {
      heading: "How each order meets the order book",
      blocks: [
        {
          type: "paragraph",
          text: "A **market buy order** starts at the lowest ask. If the quantity waiting there is smaller than your order, it continues to the next-lowest ask, and then the next, until your order is filled. This is called **walking the book**. Each part trades at a different price, so you pay an **average fill price**.",
        },
        {
          type: "formula",
          name: "Average fill price",
          expression: "Average fill price = Total cost ÷ Shares filled",
          variables: [
            { symbol: "Total cost", meaning: "The sum of price × quantity for every part of the fill, in rupees" },
            { symbol: "Shares filled", meaning: "The number of shares that actually traded" },
          ],
        },
        {
          type: "paragraph",
          text: "**Slippage** is the difference between the price you expected and the price you actually got. A common reference point for a buyer is the best ask when the order was placed.",
        },
        {
          type: "formula",
          name: "Slippage cost on a buy",
          expression: "Slippage cost = (Average fill price − Reference price) × Shares filled",
          variables: [
            { symbol: "Average fill price", meaning: "What you actually paid per share on average" },
            { symbol: "Reference price", meaning: "The price you expected, such as the best ask at the time of the order" },
            { symbol: "Shares filled", meaning: "The number of shares that traded" },
          ],
        },
        {
          type: "paragraph",
          text: "A **limit buy order** can behave in four ways. If the limit is at or above the best ask, it is a **marketable limit order**, and it trades immediately but never above your limit. If the limit is below the best ask, it becomes a **resting order**: it waits in the book and trades only if sellers come down to your price. If only part of the quantity is available at or below your limit, it fills partly and the rest rests. And if the market moves away, it may never trade.",
        },
        {
          type: "formula",
          name: "Fill ratio",
          expression: "Fill ratio % = (Shares filled ÷ Shares ordered) × 100",
          variables: [
            { symbol: "Shares filled", meaning: "The quantity that has traded so far" },
            { symbol: "Shares ordered", meaning: "The quantity you asked for" },
          ],
        },
      ],
    },
    {
      heading: "Worked example: buying 1,000 shares",
      blocks: [
        {
          type: "paragraph",
          text: "This uses the same hypothetical XYZ Ltd order book as the lesson on bid, ask and spread. The best ask is ₹250.10 with 400 shares, the next is ₹250.15 with 700 shares, and the next is ₹250.20 with 1,000 shares. The best bid is ₹249.90. Prices are illustrative and not real market data.",
        },
        {
          type: "example",
          title: "A market order against a limit order for 1,000 shares",
          scenario:
            "You want 1,000 shares of XYZ Ltd. You compare placing a market buy with placing a limit buy at ₹250.10. Assume the book does not change before your order arrives, and ignore brokerage and other charges.",
          steps: [
            {
              label: "Market order, first price level",
              detail: "400 shares trade at ₹250.10 = ₹1,00,040.",
            },
            {
              label: "Market order, second price level",
              detail:
                "The remaining 600 shares trade at ₹250.15 (700 are available) = 600 × 250.15 = ₹1,50,090.",
            },
            {
              label: "Market order, average price and slippage",
              detail:
                "Total cost = 1,00,040 + 1,50,090 = ₹2,50,130. Average = 2,50,130 ÷ 1,000 = ₹250.13. Slippage = (250.13 − 250.10) × 1,000 = ₹30 against the best ask.",
            },
            {
              label: "Limit order at ₹250.10, what trades now",
              detail:
                "Only 400 shares are waiting at ₹250.10 or lower, so 400 trade for ₹1,00,040. Fill ratio = (400 ÷ 1,000) × 100 = 40%. The other 600 rest in the book as a bid at ₹250.10.",
            },
            {
              label: "Limit order, outcome A: sellers come down to ₹250.10",
              detail:
                "The 600 shares later trade at ₹250.10 = ₹1,50,060. Total = 1,00,040 + 1,50,060 = ₹2,50,100, an average of ₹250.10. That is ₹30 less than the market order cost.",
            },
            {
              label: "Limit order, outcome B: the price rises and never returns",
              detail:
                "The 600 shares never trade, and you hold 400 instead of 1,000. If the price later reaches ₹252.00, the 600 shares a market order would have bought at ₹250.15 for ₹1,50,090 would be worth 600 × 252.00 = ₹1,51,200, a difference of ₹1,110 that this order missed.",
            },
            {
              label: "A middle path: a limit at ₹250.15",
              detail:
                "A buy limit at ₹250.15 can reach the first two price levels, so the same 400 + 600 shares trade at an average of ₹250.13. But the order can never pay more than ₹250.15 per share, and any part that cannot trade at or below that price waits instead of walking further up the book.",
            },
          ],
          interpretation:
            "The market order was complete and fast, and it cost ₹30 more than the best ask suggested. The limit order saved that ₹30 in outcome A but left the buyer with only 40% of the shares in outcome B. Had the price fallen instead of risen, the resting limit order would have been filled at ₹250.10 or better while the market order had already paid more. No one can know in advance which outcome will happen, so neither order wins every time.",
        },
      ],
    },
    {
      heading: "Choosing between them",
      blocks: [
        {
          type: "paragraph",
          text: "This lesson does not tell you which order to use. These questions help you decide for a given trade.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**How wide is the spread?** The wider it is, the more a market order can cost.",
            "**How many shares are waiting near the best price?** If your order is larger than the quantity at the best price, a market order will walk the book.",
            "**How much does it matter that the trade happens?** If missing the trade is costly, the certainty of a market order may be worth the slippage.",
            "**How fast is the price moving?** In fast markets, a limit order may be left behind and a market order may fill far from the price you saw.",
          ],
        },
        {
          type: "paragraph",
          text: "In thinly traded stocks or at volatile moments, a market order can fill at prices well away from the last traded price. Many brokers and exchanges add safeguards, such as limits on how far a market order may move the price, but the details differ and should be checked with your broker.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Neither order protects you from loss",
          text: "Both order types only control how you enter or exit a trade. They do not stop the price from moving against you after the trade.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Walking the book",
      definition:
        "Filling a large order across several price levels because the best price does not have enough quantity.",
    },
    {
      term: "Average fill price",
      definition:
        "The total cost of an order divided by the number of shares that traded.",
    },
    {
      term: "Slippage",
      definition:
        "The difference between the price expected and the price actually obtained.",
    },
    {
      term: "Marketable limit order",
      definition:
        "A limit order whose price is good enough to trade immediately, while still capping the worst price.",
    },
    {
      term: "Resting order",
      definition:
        "An order that waits in the order book because it cannot yet trade at its price.",
    },
    {
      term: "Fill ratio",
      definition:
        "The share of the ordered quantity that has traded, as a percentage.",
    },
  ],
  commonMistakes: [
    "Assuming a market order trades at the last traded price. It starts at the best ask or bid and can walk further.",
    "Setting a limit price too far from the market and then being surprised the order never trades.",
    "Judging a limit order only by the price it saved, without counting the shares it failed to buy.",
    "Using market orders in thinly traded shares without looking at the spread and the quantity waiting.",
    "Forgetting that a resting order can still trade later, after you have stopped watching.",
  ],
  keyTakeaways: [
    "A market order is certain to trade if there is liquidity, but the price is uncertain.",
    "A limit order is certain about the worst price, but may trade partly, late or never.",
    "A large market order walks the book, so the average fill price is worse than the best price.",
    "Slippage cost = (average fill price − reference price) × shares filled, for a buy.",
    "A marketable limit order caps the worst price while still seeking an immediate trade.",
  ],
  quiz: [
    {
      question: "What is the main drawback of a limit order?",
      options: [
        "It can trade at any price",
        "It may trade only partly, late or never",
        "It always costs more than a market order",
        "It cannot be cancelled",
      ],
      correctIndex: 1,
      explanation:
        "A limit order protects the price but gives up the certainty of trading. The market may never reach your price.",
    },
    {
      question:
        "You buy 300 shares: 100 at ₹50.00 and 200 at ₹50.30. What is the average fill price?",
      options: ["₹50.15", "₹50.30", "₹50.00", "₹50.20"],
      correctIndex: 3,
      explanation:
        "Total cost = 5,000 + 10,060 = ₹15,060. Average = 15,060 ÷ 300 = ₹50.20. The ₹50.15 option averages the two prices without weighting them by quantity.",
    },
    {
      question:
        "A market buy for 500 shares has an average fill of ₹120.06, while the best ask was ₹120.00. What is the slippage cost?",
      options: ["₹3", "₹300", "₹0.06", "₹30"],
      correctIndex: 3,
      explanation:
        "Slippage cost = (120.06 − 120.00) × 500 = ₹30. The ₹0.06 option is the slippage per share.",
    },
    {
      question:
        "A limit order for 800 shares has traded 200 shares so far. What is the fill ratio?",
      options: ["75%", "4%", "25%", "33%"],
      correctIndex: 2,
      explanation: "Fill ratio = (200 ÷ 800) × 100 = 25%.",
    },
    {
      question: "What is the purpose of a marketable limit order?",
      options: [
        "To wait in the book for a better price",
        "To trade immediately while capping the worst price",
        "To avoid paying brokerage",
        "To remove the spread",
      ],
      correctIndex: 1,
      explanation:
        "Its limit is at or beyond the best opposite price, so it can trade now, but it can never trade beyond the limit.",
    },
    {
      question:
        "In a fast-rising market, which order is more likely to miss the move?",
      options: [
        "A market buy order",
        "A buy limit order set well below the market",
        "Neither, because both always trade",
        "A market sell order",
      ],
      correctIndex: 1,
      explanation:
        "A resting buy limit below the market trades only if the price comes back to it, so a rising price can leave it unfilled.",
    },
    {
      question:
        "Why can a market order in a thinly traded stock be costly?",
      options: [
        "The exchange charges extra for market orders",
        "Few shares wait near the best price, so the order can fill at much worse prices",
        "Market orders are always delayed",
        "The stock has no bid or ask",
      ],
      correctIndex: 1,
      explanation:
        "With few orders waiting and a wide spread, a market order can walk through several price levels.",
    },
  ],
  faqs: [
    {
      question: "Does a limit order always get the limit price?",
      answer:
        "No. A limit is the worst price you accept. If the market offers a better price when the order arrives, the order trades at that better price, as the example in the overview lesson shows.",
    },
    {
      question: "Why would anyone use a market order if slippage exists?",
      answer:
        "Because certainty of execution can matter more than a small price difference. In a liquid stock the slippage may be tiny, and a trader who must get in or out immediately may accept it. The right choice depends on the situation.",
    },
  ],
  related: [
    "beginner/market-orders-and-order-types/what-are-the-main-order-types",
    "beginner/stop-loss-orders/how-stop-loss-orders-work",
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
  ],
};