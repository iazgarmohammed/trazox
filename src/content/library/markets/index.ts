import type { Market } from "@/content/market-types";
import { bankNiftyMarket } from "./bank-nifty";
import { bseMarket } from "./bse";
import { commodityMarket } from "./commodity-market";
import { currencyMarket } from "./currency-market";
import { equityMarket } from "./equity-market";
import { futuresMarket } from "./futures-market";
import { indianEquityMarket } from "./indian-equity-market";
import { nifty50Market } from "./nifty-50";
import { nseMarket } from "./nse";
import { optionsMarket } from "./options-market";
import { sensexMarket } from "./sensex";

// After a market file is written and passes the dev server, import it here
// and add it to the array.
export const marketEntries: Market[] = [
  equityMarket,
  bankNiftyMarket,
  bseMarket,
  commodityMarket,
  currencyMarket,
  futuresMarket,
  indianEquityMarket,
  nifty50Market,
  nseMarket,
  optionsMarket,
  sensexMarket,
];