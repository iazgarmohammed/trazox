import type { ModuleLevelSlug } from "@/lib/learning-levels";
import { slugify } from "@/lib/slugify";

export type LearningModule = {
  slug: string;
  title: string;
  level: ModuleLevelSlug;
  order: number;
};
const moduleTitles: Record<ModuleLevelSlug, readonly string[]> = {
  beginner: [
    "Introduction to Financial Markets",
    "Understanding the Stock Market",
    "NSE and BSE Explained",
    "How Stock Exchanges Work",
    "Understanding NIFTY 50 and SENSEX",
    "Stocks, Shares and Equity",
    "Market Participants",
    "Bull and Bear Markets",
    "Trading vs Investing",
    "Demat and Trading Accounts",
    "Understanding Brokers",
    "Trading Sessions and Market Timings",
    "Market Orders and Order Types",
    "Limit Orders and Market Orders",
    "Stop-Loss Orders",
    "Bid, Ask and Spread",
    "Volume and Liquidity",
    "Market Capitalisation",
    "Basic Corporate Actions",
    "Introduction to Risk",
  ],
  intermediate: [
    "Introduction to Technical Analysis",
    "Understanding Price Charts",
    "Candlestick Charts",
    "Japanese Candlestick Structure",
    "Bullish and Bearish Candles",
    "Important Candlestick Patterns",
    "Support and Resistance",
    "Trendlines",
    "Channels",
    "Market Structure",
    "Higher Highs and Lower Lows",
    "Breakouts and Breakdowns",
    "Price Action",
    "Volume Analysis",
    "Moving Averages",
    "Exponential Moving Average",
    "Relative Strength Index",
    "MACD",
    "Bollinger Bands",
    "Fibonacci Retracement",
    "Multiple Timeframe Analysis",
    "Chart Patterns",
    "Consolidation and Ranges",
    "Volatility",
  ],
  advanced: [
    "Introduction to Derivatives",
    "Futures Contracts",
    "Forward Contracts",
    "Options Contracts",
    "Call Options",
    "Put Options",
    "Strike Price",
    "Expiry Dates",
    "Option Premium",
    "Intrinsic Value",
    "Time Value",
    "ITM, ATM and OTM",
    "Option Chain",
    "Open Interest",
    "Volume in Options",
    "Put-Call Ratio",
    "Implied Volatility",
    "Historical Volatility",
    "Delta",
    "Gamma",
    "Theta",
    "Vega",
    "Rho",
    "Option Buying",
    "Option Writing",
    "Futures vs Options",
    "Expiry Behaviour",
    "Basic Options Strategies",
  ],
  expert: [
    "Introduction to Trading Strategies",
    "Risk-to-Reward Ratio",
    "Position Sizing",
    "Capital Allocation",
    "Stop-Loss Methodologies",
    "Risk Management Frameworks",
    "Trading Psychology",
    "Emotional Discipline",
    "Fear and Greed",
    "Overtrading",
    "Revenge Trading",
    "Trading Plans",
    "Strategy Development",
    "Backtesting Fundamentals",
    "Forward Testing",
    "Trading Journal",
    "Win Rate",
    "Profit Factor",
    "Expectancy",
    "Maximum Drawdown",
    "Performance Analysis",
    "Portfolio Risk",
    "Hedging Fundamentals",
    "Common Trading Mistakes",
  ],
};

function buildModules(level: ModuleLevelSlug): LearningModule[] {
  const seen = new Set<string>();
  return moduleTitles[level].map((title, index) => {
    const slug = slugify(title);
    if (seen.has(slug)) {
      throw new Error(`Duplicate module slug "${slug}" in level "${level}"`);
    }
    seen.add(slug);
    return { slug, title, level, order: index + 1 };
  });
}

export const modulesByLevel: Record<ModuleLevelSlug, LearningModule[]> = {
  beginner: buildModules("beginner"),
  intermediate: buildModules("intermediate"),
  advanced: buildModules("advanced"),
  expert: buildModules("expert"),
};