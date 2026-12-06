import type { Lesson } from "@/content/types";

export const advancedMarketStructureIntroduction: Lesson = {
  slug: "advanced-market-structure-introduction",
  title: "Advanced Market Structure Introduction",
  description:
  "Explore order flow, liquidity, swing-point breaks and fair value gaps, with practical P&L calculations and risk examples.",
  intro:
    "Advanced market structure studies how institutional and retail order flow moves price from one pool of resting liquidity to another through break-of-structure (BOS) continuations, change-of-character (CHoCH) reversals, order blocks, and fair value gaps. Reading structural shifts provides a framework for timing entries and invalidation levels rather than guaranteeing reversal holds or trading profit. This lesson covers advanced market structure mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "specialisations",
  module: "advanced-market-structure",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Distinguish between Break of Structure (BOS) continuations and Change of Character (CHoCH) structural shifts across multiple timeframes.",
    "Explain how liquidity pools (equal highs/lows), order blocks, and fair value gaps (FVGs) interact with order execution.",
    "Calculate imbalance gap width, structural invalidation distance, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
  ],
  sections: [
    {
      heading: "Core elements of advanced market structure",
      blocks: [
        {
          type: "paragraph",
          text: "**Advanced market structure** extends basic higher-high/higher-low trend analysis by tracking where resting stop orders sit and how aggressive order flow displaces price:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Break of Structure (BOS):** A decisive candle close beyond a prior swing high in an uptrend (or swing low in a downtrend), confirming trend continuation in the prevailing direction.",
            "**Change of Character (CHoCH):** The first structural break against the prevailing trend sequence—such as a higher-low breach after an uptrend—signalling a potential transition rather than a confirmed multi-week reversal.",
            "**Liquidity sweeps (stop runs):** Price briefly piercing obvious equal highs or equal lows where resting stop-loss and breakout orders cluster before reversing back inside the range.",
            "**Fair Value Gaps (FVGs) and Order Blocks:** Three-candle price imbalances left behind by rapid displacement, alongside the final opposing candle zone prior to that displacement.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Timeframe alignment, data feeds, and contract rules vary",
          text: "Swing-point definitions, candle close timestamps, lot sizes, initial and exposure margin rules, expiry schedules, and transaction charges vary across segments and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When trading structural levels using derivatives—such as futures or options—leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Structural zones can fail cleanly or gap past stops during news and session opens.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—such as a supposed liquidity sweep turning into a genuine trend breakdown—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Identifying a Break of Structure, Change of Character, liquidity sweep, or Fair Value Gap does not guarantee a price reaction or profitable trade. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Imbalance gap width and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "In a bullish three-candle Fair Value Gap, the imbalance width equals Candle 3's low minus Candle 1's high (provided Candle 3's low stays above Candle 1's high), and per-unit stop distance equals planned entry price minus structural invalidation price. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Bullish FVG width, structural stop distance, and long futures P&L per unit",
          expression: "FVG_bull = Low_3 − High_1;  Risk_unit = Entry − Stop_struct;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "High_1, Low_3", meaning: "High of Candle 1 and low of Candle 3 in a three-candle upward displacement, in rupees" },
            { symbol: "Entry, Stop_struct", meaning: "Planned entry price and structural invalidation price per unit, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Retest entry into a bullish FVG and structural breakdown on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd breaks above a prior swing high (bullish BOS), leaving a bullish Fair Value Gap between Candle 1's high at ₹318 and Candle 3's low at ₹326, with the structural swing low sitting at ₹308. A trader enters 1 hypothetical lot of 100 units of long futures on a pullback to ₹322 with an invalidation stop below structure at ₹308. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate bullish FVG width and planned structural risk per lot",
              detail:
                "FVG_bull = ₹326 − ₹318 = ₹8 per unit. Planned structural risk = ₹322 − ₹308 = ₹14 per unit (₹1,400 per lot of 100 units).",
            },
            {
              label: "Losing long futures scenario if price slices through the FVG and breaks ₹308 structure",
              detail:
                "Suppose selling pressure pushes price straight through the ₹326–₹318 zone and exits the long futures position at the ₹308 invalidation level. Long futures P&L = (₹308 − ₹322) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Favourable structural bounce comparison if price holds the FVG and rallies to ₹346",
              detail:
                "If price instead finds demand inside the FVG and rallies from ₹322 to ₹346, long futures P&L = (₹346 − ₹322) × 100 = +₹2,400 per lot.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹325 call for ₹8 and price closes at ₹308",
              detail:
                "Payoff = max(0, ₹308 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the ₹8 bullish FVG (₹318 to ₹326) framed a pullback entry at ₹322 against a ₹308 structural low. When price broke below ₹308 instead of bouncing, the long futures trade lost −₹1,400 per lot and an alternative ₹325 call at ₹8 lost 100% of its ₹800 premium.",
        },
        {
          type: "table",
          caption: "Summary of core advanced market structure concepts",
          headers: ["Concept", "Structural meaning", "Primary failure risk"],
          rows: [
            ["Break of Structure (BOS)", "Close beyond prior trend swing high/low confirming continuation", "False breakout immediately reversing back into the range"],
            ["Change of Character (CHoCH)", "First swing break against the prevailing trend direction", "Lower-timeframe CHoCH failing against a strong higher-timeframe trend"],
            ["Liquidity sweep", "Brief wick beyond equal highs/lows followed by swift rejection", "Continuation breakout where price keeps running instead of rejecting"],
            ["Fair Value Gap (FVG)", "Three-candle displacement gap showing rapid one-sided order flow", "Price trading cleanly through the gap without holding support/resistance"],
          ],
        },
      ],
    },
    {
      heading: "Limits of market structure analysis and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Structural mapping organizes price action clearly, yet subjective labelling creates frequent analytical pitfalls:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Trading lower-timeframe CHoCH signals against higher-timeframe flow:** A 5-minute bullish CHoCH inside a sharp daily downtrend often produces only a brief bounce before sellers resume.",
            "**Labelling every minor wick as a liquidity sweep:** Without strong displacement and structural confirmation, assuming every new high or low will reverse leads to fading strong trends.",
            "**Hindsight bias when drawing order blocks and gaps:** Dozens of zones appear on historical charts, yet only a subset hold in live trading—making predefined invalidation stops essential.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Break of Structure (BOS)",
      definition:
        "A price close beyond a prior swing high in an uptrend or swing low in a downtrend that confirms continuation of the prevailing trend structure.",
    },
    {
      term: "Change of Character (CHoCH)",
      definition:
        "The first structural break of a counter-trend swing point, signalling a potential shift in directional order flow.",
    },
    {
      term: "Liquidity pool",
      definition:
        "A price zone—such as equal highs or equal lows—where resting stop-loss and breakout orders accumulate.",
    },
    {
      term: "Fair Value Gap (FVG)",
      definition:
        "A three-candle price imbalance in which the wicks of the first and third candles do not overlap, reflecting rapid directional displacement.",
    },
  ],
  commonMistakes: [
    "Treating every lower-timeframe Change of Character as a guaranteed full trend reversal without checking higher-timeframe structure.",
    "Entering without a hard invalidation level on the assumption that an order block or Fair Value Gap must hold.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Advanced market structure tracks Break of Structure continuations, Change of Character shifts, liquidity pools, and Fair Value Gaps to map order flow.",
    "Multi-timeframe alignment improves context, yet no structural pattern guarantees a price reaction or profitable trade.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How does a Break of Structure (BOS) differ from a Change of Character (CHoCH)?",
      options: [
        "A BOS breaks a swing point in the direction of the existing trend, whereas a CHoCH is the first structural break against the prevailing trend",
        "A BOS happens only in government bonds, whereas a CHoCH happens only in commodities",
        "A CHoCH guarantees a 100% trend reversal, whereas a BOS never continues",
        "A BOS reduces contract lot sizes automatically",
      ],
      correctIndex: 0,
      explanation:
        "BOS confirms continuation along the current trend, while CHoCH marks the first structural break in the opposite direction.",
    },
    {
      question:
        "In a bullish three-candle Fair Value Gap, Candle 1's high is ₹410 and Candle 3's low is ₹419. What is the width of the Fair Value Gap?",
      options: ["₹9 per unit", "₹419 per unit", "₹410 per unit", "₹18 per unit"],
      correctIndex: 0,
      explanation:
        "Bullish FVG width = Low_3 − High_1 = ₹419 − ₹410 = ₹9 per unit.",
    },
    {
      question:
        "A trader enters 1 hypothetical lot of 100 units of long futures at ₹340 on an FVG retest with a structural stop at ₹326, and price breaks down to ₹326. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹32,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹326 − ₹340 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
    },
    {
      question:
        "Which participant can lose more than the premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "Futures traders and uncovered option sellers",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp underlying price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why do traders check higher-timeframe structure before acting on a 5-minute Change of Character (CHoCH)?",
      options: [
        "Because a short-term counter-trend shift inside a strong higher-timeframe trend often fails once larger-timeframe order flow resumes",
        "Because exchanges forbid trading 5-minute charts during continuous sessions",
        "Because higher-timeframe charts eliminate bid-ask spreads",
        "Because a 5-minute CHoCH always reverses the yearly trend",
      ],
      correctIndex: 0,
      explanation:
        "Lower-timeframe shifts frequently represent minor pullbacks within a dominant higher-timeframe trend rather than durable reversals.",
    },
  ],
  faqs: [
    {
      question: "Why do equal highs and equal lows often attract liquidity sweeps?",
      answer:
        "Because many traders place protective stop-loss orders or breakout entry orders just beyond visible double tops and double bottoms, creating a cluster of resting liquidity.",
    },
    {
      question: "Does every Fair Value Gap get filled and produce a bounce?",
      answer:
        "No. Some Fair Value Gaps never get retested during strong trends, while others are sliced straight through when opposing order flow overwhelms the zone.",
    },
  ],
  related: [],
};