import type { Article } from "@/content/article-types";

export const howDoesAStopLossWorkArticle: Article = {
  slug: "how-does-a-stop-loss-work",
  title: "How Does a Stop-Loss Work?",
  description:
    "Learn how a stop-loss order works, why it does not guarantee an exact exit price, and how slippage and gaps affect losses with a rupee example.",
  category: "risk-and-psychology",
  tags: ["stop-loss", "risk management", "slippage", "order types", "drawdown"],
  featured: false,
  intro:
    "A stop-loss is a predefined order instruction to exit a position when a security reaches or crosses a specified trigger price to limit further loss. It acts as a conditional exit plan rather than a promise of a specific fill price, because fast price moves or overnight gaps can cause execution at a worse price than planned.",
  sections: [
    {
      heading: "What a stop-loss instruction actually does",
      blocks: [
        {
          type: "paragraph",
          text: "A **stop-loss** sets a **trigger price** that activates an exit order when the market trades at or past that level. If you hold a long position expecting the price to rise, a sell stop-loss sits below your entry price to exit if the price falls; if you hold a short position expecting a drop, a buy stop-loss sits above entry to exit if the price rises.",
        },
        {
          type: "paragraph",
          text: "In practice, traders choose between two main mechanics: a **stop-market order**, which becomes a market order once triggered and aims for a fill in fast markets, and a **stop-limit order**, which becomes a limit order once triggered and refuses to fill below or above a chosen limit price. Each choice trades certainty of execution against certainty of price.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Order mechanics and exchange rules vary",
          text: "Available stop order types, trigger conditions, circuit limits, margin rules, and transaction charges vary across exchanges, segments, and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Stop-market versus stop-limit at the trigger",
      blocks: [
        {
          type: "paragraph",
          text: "When the **trigger price** is hit, the order does not magically lock in that exact rupee amount. A triggered stop-market order seeks immediate execution at available order-book prices, which can be lower than the trigger on a sell stop. A triggered stop-limit order protects against a bad fill price, but if the market jumps past the limit price and stays there, the order can remain unfilled while losses keep growing.",
        },
        {
          type: "table",
          caption: "Comparing stop-market and stop-limit orders once triggered",
          headers: ["Feature", "Stop-market order", "Stop-limit order"],
          rows: [
            ["Action after trigger", "Converts into a market order", "Converts into a limit order at your set limit price"],
            ["Fill certainty", "Higher in liquid markets, though subject to slippage", "Lower if price gaps or moves rapidly past the limit"],
            ["Price protection", "None beyond prevailing order-book depth", "Will not fill worse than the limit price"],
            ["Main failure risk", "Worse fill price than expected during fast drops or gaps", "Order stays unfilled while price keeps moving against you"],
          ],
        },
        {
          type: "paragraph",
          text: "Before choosing stop levels, it helps to see how planned loss and target relate to position size. [What Is the Risk-to-Reward Ratio?](/resources/articles/what-is-risk-to-reward-ratio) shows that math, and [What Is Investment Risk?](/learn/beginner/introduction-to-risk/what-is-investment-risk) covers broader portfolio risk.",
        },
      ],
    },
    {
      heading: "Worked example: planned stop versus slippage and a gap",
      blocks: [
        {
          type: "example",
          title: "Long position of 100 shares entered at ₹250 with a ₹238 stop-loss",
          scenario:
            "Suppose a trader buys 100 shares of a hypothetical company at ₹250 per share (₹25,000 position value) and sets a sell stop-loss trigger at ₹238. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Planned loss per share at the ₹238 trigger",
              detail: "250 − 238 = ₹12 per share.",
            },
            {
              label: "Planned total loss for 100 shares",
              detail: "12 × 100 = ₹1,200, which is (1,200 ÷ 25,000) × 100 = 4.8% of the ₹25,000 position.",
            },
            {
              label: "Slippage scenario if the stop-market order fills at ₹235",
              detail: "Actual loss per share = 250 − 235 = ₹15, giving 15 × 100 = ₹1,500 total loss—an extra 1,500 − 1,200 = ₹300 of slippage.",
            },
            {
              label: "Gap scenario if overnight news opens the stock at ₹224",
              detail: "No trades occur between ₹238 and ₹224, so a market exit at ₹224 gives a loss per share of 250 − 224 = ₹26, or 26 × 100 = ₹2,600 total loss—more than double the ₹1,200 plan.",
            },
          ],
          interpretation:
            "A stop-loss at ₹238 frames a ₹1,200 plan, not a ceiling of ₹1,200. Fast order books can create ₹300 of slippage, and overnight gaps can jump straight past the stop to a ₹2,600 loss.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about stop-loss orders",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**A stop-loss guarantees your exact exit price.** In reality, **slippage**—the difference between expected and actual fill price—happens whenever liquidity thins or price jumps.",
            "**A stop-loss stops overnight gap losses.** Markets close and reopen, and news between sessions can cause a stock to open well below a stop trigger.",
            "**A tight stop means low risk.** A stop placed right inside normal daily noise gets triggered often, turning small repeated losses and trading costs into a steady drag.",
            "**A stop-loss removes leverage risk.** On leveraged positions such as futures or short options, sharp moves or gaps can still produce losses exceeding the initial margin or capital put up.",
          ],
        },
      ],
    },
    {
      heading: "Limits of stop-loss orders in practice",
      blocks: [
        {
          type: "paragraph",
          text: "Even well-placed stops have practical limits. Thin liquidity, trading halts, circuit limits, and sudden gaps can delay or alter execution. Placing a stop too close to entry invites routine whipsaws in choppy markets, while placing it too far away without adjusting position size inflates rupee loss per trade.",
        },
        {
          type: "paragraph",
          text: "For deeper coverage of order mechanics and risk controls, see [How Do Stop-Loss Orders Work?](/learn/beginner/stop-loss-orders/how-stop-loss-orders-work) and [What Are the Main Order Types?](/learn/beginner/market-orders-and-order-types/what-are-the-main-order-types).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee against loss",
          text: "A stop-loss helps enforce an exit rule, but it does not prevent all losses or guarantee profitable trading. For guidance tailored to your finances, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "A stop-loss is a conditional order instruction triggered when a price level is reached, not a guarantee of an exact execution price.",
    "Stop-market orders prioritize getting filled once triggered, while stop-limit orders prioritize price protection at the risk of going unfilled.",
    "Slippage and overnight gaps can push actual losses above the planned stop-loss amount.",
    "A stop-loss must fit normal price fluctuations and position size rather than being placed arbitrarily or treated as a cure-all.",
  ],
  faqs: [
    {
      question: "Why did my stop-loss sell lower than the trigger price I entered?",
      answer:
        "Once a stop-market order triggers, it executes against available bids on the order book. If buyers at the trigger price are absorbed or the market is falling rapidly, remaining shares fill at lower prices, creating slippage.",
    },
    {
      question: "Can a stop-limit order fail to execute completely?",
      answer:
        "Yes. If the price drops below your limit price after triggering and does not bounce back to that limit while the order is active, the order will not fill.",
    },
    {
      question: "Should I set a stop-loss on every trade?",
      answer:
        "Many traders use predefined exit rules to cap downside, but the right approach depends on your strategy, time horizon, and risk tolerance. This article is educational and does not give personal advice.",
    },
  ],
  related: ["what-is-risk-to-reward-ratio"],
  lessons: [
    "beginner/stop-loss-orders/how-stop-loss-orders-work",
    "beginner/market-orders-and-order-types/what-are-the-main-order-types",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};