import type { Lesson } from "@/content/types";

export const understandingBrokers: Lesson = {
  slug: "understanding-brokers",
  title: "Understanding Brokers",
  description:
    "Learn what a stock broker is in India, how full-service and discount brokers differ, how brokerage charges affect net P&L, and key SEBI safety rules.",
  intro:
    "A stock broker is a SEBI-registered intermediary and stock exchange member through whom investors and traders buy and sell securities on exchanges like NSE and BSE. Using a registered broker gives market access, order routing, contract notes, and settlement support rather than guaranteeing investment returns or zero platform risk. This lesson covers how brokers work, broker types, worked brokerage and P&L calculations, and investor safety rules.",
  level: "beginner",
  module: "understanding-brokers",
  order: 18,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain why retail investors place orders through a SEBI-registered stock broker rather than directly on an exchange.",
    "Compare full-service brokers and discount brokers across fee models, research support, and service style.",
    "Calculate gross P&L, round-trip brokerage cost, and net P&L per share and across a trade on hypothetical data.",
    "Identify key investor safeguards such as verifying SEBI registration, checking contract notes, and understanding account risk.",
  ],
  sections: [
    {
      heading: "What a stock broker does in the Indian market",
      blocks: [
        {
          type: "paragraph",
          text: "Individual investors cannot walk onto a stock exchange and match orders directly; instead, orders are routed through a **stock broker** registered with the Securities and Exchange Board of India (SEBI) and admitted as a trading member of exchanges such as NSE or BSE:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Order routing and execution:** Transmitting your buy and sell orders to the exchange order book via web, mobile, or call-and-trade channels.",
            "**KYC, trading account, and depository link:** Completing Know Your Customer (KYC) verification, maintaining your trading ledger, and connecting to NSDL or CDSL depository services for share settlement.",
            "**Contract notes and statements:** Issuing official digital contract notes after trades execute along with margin, holding, and tax statements.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live brokerage tariffs or investment advice.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Brokerage plans, statutory levies, and rules vary",
          text: "Brokerage slabs, account maintenance charges (AMC), Securities Transaction Tax (STT), exchange transaction charges, stamp duty, GST, and SEBI or exchange regulations vary across brokers and segments and change over time. Check SEBI, NSE, BSE, or your broker's official tariff sheet for current terms.",
        },
      ],
    },
    {
      heading: "Full-service brokers versus discount brokers",
      blocks: [
        {
          type: "paragraph",
          text: "Indian stock brokers generally operate under two main service models—**full-service brokers** and **discount brokers**—with some hybrid offerings in between:",
        },
        {
          type: "table",
          caption: "Comparing full-service and discount brokers",
          headers: ["Feature", "Full-service broker", "Discount broker"],
          rows: [
            ["Fee structure", "Often percentage-based brokerage on trade value (varying by plan)", "Typically flat per-order fees or zero brokerage on select segments"],
            ["Research and advisory", "Provides stock research reports, model portfolios, and relationship manager support", "Primarily self-directed execution platforms with charting and basic tools"],
            ["Typical user fit", "Investors wanting guided research or branch/assisted support", "Self-directed investors and traders prioritizing low execution fees"],
          ],
        },
        {
          type: "paragraph",
          text: "Regardless of whether you use a full-service or discount broker, choosing a broker does not shield you from market losses: if share prices fall, your holding loses value. In cash equity, a buyer using own funds risks up to 100% of the invested amount, whereas trading leveraged products—such as Margin Trading Facility (MTF), futures, or uncovered options—can cause losses larger than initial margin or collected premium.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no broker or investment recommendation",
          text: "Using a low-cost platform or broker research reports does not guarantee profitable trades or prevent technical outages or market losses. Nothing in this lesson is a recommendation of any broker, security, or derivative.",
        },
      ],
    },
    {
      heading: "Brokerage cost and net P&L worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Gross P&L on a share trade equals (exit price minus entry price) multiplied by shares traded, while net P&L subtracts total buy-side and sell-side brokerage and statutory charges. Even a small upward price move can end in a net loss if transaction costs exceed the gross price gain.",
        },
        {
          type: "formula",
          name: "Gross P&L, total round-trip charges, and net P&L",
          expression: "Gross P&L = (P_exit − P_entry) × Shares;  Net P&L = Gross P&L − Total Charges",
          variables: [
            { symbol: "P_entry, P_exit", meaning: "Purchase price and sale price per share, in rupees" },
            { symbol: "Shares", meaning: "Number of shares bought and sold" },
            { symbol: "Total Charges", meaning: "Combined buy and sell brokerage plus statutory levies, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Comparing gross P&L and net P&L across two outcomes on hypothetical Cauvery Foods Ltd",
          scenario:
            "Suppose an investor buys 100 shares of hypothetical Cauvery Foods Ltd at ₹300 per share (₹30,000 purchase value) through a broker where assumed illustrative all-in round-trip charges (buy plus sell brokerage and statutory levies combined) equal ₹120.",
          steps: [
            {
              label: "Small-gain scenario where share price rises ₹1 to ₹301, yet net P&L is a loss",
              detail:
                "Gross P&L = (₹301 − ₹300) × 100 = +₹100. After subtracting ₹120 in round-trip charges, Net P&L = +₹100 − ₹120 = −₹20 (a net loss despite selling above purchase price).",
            },
            {
              label: "Losing price scenario where share price drops to ₹286",
              detail:
                "Suppose the share price drops to ₹286. Gross P&L = (₹286 − ₹300) × 100 = −₹1,400 (−₹14 per share). Subtracting ₹120 in charges gives Net P&L = −₹1,400 − ₹120 = −₹1,520.",
            },
            {
              label: "Favourable price scenario comparison if share price rises to ₹322",
              detail:
                "If the share price instead rises from ₹300 to ₹322, Gross P&L = (₹322 − ₹300) × 100 = +₹2,200, and Net P&L = +₹2,200 − ₹120 = +₹2,080.",
            },
          ],
          interpretation:
            "In this hypothetical example, a ₹1 per-share gain (+₹100 gross) still finished at −₹20 net once ₹120 in round-trip charges were deducted, while a drop to ₹286 produced a −₹1,520 net loss and a rise to ₹322 produced a +₹2,080 net gain.",
        },
      ],
    },
    {
      heading: "Essential safety checks when dealing with a broker",
      blocks: [
        {
          type: "paragraph",
          text: "Before funding an account or placing orders, basic verification habits protect against unauthorized intermediaries and billing surprises:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Verify SEBI registration:** Check the broker's name and SEBI registration number directly on the official SEBI, NSE, or BSE websites before transferring money.",
            "**Review the tariff sheet:** Read the broker's mandatory tariff sheet for delivery, intraday, F&O, AMC, call-and-trade, and DP charges—not just headline advertisements.",
            "**Check contract notes and holdings:** Match every executed order against your daily contract note and verify demat balances directly with NSDL or CDSL.",
            "**Never transfer funds to personal accounts or promises of assured returns:** Payments should go only to the registered broker's designated client bank account, and grievances can be escalated via SEBI SCORES or exchange SMART ODR.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Stock broker",
      definition:
        "A SEBI-registered intermediary and stock exchange member authorized to execute buy and sell orders on behalf of clients.",
    },
    {
      term: "Full-service broker",
      definition:
        "A traditional brokerage firm offering trade execution alongside research reports, advisory services, and relationship manager support.",
    },
    {
      term: "Discount broker",
      definition:
        "An online-focused broker providing low-cost, self-directed trade execution platforms without personalized investment advisory.",
    },
    {
      term: "Contract note",
      definition:
        "An official legal confirmation issued by a broker detailing every trade executed on a given day, including price, quantity, brokerage, and statutory taxes.",
    },
  ],
  commonMistakes: [
    "Opening an account with an unregistered app or entity without verifying SEBI registration on official exchange or regulator directories.",
    "Looking only at 'zero brokerage' headlines while ignoring statutory levies, depository participant (DP) sell charges, and account maintenance fees.",
    "Assuming that a broker's research recommendation guarantees a share price will rise.",
    "Failing to read daily contract notes and monthly demat statements to verify executed trades and balances.",
  ],
  keyTakeaways: [
    "A stock broker is a SEBI-registered exchange member that routes client orders, handles settlement workflows, and issues contract notes.",
    "Full-service brokers bundle research and assisted support at higher fees, whereas discount brokers focus on low-cost self-directed platforms.",
    "Brokerage and statutory levies reduce net returns and can turn tiny gross gains into net losses, while market risk always remains with the investor.",
    "Verify current registration status, tariff sheets, and investor charter rules with SEBI, NSE, BSE, or your broker.",
  ],
  quiz: [
    {
      question:
        "Why do retail investors in India buy and sell shares through a stock broker?",
      options: [
        "Because only SEBI-registered exchange member brokers can route orders directly onto stock exchanges like NSE and BSE",
        "Because brokers guarantee that share prices will never fall below purchase price",
        "Because stock exchanges do not allow electronic trading",
        "Because brokers pay government taxes out of their own profits",
      ],
      correctIndex: 0,
      explanation:
        "Stock brokers act as regulated intermediaries connecting investors to exchange order books and clearing/settlement systems.",
    },
    {
      question:
        "What is the main difference between a full-service broker and a discount broker?",
      options: [
        "Full-service brokers offer research, advisory, and assisted support typically at higher fees, whereas discount brokers focus on low-cost self-directed execution",
        "Discount brokers are not regulated by SEBI",
        "Full-service brokers guarantee fixed returns on equity shares",
        "Discount brokers only allow buying government bonds",
      ],
      correctIndex: 0,
      explanation:
        "Both are SEBI-registered brokers, differing primarily in advisory/support scope and fee structure.",
    },
    {
      question:
        "An investor buys 100 shares at ₹250 and sells them at ₹251 (+₹100 gross), paying ₹130 in combined round-trip charges. What is the net P&L?",
      options: ["−₹30", "+₹100", "+₹230", "−₹130"],
      correctIndex: 0,
      explanation:
        "Net P&L = +₹100 − ₹130 = −₹30.",
    },
    {
      question:
        "An investor buys 100 shares at ₹320 and sells them at ₹306, paying ₹120 in total round-trip charges. What is the net P&L?",
      options: ["−₹1,520", "−₹1,400", "+₹1,280", "−₹1,280"],
      correctIndex: 0,
      explanation:
        "Gross P&L = (₹306 − ₹320) × 100 = −₹1,400. Subtracting ₹120 charges gives −₹1,520.",
    },
    {
      question:
        "Which step should an investor take before transferring funds to a new broker?",
      options: [
        "Verify the broker's SEBI registration on official SEBI or exchange websites and review its tariff sheet",
        "Transfer funds to an individual agent's personal bank account for faster activation",
        "Ignore contract notes as long as the mobile app shows a green balance",
        "Assume zero brokerage means zero statutory taxes or depository fees",
      ],
      correctIndex: 0,
      explanation:
        "Confirming SEBI registration and reading the official tariff sheet protects investors from unauthorized entities and unexpected fees.",
    },
  ],
  faqs: [
    {
      question: "Are discount brokers regulated by SEBI in the same way as full-service brokers?",
      answer:
        "Yes. Every stock broker operating on NSE or BSE—whether full-service or discount—must be registered with SEBI and follow exchange margin, client-fund segregation, and reporting rules.",
    },
    {
      question: "What is a contract note and why should I check it?",
      answer:
        "A contract note is the official trade confirmation issued by your broker showing every executed order, execution price, brokerage charged, and statutory levies so you can verify accuracy.",
    },
  ],
  related: [
  "beginner/demat-and-trading-accounts/demat-and-trading-accounts-explained",
  "beginner/understanding-the-stock-market/what-is-the-stock-market",
  "beginner/stocks-shares-and-equity/stocks-shares-and-equity",
],
};