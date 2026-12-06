import type { Lesson } from "@/content/types";

export const tradingVsInvesting: Lesson = {
  slug: "trading-vs-investing-explained",
  title: "Trading vs Investing: What Is the Difference?",
  description:
    "Understand how trading and investing differ in time horizon, goals, costs and risk, with a worked example of how frequent trading costs add up.",
  intro:
    "People use the words trading and investing as if they meant the same thing, but they describe different ways of taking part in the market. The difference affects how long you hold, how often you transact, how much costs matter and which risks you face. This lesson explains the differences without telling you which to choose.",
  level: "beginner",
  module: "trading-vs-investing",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Define trading and investing and describe how they differ in horizon, aim and activity.",
    "Name the common trading styles: intraday, swing and positional.",
    "Calculate the break-even move and the cost drag of repeated trades.",
    "List questions worth asking before choosing an approach.",
  ],
  sections: [
    {
      heading: "Two ways of taking part in the market",
      blocks: [
        {
          type: "paragraph",
          text: "**Investing** means buying assets, such as shares, with the aim of holding them for a long time, often years, so that the money can grow through the progress of the business, through dividends, or both. **Trading** means buying and selling more frequently, over minutes, days or weeks, with the aim of profiting from shorter-term changes in price.",
        },
        {
          type: "paragraph",
          text: "Neither word has an official definition, and the dividing line is blurry. A person can invest for the long term and also trade with a small part of their money. What differs in practice is the time horizon, the number of transactions and what drives each decision.",
        },
        {
          type: "table",
          caption:
            "General tendencies of investing and trading. Real people often mix both",
          headers: ["Feature", "Investing", "Trading"],
          rows: [
            ["Typical holding period", "Months to years", "Minutes to a few weeks"],
            [
              "Main aim",
              "Growth of the business and dividends over time",
              "Profit from shorter-term price movements",
            ],
            [
              "What decisions focus on",
              "The business, its finances and its price compared with its prospects",
              "Price behaviour, timing and risk limits on each trade",
            ],
            ["Number of transactions", "Few", "Many"],
            [
              "Effect of costs",
              "Small, because costs are paid rarely",
              "Larger, because costs repeat with every trade",
            ],
            ["Time and attention", "Periodic review", "Frequent monitoring"],
          ],
        },
        {
          type: "paragraph",
          text: "Neither approach is safe by nature. Long-term holding does not remove risk: a company's shares can fall and stay low for years, and a poor choice can lose money whatever the holding period. Trading carries its own risks: costs that repeat, the need for quick decisions and, when borrowed money or derivatives are used, losses that can be larger than the money you put in.",
        },
      ],
    },
    {
      heading: "Time horizon and trading styles",
      blocks: [
        {
          type: "paragraph",
          text: "Traders are usually grouped by how long they hold positions. These are common labels and not official categories.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Intraday trading:** positions are opened and closed on the same trading day, so nothing is held overnight.",
            "**Swing trading:** positions are held for several days to a few weeks, aiming to capture a larger price swing.",
            "**Positional trading:** positions are held for weeks to months.",
            "**Long-term investing:** holdings are kept for years.",
          ],
        },
        {
          type: "paragraph",
          text: "Holding period matters because short-term prices are noisy. Over a day, price moves are driven largely by orders and news and can reverse quickly. Over many years, the performance of the business plays a bigger role, although markets can also stay low for long periods. The lesson [What Are Bull and Bear Markets?](/learn/beginner/bull-and-bear-markets/what-are-bull-and-bear-markets) shows why deep falls need large gains to recover.",
        },
        {
          type: "paragraph",
          text: "A **round trip** is one purchase followed by the sale of the same security. Every round trip has costs, and the more round trips you make, the more those costs matter. The next section puts numbers on that.",
        },
      ],
    },
    {
      heading: "Worked example: how costs add up",
      blocks: [
        {
          type: "paragraph",
          text: "Each transaction has costs, such as brokerage, statutory charges and the gap between the bid and ask prices described in [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread). Each cost looks small, but frequency makes the total large. Two formulas measure the effect.",
        },
        {
          type: "formula",
          name: "Break-even move",
          expression: "Break-even move % = (Cost per round trip ÷ Position value) × 100",
          variables: [
            { symbol: "Cost per round trip", meaning: "All costs of buying and then selling, in rupees" },
            { symbol: "Position value", meaning: "The amount invested in the trade, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Cost drag",
          expression: "Cost drag % = (Cost per round trip × Round trips) ÷ Capital × 100",
          variables: [
            { symbol: "Cost per round trip", meaning: "All costs of buying and then selling, in rupees" },
            { symbol: "Round trips", meaning: "How many buy-then-sell cycles were made" },
            { symbol: "Capital", meaning: "The total money available, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Ananya holds for a year, Vikram trades 20 times a month",
          scenario:
            "Ananya and Vikram each have ₹50,000. Ananya buys shares worth ₹50,000 and holds them for a year, making one round trip. Vikram puts the full ₹50,000 into each trade and makes 20 round trips every month. Assume every round trip costs ₹120 in total. This figure is hypothetical, because real costs vary by broker and product. Ignore taxes and assume no profit or loss before costs.",
          steps: [
            {
              label: "Find the break-even move per trade",
              detail:
                "(120 ÷ 50,000) × 100 = 0.24%. For both people, the price must move 0.24% in their favour just to cover the costs of one round trip.",
            },
            {
              label: "Find Ananya's cost drag for the year",
              detail:
                "1 round trip × ₹120 = ₹120. (120 ÷ 50,000) × 100 = 0.24% of her capital.",
            },
            {
              label: "Find Vikram's cost drag for one month",
              detail:
                "20 × ₹120 = ₹2,400. (2,400 ÷ 50,000) × 100 = 4.8% of his capital in a single month.",
            },
            {
              label: "Extend Vikram's pace to 12 months",
              detail:
                "12 × ₹2,400 = ₹28,800. (28,800 ÷ 50,000) × 100 = 57.6% of his capital, if he kept the same pace for the whole year.",
            },
            {
              label: "Compare the two",
              detail: "4.8% ÷ 0.24% = 20. In one month Vikram pays 20 times what Ananya pays in a year.",
            },
          ],
          interpretation:
            "The cost of each round trip is identical, yet the effect is completely different because of how often it is paid. To break even, Vikram's trades must earn ₹2,400 a month before he makes any profit. This does not mean trading cannot be profitable. It means frequent trading starts every month behind and has to earn back its own costs first.",
        },
        {
          type: "paragraph",
          text: "Taxes are a further cost. How gains are taxed depends on the holding period and the type of activity, and the rules change. Check the current rules with a qualified tax professional before you trade.",
        },
      ],
    },
    {
      heading: "Questions to ask before choosing an approach",
      blocks: [
        {
          type: "paragraph",
          text: "This lesson does not tell you whether to trade or invest. That depends on your own situation, and the questions below are a starting point.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "What is this money for, and when will I need it back?",
            "How much could I lose without it affecting my essential expenses?",
            "How much time can I give to monitoring positions?",
            "Do I fully understand the product I would be using, including how it can lose money?",
            "Have I counted all costs and taxes in my estimate of what I could earn?",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Active trading is hard",
          text: "Studies published by SEBI on individual traders in the equity derivatives segment found that a large majority of them made net losses. Frequent trading, particularly with borrowed money or derivatives, is difficult to do profitably. Read the studies on the SEBI website before drawing your own conclusions.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Educational content only",
          text: "Nothing in this lesson is a recommendation to trade or to invest. For advice about your own situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Investing",
      definition:
        "Buying assets with the aim of holding them for a long time so that the money can grow.",
    },
    {
      term: "Trading",
      definition:
        "Buying and selling over shorter periods with the aim of profiting from price changes.",
    },
    {
      term: "Holding period",
      definition: "The length of time a position is kept before it is sold.",
    },
    {
      term: "Intraday trading",
      definition: "Opening and closing a position within the same trading day.",
    },
    {
      term: "Swing trading",
      definition:
        "Holding a position for several days to a few weeks to capture a price swing.",
    },
    {
      term: "Round trip",
      definition: "A purchase followed by the sale of the same security.",
    },
    {
      term: "Leverage",
      definition:
        "Using borrowed money, or contracts that control a larger value than the capital put up, which magnifies both gains and losses.",
    },
  ],
  commonMistakes: [
    "Treating trading as a fast way to build wealth. Costs, speed and risk make it difficult.",
    "Relabelling a losing trade as a long-term investment instead of deciding whether the original reasons for holding still apply.",
    "Ignoring costs because each one looks small. Costs repeat with every round trip.",
    "Assuming that holding for the long term removes risk. It reduces the effect of short-term noise but not the possibility of loss.",
    "Using leverage without understanding that losses can exceed the money you started with.",
  ],
  keyTakeaways: [
    "Investing usually means holding for years. Trading usually means holding for minutes to weeks.",
    "The two are not exclusive, and the line between them is blurry.",
    "Costs repeat with every round trip, so frequent trading must earn back much more in costs.",
    "Break-even move % = (cost per round trip ÷ position value) × 100.",
    "Neither approach is free of risk, and active trading has been difficult for most individual traders in SEBI's studies.",
  ],
  quiz: [
    {
      question: "Which holding period is most typical of investing?",
      options: [
        "A few seconds",
        "Months to years",
        "Strictly one trading day",
        "Exactly one week",
      ],
      correctIndex: 1,
      explanation:
        "Investing usually means holding for a long period. Seconds and single-day holds are typical of trading.",
    },
    {
      question: "What is a round trip?",
      options: [
        "Buying two different shares",
        "A purchase followed by the sale of the same security",
        "Holding a share for a full year",
        "Visiting your broker's office",
      ],
      correctIndex: 1,
      explanation:
        "A round trip is a buy followed by a sell of the same security. Costs are paid on both sides.",
    },
    {
      question:
        "A round trip costs ₹60 on a position worth ₹30,000. What is the break-even move?",
      options: ["0.02%", "0.5%", "2%", "0.2%"],
      correctIndex: 3,
      explanation:
        "(60 ÷ 30,000) × 100 = 0.2%. The price must rise 0.2% just to cover the costs.",
    },
    {
      question:
        "A trader makes 15 round trips costing ₹100 each, with capital of ₹75,000. What is the cost drag?",
      options: ["0.13%", "1.5%", "2%", "20%"],
      correctIndex: 2,
      explanation:
        "Total cost = 15 × 100 = ₹1,500. (1,500 ÷ 75,000) × 100 = 2%. The 0.13% option forgets to multiply by the number of round trips.",
    },
    {
      question: "Which statement is most accurate?",
      options: [
        "Long-term investing carries no risk of loss",
        "Trading always loses money",
        "Trading and investing both involve risk of loss",
        "Investing always makes money",
      ],
      correctIndex: 2,
      explanation:
        "Neither approach removes risk. Prices can fall whatever the holding period, and trading adds repeated costs and speed.",
    },
    {
      question: "Which of these is an intraday trade?",
      options: [
        "Buying and selling the same share on the same trading day",
        "Holding a share for five years",
        "Receiving a dividend",
        "Applying for shares in an IPO and keeping them",
      ],
      correctIndex: 0,
      explanation:
        "Intraday means the position is opened and closed within the same day, so nothing is held overnight.",
    },
    {
      question:
        "Why do frequent trades matter for costs even when each one costs little?",
      options: [
        "Costs fall as you make more trades",
        "Regulators raise charges after ten trades",
        "Costs repeat with every round trip and add up",
        "Costs apply only to long-term investors",
      ],
      correctIndex: 2,
      explanation:
        "Each round trip adds its own costs, so the total grows with the number of trades.",
    },
  ],
  faqs: [
    {
      question: "Can one person both trade and invest?",
      answer:
        "Yes. Many people hold some money for the long term and trade with a small, separate amount. Keeping the two clearly separate, including in your records, helps you judge each fairly.",
    },
    {
      question: "Is investing safer than trading?",
      answer:
        "Not automatically. Risk depends on what you hold, how concentrated it is, whether borrowed money is involved and how well you understand it. A longer holding period reduces the effect of repeated costs and short-term noise, but it does not remove the risk that a holding loses value.",
    },
  ],
  related: [
    "beginner/market-participants/who-are-the-market-participants",
    "beginner/bull-and-bear-markets/what-are-bull-and-bear-markets",
  ],
};