import type { Guide } from "@/content/guide-types";

export const stockMarketBeginnerGuide: Guide = {
  slug: "stock-market-beginner-guide",
  title: "Stock Market Beginner Guide",
  description:
    "A step-by-step path through the basics: what the stock market is, how a trade happens, what can go wrong, and what to check before you open an account.",
  intro:
    "Most beginners meet the stock market through headlines, tips and other people's opinions. This guide gives you a different starting point: a short, ordered path through the ideas you need first, with the lessons that explain each one in depth. It does not tell you what to buy, and it cannot remove the risk of losing money.",
  audience:
    "Adults who are new to the stock market and want a structured starting point. No prior knowledge is assumed.",
  sections: [
    {
      heading: "How to use this guide",
      blocks: [
        {
          type: "paragraph",
          text: "This guide is a map, not a replacement for the lessons. Each step below explains why a topic matters and what to look for, then points to the lessons that teach it with worked examples. Read the steps in order the first time. Later you can return to the step you need.",
        },
        {
          type: "paragraph",
          text: "Plan on a few hours in total, spread across several sittings. The aim is understanding, not speed. If a term is new, the [glossary](/resources/glossary) gives a plain-language definition with an example.",
        },
        {
          type: "callout",
          tone: "info",
          title: "What this guide does not do",
          text: "It does not recommend any share, strategy or broker, and every number in it is hypothetical. For advice about your own situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
    {
      heading: "Step 1: Understand what you are dealing with",
      blocks: [
        {
          type: "paragraph",
          text: "A **financial market** is where buyers and sellers trade financial assets, and the **stock market** is the part of it where shares of companies are issued and traded. Start with these two ideas, because everything else builds on them. The distinction to get right early is between the primary market, where a company sells new shares and receives the money, and the secondary market, where investors trade existing shares with each other. When you buy a listed share through a broker you are almost always in the secondary market, and your money goes to the seller.",
        },
        {
          type: "paragraph",
          text: "Next, meet the venues and the yardsticks. India has two main exchanges, NSE and BSE, and each publishes a flagship index, the NIFTY 50 and the SENSEX. An index is a summary of a group of shares. It is not the market itself, and it is not something you simply buy.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "What is the difference between the primary market and the secondary market?",
            "When I buy a share on an exchange, who receives my money?",
            "What does it mean when the news says an index rose by 1%?",
            "Why can the same share have a price on two different exchanges?",
          ],
        },
        {
          type: "paragraph",
          text: "If you can answer those four questions in your own words, Step 1 has done its job.",
        },
      ],
    },
    {
      heading: "Step 2: Learn how a trade actually happens",
      blocks: [
        {
          type: "paragraph",
          text: "Every trade involves several organisations: your broker, an exchange, a clearing corporation and a depository. Knowing who does what makes statements, charges and problems easier to follow. Then learn the order types, because the order you choose decides whether your trade happens immediately, at a price you set, or only after a trigger is reached.",
        },
        {
          type: "paragraph",
          text: "Two ideas explain most of the surprises beginners meet. The first is the bid-ask spread: the price you can buy at is higher than the price you can sell at, so even a trade that goes nowhere has a cost. The second is liquidity: a share that trades thinly can be expensive to buy and hard to sell when you want to.",
        },
        {
          type: "table",
          caption: "Which question points to which topic",
          headers: ["If you are asking", "The idea to learn", "Why it matters"],
          rows: [
            [
              "Who is on the other side of my trade?",
              "Market participants",
              "You trade against other participants through a shared order book, not against the exchange",
            ],
            [
              "Why did I pay more than the price on screen?",
              "Bid, ask and spread, and order types",
              "A market buy starts at the ask, and a large order can walk up the book",
            ],
            [
              "Why can I not sell at the price I expect?",
              "Volume and liquidity",
              "Few waiting orders means worse prices for larger orders",
            ],
            [
              "What does a stop-loss really do?",
              "Stop-loss orders",
              "It is a plan, and gaps and slippage can make the actual exit worse",
            ],
          ],
        },
      ],
    },
    {
      heading: "Step 3: Learn what can go wrong",
      blocks: [
        {
          type: "paragraph",
          text: "Risk is the possibility that an outcome is worse than you expected, including losing money. The beginner's job is not to avoid risk entirely, which is impossible, but to recognise the main kinds of risk and to size them so that one bad outcome cannot do lasting damage. Three pieces of arithmetic are worth learning early because they are not intuitive. The first is how much of a gain you need to recover from a loss.",
        },
        {
          type: "formula",
          name: "Gain needed to recover from a loss",
          expression: "Recovery gain % = (Loss ÷ Value after loss) × 100",
          variables: [
            { symbol: "Loss", meaning: "The amount lost, in rupees" },
            { symbol: "Value after loss", meaning: "What the position is worth after the loss, in rupees. This is the base for the percentage" },
          ],
        },
        {
          type: "example",
          title: "A 50% loss and a 20% loss",
          scenario:
            "Two hypothetical positions each start at ₹1,00,000. One loses 50% and the other loses 20%. Ignore costs.",
          steps: [
            {
              label: "Value after the 50% loss",
              detail: "1,00,000 − 50,000 = ₹50,000.",
            },
            {
              label: "Gain needed after the 50% loss",
              detail:
                "(50,000 ÷ 50,000) × 100 = 100%. The position must double just to get back to ₹1,00,000.",
            },
            {
              label: "Value after the 20% loss",
              detail: "1,00,000 − 20,000 = ₹80,000.",
            },
            {
              label: "Gain needed after the 20% loss",
              detail: "(20,000 ÷ 80,000) × 100 = 25%.",
            },
          ],
          interpretation:
            "Raising the loss from 20% to 50% did not double the recovery needed. It quadrupled it, from 25% to 100%. Deep losses are disproportionately hard to recover from, which is why limiting the size of any single loss matters more than it first appears.",
        },
        {
          type: "paragraph",
          text: "The second piece of arithmetic is cost. Every trade has costs, and they repeat. A hypothetical round trip that costs ₹120 on a ₹50,000 position needs a 0.24% price move just to break even, and twenty such round trips in a month cost twenty times as much. [Trading vs Investing: What Is the Difference?](/learn/beginner/trading-vs-investing/trading-vs-investing-explained) works through this example.",
        },
        {
          type: "paragraph",
          text: "The third idea is that borrowed money and derivatives change the picture, because they can produce losses larger than the money you put up. They belong after the foundations, not before. [What Is Investment Risk?](/learn/beginner/introduction-to-risk/what-is-investment-risk) introduces the main kinds of risk, and shows how spreading money out helps and where it stops helping.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Long holding periods do not remove risk",
          text: "Holding for years reduces the effect of repeated costs and short-term noise. It does not remove the possibility that a holding loses value.",
        },
      ],
    },
    {
      heading: "Step 4: Before you open an account",
      blocks: [
        {
          type: "paragraph",
          text: "Shares are held in electronic form. You generally need a trading account to place orders and a demat account to hold what you buy, both linked to a bank account. Learn how the three accounts differ before you choose a provider, and then check the following yourself.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Confirm that the broker and the depository participant are registered with SEBI, using SEBI's own list of registered intermediaries.",
            "Ask for the full schedule of charges in writing, including account, per-order and other service charges, and compare more than one provider.",
            "Read what you are signing, including any power of attorney, and what it allows the provider to do.",
            "Never share a password or an OTP with anyone, including a caller who says they are from your broker.",
            "Be wary of anyone who promises returns or offers to manage your account for you.",
          ],
        },
        {
          type: "paragraph",
          text: "[Demat and Trading Accounts Explained](/learn/beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained) covers the accounts, the opening process and a worked example of how fixed charges weigh more heavily on a small portfolio.",
        },
      ],
    },
    {
      heading: "What to do next",
      blocks: [
        {
          type: "paragraph",
          text: "Once the steps above feel familiar, you have the foundations. Beginners are often pulled straight towards derivatives or towards following indicators. A more useful next stage is the [Intermediate level](/learn/intermediate), which explains how price charts are read and, just as importantly, what chart-based methods cannot tell you.",
        },
        {
          type: "paragraph",
          text: "Whichever way you go, keep any early practice small and treat early results as a way of learning, not as evidence of skill. A run of good results can come from luck, and a run of poor results can come from a sound approach that has not yet been tested for long enough.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "The stock market has two stages: the primary market, where companies sell new shares, and the secondary market, where investors trade existing shares with each other.",
    "A trade passes through your broker, an exchange, a clearing corporation and a depository, and the spread and liquidity affect what you actually pay.",
    "A stop-loss is a plan, not a promise, and an actual loss can be larger than the one you planned.",
    "The gain needed to recover from a loss is larger than the loss, and repeated costs can outweigh small price moves.",
    "Check SEBI registration, charges and terms before opening accounts, and never share an OTP.",
  ],
  readingPath: [
    {
      lesson: "beginner/introduction-to-financial-markets/what-is-a-financial-market",
      why: "Start with what a financial market is for and the main types.",
    },
    {
      lesson: "beginner/understanding-the-stock-market/what-is-the-stock-market",
      why: "Learn the primary and secondary markets and who receives your money.",
    },
    {
      lesson: "beginner/nse-and-bse-explained/nse-and-bse-compared",
      why: "Meet India's two main exchanges and see why one share can have two order books.",
    },
    {
      lesson: "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
      why: "See how the headline indices are calculated and how to read them.",
    },
    {
      lesson: "beginner/market-participants/who-are-the-market-participants",
      why: "Find out who trades and who makes trading possible.",
    },
    {
      lesson: "beginner/market-orders-and-order-types/what-are-the-main-order-types",
      why: "Learn the order types and how each one meets the order book.",
    },
    {
      lesson: "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
      why: "Understand the spread and why trading has a built-in cost.",
    },
    {
      lesson: "beginner/introduction-to-risk/what-is-investment-risk",
      why: "Learn the main kinds of risk and why position size matters.",
    },
    {
      lesson: "beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained",
      why: "Learn what each account does and what to check before opening them.",
    },
  ],
  faqs: [
    {
      question: "How long does this guide take to work through?",
      answer:
        "Plan on a few hours across several sittings. Each lesson it links to has worked examples and a quiz, and rushing through them defeats the purpose.",
    },
    {
      question: "Do I need money or an account to follow this guide?",
      answer:
        "No. You can read every lesson without a trading account or any money. You would only need accounts if you later choose to trade with real money, which is entirely your own decision.",
    },
    {
      question: "Is this guide investment advice?",
      answer:
        "No. It is educational, every number in it is hypothetical, and it does not recommend any share, strategy or provider. For advice about your own situation, consult a SEBI-registered investment adviser.",
    },
  ],
  related: [],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};