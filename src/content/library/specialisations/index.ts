import type { Lesson } from "@/content/types";
import { advancedMarketStructureIntroduction } from "./advanced-market-structure";
import { algorithmicTradingFundamentalsIntroduction } from "./algorithmic-trading-fundamentals";
import { futuresTradingIntroduction } from "./futures-trading";
import { institutionalMarketConceptsIntroduction } from "./institutional-market-concepts";
import { intradayTradingIntroduction } from "./intraday-trading";
import { optionsTradingIntroduction } from "./options-trading";
import { priceActionTradingIntroduction } from "./price-action-trading";
import { swingTradingIntroduction } from "./swing-trading";

// After a lesson file is written and passes the dev server, import it here and
// add it to the array. Example:
//   import { exampleLessonExplained } from "./example-module";
//   export const specialisationsLessons: Lesson[] = [exampleLessonExplained];
export const specialisationsLessons: Lesson[] = [
  advancedMarketStructureIntroduction,
  algorithmicTradingFundamentalsIntroduction,
  futuresTradingIntroduction,
  institutionalMarketConceptsIntroduction,
  intradayTradingIntroduction,
  optionsTradingIntroduction,
  priceActionTradingIntroduction,
  swingTradingIntroduction,
];