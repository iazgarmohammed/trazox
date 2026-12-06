import type { Lesson } from "@/content/types";

export const howStopLossOrdersWork: Lesson = {
  slug: "how-stop-loss-orders-work",
  title: "How Do Stop-Loss Orders Work?",
  description:
    "Learn how stop-loss orders work, how stop-loss limit and stop-loss market differ, and why gaps and slippage can make losses larger than planned.",
  intro:
    "A stop-loss order is a plan to limit a loss. You decide in advance the price at which you will leave a trade if it moves against you, and the order acts when that price is reached. It is one of the most useful tools in trading and one of the most misunderstood, because it is a plan for limiting losses and not a promise.",
  level: "beginner",
  module: "stop-loss-orders",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Explain what a stop-loss order and a trigger price are.",
    "Distinguish stop-loss limit from stop-loss market orders and state the risk of each.",
    "Calculate the planned loss on a trade and express it as a percentage of capital.",
    "Describe why a loss can be larger than planned, including gaps and slippage.",
  ],
  sections: [
    {
      heading: "What a stop-loss order is",
      blocks: [
        {
          type: "paragraph",
          text: "A **stop-loss order** is a conditional order. It stays dormant until the market trades at a price you choose, called the **trigger price**. When that happens, it turns into a live order and is sent to the exchange. Before the trigger is reached, it is not in the order book and does not affect the market.",
        },
        {
          type: "paragraph",
          text: "For a trader who has bought shares, the stop-loss is a sell order with a trigger below the buying price. If the price falls to the trigger, the order activates and tries to close the position, ending the loss at about that level. A trader who has sold first, hoping the price will fall, uses the opposite: a buy order with a trigger above the entry price.",
        },
        {
          type: "paragraph",
          text: "Trigger conditions are usually based on the price at which trades are happening in the market. The exact rule depends on the exchange and the broker, so check how your broker defines it.",
        },
        {
          type: "paragraph",
          text: "A stop-loss only manages how you exit. Where to place one is a separate skill, and later modules on stop-loss methods and risk management cover it. This lesson focuses on how the order itself behaves.",
        },
      ],
    },
    {
      heading: "Stop-loss limit and stop-loss market",
      blocks: [
        {
          type: "paragraph",
          text: "Once triggered, a stop-loss order becomes one of the two orders from [What Are the Main Order Types?](/learn/beginner/market-orders-and-order-types/what-are-the-main-order-types). The choice decides which risk you accept.",
        },
        {
          type: "table",
          caption: "Stop-loss limit compared with stop-loss market (sell side, for a long position)",
          headers: ["Feature", "Stop-loss limit (SL)", "Stop-loss market (SL-M)"],
          rows: [
            ["You set", "A trigger price and a limit price", "A trigger price only"],
            ["After the trigger it becomes", "A limit sell order at your limit price", "A market sell order"],
            [
              "Benefit",
              "You cannot sell below your limit price",
              "It is very likely to trade once triggered, if buyers exist",
            ],
            [
              "Risk",
              "It may not trade at all if the price falls straight past your limit",
              "It can trade well below the trigger in a fast fall",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "This is the same trade-off explained in [Limit Orders vs Market Orders](/learn/beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders). A stop-loss limit order keeps control of price and risks being left unfilled. A stop-loss market order keeps certainty of execution and risks a worse price. In the worst case for a stop-loss limit order, you are still holding the position while the price keeps falling.",
        },
        {
          type: "paragraph",
          text: "Availability differs. Some exchanges, market segments or brokers restrict one of these types, so check what your broker offers for the product you trade.",
        },
      ],
    },
    {
      heading: "Worked example: planning and testing a stop-loss",
      blocks: [
        {
          type: "paragraph",
          text: "Planning starts with three simple measurements.",
        },
        {
          type: "formula",
          name: "Risk per share",
          expression: "Risk per share = Entry price − Stop-loss price",
          variables: [
            { symbol: "Entry price", meaning: "The price at which the shares were bought, in rupees (for a long position)" },
            { symbol: "Stop-loss price", meaning: "The price at which you plan to exit, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Planned maximum loss",
          expression: "Planned loss = Risk per share × Quantity",
          variables: [
            { symbol: "Risk per share", meaning: "Entry price minus stop-loss price" },
            { symbol: "Quantity", meaning: "The number of shares held" },
          ],
        },
        {
          type: "formula",
          name: "Planned loss as a percentage of capital",
          expression: "Loss % of capital = (Planned loss ÷ Capital) × 100",
          variables: [
            { symbol: "Planned loss", meaning: "The loss in rupees if the stop works exactly as planned" },
            { symbol: "Capital", meaning: "The total money you have available for trading, in rupees" },
          ],
        },
        {
          type: "example",
          title: "A stop-loss on 100 shares bought at ₹500",
          scenario:
            "You have ₹1,00,000 of trading capital. You buy 100 shares of a hypothetical company at ₹500, spending ₹50,000. You decide to exit if the price falls to ₹480. Ignore brokerage and other charges.",
          steps: [
            {
              label: "Risk per share",
              detail: "500 − 480 = ₹20.",
            },
            {
              label: "Planned loss",
              detail:
                "20 × 100 = ₹2,000. This is (2,000 ÷ 50,000) × 100 = 4% of the position and (2,000 ÷ 1,00,000) × 100 = 2% of your capital.",
            },
            {
              label: "Scenario A: an orderly fall with a stop-loss market order",
              detail:
                "The price drifts down to ₹480, the order triggers and sells at an average of ₹479. Loss = (500 − 479) × 100 = ₹2,100. That is ₹100 more than planned, the cost of slippage.",
            },
            {
              label: "Scenario B: an overnight gap with a stop-loss market order",
              detail:
                "The share closes at ₹485. Bad news arrives overnight and it opens at ₹470. The order triggers at the open and sells around ₹470. Loss = (500 − 470) × 100 = ₹3,000, which is 3% of capital and (3,000 − 2,000) ÷ 2,000 × 100 = 50% more than planned.",
            },
            {
              label: "Scenario C: the same gap with a stop-loss limit order",
              detail:
                "Say the trigger is ₹480 and the limit is ₹478. The open at ₹470 triggers the order, but a limit sell at ₹478 cannot trade when buyers are only at ₹470. The order waits. If the price falls further to ₹460 without ever reaching ₹478, you still hold the shares and the loss on paper is (500 − 460) × 100 = ₹4,000, or 4% of capital.",
            },
            {
              label: "Scenario D: a brief dip",
              detail:
                "The price touches ₹480 for a few minutes, triggers the order and you sell at about ₹479 for a loss of ₹2,100. Later the price recovers to ₹510. Had you held, the position would have shown a gain of (510 − 500) × 100 = ₹1,000. In other cases a stop-loss prevents a much larger loss, and it is not possible to know in advance which case you are in.",
            },
          ],
          interpretation:
            "A stop-loss turns a vague plan into a measurable one, with a planned loss of ₹2,000. But the actual loss ranged from ₹2,100 to ₹3,000, or more in scenario C, depending on how the market behaved. Treat the planned loss as the target and expect that, sometimes, the real loss will be larger.",
        },
      ],
    },
    {
      heading: "Why stop-losses can fail",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Gaps:** the price can jump past your trigger between one trading session and the next, so there is no trade at your price.",
            "**Slippage:** a triggered market order can fill below the trigger, especially in thinly traded shares or fast markets.",
            "**Whipsaws:** a short-lived dip can trigger your stop before the price turns back, so you exit at a loss and miss the recovery. This is also called being stopped out.",
            "**Unfilled stop-limits:** a stop-loss limit order may not trade when the price moves quickly through the limit.",
            "**Trading limits and halts:** if trading in a share is halted or its price reaches a limit set by the exchange, there may be no way to exit until trading resumes.",
          ],
        },
        {
          type: "paragraph",
          text: "A stop-loss is also not a substitute for deciding how much to risk in the first place. A very large position with a stop-loss can still produce a loss that is larger than you can afford if the stop does not work as planned.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "A stop-loss is not a promise",
          text: "A stop-loss order does not fix your loss at the trigger price. The loss can be larger than planned, and it can continue to grow if a stop-loss limit order does not trade.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Stop-loss order",
      definition:
        "A conditional order that becomes live only when the market reaches a trigger price.",
    },
    {
      term: "Trigger price",
      definition:
        "The price at which a stop-loss order is activated and sent to the exchange.",
    },
    {
      term: "Stop-loss limit (SL)",
      definition:
        "A stop-loss order that becomes a limit order after it is triggered.",
    },
    {
      term: "Stop-loss market (SL-M)",
      definition:
        "A stop-loss order that becomes a market order after it is triggered.",
    },
    {
      term: "Gap",
      definition:
        "A jump in price between one trade and the next, often between the close of one session and the open of the next, with no trades in between.",
    },
    {
      term: "Whipsaw",
      definition:
        "A brief price move that triggers a stop and is then reversed.",
    },
    {
      term: "Risk per share",
      definition:
        "The difference between the entry price and the stop-loss price.",
    },
  ],
  commonMistakes: [
    "Assuming a stop-loss caps the loss at exactly the trigger. Gaps and slippage can make it larger.",
    "Placing the stop too close to the entry, so that normal price movement triggers it.",
    "Setting no stop-loss and no exit plan, then deciding in the middle of a fall.",
    "Moving the stop further away when the price gets close, which turns a planned loss into an open-ended one.",
    "Using a stop-loss limit order and forgetting that it may not trade after the trigger.",
  ],
  keyTakeaways: [
    "A stop-loss order is dormant until the trigger price is reached, then it becomes a live order.",
    "After the trigger, a stop-loss market order seeks certainty of execution and a stop-loss limit order seeks control of price.",
    "Planned loss = (entry price − stop-loss price) × quantity.",
    "Actual losses can exceed the plan because of gaps, slippage and unfilled stop-limit orders.",
    "A stop-loss manages the exit. It does not decide how much to risk or where to place the stop.",
  ],
  quiz: [
    {
      question: "What is a trigger price?",
      options: [
        "The price at which a stop-loss order becomes a live order",
        "The price at which you originally bought",
        "The highest price you will accept for a purchase",
        "The closing price of the previous day",
      ],
      correctIndex: 0,
      explanation:
        "The trigger price is the level that activates a stop-loss order. Before it is reached, the order is dormant.",
    },
    {
      question:
        "You buy 50 shares at ₹200 and set a stop at ₹190. What is the planned loss?",
      options: ["₹10", "₹190", "₹500", "₹9,500"],
      correctIndex: 2,
      explanation:
        "Risk per share = 200 − 190 = ₹10. Planned loss = 10 × 50 = ₹500.",
    },
    {
      question:
        "A planned loss of ₹500 on trading capital of ₹25,000 is what percentage of capital?",
      options: ["0.2%", "5%", "20%", "2%"],
      correctIndex: 3,
      explanation: "(500 ÷ 25,000) × 100 = 2%.",
    },
    {
      question:
        "Which stop-loss type may fail to trade at all after it is triggered?",
      options: [
        "Stop-loss market",
        "Stop-loss limit",
        "Neither can fail to trade",
        "Neither is ever triggered",
      ],
      correctIndex: 1,
      explanation:
        "A stop-loss limit order becomes a limit order, which will not trade if the market is beyond the limit price.",
    },
    {
      question:
        "You buy 100 shares at ₹100 with a stop-loss market order triggered at ₹95. The next day the shares open at ₹88 and the order sells there. What is the loss?",
      options: ["₹500", "₹700", "₹12", "₹1,200"],
      correctIndex: 3,
      explanation:
        "Loss = (100 − 88) × 100 = ₹1,200, compared with the planned ₹500. The ₹700 option measures the fall only from the stop price.",
    },
    {
      question: "Which statement about stop-loss orders is most accurate?",
      options: [
        "They fix the loss exactly at the trigger price",
        "They stay active in the order book from the moment they are placed",
        "The loss can be larger than planned when the price gaps or slips",
        "They cannot be used on shares",
      ],
      correctIndex: 2,
      explanation:
        "A stop-loss is a plan, not a promise. Gaps and slippage can make the actual exit price worse than the trigger.",
    },
    {
      question:
        "A share dips briefly, triggers your stop and then recovers. What is this called?",
      options: [
        "A correction",
        "A dividend",
        "A rally",
        "A whipsaw",
      ],
      correctIndex: 3,
      explanation:
        "A whipsaw is a short-lived move that triggers a stop before the price reverses.",
    },
  ],
  faqs: [
    {
      question: "Should every trade have a stop-loss?",
      answer:
        "This lesson cannot tell you that for your situation. What it can say is that exits should be planned before entering a trade, whether by a stop-loss order or some other rule, so that decisions are not made under pressure in the middle of a fall. Later modules cover stop-loss methods and risk management.",
    },
    {
      question: "Can I use a stop-loss order for an investment I plan to hold for years?",
      answer:
        "You can, but a stop can be triggered by a short-lived fall that has no bearing on your long-term view. Long-term investors often rely on reviews of the business instead of automatic stops. Which approach suits you depends on your goals.",
    },
  ],
  related: [
    "beginner/market-orders-and-order-types/what-are-the-main-order-types",
    "beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders",
  ],
};