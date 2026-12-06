import type { Lesson } from "@/content/types";

export const swingTradingIntroduction: Lesson = {
  slug: "swing-trading-introduction",
  title: "Swing Trading Introduction",
  description:
    "Learn how swing trading captures multi-day price swings across sessions, calculate overnight gap and net P&L per unit and lot, and see leverage risks.",
  intro:
    "Swing trading aims to capture multi-day to multi-week price moves—or 'swings'—between support, resistance, trend pullbacks, and breakouts without monitoring every intraday tick. Holding positions across multiple sessions captures larger price moves than intraday scalping while exposing capital to overnight gaps and multi-day reversals rather than guaranteeing profit. This lesson covers swing trading mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "specialisations",
  module: "swing-trading",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Define swing trading and contrast its multi-day holding horizon with intraday trading and long-term buy-and-hold investing.",
    "Identify common swing setups—trend pullbacks, range-boundary bounces, and consolidation breakouts—and their invalidation criteria.",
    "Calculate multi-day swing net P&L after holding costs, overnight gap impact, and P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
  ],
  sections: [
    {
      heading: "How swing trading works across multi-day horizons",
      blocks: [
        {
          type: "paragraph",
          text: "**Swing trading** targets individual directional legs within a broader trend or trading range, typically holding positions from two days to several weeks:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Timeframes and decision rhythm:** Swing traders primarily analyze daily and 4-hour charts after market close, placing orders for the next session rather than reacting to 1-minute noise.",
            "**Core setup archetypes:** Buying pullbacks to rising moving averages or prior breakout zones in an uptrend, trading rebounds off established range support, or entering clean breakouts from multi-day consolidations.",
            "**Wider stops and smaller position sizes:** Because multi-day swings fluctuate more in rupees per unit than 15-minute moves, swing traders use wider invalidation stops and scale unit or lot size down accordingly.",
            "**Overnight and weekend carry:** Holding across sessions allows multi-day trends to develop, while exposing open trades to overnight earnings announcements, global cues, and opening gaps.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Delivery margins, MTF interest, and contract rules vary",
          text: "Cash equity delivery charges, Margin Trading Facility (MTF) interest rates, futures SPAN and exposure margins, physical-delivery tender margins near F&O expiry, lot sizes, and statutory levies vary across brokers and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Swing traders execute either in cash equities (paying 100% of share value) or in derivatives—such as futures or options—where a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Carrying leveraged positions overnight introduces gap risk that stop-loss orders cannot always contain.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront (though multi-day time decay erodes option value if price stalls). By contrast, futures traders (both long and short) and uncovered option sellers hold leveraged obligations where sharp overnight gaps or multi-day adverse trends can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Waiting for multi-day pullbacks or breakouts does not guarantee trend continuation or protect against overnight gaps past stop levels. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Swing P&L, overnight gap impact, and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Net swing P&L equals gross price-difference P&L minus round-trip transaction charges and any overnight financing or roll costs. Ignoring brokerage, taxes, and financing charges on a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Swing net P&L after charges and long futures P&L per unit",
          expression: "Net P&L = (P_exit − P_entry) × Qty − Charges;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "P_entry, P_exit", meaning: "Swing entry and exit prices per unit across multi-day sessions, in rupees" },
            { symbol: "Qty", meaning: "Total shares or derivative units traded (lots × lot size)" },
            { symbol: "Charges", meaning: "Combined brokerage, statutory levies, and any overnight carry charges, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Multi-day pullback swing versus overnight gap loss on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd is in an uptrend and pulls back to ₹310. A swing trader enters 1 hypothetical lot of 100 units of long futures at ₹310 with a planned multi-day stop at ₹298 (₹1,200 planned risk) and an assumed illustrative round-trip charge of ₹120. Ignore actual tax slabs, MTF interest, and margin rules.",
          steps: [
            {
              label: "Losing overnight gap-down scenario if adverse news opens the stock at ₹292 on Day 3",
              detail:
                "Suppose the stock closes at ₹304 on Day 2, and overnight sector news causes Day 3 to gap open below the ₹298 stop at ₹292, where the trader exits. Long futures gross P&L = (₹292 − ₹310) × 100 = −₹1,800 per lot (₹18 loss per unit), or −₹1,920 net after ₹120 charges—exceeding the ₹1,200 planned stop due to the overnight gap.",
            },
            {
              label: "Favourable 6-day swing scenario if price instead rebounds from ₹310 to ₹338",
              detail:
                "If the uptrend instead resumes over six sessions and reaches ₹338, long futures gross P&L = (₹338 − ₹310) × 100 = +₹2,800 per lot, or +₹2,680 net after ₹120 charges.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹315 call for ₹8 and price closes at ₹292 at expiry",
              detail:
                "Payoff = max(0, ₹292 − ₹315) = ₹0; gross loss = −₹8 × 100 = −₹800 per lot (100% of premium paid), or −₹920 net after ₹120 charges.",
            },
          ],
          interpretation:
            "In this hypothetical example, a successful 6-day swing from ₹310 to ₹338 generated +₹2,800 gross (+₹2,680 net), whereas an overnight gap to ₹292 bypassed the ₹298 stop to lose −₹1,800 gross (−₹1,920 net) on long futures and −₹800 gross (100% of premium) on a ₹315 call.",
        },
        {
          type: "table",
          caption: "Comparing swing trading across cash equity, futures, and long options",
          headers: ["Vehicle", "Multi-day carry considerations", "Downside profile on overnight gaps"],
          rows: [
            ["Cash equity (own funds)", "No expiry date or time decay; full purchase capital required", "Loss capped at 100% of capital invested if price falls to zero"],
            ["Stock / Index futures", "Daily MTM cash settlement and expiry roll/physical delivery rules", "Can lose more than initial margin if price gaps sharply past stop"],
            ["Long options", "Daily time decay (theta) erodes value if price moves slowly", "Maximum loss strictly capped at 100% of upfront premium paid"],
          ],
        },
      ],
    },
    {
      heading: "Limits of swing trading and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Swing trading fits schedules that cannot watch live ticks all day, yet multi-day holding brings specific traps:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Holding leveraged futures through scheduled earnings or major policy events:** Scheduled announcements frequently trigger large overnight gaps that jump straight over stop-loss orders.",
            "**Using tight intraday stops on multi-day trades:** Placing a ₹2 stop on a stock whose normal daily swing is ₹12 leads to repeated stop-outs before the broader swing unfolds.",
            "**Ignoring expiry week physical-delivery rules on stock derivatives:** Holding single-stock futures or in-the-money stock options into expiry week triggers sharp margin escalations and delivery obligations.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Swing trading",
      definition:
        "A trading style that holds positions across several days to several weeks to capture individual directional price swings between support, resistance, or trend waves.",
    },
    {
      term: "Pullback",
      definition:
        "A temporary counter-trend price retracement within an ongoing uptrend or downtrend before the primary trend resumes.",
    },
    {
      term: "Overnight gap risk",
      definition:
        "The risk that news or order imbalances between market close and the next morning's open cause price to jump past a planned exit level.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Using intraday-sized lot quantities on multi-day swing setups without widening the stop and reducing position size for overnight gap exposure.",
    "Holding unhedged leveraged futures positions blindly across scheduled company earnings or major macro announcements.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Swing trading holds positions across multiple sessions to capture multi-day trend waves or range swings without watching every intraday tick.",
    "Multi-day swings capture larger moves than intraday trades, yet expose open positions to overnight gap risk and offer no guarantee of profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, expiry calendars, and delivery requirements with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How does swing trading differ from intraday trading in holding period and risk exposure?",
      options: [
        "Swing trading holds positions across multiple days or weeks to capture larger price swings, which introduces overnight gap exposure",
        "Swing trading closes every position within 5 minutes of entry",
        "Swing trading is completely immune to overnight news gaps",
        "Swing trading prohibits using stop-loss levels",
      ],
      correctIndex: 0,
      explanation:
        "Swing trading spans multiple sessions, capturing wider multi-day moves while accepting overnight carry risk.",
    },
    {
      question:
        "A swing trader buys 100 cash shares at ₹350 and sells them six sessions later at ₹382, paying ₹140 in total round-trip charges. What is the net P&L?",
      options: ["+₹3,060", "+₹3,200", "+₹3,340", "−₹3,060"],
      correctIndex: 0,
      explanation:
        "Gross P&L = (₹382 − ₹350) × 100 = +₹3,200. Subtracting ₹140 charges gives +₹3,060.",
    },
    {
      question:
        "A swing trader holds 1 hypothetical lot of 100 units of long futures entered at ₹340, and an overnight gap opens the market at ₹326 where the trade exits. What is the gross P&L per lot before charges?",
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
        "A swing trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the gross loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why do swing traders typically use smaller position sizes than intraday traders for the same rupee risk budget?",
      options: [
        "Because multi-day swings require wider invalidation stops to accommodate normal daily fluctuations and overnight volatility",
        "Because exchanges forbid swing traders from buying more than 1 lot",
        "Because wider stops increase the rupee profit on every winning trade automatically",
        "Because transaction taxes are ten times higher on multi-day holds",
      ],
      correctIndex: 0,
      explanation:
        "Since Units = Rupee Risk Budget ÷ Stop Distance, a wider multi-day stop distance requires fewer units to keep total rupee risk constant.",
    },
  ],
  faqs: [
    {
      question: "How can a swing trader manage overnight gap risk on open positions?",
      answer:
        "Common approaches include sizing positions conservatively using daily volatility (ATR), avoiding carrying unhedged leveraged futures into scheduled earnings events, or using defined-risk option structures where maximum loss is capped at the upfront premium paid.",
    },
    {
      question: "Does swing trading require watching market prices every minute during the day?",
      answer:
        "No. Most swing traders review daily and 4-hour charts after the market closes, place limit and stop-loss orders before the next session opens, and check positions periodically rather than watching every tick.",
    },
  ],
  related: [],
};