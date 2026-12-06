import type { Lesson } from "@/content/types";

export const whatAreVolumeAndLiquidity: Lesson = {
  slug: "what-are-volume-and-liquidity",
  title: "What Are Volume and Liquidity?",
  description:
    "Learn what trading volume and liquidity mean, how to measure them, and how thin order books raise impact cost, with a worked rupee example.",
  intro:
    "Volume tells you how much of a share has traded. Liquidity tells you how easily you can trade it without moving the price against yourself. The two are related but not the same, and a share can show a busy day and still be costly to trade in size.",
  level: "beginner",
  module: "volume-and-liquidity",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Define volume and traded value and calculate both.",
    "Describe the features of a liquid share: tight spread, depth and regular activity.",
    "Calculate relative volume and the share of daily volume that an order represents.",
    "Calculate impact cost and compare a liquid share with a thinly traded one.",
  ],
  sections: [
    {
      heading: "What volume tells you",
      blocks: [
        {
          type: "paragraph",
          text: "**Volume** is the number of shares that traded during a period, such as a day. Each trade is counted once: if one investor sells 100 shares to another, the volume is 100, not 200.",
        },
        {
          type: "paragraph",
          text: "Volume depends on the share price, so it is hard to compare across shares. A share priced at ₹20 and a share priced at ₹2,000 can trade the same number of shares and involve very different amounts of money. **Traded value**, also called turnover, fixes this by measuring the money that changed hands.",
        },
        {
          type: "formula",
          name: "Traded value",
          expression: "Traded value = Volume × Average traded price",
          variables: [
            { symbol: "Volume", meaning: "The number of shares traded in the period" },
            { symbol: "Average traded price", meaning: "The average price per share at which those shares traded, in rupees" },
          ],
        },
        {
          type: "paragraph",
          text: "A single day's volume means little by itself. It becomes useful when compared with what is normal for that share. **Relative volume** does this by dividing today's volume by the share's usual volume.",
        },
        {
          type: "formula",
          name: "Relative volume",
          expression: "Relative volume = Today's volume ÷ Average daily volume",
          variables: [
            { symbol: "Today's volume", meaning: "Shares traded so far in the current period" },
            { symbol: "Average daily volume", meaning: "The usual number of shares traded per day over a chosen past period, such as the last 20 trading days" },
          ],
        },
        {
          type: "paragraph",
          text: "A relative volume of 1 means a normal day. A value of 2.5 means 2.5 times the usual activity. Volume figures can differ between sources, because some report a single exchange and others combine several.",
        },
      ],
    },
    {
      heading: "What liquidity means",
      blocks: [
        {
          type: "paragraph",
          text: "**Liquidity** describes how easily you can buy or sell a share at a price close to its last traded price. [What Is a Financial Market?](/learn/beginner/introduction-to-financial-markets/what-is-a-financial-market) introduced the idea. Volume is one clue to liquidity, but not the whole picture. Four features usually mark a liquid share.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**A narrow spread:** the gap between the best bid and the best ask is small, as explained in [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread).",
            "**Depth:** many shares are waiting at and near the best prices, so a large order does not use them up quickly. This is called **market depth**.",
            "**Regular activity:** the share trades often, so orders do not wait long.",
            "**Resilience:** after a large trade, the price returns to normal quickly instead of staying displaced.",
          ],
        },
        {
          type: "paragraph",
          text: "Companies with larger market capitalisation tend to be more liquid, but not always. [What Is Market Capitalisation?](/learn/beginner/market-capitalisation/what-is-market-capitalisation) explains why free float matters here: a large company whose shares are mostly held by a few long-term owners can still trade thinly.",
        },
        {
          type: "paragraph",
          text: "Liquidity is not constant. It can be lower early in the session, around major news or in a falling market, when participants hold back their orders. This is why a share that is easy to trade on one day can be hard on another.",
        },
      ],
    },
    {
      heading: "Worked example: the cost of trading in size",
      blocks: [
        {
          type: "paragraph",
          text: "A useful way to put a number on liquidity is **impact cost**, which measures how much worse than the ideal price you pay when you trade a given quantity. A common definition uses the mid-price, the midpoint between the best bid and best ask, as the ideal price. For a buy order:",
        },
        {
          type: "formula",
          name: "Impact cost on a buy",
          expression: "Impact cost % = ((Average buy price − Mid-price) ÷ Mid-price) × 100",
          variables: [
            { symbol: "Average buy price", meaning: "The average price per share actually paid, after walking up the order book, in rupees" },
            { symbol: "Mid-price", meaning: "(Best bid + Best ask) ÷ 2, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Order size relative to daily volume",
          expression: "Participation % = (Order size ÷ Average daily volume) × 100",
          variables: [
            { symbol: "Order size", meaning: "The number of shares you want to trade" },
            { symbol: "Average daily volume", meaning: "The usual number of shares traded per day" },
          ],
        },
        {
          type: "example",
          title: "Buying 1,000 shares of a liquid share and a thin one",
          scenario:
            "XYZ Ltd is the hypothetical share from the lesson on bid, ask and spread: best bid ₹249.90, best ask ₹250.10, with 400 shares at ₹250.10 and 700 at ₹250.15. Its average daily volume is 5,00,000 shares. Thin Ltd is another hypothetical share with best bid ₹99.00 and best ask ₹100.00. Its asks are 300 shares at ₹100.00, 400 at ₹100.50 and 800 at ₹101.50, and its average daily volume is 4,000 shares. You buy 1,000 shares of each with a market order. Ignore other costs.",
          steps: [
            {
              label: "XYZ: mid-price and average buy price",
              detail:
                "Mid-price = (249.90 + 250.10) ÷ 2 = ₹250.00. The order trades 400 at ₹250.10 and 600 at ₹250.15, a total of ₹1,00,040 + ₹1,50,090 = ₹2,50,130, so the average is ₹250.13.",
            },
            {
              label: "XYZ: impact cost",
              detail:
                "((250.13 − 250.00) ÷ 250.00) × 100 = 0.052%. In rupees, 0.13 × 1,000 = ₹130 above the ideal cost.",
            },
            {
              label: "Thin Ltd: mid-price and average buy price",
              detail:
                "Mid-price = (99.00 + 100.00) ÷ 2 = ₹99.50. The order trades 300 at ₹100.00 = ₹30,000, 400 at ₹100.50 = ₹40,200 and the last 300 at ₹101.50 = ₹30,450. Total = ₹1,00,650, so the average is ₹100.65.",
            },
            {
              label: "Thin Ltd: impact cost",
              detail:
                "((100.65 − 99.50) ÷ 99.50) × 100 = 1.16%, rounded to two decimal places. In rupees, 1.15 × 1,000 = ₹1,150 above the ideal cost.",
            },
            {
              label: "Compare the size of each order with normal activity",
              detail:
                "XYZ: (1,000 ÷ 5,00,000) × 100 = 0.2% of a normal day. Thin Ltd: (1,000 ÷ 4,000) × 100 = 25% of a normal day.",
            },
          ],
          interpretation:
            "The same order of 1,000 shares cost about 0.05% more than the ideal price in the liquid share and about 1.16% more in the thin one, roughly 22 times as much. The thin share's wide spread, shallow depth and low daily volume all pushed in the same direction. The cost is paid again when you sell, so the round trip costs more than the single trade shown here.",
        },
      ],
    },
    {
      heading: "Reading volume and liquidity sensibly",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Volume shows activity, not direction.** Heavy volume can accompany a rise or a fall, because every trade has both a buyer and a seller.",
            "**Compare with normal.** Use relative volume instead of a raw number, and remember that volume tends to spike around results, news and index changes.",
            "**Check depth before trading size.** The best bid and ask show only the first price level. Quantity at further levels decides how far a large order will walk the book.",
            "**Use limit orders when liquidity is thin.** [Limit Orders vs Market Orders](/learn/beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders) explains how a limit order caps the price you pay when the book is shallow.",
          ],
        },
        {
          type: "paragraph",
          text: "A later module on volume analysis in the Intermediate level returns to how traders read volume on charts. The warning there is the same as here: volume is a description of past activity and does not predict the next price.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Thin shares can be hard to exit",
          text: "A share that is easy to buy may be much harder to sell in a falling market, when buyers step back. Low liquidity can turn a planned exit into a large loss.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Volume",
      definition: "The number of shares traded in a given period.",
    },
    {
      term: "Traded value (turnover)",
      definition:
        "The money that changed hands in a period, found by multiplying volume by the average traded price.",
    },
    {
      term: "Liquidity",
      definition:
        "How easily an asset can be bought or sold at a price close to its last traded price.",
    },
    {
      term: "Market depth",
      definition:
        "The quantity of shares waiting at the best prices and at prices just beyond them.",
    },
    {
      term: "Impact cost",
      definition:
        "How much worse than the ideal mid-price you pay, as a percentage, to trade a given quantity.",
    },
    {
      term: "Relative volume",
      definition:
        "Today's volume divided by the share's usual daily volume.",
    },
    {
      term: "Participation rate",
      definition:
        "The size of an order as a percentage of the share's average daily volume.",
    },
  ],
  commonMistakes: [
    "Treating high volume as a signal that the price will rise. Every trade has a buyer and a seller.",
    "Comparing raw volume between shares with very different prices. Use traded value for that.",
    "Judging liquidity from the best bid and ask alone, without looking at the quantity behind them.",
    "Assuming a large company is always liquid. A small free float can make trading thin.",
    "Planning an exit without checking whether the share can absorb your order size.",
  ],
  keyTakeaways: [
    "Volume counts shares traded, and traded value counts the money that changed hands.",
    "Liquid shares have narrow spreads, deep order books and regular activity.",
    "Relative volume compares today with normal, and participation % compares your order with normal volume.",
    "Impact cost grows quickly when the order is large relative to depth and daily volume.",
    "Volume describes the past. It does not show which way the price will move.",
  ],
  quiz: [
    {
      question: "What does volume measure?",
      options: [
        "The number of shares traded in a period",
        "The profit made on a share",
        "The gap between bid and ask",
        "The market value of a company",
      ],
      correctIndex: 0,
      explanation:
        "Volume is the count of shares that traded in the period. Each trade is counted once.",
    },
    {
      question:
        "25,000 shares trade at an average price of ₹80. What is the traded value?",
      options: ["₹2,00,000", "₹20,00,000", "₹2,00,00,000", "₹3,12,500"],
      correctIndex: 1,
      explanation:
        "Traded value = 25,000 × 80 = ₹20,00,000. The ₹3,12,500 option divides instead of multiplying.",
    },
    {
      question:
        "A share usually trades 40,000 shares a day. Today it has traded 1,00,000 shares. What is the relative volume?",
      options: ["0.4", "2.5", "1.4", "60,000"],
      correctIndex: 1,
      explanation:
        "Relative volume = 1,00,000 ÷ 40,000 = 2.5, which means 2.5 times the usual activity.",
    },
    {
      question:
        "You want to buy 6,000 shares of a share that trades 30,000 shares on an average day. What share of a normal day's volume is your order?",
      options: ["5%", "20%", "24,000%", "500%"],
      correctIndex: 1,
      explanation:
        "Participation % = (6,000 ÷ 30,000) × 100 = 20%. The 500% option turns the ratio upside down.",
    },
    {
      question:
        "The mid-price is ₹500.00 and your average buy price is ₹500.75. What is the impact cost?",
      options: ["0.015%", "0.15%", "1.5%", "0.75%"],
      correctIndex: 1,
      explanation:
        "Impact cost = ((500.75 − 500.00) ÷ 500.00) × 100 = 0.15%. The 0.75% option is the rupee difference, not a percentage.",
    },
    {
      question: "Which set of features describes a liquid share?",
      options: [
        "Wide spread, few shares waiting and rare trading",
        "Narrow spread, many shares waiting near the best prices and regular trading",
        "A high share price and nothing else",
        "A large number of promoters",
      ],
      correctIndex: 1,
      explanation:
        "A liquid share has a narrow spread, depth near the best prices and regular activity. A high price says nothing about liquidity.",
    },
    {
      question: "What does an unusually high volume on one day tell you?",
      options: [
        "The price will rise the next day",
        "The price will fall the next day",
        "There was heavy trading activity, but not which way the price will move next",
        "The company has paid a dividend",
      ],
      correctIndex: 2,
      explanation:
        "Volume shows how much traded. Because each trade has a buyer and a seller, it does not by itself show direction.",
    },
  ],
  faqs: [
    {
      question: "Is a share with high volume always liquid?",
      answer:
        "Not always. Volume can be driven by one busy day, and a share can have a wide spread or thin depth even when it trades often. Look at the spread and the quantity near the best prices as well as the volume.",
    },
    {
      question: "Why do volume numbers differ between websites?",
      answer:
        "Sources may report volume from one exchange or combine several, count different time periods, or include or exclude certain types of trades. Check what a source includes before comparing figures.",
    },
  ],
  related: [
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
    "beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders",
    "beginner/market-capitalisation/what-is-market-capitalisation",
  ],
};