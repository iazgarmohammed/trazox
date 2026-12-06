import type { Lesson } from "@/content/types";
import { basicCorporateActions } from "./basic-corporate-actions";
import { bidAskAndSpread } from "./bid-ask-and-spread";
import { whatAreBullAndBearMarkets } from "./bull-and-bear-markets";
import { dematAndTradingAccountsExplained } from "./demat-and-trading-accounts-explained";
import { howAStockExchangeWorks } from "./how-stock-exchanges-work";
import { howStopLossOrdersWork } from "./how-stop-loss-orders-work";
import { limitOrdersVsMarketOrders } from "./limit-orders-vs-market-orders";
import { howNifty50AndSensexWork } from "./nifty-50-and-sensex";
import { nseAndBseCompared } from "./nse-and-bse-explained";
import { stocksSharesAndEquity } from "./stocks-shares-and-equity";
import { tradingSessionsAndMarketTimings } from "./trading-sessions-and-market-timings";
import { tradingVsInvesting } from "./trading-vs-investing";
import { understandingBrokers } from "./understanding-brokers";
import { whatAreTheMainOrderTypes } from "./what-are-the-main-order-types";
import { whatAreVolumeAndLiquidity } from "./what-are-volume-and-liquidity";
import { whatIsAFinancialMarket } from "./what-is-a-financial-market";
import { whatIsInvestmentRisk } from "./what-is-investment-risk";
import { whatIsMarketCapitalisation } from "./what-is-market-capitalisation";
import { whatIsTheStockMarket } from "./what-is-the-stock-market";
import { whoAreTheMarketParticipants } from "./who-are-the-market-participants";

export const beginnerLessons: Lesson[] = [
  whatIsAFinancialMarket,
  whatIsTheStockMarket,
  nseAndBseCompared,
  howAStockExchangeWorks,
  howNifty50AndSensexWork,
  whoAreTheMarketParticipants,
  whatAreBullAndBearMarkets,
  tradingVsInvesting,
  dematAndTradingAccountsExplained,
  whatAreTheMainOrderTypes,
  limitOrdersVsMarketOrders,
  howStopLossOrdersWork,
  bidAskAndSpread,
  whatAreVolumeAndLiquidity,
  whatIsMarketCapitalisation,
  whatIsInvestmentRisk,
  stocksSharesAndEquity,
  understandingBrokers,
  tradingSessionsAndMarketTimings,
  basicCorporateActions,
];