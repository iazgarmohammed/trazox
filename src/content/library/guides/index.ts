import type { Guide } from "@/content/guide-types";
import { optionsTradingFundamentalsGuide } from "./options-trading-fundamentals";
import { riskManagementGuide } from "./risk-management-guide";
import { stockMarketBeginnerGuide } from "./stock-market-beginner-guide";
import { technicalAnalysisGuide } from "./technical-analysis-guide";
import { tradingPsychologyGuide } from "./trading-psychology-guide";

// After a guide file is written and passes the dev server, import it here
// and add it to the array.
export const guideEntries: Guide[] = [
  stockMarketBeginnerGuide,
  optionsTradingFundamentalsGuide,
  riskManagementGuide,
  technicalAnalysisGuide,
  tradingPsychologyGuide,
];