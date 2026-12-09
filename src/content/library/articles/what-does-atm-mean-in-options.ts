import type { Article } from "@/content/article-types";

export const whatDoesAtmMeanInOptionsArticle: Article = {
  slug: "what-does-atm-mean-in-options",
  title: "What Does ATM Mean in Options?",
  description:
    "Learn what at-the-money (ATM) means in options, how ATM strikes compare with ITM and OTM contracts, see a worked example, and understand key risks.",
  category: "derivatives",
  tags: ["atm", "at the money", "options", "moneyness", "strike price"],
  featured: false,
  intro:
    "In options trading, ATM stands for at-the-money and refers to a call or put contract whose strike price is equal to, or closest to, the current market price of the underlying asset. ATM options hold almost entirely time value rather than intrinsic value, making them sensitive to time decay and volatility without guaranteeing directional profit.",
  sections: [
    {
      heading: "What at-the-money (ATM) means",
      blocks: [
        {
          type: "paragraph",
          text: "**At-the-money (ATM)** describes an option contract whose **strike price** sits at or nearest to the prevailing spot or futures price of the underlying stock or index. Because exchange option chains list strikes at discrete intervals rather than every single rupee, traders generally treat the strike closest to the current underlying price as the ATM strike.",
        },
        {
          type: "paragraph",
          text: "An ATM option has zero (or near-zero) **intrinsic value**, meaning its **premium** comes almost entirely from **time value**—the market's pricing of potential price movement and implied volatility before the expiry date. As the underlying price fluctuates during the session, which strike qualifies as ATM shifts dynamically.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Strike intervals and contract rules vary",
          text: "Strike price steps, lot sizes, margin rules, expiry schedules, settlement rules, and statutory charges vary across contracts, brokers, and exchanges and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications.",
        },
      ],
    },
    {
      heading: "Comparing ATM, ITM, and OTM options",
      blocks: [
        {
          type: "paragraph",
          text: "Option **moneyness** groups strikes into three buckets relative to the current underlying price: **in-the-money (ITM)**, **at-the-money (ATM)**, and **out-of-the-money (OTM)**. Comparing them clarifies why ATM contracts behave differently from deeper ITM or OTM strikes.",
        },
        {
          type: "table",
          caption: "Comparing ITM, ATM, and OTM options relative to underlying price",
          headers: ["Category", "Call option condition", "Put option condition", "Premium composition"],
          rows: [
            ["In-the-Money (ITM)", "Underlying price above strike price", "Underlying price below strike price", "Positive intrinsic value plus time value"],
            ["At-the-Money (ATM)", "Strike price at or nearest to underlying price", "Strike price at or nearest to underlying price", "Zero or near-zero intrinsic value; almost all time value"],
            ["Out-of-the-Money (OTM)", "Underlying price below strike price", "Underlying price above strike price", "Zero intrinsic value; 100% time value"],
          ],
        },
        {
          type: "paragraph",
          text: "To explore moneyness, option chains, and time decay further, read [ITM, ATM and OTM Options Explained](/learn/advanced/itm-atm-and-otm/itm-atm-and-otm-explained), [How to Read an Option Chain](/resources/articles/how-to-read-an-option-chain), and [How Option Greeks Work](/resources/articles/how-option-greeks-work).",
        },
      ],
    },
    {
      heading: "Worked example: buying and selling an ATM option",
      blocks: [
        {
          type: "example",
          title: "ATM ₹300 call and ₹300 put on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd trades at ₹300 per unit, and assume a hypothetical lot of 100 units. On the option chain, the ATM ₹300 call trades at ₹12 per unit (12 × 100 = ₹1,200 per lot) and the ATM ₹300 put trades at ₹11 per unit (11 × 100 = ₹1,100 per lot). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Long ATM call losing case if underlying closes unchanged at ₹300 at expiry",
              detail:
                "Call payoff = max(0, 300 − 300) = ₹0. Buyer net P&L = (0 − 12) × 100 = −₹1,200—losing 100% of the ₹1,200 premium paid even though the stock did not fall.",
            },
            {
              label: "Long ATM call partial-rise losing case if underlying closes at ₹307 at expiry",
              detail:
                "Call payoff = max(0, 307 − 300) = ₹7 per unit. Buyer net P&L = (7 − 12) × 100 = −5 × 100 = −₹500 because the ₹7 rise is smaller than the ₹12 premium paid.",
            },
            {
              label: "Long ATM call favourable case if underlying closes at ₹320 at expiry",
              detail:
                "Call payoff = max(0, 320 − 300) = ₹20 per unit. Buyer net P&L = (20 − 12) × 100 = 8 × 100 = +₹800.",
            },
            {
              label: "Uncovered short ATM put heavy-loss case if underlying drops to ₹265 at expiry",
              detail:
                "Put payoff = max(0, 300 − 265) = ₹35 per unit. An uncovered put seller who collected ₹11 per unit loses (11 − 35) × 100 = −24 × 100 = −₹2,400—more than double the ₹1,100 premium collected.",
            },
          ],
          interpretation:
            "An ATM option needs the underlying to move past the strike by more than the premium paid for a buyer to profit at expiry, whereas an uncovered seller can lose far more than the premium collected or initial margin deposited on a sharp adverse swing.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about ATM options",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**An ATM option breaks even if the stock stays flat.** Because an ATM option's premium is almost entirely time value, a flat price into expiry leaves the option worth ₹0 and loses 100% of the buyer's upfront premium.",
            "**ATM means the strike must equal the exact spot price to the paisa.** In practice, exchanges list strikes in fixed intervals, so the strike nearest to the current underlying price is treated as ATM.",
            "**ATM options carry low risk because they are balanced.** Standalone long buyers can still lose 100% of paid premium, while uncovered option sellers and futures traders can lose more than initial margin or collected premium.",
            "**ATM contracts stay ATM until expiry.** Any meaningful move in the underlying shifts an ATM option into ITM or OTM territory.",
          ],
        },
      ],
    },
    {
      heading: "Limits and risks of trading ATM options",
      blocks: [
        {
          type: "paragraph",
          text: "ATM options often carry the highest absolute time-value erosion as expiration approaches and are sensitive to drops in implied volatility. If the underlying price consolidates or moves too slowly, time decay erodes an ATM buyer's position even without a major move in the wrong direction.",
        },
        {
          type: "paragraph",
          text: "For related concepts, explore [What Are Call and Put Options?](/resources/articles/what-are-call-and-put-options) and [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational content only",
          text: "Options are leveraged derivatives that can result in losing 100% of paid premium or losses exceeding initial margin for uncovered sellers. Nothing here is a recommendation to buy or sell; consult a SEBI-registered investment adviser for personal guidance.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "ATM (at-the-money) refers to an option whose strike price is equal or closest to the current underlying price.",
    "ATM options hold little or no intrinsic value, so their premium consists almost entirely of time value that decays to zero by expiry.",
    "A standalone long ATM option buyer can lose 100% of the premium paid, while uncovered option sellers and futures traders can lose more than initial margin or collected premium.",
    "Verify current strike steps, lot sizes, margin norms, and settlement rules with NSE, BSE, SEBI, or your broker.",
  ],
  faqs: [
    {
      question: "How is the ATM strike chosen if the underlying price is between two strikes?",
      answer:
        "Traders and platforms typically treat the listed strike price closest to the current spot or futures reference price as the ATM strike, though exact display conventions can vary across platforms.",
    },
    {
      question: "Why can an ATM option buyer lose money even if the underlying moves in the right direction?",
      answer:
        "Because the buyer pays an upfront time-value premium, the underlying must move past the strike by more than that premium per unit by expiry just to break even.",
    },
    {
      question: "Who can lose more than the premium or initial margin in options and derivatives?",
      answer:
        "A standalone long option buyer can lose at most the upfront premium paid, whereas uncovered option sellers and futures traders face obligations where adverse moves can produce losses larger than initial margin or premium collected.",
    },
  ],
  related: [
    "what-are-call-and-put-options",
    "how-to-read-an-option-chain",
    "how-option-greeks-work",
  ],
  lessons: [
    "advanced/itm-atm-and-otm/itm-atm-and-otm-explained",
    "advanced/time-value/time-value-explained",
    "specialisations/options-trading/options-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};