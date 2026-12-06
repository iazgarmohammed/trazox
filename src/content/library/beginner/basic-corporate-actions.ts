import type { Lesson } from "@/content/types";

export const basicCorporateActions: Lesson = {
  slug: "basic-corporate-actions",
  title: "Basic Corporate Actions",
  description:
    "Learn what basic corporate actions—dividends, bonus shares, stock splits, and rights issues—mean in India, how prices and shares adjust, and key risks.",
  intro:
    "Corporate actions are official decisions approved by a company's board of directors and shareholders that directly affect its shares, share price, or benefits distributed to shareholders—most commonly cash dividends, bonus issues, stock splits, and rights issues. Understanding how share counts and ex-date prices adjust prevents confusion when your holding quantity or market price changes suddenly, rather than creating free windfall profits. This lesson covers core corporate actions, ex-date mechanics, worked calculations, and investor risks.",
  level: "beginner",
  module: "basic-corporate-actions",
  order: 20,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Distinguish between cash dividends, bonus issues, stock splits, and rights issues in plain English.",
    "Explain the difference between record date and ex-date for determining shareholder eligibility.",
    "Calculate post-bonus share counts, post-split share counts, theoretical ex-date prices, and P&L on hypothetical data.",
    "Evaluate scenarios where share prices fall after a corporate action and investors lose money.",
  ],
  sections: [
    {
      heading: "Four common corporate actions explained",
      blocks: [
        {
          type: "paragraph",
          text: "A **corporate action** is an event initiated by a listed company that alters the cash received by shareholders, the number of shares held, or the share's face value. In India, corporate actions are broadly grouped into **mandatory** events (applied automatically to all eligible shareholders, such as dividends, bonus issues, and stock splits) and **voluntary** events (where shareholders choose whether to participate, such as rights issues and buybacks):",
        },
        {
          type: "table",
          caption: "Comparing basic corporate actions in the Indian stock market",
          headers: ["Corporate action", "What the company does", "Direct effect on your holding"],
          rows: [
            ["Cash dividend", "Distributes part of profits or reserves in cash per share", "Share count stays unchanged; cash is credited to your bank account, and share price typically adjusts downward around the ex-date"],
            ["Bonus issue", "Issues free additional shares from reserves in a stated ratio (for example, 1:1)", "Share count rises, face value stays unchanged, and share price adjusts downward proportionally"],
            ["Stock split", "Divides existing shares into smaller units by reducing face value (for example, ₹10 face value split into ₹2)", "Share count rises, face value drops proportionally, and share price adjusts downward proportionally"],
            ["Rights issue", "Offers existing shareholders the option to buy new shares at a stated offer price in a fixed ratio", "Share count increases only if you subscribe and pay the offer price; non-participation can dilute ownership percentage"],
          ],
        },
        {
          type: "paragraph",
          text: "To qualify for a mandatory corporate action, your name must appear in the company's shareholder register at the end of the **record date**. Under India's T+1 settlement cycle, shares must be purchased before the **ex-date**—the first trading day on which a new buyer does not receive the upcoming corporate action benefit.",
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or investment advice.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Tax rules, settlement cycles, and exchange adjustments vary",
          text: "Dividend taxation, TDS thresholds, fractional share payout rules, F&O contract adjustments, and record-date notice timelines are governed by tax laws, SEBI regulations, and exchange circulars and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Why bonus issues and splits are not free windfalls, plus risks",
      blocks: [
        {
          type: "paragraph",
          text: "Beginners often assume that receiving 1:1 bonus shares or a 1-for-5 stock split doubles or quintuples their wealth overnight. In reality, because the company's underlying business value does not change on the ex-date, the market price per share adjusts downward in proportion to the new share count—leaving total holding value roughly unchanged before normal market price movements.",
        },
        {
          type: "paragraph",
          text: "Corporate actions do **not** protect shareholders against business downturns or market sell-offs. If a company's earnings weaken or overall market sentiment turns bearish after a dividend, bonus issue, split, or rights issue, the share price can fall well below its theoretical ex-date level. In cash equity using own funds, a buyer's maximum loss is 100% of invested capital, whereas anyone holding leveraged derivatives (such as futures or uncovered options) can lose more than initial margin or collected premium.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no investment recommendation",
          text: "Announcement of a dividend, bonus issue, stock split, or rights issue does not guarantee future share price gains or ongoing payouts. Nothing in this lesson is a recommendation to buy, sell, or subscribe to any security.",
        },
      ],
    },
    {
      heading: "Ex-date adjustment and P&L worked example",
      blocks: [
        {
          type: "paragraph",
          text: "For a bonus issue of A new shares for every B shares held, the adjustment factor is (A + B) ÷ B: new share count equals old shares multiplied by the adjustment factor, and theoretical ex-bonus price equals pre-ex-date price divided by the adjustment factor. Ignoring brokerage, taxes, and statutory fees, profit or loss equals final holding value minus initial outlay.",
        },
        {
          type: "formula",
          name: "Bonus adjustment factor, theoretical ex-bonus price, and equity P&L",
          expression: "Factor = (A + B) ÷ B;  P_ex_theory = P_cum ÷ Factor;  P&L = (Shares_new × P_exit) − Outlay_0",
          variables: [
            { symbol: "A : B", meaning: "Bonus ratio of A additional free shares issued for every B shares held" },
            { symbol: "P_cum", meaning: "Share price prior to the ex-bonus date, in rupees" },
            { symbol: "P_ex_theory", meaning: "Theoretical ex-bonus price per share before live trading moves, in rupees" },
            { symbol: "Shares_new, P_exit", meaning: "Post-bonus share count and eventual exit price per share, in rupees" },
          ],
        },
        {
          type: "example",
          title: "1:1 bonus issue adjustment and post-bonus losing scenario on hypothetical Cauvery Foods Ltd",
          scenario:
            "Suppose an investor buys 100 shares of hypothetical Cauvery Foods Ltd (face value ₹10) at ₹400 per share (₹40,000 initial outlay) before the ex-date, and the company announces a 1:1 bonus issue. Ignore brokerage, taxes, and depository charges.",
          steps: [
            {
              label: "Calculate post-bonus share count and theoretical ex-bonus price",
              detail:
                "For a 1:1 bonus (A = 1, B = 1), Factor = (1 + 1) ÷ 1 = 2. New share count = 100 × 2 = 200 shares (each still carrying ₹10 face value). Theoretical ex-bonus price = ₹400 ÷ 2 = ₹200 per share (200 × ₹200 = ₹40,000 unchanged value).",
            },
            {
              label: "Losing post-bonus scenario if the share price drops to ₹172 after the ex-date",
              detail:
                "Suppose weak quarterly results push the post-bonus share price down from ₹200 to ₹172, where the investor sells all 200 shares. Final sale proceeds = 200 × ₹172 = ₹34,400. Net P&L = ₹34,400 − ₹40,000 = −₹5,600 (−14.0% loss, equivalent to −₹28 per post-bonus share).",
            },
            {
              label: "Favourable post-bonus comparison if the share price instead rises to ₹225",
              detail:
                "If post-bonus demand instead lifts the share price from ₹200 to ₹225, selling all 200 shares yields 200 × ₹225 = ₹45,000, giving a +₹5,000 gain (+12.5%).",
            },
          ],
          interpretation:
            "In this hypothetical example, the 1:1 bonus issue doubled the investor's share count from 100 to 200 while halving the theoretical price from ₹400 to ₹200, leaving starting value at ₹40,000. When post-bonus price fell to ₹172, the investor lost −₹5,600 despite holding twice as many shares.",
        },
      ],
    },
    {
      heading: "Common beginner mistakes around corporate actions",
      blocks: [
        {
          type: "paragraph",
          text: "Understanding corporate action dates and adjustments prevents avoidable errors around ex-dates:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Buying on the ex-date expecting the dividend or bonus:** Shares bought on or after the ex-date trade without the upcoming benefit; eligibility generally requires a purchase before the ex-date.",
            "**Panicking when a chart shows a sharp drop on the ex-date:** A 50% price drop on a 1:1 bonus ex-date or an 80% price drop on a 1-for-5 split ex-date reflects the share adjustment rather than a sudden business collapse.",
            "**Ignoring a rights issue deadline:** Rights entitlements (REs) expire if you neither apply for the rights shares nor sell the REs on the exchange within the trading window.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Corporate action",
      definition:
        "An official event initiated by a company—such as a dividend, bonus issue, stock split, or rights issue—that directly affects its shares or shareholders.",
    },
    {
      term: "Ex-date",
      definition:
        "The first trading day on which a buyer of a stock is no longer entitled to receive an upcoming declared corporate action benefit.",
    },
    {
      term: "Record date",
      definition:
        "The cut-off date set by a company to identify eligible shareholders on its register for a corporate action.",
    },
    {
      term: "Stock split",
      definition:
        "A corporate action that divides each existing share into multiple shares by reducing its face value proportionally, lowering the per-share price without changing total holding value.",
    },
  ],
  commonMistakes: [
    "Assuming that receiving bonus shares or split shares creates instant free profit rather than adjusting share count and share price proportionally.",
    "Buying a stock on the ex-date expecting to receive the declared dividend or bonus shares.",
    "Confusing a bonus issue (free shares issued from reserves with unchanged face value) with a stock split (existing shares divided by reducing face value).",
    "Letting rights entitlements lapse unused without either applying for the rights shares or selling the entitlement before the deadline.",
  ],
  keyTakeaways: [
    "Basic corporate actions include cash dividends, bonus issues, stock splits, and rights issues, each affecting shareholder cash, share quantity, or face value differently.",
    "A purchase before the ex-date is generally required for eligibility, subject to the applicable settlement and record-date rules.",
    "Bonus issues and stock splits adjust share count and price proportionally without creating guaranteed wealth, and share prices can still fall afterward.",
    "Verify current record dates, ex-dates, tax rules, and exchange circulars with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the key structural difference between a bonus issue and a stock split?",
      options: [
        "A bonus issue distributes free additional shares from reserves while keeping face value unchanged, whereas a stock split divides existing shares by reducing face value",
        "A bonus issue requires shareholders to pay cash, whereas a stock split is a bank loan",
        "A stock split increases the company's total market value automatically, whereas a bonus issue does not",
        "A bonus issue is only for bondholders, whereas a stock split is only for founders",
      ],
      correctIndex: 0,
      explanation:
        "Bonus shares capitalize reserves into new shares at the existing face value, while a stock split reduces per-share face value to divide existing shares.",
    },
    {
      question:
        "To be eligible for a declared dividend or bonus issue, when must an investor buy the shares?",
      options: [
        "Before the ex-date",
        "On the ex-date",
        "After the payment date",
        "One day after the record date",
      ],
      correctIndex: 0,
      explanation:
        "Starting on the ex-date, shares trade without the upcoming corporate action benefit, so purchases must occur prior to the ex-date.",
    },
    {
      question:
        "An investor holds 80 shares trading at ₹600 before a 1:1 bonus issue. After the 1:1 bonus adjustment, how many shares does the investor hold and what is the theoretical ex-bonus price?",
      options: [
        "160 shares at ₹300 per share",
        "160 shares at ₹600 per share",
        "80 shares at ₹300 per share",
        "40 shares at ₹1,200 per share",
      ],
      correctIndex: 0,
      explanation:
        "A 1:1 bonus doubles shares from 80 to 160 and halves the theoretical price from ₹600 to ₹300, keeping total value at ₹48,000.",
    },
    {
      question:
        "An investor buys 100 shares at ₹300 (₹30,000 outlay) before a 1:1 bonus issue, receives 200 post-bonus shares, and later sells all 200 shares at ₹132. What is the P&L before charges?",
      options: ["−₹3,600", "+₹3,600", "−₹16,800", "−₹18"],
      correctIndex: 0,
      explanation:
        "Sale proceeds = 200 × ₹132 = ₹26,400. Subtracting the ₹30,000 initial outlay gives −₹3,600.",
    },
    {
      question:
        "How does a rights issue differ from a bonus issue?",
      options: [
        "A rights issue offers existing shareholders the choice to buy additional shares by paying an offer price, whereas a bonus issue allots shares at no cash cost",
        "A rights issue is mandatory and automatic with zero payment",
        "A bonus issue forces shareholders to sell their existing shares back to the company",
        "A rights issue reduces the shareholder's total share count automatically",
      ],
      correctIndex: 0,
      explanation:
        "Rights issues are voluntary capital-raising offers requiring payment if subscribed, whereas bonus issues are free allotments from company reserves.",
    },
  ],
  faqs: [
    {
      question: "Why does a stock's share price usually drop on the ex-dividend or ex-bonus date?",
      answer:
        "Because buyers starting on the ex-date no longer receive the cash dividend or bonus shares, the exchange and market adjust the reference share price downward to reflect the value separated from the share.",
    },
    {
      question: "What happens if I own shares in a Demat account when a company announces a stock split or bonus issue?",
      answer:
        "Because splits and bonus issues are mandatory corporate actions, the additional shares are credited automatically to your Demat account after the record date without you needing to apply.",
    },
  ],
  related: [
  "beginner/stocks-shares-and-equity/stocks-shares-and-equity",
  "beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained",
  "beginner/market-capitalisation/what-is-market-capitalisation",
],
};