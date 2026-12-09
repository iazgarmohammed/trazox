import type { Guide } from "@/content/guide-types";

export const tradingPsychologyGuide: Guide = {
  slug: "trading-psychology-guide",
  title: "Trading Psychology Guide",
  description:
    "An ordered path through trading psychology: emotional discipline, FOMO, revenge trading, overtrading, written plans, and journaling habits.",
  intro:
    "Knowing a trading rule on paper is very different from following it while real money fluctuates on a screen. This guide gives you an ordered path through the common behavioural habits that disrupt trade execution, along with structured practices you can test and record over time. Nothing in this guide makes clinical or medical claims, guarantees profit, or recommends buying or selling any instrument.",
  audience:
    "Adult Indian learners who understand basic market mechanics and want a structured path through behavioural discipline, trade planning, and journaling.",
  sections: [
    {
      heading: "How to use this guide",
      blocks: [
        {
          type: "paragraph",
          text: "This guide organizes TRAZOX lessons on trading psychology into a sequence so you understand why behavioural mistakes happen before setting up written rules and review routines. Read the sections and the reading path in order first, then revisit individual lessons whenever you notice a repeated habit in your practice.",
        },
        {
          type: "paragraph",
          text: "Treat every technique described here—such as written trading plans, pre-trade checklists, and post-trade journals—as practical routines to test and record in your own logs rather than proven formulas or clinical advice. When a term is unfamiliar, check the [glossary](/resources/glossary) or open the linked lesson.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Discipline does not remove market risk",
          text: "Calm execution helps prevent unforced errors, but it does not turn a losing method into a profitable one or eliminate losses. Prices can gap past stop levels, and in leveraged futures or uncovered options, losses can exceed initial margin or collected premium.",
        },
      ],
    },
    {
      heading: "Step 1: Separate decision quality from short-term outcomes",
      blocks: [
        {
          type: "paragraph",
          text: "The foundation of **trading psychology** is recognizing that in uncertain markets, a well-planned trade can still end in a loss and an impulsive trade can occasionally end in a gain. Judging yourself solely by the rupee outcome of one or two trades encourages abandoning sound rules right after a normal stop-out.",
        },
        {
          type: "paragraph",
          text: "Strong emotional pressure often comes from trading too large for your account or watching every tick without a pre-defined exit. Connecting emotional discipline to concrete position sizing—as covered in the [Risk Management Guide](/resources/guides/risk-management-guide)—reduces the rupee shock of a single loss.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Why can a disciplined, rule-following trade still lose money in normal market conditions?",
            "How does an oversized position make calm decision-making harder once price starts moving?",
            "What is the difference between evaluating process adherence and evaluating single-trade P&L?",
          ],
        },
      ],
    },
    {
      heading: "Step 2: Recognize common behavioural mistakes in plain terms",
      blocks: [
        {
          type: "paragraph",
          text: "Several recurring habits account for a large share of avoidable trading damage. **Fear of missing out (FOMO)** pushes a trader to chase an extended move without a planned stop-loss just because price is moving quickly. **Revenge trading** happens when frustration after a loss triggers an immediate, often larger trade aimed at winning back money right away.",
        },
        {
          type: "paragraph",
          text: "**Overtrading** occurs when impatience or boredom leads to frequent, low-conviction entries that rack up brokerage, taxes, and slippage. Other common habits include widening or removing a planned stop-loss hoping a losing position recovers, or cutting valid trades early out of fear of giving back small unrealized gains.",
        },
        {
          type: "table",
          caption: "Common behavioural mistakes, how they appear, and practical checks to test",
          headers: ["Behavioural mistake", "How it shows up on screen", "Routine to test and record"],
          rows: [
            ["FOMO chasing", "Entering late after a sharp move without a defined stop level", "Test a rule requiring entry price, stop level, and unit count written before placing an order"],
            ["Revenge trading", "Increasing quantity right after a loss to recover quickly", "Test a fixed cooling-off pause and a strict daily loss limit recorded in your log"],
            ["Overtrading", "Placing repeated unplanned trades during quiet or choppy sessions", "Test a maximum trade count per session and track net costs per trade"],
            ["Moving a stop-loss", "Shifting an exit further away as unrealized loss grows", "Record every stop modification in a journal to compare planned versus actual loss"],
          ],
        },
      ],
    },
    {
      heading: "Step 3: See the arithmetic cost of impulsive sizing",
      blocks: [
        {
          type: "paragraph",
          text: "Behavioural mistakes are easier to spot when you measure them in rupees rather than vague impressions. Doubling or tripling unit size out of frustration after a loss changes the math of your account immediately, turning a controlled drawdown into a steep hole.",
        },
        {
          type: "example",
          title: "Hypothetical comparison: steady rule sizing versus impulsive revenge sizing",
          scenario:
            "Suppose a trader starts with ₹1,00,000 and sets a written rule risking ₹1,000 per trade using a ₹10 stop-loss distance (1,000 ÷ 10 = 100 shares). Assume an illustrative round-trip cost of ₹60 per trade, ignoring actual tax slabs.",
          steps: [
            {
              label: "Trade 1: planned loss on 100 shares",
              detail:
                "Entry at ₹300, stop-loss exit at ₹290: gross P&L = (290 − 300) × 100 = −₹1,000, and net P&L after ₹60 cost = −1,000 − 60 = −₹1,060.",
            },
            {
              label: "Path A (rule-following): Trade 2 also uses 100 shares and stops out",
              detail:
                "Entry at ₹285, stop-loss exit at ₹275: gross P&L = (275 − 285) × 100 = −₹1,000, net P&L = −1,000 − 60 = −₹1,060. Combined two-trade net loss = −1,060 + (−1,060) = −₹2,120.",
            },
            {
              label: "Path B (revenge sizing): Trade 2 jumps to 300 shares and stops out",
              detail:
                "Entry at ₹285, stop-loss exit at ₹275 on 300 shares: gross P&L = (275 − 285) × 300 = −₹3,000, net P&L = −3,000 − 60 = −₹3,060. Combined two-trade net loss = −1,060 + (−3,060) = −₹4,120—an extra loss of 4,120 − 2,120 = ₹2,000.",
            },
          ],
          interpretation:
            "Both paths experienced the exact same two losing price moves, yet impulsive revenge sizing added ₹2,000 in extra loss and nearly doubled the session drawdown.",
        },
      ],
    },
    {
      heading: "Step 4: Build written trading plans and pre-trade checklists",
      blocks: [
        {
          type: "paragraph",
          text: "When markets are open and prices are moving fast, making decisions from scratch invites hesitation or impulse. A **written trading plan** defines in advance what conditions you look for, how you calculate unit size, where your stop-loss sits, and when you stop trading for the day.",
        },
        {
          type: "paragraph",
          text: "A short **pre-trade checklist**—reviewed before clicking buy or sell—acts as a speed bump between an emotional impulse and order execution. Treat these documents as working tools that you test, refine, and record against your actual trade history rather than rigid guarantees.",
        },
        {
          type: "list",
          style: "number",
          items: [
            "Write down your planned entry price, stop-loss level, and maximum rupee risk before entering any position.",
            "Verify your unit count against your risk budget rather than picking an arbitrary round quantity.",
            "Set a clear daily loss boundary and test stepping away from the screen once that boundary is reached.",
            "Record whether each trade followed your written checklist regardless of whether it won or lost.",
          ],
        },
      ],
    },
    {
      heading: "Step 5: Keep a structured trading journal and review patterns",
      blocks: [
        {
          type: "paragraph",
          text: "Memory is selective: traders tend to remember dramatic wins and rationalize impulsive losses. A **trading journal** records objective facts—date, instrument, planned entry, planned stop, actual fill prices, quantity, gross P&L, charges, and whether rules were followed—alongside brief notes on your focus and decision state.",
        },
        {
          type: "paragraph",
          text: "Reviewing twenty or thirty logged entries often reveals patterns that are invisible day to day, such as losses clustering after a first losing trade, late entries during fast moves, or excessive round-trip costs from frequent small trades. Exchange rules, margin norms, and transaction charges vary across segments and change over time, so verify current costs with NSE, BSE, SEBI, or your broker when logging net results.",
        },
      ],
    },
    {
      heading: "Step 6: Connect behavioural habits to broader market foundations",
      blocks: [
        {
          type: "paragraph",
          text: "Behavioural habits sit on top of market knowledge and risk sizing, not in place of them. Revisiting the [Stock Market Beginner Guide](/resources/guides/stock-market-beginner-guide) and the [Risk Management Guide](/resources/guides/risk-management-guide) ensures your foundations and position limits remain solid as you learn.",
        },
        {
          type: "paragraph",
          text: "Keep any early practice small, treat every logged session as an experiment to observe your own decision habits, and never mistake a short run of gains or losses for proof of skill. For advice tailored to your personal finances, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Trading psychology focuses on how fear, greed, impatience, and frustration affect trade execution under uncertainty.",
    "Separating rule adherence from single-trade rupee outcomes helps prevent impulsive reactions after normal losses.",
    "FOMO chasing, revenge sizing, overtrading, and moving stop-losses can rapidly multiply losses and transaction costs.",
    "Written trading plans, pre-trade checklists, and trading journals are practical tools to test and record—not guarantees of profit.",
    "Emotional discipline must be paired with sound position sizing and realistic cost awareness, as calm execution cannot fix a negative-expectancy method.",
    "Nothing in this guide makes medical or clinical claims or offers investment advice; consult a SEBI-registered investment adviser for personal guidance.",
  ],
  readingPath: [
    {
      lesson: "expert/trading-psychology/trading-psychology-explained",
      why: "Start with how emotions and cognitive biases influence decisions when capital is at risk.",
    },
    {
      lesson: "expert/emotional-discipline/emotional-discipline-explained",
      why: "Learn how structured routines help maintain consistent rule execution during winning and losing streaks.",
    },
    {
      lesson: "expert/revenge-trading/revenge-trading-explained",
      why: "See why trying to win back a loss immediately often triggers oversized positions and deeper drawdowns.",
    },
    {
      lesson: "expert/overtrading/overtrading-explained",
      why: "Understand how excessive trade frequency erodes capital through costs, fatigue, and low-quality setups.",
    },
    {
      lesson: "expert/trading-plans/trading-plans-explained",
      why: "Learn how to put entry, exit, sizing, and daily risk rules into a clear written plan before market hours.",
    },
    {
      lesson: "expert/trading-journal/trading-journal-explained",
      why: "See how recording planned versus actual execution helps uncover recurring behavioural patterns over time.",
    },
    {
      lesson: "expert/position-sizing/position-sizing-explained",
      why: "Connect emotional steadiness to fixed rupee risk sizing so individual losses stay manageable.",
    },
  ],
  faqs: [
    {
      question: "Can good trading psychology turn a losing strategy into a profitable one?",
      answer:
        "No. Emotional discipline helps you follow your written rules and avoid unforced errors like revenge sizing, but it cannot make a method with negative expectancy after costs profitable.",
    },
    {
      question: "Why should I record rule adherence separately from profit and loss in a journal?",
      answer:
        "Because short-term market outcomes involve randomness; tracking whether you followed your plan reveals behavioural habits like moving stops or overtrading even when a lucky trade finishes green.",
    },
    {
      question: "Does this guide offer psychological counselling or investment advice?",
      answer:
        "No. It makes no clinical or medical claims and gives no investment recommendations; consult a SEBI-registered investment adviser for personal financial advice.",
    },
  ],
  related: ["risk-management-guide", "stock-market-beginner-guide"],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};