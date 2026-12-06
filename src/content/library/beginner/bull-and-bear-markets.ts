import type { Lesson } from "@/content/types";

export const whatAreBullAndBearMarkets: Lesson = {
  slug: "what-are-bull-and-bear-markets",
  title: "What Are Bull and Bear Markets?",
  description:
    "Learn what bull and bear markets are, how a 20% move is commonly used to define them, and why recovering from a fall takes a bigger gain.",
  intro:
    "Market commentary is full of animal metaphors. A bull market is a sustained period of rising prices and a bear market is a sustained period of falling prices. The labels are useful shorthand but easy to misuse, and the arithmetic of losses is less intuitive than most beginners expect.",
  level: "beginner",
  module: "bull-and-bear-markets",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Define bull and bear markets and describe the investor mood usually linked to each.",
    "State the common 20% convention and explain why it is a convention, not an official rule.",
    "Calculate the percentage fall from a peak.",
    "Calculate the percentage gain needed to recover from a fall.",
  ],
  sections: [
    {
      heading: "What bull and bear markets mean",
      blocks: [
        {
          type: "paragraph",
          text: "A **bull market** is a prolonged period in which the prices of a market or an index rise, usually alongside optimism. A **bear market** is a prolonged period in which prices fall, usually alongside pessimism and caution. The names are often explained by how each animal attacks: a bull thrusts its horns upward, while a bear swipes its paws downward.",
        },
        {
          type: "paragraph",
          text: "These labels describe a market's overall direction over months or years, not a single day or week. Even in a bull market, prices fall on many days. Even in a bear market, prices can rise sharply for a while. A temporary rise inside a longer fall is often called a **rally**.",
        },
        {
          type: "table",
          caption: "Typical features of bull and bear markets (general tendencies, not rules)",
          headers: ["Feature", "Bull market", "Bear market"],
          rows: [
            [
              "Price trend",
              "Rising over an extended period",
              "Falling over an extended period",
            ],
            [
              "Typical investor mood",
              "Optimism and confidence",
              "Pessimism and fear",
            ],
            [
              "Economic backdrop",
              "Often a growing economy and rising company profits",
              "Often a slowing economy or falling profits, but not always",
            ],
            [
              "Common behavioural risk",
              "Overconfidence and buying at high prices",
              "Selling in panic after prices have already fallen",
            ],
          ],
        },
      ],
    },
    {
      heading: "The 20% convention",
      blocks: [
        {
          type: "paragraph",
          text: "There is no official definition. Many analysts and news organisations use a simple rule of thumb: a **bear market** begins when an index has fallen 20% or more from a recent peak, and a **bull market** begins when it has risen 20% or more from a recent low. A fall of 10% or more, but less than 20%, from a peak is often called a **correction**.",
        },
        {
          type: "paragraph",
          text: "These thresholds are conventions. Different sources use different rules, and the same market can be called bullish by one commentator and bearish by another. Treat the labels as descriptions of what has already happened, not as predictions. A bear market is usually recognised only after prices have fallen.",
        },
        {
          type: "formula",
          name: "Fall from a peak",
          expression: "Fall % = ((Peak − Current) ÷ Peak) × 100",
          variables: [
            { symbol: "Peak", meaning: "The highest recent level of the price or index" },
            { symbol: "Current", meaning: "The level now, after the fall" },
          ],
        },
        {
          type: "formula",
          name: "Gain needed to recover",
          expression: "Recovery gain % = ((Peak − Current) ÷ Current) × 100",
          variables: [
            { symbol: "Peak", meaning: "The level before the fall, which is the target to return to" },
            { symbol: "Current", meaning: "The lower level after the fall, which is the base for the gain" },
          ],
        },
        {
          type: "paragraph",
          text: "The two formulas look almost the same but divide by different numbers. The fall is measured against the higher peak. The recovery is measured against the lower current level. That difference is the whole story of the next section.",
        },
      ],
    },
    {
      heading: "Worked example: why losses are harder to recover",
      blocks: [
        {
          type: "example",
          title: "A hypothetical index falls from 20,000 to 15,800",
          scenario:
            "Sample Index is a hypothetical index, not a real one. It peaked at 20,000 and later fell to 15,800. Ignore dividends and costs.",
          steps: [
            {
              label: "Find the fall in points",
              detail: "20,000 − 15,800 = 4,200 points.",
            },
            {
              label: "Find the fall as a percentage of the peak",
              detail: "(4,200 ÷ 20,000) × 100 = 21%.",
            },
            {
              label: "Compare with the 20% convention",
              detail:
                "21% is more than 20%, so by this convention Sample Index is in a bear market.",
            },
            {
              label: "Find the gain needed to return to 20,000",
              detail:
                "(4,200 ÷ 15,800) × 100 = 26.58%, rounded to two decimal places.",
            },
            {
              label: "Check the result",
              detail: "15,800 × 1.2658 ≈ 20,000, so a gain of about 26.58% restores the peak.",
            },
          ],
          interpretation:
            "A 21% fall needs a gain of about 26.6% to get back to the starting level. The gain must be larger than the fall because it is calculated on a smaller base: after the fall there are fewer points to grow from.",
        },
        {
          type: "paragraph",
          text: "The same arithmetic applies to any fall. The table applies the recovery formula to a range of falls.",
        },
        {
          type: "table",
          caption: "Gain needed to recover from a fall (calculated with the formula above)",
          headers: ["Fall from peak", "Gain needed to recover"],
          rows: [
            ["10%", "11.11%"],
            ["20%", "25%"],
            ["30%", "42.86%"],
            ["50%", "100%"],
            ["70%", "233.33%"],
          ],
        },
        {
          type: "paragraph",
          text: "Deep losses need disproportionately large gains. This is one reason risk control matters to traders, and later modules on risk and maximum drawdown return to the idea.",
        },
      ],
    },
    {
      heading: "Using the labels sensibly",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Labels come after the fact.** By the time commentators agree that a market is in a bull or bear phase, much of the move has often already happened.",
            "**One index is not every share.** An index can be in a bull market while many individual shares fall, and the reverse can happen too.",
            "**Direction is not timing.** Knowing that a market is in a rising phase does not tell you whether tomorrow's price will be higher.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "A label is not advice",
          text: "Calling a market a bull or bear market describes past price movement. It does not tell you what will happen next, and it is not a recommendation to buy or sell anything.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Bull market",
      definition:
        "A prolonged period of rising prices, usually with optimism among investors.",
    },
    {
      term: "Bear market",
      definition:
        "A prolonged period of falling prices, usually with pessimism among investors.",
    },
    {
      term: "Correction",
      definition:
        "A fall of 10% or more, but less than 20%, from a recent peak, using the common convention.",
    },
    {
      term: "Rally",
      definition: "A temporary rise in prices, often inside a longer period of decline.",
    },
    {
      term: "Index",
      definition:
        "A measure that tracks the combined price movement of a selected group of shares.",
    },
    {
      term: "Peak",
      definition: "The highest recent level reached by a price or index.",
    },
  ],
  commonMistakes: [
    "Treating the 20% rule as an official definition. It is a widely used rule of thumb, and sources differ.",
    "Assuming a bull market means prices rise every day. Even strong uptrends contain many down days.",
    "Calculating the recovery gain on the original level. A 50% fall needs a 100% gain to recover, not a 50% gain.",
    "Assuming a bear market is over after one strong rise. Rallies inside bear markets are common.",
  ],
  keyTakeaways: [
    "A bull market is a prolonged rise in prices and a bear market is a prolonged fall.",
    "A 20% move from a peak or a low is a common convention for labelling them, not an official rule.",
    "Fall % = ((Peak − Current) ÷ Peak) × 100, and the gain needed to recover is calculated on the lower current level.",
    "Losses are asymmetric: a 50% fall needs a 100% gain to recover.",
    "The labels describe the past and are not predictions.",
  ],
  quiz: [
    {
      question:
        "Under the common 20% convention, an index has fallen from 5,000 to 3,900. Is it in a bear market?",
      options: [
        "Yes, it has fallen 22% from its peak",
        "No, it has fallen only 11%",
        "No, because a bear market needs a 50% fall",
        "Not enough information to tell",
      ],
      correctIndex: 0,
      explanation:
        "Fall % = ((5,000 − 3,900) ÷ 5,000) × 100 = 22%, which is above 20%.",
    },
    {
      question:
        "A share falls from ₹500 to ₹400. What percentage gain is needed to return to ₹500?",
      options: ["20%", "25%", "10%", "100%"],
      correctIndex: 1,
      explanation:
        "Recovery gain = ((500 − 400) ÷ 400) × 100 = 25%. The 20% option is the fall, measured on the peak.",
    },
    {
      question: "What gain is needed to recover from a 50% fall?",
      options: ["50%", "75%", "100%", "150%"],
      correctIndex: 2,
      explanation:
        "A price of 100 that falls 50% is 50. To return to 100 it must double, which is a 100% gain.",
    },
    {
      question: "What is a 'correction' commonly taken to mean?",
      options: [
        "A fall of 10% or more, but under 20%, from a recent peak",
        "A rise of 20% from a recent low",
        "A regulator revising a published index value",
        "A 1% rise in a single day",
      ],
      correctIndex: 0,
      explanation:
        "By the usual convention, a correction is a decline of 10% to under 20% from a recent peak.",
    },
    {
      question: "Which statement about the 20% rule is most accurate?",
      options: [
        "It is a legal definition fixed by regulators",
        "It is a widely used rule of thumb, not an official definition",
        "It applies only to the Indian market",
        "It predicts what the market will do over the next year",
      ],
      correctIndex: 1,
      explanation:
        "Different sources use different thresholds, and the labels describe past movement rather than predicting future movement.",
    },
    {
      question: "Why is the gain needed to recover larger than the percentage fall?",
      options: [
        "Because brokers charge fees",
        "Because the gain is calculated on a smaller, lower base after the fall",
        "Because markets always rebound strongly",
        "Because of inflation",
      ],
      correctIndex: 1,
      explanation:
        "After a fall there are fewer points or rupees to grow from, so a larger percentage is needed to reach the old level.",
    },
    {
      question: "What best describes a bear market rally?",
      options: [
        "A temporary rise in prices within a longer period of falling prices",
        "The end of every bear market",
        "A rise caused by a new IPO",
        "A fall in prices during a bull market",
      ],
      correctIndex: 0,
      explanation:
        "Prices can rise sharply for a while inside a bear market. A rally alone does not show that the fall is over.",
    },
  ],
  faqs: [
    {
      question: "Do bull and bear markets last a fixed length of time?",
      answer:
        "No. There is no fixed duration. Some last a few months and others several years, and the label is only clear with hindsight.",
    },
    {
      question: "Can part of the market be in a bull phase while another part is in a bear phase?",
      answer:
        "Yes. Sectors, individual shares and different types of assets can move in different directions at the same time, so one label rarely describes everything.",
    },
  ],
  related: ["beginner/understanding-the-stock-market/what-is-the-stock-market"],
};