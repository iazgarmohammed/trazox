import type { Lesson } from "@/content/types";

export const whatIsInvestmentRisk: Lesson = {
  slug: "what-is-investment-risk",
  title: "What Is Investment Risk?",
  description:
    "Learn what investment risk is, the main types of risk, how concentration magnifies losses, and why diversification helps but cannot remove market risk.",
  intro:
    "Every decision in the market has an outcome you cannot know in advance. Risk is the possibility that the outcome is worse than you hoped, including losing part or all of the money you put in. This lesson names the main kinds of risk and shows with numbers how the way you spread your money changes what one bad outcome costs.",
  level: "beginner",
  module: "introduction-to-risk",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
 published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Define risk in a market setting and explain how it relates to potential reward.",
    "Name six common types of risk and say which can be reduced by diversifying.",
    "Calculate the percentage loss on a position and its impact on a whole portfolio.",
    "Explain why the gain needed to recover is larger than the loss.",
  ],
  sections: [
    {
      heading: "What risk means in markets",
      blocks: [
        {
          type: "paragraph",
          text: "In everyday speech, risk means danger. In markets, **risk** has a wider meaning: it is the possibility that the result of a decision turns out different from what you expected, particularly worse. The most obvious form is losing money, but risk also includes being unable to sell when you want to, and paying more in costs than you planned.",
        },
        {
          type: "paragraph",
          text: "Risk and potential reward are linked. Assets that offer the chance of larger gains usually carry the chance of larger losses, because few participants would hold a risky asset unless the possible reward was worth it to them. But the link runs one way only. Taking more risk does not promise a higher return. It only widens the range of possible outcomes, and the bad end of that range is real.",
        },
        {
          type: "paragraph",
          text: "Three simple measurements keep risk concrete. The first is the percentage loss on a position.",
        },
        {
          type: "formula",
          name: "Loss on a position",
          expression: "Loss % = ((Buy price − Current price) ÷ Buy price) × 100",
          variables: [
            { symbol: "Buy price", meaning: "The price per share you paid, in rupees. It is the base for the percentage" },
            { symbol: "Current price", meaning: "The price per share now, in rupees" },
          ],
        },
        {
          type: "paragraph",
          text: "The second is how much that loss matters to everything you own. This depends on the **weight** of the position, which is the share of your total money held in it.",
        },
        {
          type: "formula",
          name: "Portfolio impact",
          expression: "Portfolio impact % = (Weight % × Price change %) ÷ 100",
          variables: [
            { symbol: "Weight %", meaning: "The share of your total money held in this one position" },
            { symbol: "Price change %", meaning: "The percentage change in the position's price. A fall is negative" },
          ],
        },
        {
          type: "paragraph",
          text: "The third idea comes from [What Are Bull and Bear Markets?](/learn/beginner/bull-and-bear-markets/what-are-bull-and-bear-markets): the gain needed to recover from a loss is larger than the loss itself, because the gain is calculated on a smaller amount.",
        },
        {
          type: "formula",
          name: "Gain needed to recover",
          expression: "Recovery gain % = (Loss ÷ Value after loss) × 100",
          variables: [
            { symbol: "Loss", meaning: "The amount lost, in rupees" },
            { symbol: "Value after loss", meaning: "What the position or portfolio is worth after the loss, in rupees" },
          ],
        },
      ],
    },
    {
      heading: "The main types of risk",
      blocks: [
        {
          type: "paragraph",
          text: "Risk comes from several different sources. Naming them helps because each one responds to different actions.",
        },
        {
          type: "table",
          caption: "Six common types of risk",
          headers: ["Type", "What it means", "Example"],
          rows: [
            [
              "Market risk",
              "Prices of most assets fall together because of broad economic or market-wide events",
              "A broad market fall pulls down most shares, including those of strong companies",
            ],
            [
              "Company-specific risk",
              "Something goes wrong at one company or in one industry",
              "A company reports falling profits or loses its largest customer",
            ],
            [
              "Liquidity risk",
              "You cannot sell quickly at a price close to the last traded price",
              "A thinly traded share where the best bid is far below the last price",
            ],
            [
              "Concentration risk",
              "Too much of your money depends on one holding, sector or idea",
              "Most of your savings in one company's shares",
            ],
            [
              "Leverage risk",
              "Borrowed money or derivatives magnify gains and losses, and losses can exceed what you put in",
              "A leveraged position that moves sharply against you",
            ],
            [
              "Behavioural risk",
              "Your own reactions override your plan",
              "Selling in panic after a fall, or adding to a losing position to win back a loss",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Some of these can be reduced and some cannot. Company-specific and concentration risk can be reduced by spreading money across many holdings that do not all depend on the same thing. Market risk cannot be removed this way, because it affects almost everything at once. Liquidity is covered in [What Are Volume and Liquidity?](/learn/beginner/volume-and-liquidity/what-are-volume-and-liquidity), and leverage is introduced in [Trading vs Investing: What Is the Difference?](/learn/beginner/trading-vs-investing/trading-vs-investing-explained).",
        },
        {
          type: "paragraph",
          text: "Behavioural risk is easy to overlook because it comes from you. Plans made calmly can be abandoned under pressure, which is why later modules on trading psychology and trading plans exist.",
        },
      ],
    },
    {
      heading: "Worked example: one stock versus five",
      blocks: [
        {
          type: "example",
          title: "Priya and Rahul face the same bad news",
          scenario:
            "Priya and Rahul each have ₹1,00,000. Priya buys shares of one hypothetical company, Stock A, for the full amount. Rahul splits his money equally across five unrelated hypothetical companies, putting ₹20,000 in each, one of which is Stock A. Bad news hits Stock A and its price falls 40%, while the other four shares do not change. Ignore costs.",
          steps: [
            {
              label: "Priya's loss",
              detail:
                "40% of ₹1,00,000 = ₹40,000. Her portfolio is now worth ₹60,000.",
            },
            {
              label: "Rahul's loss in Stock A",
              detail:
                "40% of ₹20,000 = ₹8,000. His Stock A holding is worth ₹12,000, and his portfolio is worth ₹1,00,000 − ₹8,000 = ₹92,000.",
            },
            {
              label: "Check with the portfolio impact formula",
              detail:
                "Rahul's weight in Stock A is ₹20,000 ÷ ₹1,00,000 = 20%. Impact = (20 × −40) ÷ 100 = −8%, matching ₹8,000 on ₹1,00,000. Priya's weight is 100%, so her impact = (100 × −40) ÷ 100 = −40%.",
            },
            {
              label: "Gain needed to recover",
              detail:
                "Priya: (40,000 ÷ 60,000) × 100 = 66.67%. Rahul: (8,000 ÷ 92,000) × 100 = 8.70%.",
            },
            {
              label: "Now change the scenario: a broad market fall",
              detail:
                "Suppose all five shares fall 25% together because the whole market falls. Priya's portfolio loses 25% of ₹1,00,000 = ₹25,000 and is worth ₹75,000. Rahul's five holdings are each worth 20,000 × 0.75 = ₹15,000, so his portfolio is also worth 5 × 15,000 = ₹75,000.",
            },
          ],
          interpretation:
            "Spreading the money turned a 40% portfolio loss into an 8% loss when the damage was limited to one company, and it cut the gain needed to recover from 66.67% to 8.70%. But when the whole market fell, both investors lost exactly the same ₹25,000. Diversification reduces company-specific and concentration risk. It does not protect against market risk.",
        },
      ],
    },
    {
      heading: "Risk you can carry",
      blocks: [
        {
          type: "paragraph",
          text: "Risk is not the same for everyone, because it depends on your situation. Three ideas help separate the questions.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Risk capacity:** how much loss you can afford in money terms without damaging essential needs such as rent, food, debts and emergencies.",
            "**Risk tolerance:** how much of a fall you can sit through without making rushed decisions. This is emotional and often discovered only after a real fall.",
            "**Time horizon:** how long until you need the money. Money needed soon has less time to recover from a fall than money you will not touch for many years.",
          ],
        },
        {
          type: "paragraph",
          text: "Capacity and tolerance can disagree. Someone may feel calm about large swings but have little money to spare, or may have plenty to spare but panic at small falls. Capacity is the harder limit, because feeling calm about a loss does not make it affordable.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Risk can be managed, not removed",
          text: "Sizing positions sensibly, spreading money and planning exits can reduce some risks. Nothing removes risk completely, and every approach in this course can still lose money.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Educational content only",
          text: "This lesson does not tell you how much risk to take. For advice about your own situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Risk",
      definition:
        "The possibility that an outcome is different from what you expected, particularly worse, including losing money.",
    },
    {
      term: "Market risk",
      definition:
        "The risk that prices of most assets fall together because of broad events.",
    },
    {
      term: "Company-specific risk",
      definition:
        "The risk that something goes wrong at one company or industry.",
    },
    {
      term: "Liquidity risk",
      definition:
        "The risk that you cannot sell quickly at a price close to the last traded price.",
    },
    {
      term: "Concentration risk",
      definition:
        "The risk of having too much money in one holding, sector or idea.",
    },
    {
      term: "Diversification",
      definition:
        "Spreading money across several holdings that do not all depend on the same thing.",
    },
    {
      term: "Weight",
      definition: "The share of your total money held in one position.",
    },
  ],
  commonMistakes: [
    "Assuming that more risk automatically means more reward. It only widens the range of outcomes.",
    "Believing diversification removes the possibility of loss. It does not protect against a broad market fall.",
    "Counting five holdings that all depend on the same thing as five separate bets.",
    "Judging risk only by how calm you feel, and ignoring how much loss you can actually afford.",
    "Looking at the percentage a position fell without checking how much of your total money it represented.",
  ],
  keyTakeaways: [
    "Risk is the possibility of an outcome worse than expected, including losing money. It is not the same as certain loss.",
    "Loss % = ((buy price − current price) ÷ buy price) × 100, and portfolio impact = weight × price change.",
    "The gain needed to recover is larger than the loss, because it is calculated on a smaller base.",
    "Diversification reduces company-specific and concentration risk, but not market risk.",
    "Risk capacity is what you can afford to lose, and it is a harder limit than how comfortable you feel.",
  ],
  quiz: [
    {
      question: "Which best describes risk in a market setting?",
      options: [
        "The possibility that an outcome is worse than expected, including losing money",
        "The certainty of losing money",
        "The fee a broker charges for each order",
        "The difference between the bid and the ask price",
      ],
      correctIndex: 0,
      explanation:
        "Risk is the possibility of an outcome different from, and especially worse than, what you expected. It is not a certainty.",
    },
    {
      question:
        "You bought a share at ₹400 and its price is now ₹320. What is the percentage loss?",
      options: ["25%", "20%", "80%", "12.5%"],
      correctIndex: 1,
      explanation:
        "Loss % = ((400 − 320) ÷ 400) × 100 = 20%. The 25% option is the gain needed to recover, calculated on ₹320.",
    },
    {
      question:
        "A holding is 25% of your portfolio and its price falls 20%. What is the impact on the whole portfolio?",
      options: ["−20%", "−5%", "−25%", "−45%"],
      correctIndex: 1,
      explanation:
        "Impact = (25 × −20) ÷ 100 = −5%. Only a quarter of the portfolio fell, so the portfolio fell by a quarter of 20%.",
    },
    {
      question:
        "A portfolio of ₹2,00,000 has 60% in one share. That share falls 30% and everything else is unchanged. What is the loss in rupees?",
      options: ["₹60,000", "₹36,000", "₹18,000", "₹1,20,000"],
      correctIndex: 1,
      explanation:
        "The holding is worth ₹1,20,000. A 30% fall is 0.30 × 1,20,000 = ₹36,000. The ₹60,000 option wrongly applies 30% to the whole portfolio.",
    },
    {
      question:
        "Which risk is the risk of being unable to sell quickly at a price close to the last traded price?",
      options: [
        "Market risk",
        "Liquidity risk",
        "Company-specific risk",
        "Leverage risk",
      ],
      correctIndex: 1,
      explanation:
        "Liquidity risk is about how easily an asset can be sold near its last price. Thinly traded shares carry more of it.",
    },
    {
      question:
        "Which risk is most reduced by spreading money across many unrelated holdings?",
      options: [
        "Company-specific risk",
        "A broad fall that pulls down nearly all shares",
        "The risk that your own emotions override your plan",
        "The risk of using borrowed money",
      ],
      correctIndex: 0,
      explanation:
        "Spreading money limits the damage when one company has bad news. A broad market fall affects nearly everything at once.",
    },
    {
      question: "What gain is needed to recover from a 25% loss?",
      options: ["25%", "33.33%", "50%", "75%"],
      correctIndex: 1,
      explanation:
        "A value of 100 that falls 25% becomes 75. Recovery gain = (25 ÷ 75) × 100 = 33.33%.",
    },
  ],
  faqs: [
    {
      question: "Is it possible to avoid risk completely?",
      answer:
        "No. Every choice carries some risk, including holding cash, where rising prices can reduce what the money can buy. The aim is to understand the risks you are taking, size them sensibly and avoid risks you cannot afford.",
    },
    {
      question: "Does diversification remove risk?",
      answer:
        "It reduces the risk that one company's bad news damages everything you own. It does not remove market risk, and holdings that depend on the same thing can still fall together.",
    },
  ],
  related: [
    "beginner/bull-and-bear-markets/what-are-bull-and-bear-markets",
    "beginner/stop-loss-orders/how-stop-loss-orders-work",
    "beginner/trading-vs-investing/trading-vs-investing-explained",
  ],
};