import type { Article } from "@/content/article-types";

export const whatIsRiskToRewardRatioArticle: Article = {
  slug: "what-is-risk-to-reward-ratio",
  title: "What Is the Risk-to-Reward Ratio?",
  description:
    "Learn how the risk-to-reward ratio works, how to calculate it, and the win rate each ratio needs to break even, with a worked rupee example.",
  category: "risk-and-psychology",
  tags: ["risk to reward", "risk management", "stop-loss", "target", "win rate"],
  featured: true,
  intro:
    "Before entering a trade, many traders ask how much they could lose compared with how much they hope to gain. The risk-to-reward ratio puts that comparison into one number. It is useful for planning and easy to misuse, because a good-looking ratio says nothing about how often the trade will work.",
  sections: [
    {
      heading: "What the ratio compares",
      blocks: [
        {
          type: "paragraph",
          text: "The **risk-to-reward ratio** compares the amount you could lose on a trade if it goes wrong with the amount you hope to gain if it goes right. Both amounts are measured from your entry price. The loss is set by the price at which you would exit if the market moves against you, called the **stop-loss price**. The gain is set by the price at which you would exit if the market moves in your favour, called the **target price**.",
        },
        {
          type: "paragraph",
          text: "People write the ratio in two directions, and they get mixed up. This article uses the **reward-to-risk ratio**, where a higher number means more potential gain for each rupee at risk. A reward-to-risk ratio of 3 is often written as a risk-to-reward ratio of 1:3. For a trade that profits from a rise in price, the three formulas are as follows. For a trade that profits from a fall, the same formulas apply with the entry and the two exits reversed.",
        },
        {
          type: "formula",
          name: "Risk per share",
          expression: "Risk per share = Entry price − Stop-loss price",
          variables: [
            { symbol: "Entry price", meaning: "The price per share at which the trade is entered, in rupees" },
            { symbol: "Stop-loss price", meaning: "The price per share at which you plan to exit if the trade goes wrong, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Reward per share",
          expression: "Reward per share = Target price − Entry price",
          variables: [
            { symbol: "Target price", meaning: "The price per share at which you plan to exit if the trade goes right, in rupees" },
            { symbol: "Entry price", meaning: "The price per share at which the trade is entered, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Reward-to-risk ratio",
          expression: "Reward-to-risk ratio = Reward per share ÷ Risk per share",
          variables: [
            { symbol: "Reward per share", meaning: "The planned gain per share, in rupees" },
            { symbol: "Risk per share", meaning: "The planned loss per share, in rupees" },
          ],
        },
        {
          type: "paragraph",
          text: "A stop-loss is a plan and not a promise. [How Do Stop-Loss Orders Work?](/learn/beginner/stop-loss-orders/how-stop-loss-orders-work) explains how the actual exit price can be worse than the stop-loss price, which makes the real risk larger than the planned risk.",
        },
      ],
    },
    {
      heading: "Worked example: one trade",
      blocks: [
        {
          type: "example",
          title: "A trade with a stop-loss at ₹190 and a target at ₹230",
          scenario:
            "A trader is considering buying 100 shares of a hypothetical company at ₹200. The planned stop-loss is ₹190 and the planned target is ₹230. Ignore brokerage and other charges.",
          steps: [
            {
              label: "Risk per share",
              detail: "200 − 190 = ₹10.",
            },
            {
              label: "Reward per share",
              detail: "230 − 200 = ₹30.",
            },
            {
              label: "The ratio",
              detail:
                "30 ÷ 10 = 3. This is a reward-to-risk ratio of 3, which is written as a risk-to-reward ratio of 1:3.",
            },
            {
              label: "Rupee amounts for 100 shares",
              detail:
                "Planned loss = 10 × 100 = ₹1,000. Potential gain = 30 × 100 = ₹3,000.",
            },
            {
              label: "Compare with the size of the position",
              detail:
                "Position value = 200 × 100 = ₹20,000. The planned loss is (1,000 ÷ 20,000) × 100 = 5% of the position, and the potential gain is (3,000 ÷ 20,000) × 100 = 15%.",
            },
          ],
          interpretation:
            "These are planning numbers. If the price gaps past the stop-loss, the actual loss can be larger than ₹1,000, and nothing makes the price reach ₹230. The ratio describes the plan, not the outcome.",
        },
      ],
    },
    {
      heading: "Why the ratio alone is not enough",
      blocks: [
        {
          type: "paragraph",
          text: "A ratio tells you what a trade pays when it wins and costs when it loses. It does not tell you how often it wins. That frequency is the **win rate**, the share of similar trades that reach their target. Put the two together and you can find the win rate at which a trader neither gains nor loses over many similar trades, ignoring costs. This is the **break-even win rate**.",
        },
        {
          type: "formula",
          name: "Break-even win rate",
          expression: "Break-even win rate % = (Risk ÷ (Risk + Reward)) × 100",
          variables: [
            { symbol: "Risk", meaning: "The loss per share on a losing trade, in rupees" },
            { symbol: "Reward", meaning: "The gain per share on a winning trade, in rupees" },
          ],
        },
        {
          type: "table",
          caption:
            "Break-even win rate for different reward-to-risk ratios, ignoring costs (calculated with the formula above)",
          headers: ["Reward-to-risk ratio", "Written as risk-to-reward", "Break-even win rate"],
          rows: [
            ["1", "1:1", "50%"],
            ["2", "1:2", "33.33%"],
            ["3", "1:3", "25%"],
            ["4", "1:4", "20%"],
          ],
        },
        {
          type: "paragraph",
          text: "For the trade above, 10 ÷ (10 + 30) × 100 = 25%. You can check it: out of 100 similar trades, 25 winners at ₹30 and 75 losers at ₹10 give 25 × 30 − 75 × 10 = 750 − 750 = ₹0 per share.",
        },
        {
          type: "paragraph",
          text: "Notice the trade-off. A higher ratio lowers the win rate you need, but a distant target is usually reached less often than a near one. In practice the two numbers are linked, and you cannot choose them independently.",
        },
      ],
    },
    {
      heading: "Worked example: adding costs and a lower hit rate",
      blocks: [
        {
          type: "example",
          title: "The same trade with costs and different win rates",
          scenario:
            "Take the same trade, but with hypothetical round-trip costs of ₹2 per share. The trader wants to know what happens at different win rates. Both the costs and the win rates are invented for this example.",
          steps: [
            {
              label: "Net reward per share",
              detail: "30 − 2 = ₹28.",
            },
            {
              label: "Net risk per share",
              detail: "10 + 2 = ₹12, because costs are paid on a losing trade as well.",
            },
            {
              label: "Net ratio",
              detail: "28 ÷ 12 = 2.33, lower than the 3 before costs.",
            },
            {
              label: "Break-even win rate with costs",
              detail: "(12 ÷ (12 + 28)) × 100 = 30%, up from 25%.",
            },
            {
              label: "Expected result per share at a 40% win rate",
              detail: "0.40 × 28 − 0.60 × 12 = 11.20 − 7.20 = +₹4.00.",
            },
            {
              label: "Expected result per share at a 20% win rate",
              detail: "0.20 × 28 − 0.80 × 12 = 5.60 − 9.60 = −₹4.00.",
            },
          ],
          interpretation:
            "Costs moved the break-even win rate from 25% to 30%. The same 1:3 plan made money at a 40% win rate and lost money at 20%, so the ratio alone decided nothing. Later modules cover this idea, called expectancy, in more detail.",
        },
      ],
    },
    {
      heading: "Limits of the ratio",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Stops and targets are estimates.** The market does not know where you placed them, and nothing makes the price respect either level.",
            "**Real risk can exceed planned risk.** Gaps and slippage can make an exit worse than the stop-loss price.",
            "**A far target flatters the ratio.** Moving the target away improves the number on paper while making the target harder to reach.",
            "**Moving the stop changes the trade.** Widening a stop after entry increases the risk and changes the ratio you planned.",
            "**It describes one trade.** It does not measure the risk of your whole portfolio. [What Is Investment Risk?](/learn/beginner/introduction-to-risk/what-is-investment-risk) explains how position size and concentration matter.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "A good ratio is not a reason to trade",
          text: "A favourable ratio only describes the plan. A trade can have an attractive ratio and still lose money, and a trader can follow every rule and still have a losing period.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Educational content only",
          text: "This article does not tell you what ratio to use. For advice about your own situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "For a trade that profits from a rise, reward-to-risk = (target − entry) ÷ (entry − stop-loss).",
    "A reward-to-risk ratio of 3 is often written as a risk-to-reward ratio of 1:3.",
    "Break-even win rate % = (risk ÷ (risk + reward)) × 100, before costs.",
    "Costs raise the break-even win rate, because they shrink the reward and enlarge the risk.",
    "A high ratio only helps if targets are reached often enough, and actual losses can exceed planned risk.",
  ],
  faqs: [
    {
      question: "Is a higher risk-to-reward ratio always better?",
      answer:
        "No. A higher ratio lowers the win rate needed to break even, but a more distant target is usually reached less often. A plan with a ratio of 1:5 that rarely succeeds can lose money, while a lower ratio with a high win rate can do better. The ratio and the win rate must be judged together, from a record of many trades.",
    },
    {
      question: "Which ratio should I aim for?",
      answer:
        "This article cannot say, because it depends on how often your trades reach their targets, your costs and your own situation. Use the break-even table to see what a given ratio demands, then test it against your own records. For advice about your situation, consult a SEBI-registered investment adviser.",
    },
  ],
  related: [],
  lessons: [
    "beginner/stop-loss-orders/how-stop-loss-orders-work",
    "beginner/introduction-to-risk/what-is-investment-risk",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};