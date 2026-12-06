import type { Lesson } from "@/content/types";

export const whoAreTheMarketParticipants: Lesson = {
  slug: "who-are-the-market-participants",
  title: "Who Are the Market Participants?",
  description:
    "Learn who takes part in the stock market, from retail investors to institutions, brokers and regulators, and what each one does.",
  intro:
    "A stock exchange is only as useful as the people and institutions that use it. Some participants trade their own money, some trade on behalf of others, and some never trade at all but make trading possible. Knowing who is who helps you read market news and understand what happens after you place an order.",
  level: "beginner",
  module: "market-participants",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Name the main groups that buy and sell in the stock market and describe how they differ.",
    "Explain the roles of brokers, exchanges, clearing corporations, depositories and the regulator.",
    "Trace, step by step, what happens when an investor places a buy order.",
    "Calculate a group's net buying and its share of total buying from a table of values.",
  ],
  sections: [
    {
      heading: "Participants who buy and sell",
      blocks: [
        {
          type: "paragraph",
          text: "A **market participant** is any person or organisation that takes part in trading or helps trading happen. It helps to split participants into two broad groups: those who buy and sell securities, and those who provide the services, systems and rules that make that trading possible. This section covers the first group.",
        },
        {
          type: "paragraph",
          text: "**Retail investors** are individuals who buy and sell securities with their own money, usually in smaller amounts than institutions. Each one makes their own decisions and, in the stock market, places orders through a broker.",
        },
        {
          type: "table",
          caption: "The main groups that buy and sell securities",
          headers: ["Group", "Who they are", "Typical features"],
          rows: [
            [
              "Retail investors",
              "Individuals investing or trading their own money",
              "Smaller amounts, individual decisions, orders placed through a broker",
            ],
            [
              "High net worth individuals (HNIs)",
              "Individuals with large sums to invest. HNI is an informal market term, not a legal category",
              "Larger orders, sometimes with dedicated dealing or advisory services",
            ],
            [
              "Domestic institutional investors (DIIs)",
              "Indian institutions such as mutual funds, insurance companies, banks and pension funds",
              "Invest pooled money from many people, trade in large quantities, follow rules on what they may hold",
            ],
            [
              "Foreign portfolio investors (FPIs)",
              "Overseas funds and institutions investing in Indian securities",
              "Must register before investing, trade in large quantities, may respond to global conditions",
            ],
            [
              "Proprietary traders",
              "Firms that trade their own capital to earn a profit",
              "Often trade frequently and hold positions for short periods",
            ],
            [
              "Market makers",
              "Participants who keep quoting both buy and sell prices for a security",
              "Add liquidity by being ready to trade on both sides",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "**Institutional investors** manage money on behalf of many people. When you put money into a mutual fund, you do not place the share orders yourself. The fund's managers do, using the pooled money of all the fund's investors. This is one way an individual can take part in the market indirectly.",
        },
        {
          type: "paragraph",
          text: "Institutions trade in large quantities. A single institutional order can be bigger than the quantity waiting at the best price, so large orders are often executed in smaller pieces over time to avoid moving the price too much.",
        },
        {
          type: "paragraph",
          text: "Participants also differ in what they are trying to do. Some invest for years. Others, such as proprietary traders and market makers, trade frequently and hold positions for very short periods. The same share can therefore be bought by one participant to hold for a decade and sold by another within minutes.",
        },
      ],
    },
    {
      heading: "Participants who make trading possible",
      blocks: [
        {
          type: "paragraph",
          text: "A second group of organisations does not trade for profit but provides the services, systems and rules that every trade depends on. Each has a separate job.",
        },
        {
          type: "table",
          caption: "Organisations that make trading possible",
          headers: ["Participant", "Role", "Why it matters to you"],
          rows: [
            [
              "Stock broker",
              "A registered intermediary that places orders on the exchange on your behalf",
              "Retail investors normally need a broker to trade on an exchange",
            ],
            [
              "Stock exchange",
              "Runs the electronic system that matches buy and sell orders, such as NSE and BSE",
              "Provides the marketplace where prices are formed",
            ],
            [
              "Clearing corporation",
              "Stands between the buyer and the seller to manage the settlement of trades",
              "Reduces the risk that one side of a trade fails to deliver",
            ],
            [
              "Depository",
              "Holds securities in electronic form",
              "Keeps the record of the shares you own",
            ],
            [
              "Depository participant (DP)",
              "The agent through which you access a depository. It is often a broker or a bank",
              "The institution with which you open your demat account",
            ],
            [
              "SEBI",
              "The securities market regulator",
              "Makes and enforces rules aimed at protecting investors and keeping markets orderly",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Later modules cover exchanges, brokers and demat accounts in detail. For now, the useful idea is that these are separate organisations with separate jobs, and that a trade passes through several of them.",
        },
      ],
    },
    {
      heading: "What happens when you place a buy order",
      blocks: [
        {
          type: "paragraph",
          text: "Following one order from start to finish shows how these participants fit together. The steps below are simplified.",
        },
        {
          type: "list",
          style: "number",
          items: [
            "You place a buy order with your broker through its app, its website or a dealer.",
            "The broker checks the order, for example that you have enough funds, and sends it to the exchange.",
            "The exchange's trading system matches your order with a sell order from another participant. How the prices on the two sides arise is explained in [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread).",
            "The trade is confirmed, and the clearing corporation manages settlement, which is the exchange of money for shares.",
            "The shares are credited to your demat account, which is held with a depository participant and recorded at a depository.",
          ],
        },
        {
          type: "paragraph",
          text: "Notice that you do not choose who sells to you. Your order goes into the same order book as everyone else's, and you may be matched with a retail investor, an institution or a market maker without knowing which.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Details are covered later",
          text: "How long settlement takes, which charges apply and how a demat account is opened can all change over time, so they are covered in their own lessons instead of being fixed here.",
        },
      ],
    },
    {
      heading: "Worked example: who bought and who sold",
      blocks: [
        {
          type: "paragraph",
          text: "Exchanges and data providers often publish how much different groups bought and sold. Two formulas are enough to read such a table.",
        },
        {
          type: "formula",
          name: "Net buying",
          expression: "Net buying = Buy value − Sell value",
          variables: [
            { symbol: "Buy value", meaning: "The total value of shares the group bought, in rupees" },
            { symbol: "Sell value", meaning: "The total value of shares the group sold, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Share of total buying",
          expression: "Share % = (Group's buy value ÷ Total buy value of all groups) × 100",
          variables: [
            { symbol: "Group's buy value", meaning: "What one group bought, in rupees" },
            { symbol: "Total buy value", meaning: "What all groups together bought, in rupees" },
          ],
        },
        {
          type: "table",
          caption:
            "Hypothetical trading by participant group on one day (₹ crore). Illustrative numbers, not real market data",
          headers: ["Group", "Bought", "Sold"],
          rows: [
            ["Foreign portfolio investors", "4,000", "4,600"],
            ["Domestic institutions", "3,500", "3,100"],
            ["Proprietary traders", "5,500", "5,500"],
            ["Retail investors and others", "7,000", "6,800"],
            ["Total", "20,000", "20,000"],
          ],
        },
        {
          type: "example",
          title: "Reading one day of hypothetical participant data",
          scenario:
            "The table above shows a made-up day on a made-up exchange. One crore is 1,00,00,000, so ₹20,000 crore is a very large sum. Use the table to find each group's net buying and its share of buying.",
          steps: [
            {
              label: "Check that the totals match",
              detail:
                "Buying: 4,000 + 3,500 + 5,500 + 7,000 = 20,000. Selling: 4,600 + 3,100 + 5,500 + 6,800 = 20,000. They are equal because every trade has exactly one buyer and one seller.",
            },
            {
              label: "Net buying of foreign portfolio investors",
              detail: "4,000 − 4,600 = −₹600 crore. A negative figure means net selling.",
            },
            {
              label: "Net buying of the other groups",
              detail:
                "Domestic institutions: 3,500 − 3,100 = +₹400 crore. Proprietary traders: 5,500 − 5,500 = ₹0. Retail and others: 7,000 − 6,800 = +₹200 crore.",
            },
            {
              label: "Add up all the net figures",
              detail: "−600 + 400 + 0 + 200 = 0.",
            },
            {
              label: "Share of total buying",
              detail:
                "Foreign: (4,000 ÷ 20,000) × 100 = 20%. Domestic institutions: 17.5%. Proprietary traders: 27.5%. Retail and others: 35%. These add to 100%.",
            },
          ],
          interpretation:
            "Foreign investors were net sellers of ₹600 crore, and the other groups together were net buyers of exactly ₹600 crore. Net buying across all groups always adds to zero, because one group's selling is always another group's buying. Retail investors were the largest group by buying in this example, yet the net position of each group is what the headlines usually report.",
        },
      ],
    },
    {
      heading: "Reading participant data with care",
      blocks: [
        {
          type: "paragraph",
          text: "News reports often say that a group of investors bought or sold a certain amount. Such figures are useful but easy to over-read.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Net figures describe what happened.** They do not by themselves explain why prices moved or tell you what will happen next.",
            "**Selling by one group is buying by another.** A group being a net seller does not mean the market must fall, because other participants may be absorbing those sales.",
            "**One day is noisy.** A single day's figures can reflect temporary factors and say little about longer trends.",
            "**Groups are not uniform.** Foreign investors, mutual funds and retail investors each contain many participants with different goals and time horizons.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Knowing who traded is not a trading signal",
          text: "Participant data tells you what others did in the past. It does not tell you what any price will do, and institutions make losing decisions as well as winning ones.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Market participant",
      definition:
        "Any person or organisation that takes part in trading or helps trading happen.",
    },
    {
      term: "Retail investor",
      definition:
        "An individual who buys and sells securities with their own money.",
    },
    {
      term: "Institutional investor",
      definition:
        "An organisation, such as a mutual fund or insurer, that invests pooled money on behalf of many people.",
    },
    {
      term: "Stock broker",
      definition:
        "A registered intermediary that places buy and sell orders on an exchange for clients.",
    },
    {
      term: "Clearing corporation",
      definition:
        "An organisation that manages the settlement of trades between buyers and sellers.",
    },
    {
      term: "Depository",
      definition: "An organisation that holds securities in electronic form.",
    },
    {
      term: "Net buying",
      definition:
        "The value a group bought minus the value it sold. A negative result means net selling.",
    },
  ],
  commonMistakes: [
    "Believing that you trade directly with the exchange. Retail investors normally go through a registered broker.",
    "Assuming institutions always get it right. Large investors also make losing decisions, and their size does not guarantee a correct view.",
    "Treating a headline that a group sold shares as the same thing as the market falling. Another group was buying every share that was sold.",
    "Confusing a depository with a bank. A depository holds the record of your securities, not your cash.",
  ],
  keyTakeaways: [
    "Participants fall into two groups: those who buy and sell, and those who make trading possible.",
    "The buyers and sellers include retail investors, HNIs, domestic institutions, foreign portfolio investors, proprietary traders and market makers.",
    "A trade passes through your broker, the exchange, a clearing corporation and a depository, while SEBI oversees the system.",
    "Net buying across all participants is always zero, because every trade has a buyer and a seller.",
    "Data on who bought and sold describes the past and is not a prediction.",
  ],
  quiz: [
    {
      question: "Which of these invests pooled money collected from many people?",
      options: [
        "An individual investing their own savings",
        "A mutual fund",
        "A depository",
        "A stock exchange",
      ],
      correctIndex: 1,
      explanation:
        "A mutual fund collects money from many investors and places orders on their behalf, which makes it an institutional investor.",
    },
    {
      question: "What does a depository do?",
      options: [
        "Matches buy and sell orders",
        "Fixes the price of shares each day",
        "Holds securities in electronic form",
        "Lends money to traders",
      ],
      correctIndex: 2,
      explanation:
        "A depository keeps the electronic record of the securities you own. The exchange matches orders.",
    },
    {
      question:
        "A group bought ₹3,200 crore of shares and sold ₹2,750 crore on the same day. What is its net position?",
      options: [
        "Net buying of ₹450 crore",
        "Net selling of ₹450 crore",
        "Net buying of ₹5,950 crore",
        "No net position",
      ],
      correctIndex: 0,
      explanation:
        "Net buying = 3,200 − 2,750 = ₹450 crore. It is positive, so the group was a net buyer.",
    },
    {
      question:
        "Total buying on a day was ₹25,000 crore. One group bought ₹6,000 crore. What share of total buying is that?",
      options: ["25%", "4.17%", "24%", "30%"],
      correctIndex: 2,
      explanation:
        "(6,000 ÷ 25,000) × 100 = 24%. The 4.17% option divides the wrong way round.",
    },
    {
      question: "Why do total buying and total selling values match?",
      options: [
        "Because regulators force them to match",
        "Because every trade has one buyer and one seller",
        "Because brokers adjust the figures at the end of the day",
        "It is a coincidence on most days",
      ],
      correctIndex: 1,
      explanation:
        "Each trade is a purchase for one participant and a sale for another, so the two totals must be equal.",
    },
    {
      question:
        "Through whom do retail investors normally place orders on an exchange?",
      options: [
        "The clearing corporation",
        "A registered stock broker",
        "The depository",
        "SEBI",
      ],
      correctIndex: 1,
      explanation:
        "Retail investors access the exchange through a registered broker, which sends their orders to the exchange.",
    },
    {
      question: "Which participant makes and enforces rules to protect investors?",
      options: [
        "A proprietary trading firm",
        "A market maker",
        "A stock broker",
        "SEBI",
      ],
      correctIndex: 3,
      explanation:
        "SEBI is the regulator of the securities market. The others are participants that operate within its rules.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between FPI and FII?",
      answer:
        "FII, or foreign institutional investor, is an older term that you will still see in news reports. The current registration category for overseas investors is the foreign portfolio investor, or FPI. In everyday use, people often use the two terms for the same kind of investor.",
    },
    {
      question: "Do I trade against institutions when I place an order?",
      answer:
        "Your order goes into the same order book as everyone else's. You may be matched with any kind of participant, and you generally do not know who is on the other side of your trade.",
    },
  ],
  related: [
    "beginner/understanding-the-stock-market/what-is-the-stock-market",
    "beginner/introduction-to-financial-markets/what-is-a-financial-market",
  ],
};