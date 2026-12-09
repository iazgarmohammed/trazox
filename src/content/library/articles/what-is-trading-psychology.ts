import type { Article } from "@/content/article-types";

export const whatIsTradingPsychologyArticle: Article = {
  slug: "what-is-trading-psychology",
  title: "What Is Trading Psychology?",
  description:
    "Learn what trading psychology is, how fear, greed, revenge trading, and overtrading affect decisions, see a worked example, and understand its limits.",
  category: "risk-and-psychology",
  tags: ["trading psychology", "emotional discipline", "revenge trading", "overtrading", "risk management"],
  featured: false,
  intro:
    "Trading psychology refers to the emotions, cognitive biases, and behavioural habits—such as fear, greed, impatience, and overconfidence—that influence how a trader plans, executes, and manages trades under uncertainty. Understanding these pressures helps traders stick to written risk rules, though emotional awareness alone does not create an edge or guarantee profit.",
  sections: [
    {
      heading: "What trading psychology covers in practice",
      blocks: [
        {
          type: "paragraph",
          text: "**Trading psychology** examines the gap between knowing a trading rule on paper and following it when real money is fluctuating tick by tick. Even when a participant understands chart setups, option Greeks, or position sizing, sudden unrealized gains and losses trigger strong emotional reactions that distort judgment.",
        },
        {
          type: "paragraph",
          text: "Common emotional pressures include **fear** (cutting valid trades prematurely or hesitating on planned entries), **greed** (oversizing positions or chasing extended moves), **revenge trading** (increasing risk right after a loss to win back money quickly), and **overtrading** (taking low-conviction trades out of boredom or urgency). For deeper study, read [Trading Psychology Explained](/learn/expert/trading-psychology/trading-psychology-explained) and [Emotional Discipline Explained](/learn/expert/emotional-discipline/emotional-discipline-explained).",
        },
        {
          type: "callout",
          tone: "info",
          title: "Market rules and leverage constraints vary",
          text: "Margin rules, peak margin norms, lot sizes, circuit limits, and statutory charges vary across segments, exchanges, and brokers and change over time. Verify current rules with NSE, BSE, SEBI, or your broker.",
        },
      ],
    },
    {
      heading: "Common behavioural traps and how they show up",
      blocks: [
        {
          type: "table",
          caption: "Common psychological traps and their typical impact on trade execution",
          headers: ["Behavioural trap", "What happens in the moment", "Typical consequence"],
          rows: [
            ["Revenge trading", "Doubling quantity immediately after a loss to recover fast", "Turns a single controlled loss into a deep account drawdown"],
            ["Moving or removing a stop-loss", "Widening an exit level hoping a losing trade bounces back", "Converts a small planned loss into a severe unbudgeted loss"],
            ["Overtrading", "Taking frequent, unplanned trades in choppy markets", "Accumulates brokerage, taxes, slippage, and mental fatigue"],
            ["Confirmation bias", "Ignoring signals that contradict an open position", "Delays exit decisions while losses continue growing"],
          ],
        },
        {
          type: "paragraph",
          text: "Written trading plans, pre-trade checklists, and post-trade journals help expose repeated behavioural errors over dozens of trades. See [Trading Plans Explained](/learn/expert/trading-plans/trading-plans-explained), [Trading Journal Explained](/learn/expert/trading-journal/trading-journal-explained), and [What Is Position Sizing?](/resources/articles/what-is-position-sizing).",
        },
      ],
    },
    {
      heading: "Worked example: how revenge trading compounds a normal loss",
      blocks: [
        {
          type: "example",
          title: "Comparing rule-following versus revenge sizing on a ₹1,00,000 account",
          scenario:
            "Suppose a trader has ₹1,00,000 in capital and a written rule risking at most ₹1,000 per trade (1% of capital) using a ₹10 stop-loss distance (1,000 ÷ 10 = 100 shares). Assume an illustrative round-trip charge of ₹60 per trade, ignoring actual tax slabs.",
          steps: [
            {
              label: "Trade 1: normal planned loss on 100 shares",
              detail:
                "The trader buys 100 shares at ₹250 and exits at the ₹240 stop-loss: gross P&L = (240 − 250) × 100 = −₹1,000, and net P&L after ₹60 charges = −1,000 − 60 = −₹1,060.",
            },
            {
              label: "Emotional reaction: revenge trade with 300 shares (3× planned size)",
              detail:
                "Frustrated by the −₹1,060 loss, the trader immediately enters 300 shares at ₹245 with the same ₹10 stop-loss at ₹235, risking 300 × 10 = ₹3,000 before charges.",
            },
            {
              label: "Trade 2 outcome when the second setup also stops out at ₹235",
              detail:
                "Gross P&L = (235 − 245) × 300 = −₹3,000, and net P&L after ₹60 charges = −3,000 − 60 = −₹3,060.",
            },
            {
              label: "Combined session damage compared with sticking to the rule",
              detail:
                "Combined net loss = −1,060 + (−3,060) = −₹4,120 (4.12% of the ₹1,00,000 account), whereas two rule-sized losses of −₹1,060 each would have been 2 × (−1,060) = −₹2,120—so revenge sizing added ₹2,000 of extra loss.",
            },
          ],
          interpretation:
            "One normal loss is part of trading, but abandoning position-sizing rules out of frustration doubled the session drawdown from ₹2,120 to ₹4,120 in a single impulsive decision.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about trading psychology",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Calm discipline alone turns a losing method into a winner.** If a strategy has negative expectancy after spreads and charges, following it calmly still loses money over time.",
            "**Experienced traders never feel fear or frustration.** Emotions do not disappear; structured rules, predefined stop-losses, and fixed position sizes limit how much damage emotions can do.",
            "**Taking a break after a loss means giving up.** Stepping away after hitting a daily loss limit prevents impulsive revenge trades from snowballing.",
            "**Leverage only affects math, not emotions.** Higher leverage magnifies rupee swings per tick, making calm decision-making much harder—and futures traders or uncovered option sellers can lose more than initial margin or collected premium.",
          ],
        },
      ],
    },
    {
      heading: "Limits of trading psychology",
      blocks: [
        {
          type: "paragraph",
          text: "Mindset work cannot substitute for sound risk management, realistic cost assumptions, and a tested trading process. Fatigue, financial pressure, oversized positions, and staring at every tick can overwhelm willpower unless hard position limits and pre-trade rules are enforced consistently.",
        },
        {
          type: "paragraph",
          text: "For related concepts, explore [Revenge Trading Explained](/learn/expert/revenge-trading/revenge-trading-explained), [Overtrading Explained](/learn/expert/overtrading/overtrading-explained), and [How Does a Stop-Loss Work?](/resources/articles/how-does-a-stop-loss-work).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational information only",
          text: "Psychological discipline helps manage behaviour, but it does not eliminate market risk or guarantee profitable trades. For advice suited to your personal finances, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Trading psychology covers the emotions and cognitive biases—such as fear, greed, revenge trading, and overtrading—that affect decisions under uncertainty.",
    "Impulsive reactions like doubling position size after a loss or widening a stop-loss can quickly turn manageable losses into large drawdowns.",
    "Mindset discipline must work alongside concrete position-sizing rules and realistic cost expectations rather than replacing them.",
    "Verify current market rules with NSE, BSE, SEBI, or your broker, and consult a SEBI-registered investment adviser for personal guidance.",
  ],
  faqs: [
    {
      question: "Can good trading psychology make any strategy profitable?",
      answer:
        "No. Discipline helps you execute a sound plan consistently and avoid unforced errors, but it cannot make a strategy with negative expectancy after costs profitable.",
    },
    {
      question: "What is revenge trading and why is it dangerous?",
      answer:
        "Revenge trading is entering a new trade immediately after a loss—often with larger size or looser rules—to win money back quickly, which frequently compounds losses during emotional decision-making.",
    },
    {
      question: "How can traders reduce emotional decisions during market hours?",
      answer:
        "Common practices include defining entry, stop-loss, target, and rupee position size before entering, capping daily losses, and reviewing trades in a journal after the session closes.",
    },
  ],
  related: [
    "what-is-position-sizing",
    "how-does-a-stop-loss-work",
    "what-is-risk-to-reward-ratio",
  ],
  lessons: [
    "expert/trading-psychology/trading-psychology-explained",
    "expert/emotional-discipline/emotional-discipline-explained",
    "expert/revenge-trading/revenge-trading-explained",
    "expert/overtrading/overtrading-explained",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};