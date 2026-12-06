import { lessons } from "@/content/lessons";

export const levelSlugs = [
  "beginner",
  "intermediate",
  "advanced",
  "expert",
  "specialisations",
] as const;

export type LevelSlug = (typeof levelSlugs)[number];

/** Levels that are organised into modules (everything except specialisations). */
export type ModuleLevelSlug = Exclude<LevelSlug, "specialisations">;

export type LearningLevel = {
  slug: LevelSlug;
  label: string;
  title: string;
  description: string;
  href: string;
  audience: string;
  prerequisite: string;
  covers: string[];
};

export const learningLevels: LearningLevel[] = [
  {
    slug: "beginner",
    label: "Beginner",
    title: "Market Foundations",
    description:
      "Start with the fundamentals of financial markets, stock exchanges, equity, trading and investing.",
    href: "/learn/beginner",
    audience: "Anyone new to financial markets. No prior knowledge is assumed.",
    prerequisite: "None.",
    covers: [
      "How exchanges, brokers and market participants fit together",
      "How the main order types work and when each is used",
      "Core terms such as bid, ask, spread, volume, liquidity and market capitalisation",
      "The basic types of risk in trading and investing",
    ],
  },
  {
    slug: "intermediate",
    label: "Intermediate",
    title: "Technical Analysis",
    description:
      "Understand price movements, charts, candlestick patterns, indicators and market structure.",
    href: "/learn/intermediate",
    audience:
      "Learners who understand market basics and want to read price charts.",
    prerequisite:
      "Beginner level, or equivalent familiarity with orders, exchanges and basic market terms.",
    covers: [
      "Reading candlestick charts and recognising common patterns",
      "Identifying support, resistance, trends and market structure",
      "How indicators such as moving averages, RSI and MACD are calculated, and what they cannot tell you",
      "The limitations of technical analysis",
    ],
  },
  {
    slug: "advanced",
    label: "Advanced",
    title: "Futures and Options",
    description:
      "Explore derivatives, options contracts, Greeks, implied volatility and options analysis.",
    href: "/learn/advanced",
    audience:
      "Learners ready to study derivatives, particularly futures and options.",
    prerequisite: "Beginner level and a working understanding of charts and risk.",
    covers: [
      "How futures and options contracts work and how they differ",
      "Reading an option chain, including open interest and put-call ratio",
      "Premium, intrinsic value, time value and moneyness",
      "The Greeks and implied volatility, and how they affect option prices",
      "The different risk profiles of option buying and option writing",
    ],
  },
  {
    slug: "expert",
    label: "Expert",
    title: "Strategy and Risk Management",
    description:
      "Study trading strategies, capital allocation, position sizing, backtesting and trading psychology.",
    href: "/learn/expert",
    audience:
      "Learners who want a disciplined, measurable approach to trading decisions.",
    prerequisite:
      "Intermediate level recommended. Advanced level is helpful if you plan to trade derivatives.",
    covers: [
      "Sizing positions and setting risk limits using explicit formulas",
      "Writing a trading plan and keeping a trading journal",
      "Testing a strategy with backtesting and forward testing, and the limits of each",
      "Measuring performance with win rate, profit factor, expectancy and drawdown",
      "Recognising behavioural mistakes such as overtrading and revenge trading",
    ],
  },
  {
    slug: "specialisations",
    label: "Specialisations",
    title: "Advanced Trading Disciplines",
    description:
      "Explore dedicated learning paths in intraday, swing, options, futures and algorithmic trading.",
    href: "/learn/specialisations",
    audience: "Learners who want to go deeper into a specific style of trading.",
    prerequisite:
      "Beginner, Intermediate and Expert levels recommended. The options and futures paths also require the Advanced level.",
    covers: [
      "How a specific trading approach works in practice",
      "The costs, risks and failure modes particular to that approach",
      "How to evaluate an approach before committing real capital",
    ],
  },
];

export function isLevelSlug(value: string): value is LevelSlug {
  return (levelSlugs as readonly string[]).includes(value);
}

export function isModuleLevel(slug: LevelSlug): slug is ModuleLevelSlug {
  return slug !== "specialisations";
}

export function getLevel(slug: LevelSlug): LearningLevel {
  const level = learningLevels.find((entry) => entry.slug === slug);
  if (!level) throw new Error(`Unknown learning level: ${slug}`);
  return level;
}

export function getPublishedLessonCount(level: LevelSlug): number {
  return lessons.filter((lesson) => lesson.level === level && lesson.published)
    .length;
}