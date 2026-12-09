import type { Article } from "@/content/article-types";

export const understandingOpenInterestArticle: Article = {
  slug: "understanding-open-interest",
  title: "Understanding Open Interest",
  description:
    "Learn what open interest means in derivatives, how it changes across trades, how it differs from volume, and why it does not predict direction.",
  category: "derivatives",
  tags: ["open interest", "oi", "derivatives", "futures", "options", "volume"],
  featured: false,
  intro:
    "Open interest is the total number of active, unsettled derivative contracts—such as futures or options—open at a given moment. It tracks how many open positions exist rather than counting every transaction, and a rising or falling number does not by itself predict whether prices will rise or fall.",
  sections: [
    {
      heading: "What open interest counts and how it moves",
      blocks: [
        {
          type: "paragraph",
          text: "In derivative markets, **open interest** (often written as **OI**) counts contracts that have been entered and not yet closed out, offset, exercised, or settled. Every active contract has both a buyer and a seller holding open exposure.",
        },
        {
          type: "paragraph",
          text: "Open interest changes only when total open contracts increase or decrease: when a new buyer and new seller open a fresh contract, OI rises by 1; when an existing buyer and existing seller close out an existing contract against each other, OI falls by 1; and when one participant transfers an existing position to another participant taking over that side, OI stays unchanged. Contract terms and exchange rules vary, so check NSE, BSE, SEBI, or your broker for current rules.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Derivative rules and contract terms vary",
          text: "Contract specifications, lot sizes, margin rules, expiry dates, settlement methods, and transaction charges vary across segments, exchanges, and brokers and change over time. Verify current details with NSE, BSE, SEBI, or your broker.",
        },
      ],
    },
    {
      heading: "Open interest versus trading volume",
      blocks: [
        {
          type: "paragraph",
          text: "People frequently mix up **open interest** and **trading volume**, yet they measure different things. **Volume** counts every contract traded during a chosen period—whether opening a new trade or closing an existing one—whereas open interest measures the standing count of unsettled contracts at a point in time.",
        },
        {
          type: "table",
          caption: "Comparing open interest and trading volume",
          headers: ["Aspect", "Open interest (OI)", "Trading volume"],
          rows: [
            ["What is measured", "Unsettled open derivative contracts at a point in time", "Total contracts traded over a given period"],
            ["Effect of a fresh open trade", "Increases by 1 contract (new buyer + new seller)", "Increases by 1 contract traded"],
            ["Effect of closing both sides", "Decreases by 1 contract (existing positions closed)", "Increases by 1 contract traded"],
            ["Effect of a position transfer", "Unchanged (existing contract changes hands)", "Increases by 1 contract traded"],
          ],
        },
        {
          type: "paragraph",
          text: "For broader context on derivative contracts and option tables, see [Futures Trading Introduction](/learn/specialisations/futures-trading/futures-trading-introduction) and [How to Read an Option Chain](/resources/articles/how-to-read-an-option-chain).",
        },
      ],
    },
    {
      heading: "Worked example: sequence of hypothetical trades and OI",
      blocks: [
        {
          type: "example",
          title: "Tracking open interest across three hypothetical derivative trades",
          scenario:
            "Suppose a hypothetical futures contract starts the day with 250 open contracts (assume a hypothetical lot of 100 units per contract). Three trades occur during the morning in a simplified illustration, ignoring brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Trade 1: 40 fresh contracts opened between a new buyer and new seller",
              detail:
                "Open interest changes by +40 contracts: 250 + 40 = 290 open contracts (representing 290 × 100 = 29,000 hypothetical units of open exposure).",
            },
            {
              label: "Trade 2: 25 existing contracts closed out between a closing buyer and closing seller",
              detail:
                "Open interest changes by −25 contracts: 290 − 25 = 265 open contracts (representing 265 × 100 = 26,500 hypothetical units).",
            },
            {
              label: "Trade 3: 15 existing long contracts sold by an existing holder to a new buyer",
              detail:
                "An existing position is transferred rather than newly created or closed, so net OI change is 0: 265 + 0 = 265 open contracts, while cumulative trade volume across the three trades is 40 + 25 + 15 = 80 contracts.",
            },
            {
              label: "Adverse move losing case on 1 hypothetical lot",
              detail:
                "If a trader goes long 1 hypothetical lot of 100 units at ₹300 and the contract price drops to ₹285 before exit, gross P&L is (285 − 300) × 100 = −15 × 100 = −₹1,500 before charges; futures traders and uncovered option sellers can lose more than initial margin or premium collected.",
            },
          ],
          interpretation:
            "Across the three trades, cumulative volume reached 80 contracts while net open interest moved from 250 to 265 (+15 contracts). A rise in open interest reflects active open commitments, not a guarantee that prices will keep rising.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about open interest",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Rising open interest always means a trend will continue.** Growing OI can come from new shorts entering on rallies, hedges being put on, or traders positioning for a reversal—never a guaranteed continuation.",
            "**Open interest is the same as volume.** Closing trades reduce or leave OI flat while still adding to traded volume.",
            "**A large OI level acts as a guaranteed price wall.** Active contracts at a strike or price level can be adjusted, hedged, or run through quickly when market conditions shift.",
            "**Derivative losses are capped at initial margin.** Futures traders and uncovered option sellers can face losses exceeding initial margin or collected premium on sharp moves, whereas a standalone long option buyer's loss is capped at the premium paid upfront.",
          ],
        },
      ],
    },
    {
      heading: "Limits of using open interest in analysis",
      blocks: [
        {
          type: "paragraph",
          text: "Open interest shows participation depth in open contracts, but aggregate OI figures do not reveal who is hedging versus speculating, whether positions are spread across strikes, or what future orders will arrive. Relying on OI alone can lead to misreading positioning during volatile sessions or expiry transitions.",
        },
        {
          type: "paragraph",
          text: "For related concepts, explore [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction) and [What Is the Risk-to-Reward Ratio?](/resources/articles/what-is-risk-to-reward-ratio).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational information only",
          text: "Open interest data does not predict market direction, eliminate risk, or guarantee profitable outcomes. For advice suited to your situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Open interest counts active, unsettled derivative contracts at a point in time, whereas volume counts contracts traded over a period.",
    "Fresh opening trades raise OI, closing both sides lowers OI, and transferring an existing position leaves OI unchanged.",
    "Rising or falling open interest does not guarantee that a trend will continue or establish market direction by itself.",
    "Verify current derivative rules and contract specifications with NSE, BSE, SEBI, or your broker.",
  ],
  faqs: [
    {
      question: "How can open interest go up on one day and down on another?",
      answer:
        "When traders open more new derivative contracts than they close during a session, open interest rises; when more existing contracts are closed or settled than newly opened, open interest falls.",
    },
    {
      question: "Does rising open interest prove that buyers are winning?",
      answer:
        "No. Every derivative contract has both a buyer and a seller, and rising OI can reflect hedging, short positioning, or two-sided activity rather than one-sided certainty.",
    },
    {
      question: "Who can lose more than the amount put up in derivatives?",
      answer:
        "Futures traders and uncovered option sellers can lose more than initial margin or collected premium on sharp adverse moves, whereas a standalone long option buyer can lose at most the upfront premium paid.",
    },
  ],
  related: [
    "how-to-read-an-option-chain",
    "what-is-risk-to-reward-ratio",
    "how-option-greeks-work",
  ],
  lessons: [
    "specialisations/futures-trading/futures-trading-introduction",
    "specialisations/options-trading/options-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};