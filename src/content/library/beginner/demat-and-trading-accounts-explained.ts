import type { Lesson } from "@/content/types";

export const dematAndTradingAccountsExplained: Lesson = {
  slug: "demat-and-trading-accounts-explained",
  title: "Demat and Trading Accounts Explained",
  description:
    "Learn how a demat account and a trading account differ, how they link with your bank account, and what costs and safeguards to check before opening them.",
  intro:
    "Buying a share on the exchange is not like buying something at a shop. Shares of listed companies exist as electronic records, and you need the right accounts to place orders and to hold what you buy. This lesson explains what a trading account, a demat account and a bank account each do, and what to check before opening them.",
  level: "beginner",
  module: "demat-and-trading-accounts",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: true,
  reviewedBy: "TRAZOX",
  updatedAt: "2026-12-04",
  objectives: [
    "Explain what a demat account, a trading account and a bank account each do.",
    "Describe how money and shares move between the accounts when you buy and sell.",
    "List the usual steps and documents for opening accounts, and how to check a provider.",
    "Calculate the holding cost of an account as a percentage of the portfolio.",
  ],
  sections: [
    {
      heading: "Three accounts, three jobs",
      blocks: [
        {
          type: "paragraph",
          text: "Shares of listed companies are traded and held in electronic form. The word **demat** is short for dematerialised, which means that the shares exist as entries in an electronic record instead of paper certificates. To buy and hold them you generally work with three accounts, each doing a different job.",
        },
        {
          type: "table",
          caption: "The three accounts used to buy and hold shares",
          headers: ["Account", "What it does", "Provided by", "What it holds"],
          rows: [
            [
              "Bank account",
              "Holds your money and receives payouts",
              "A bank",
              "Cash",
            ],
            [
              "Trading account",
              "Lets you place buy and sell orders on the exchange",
              "A registered stock broker",
              "No shares. It is your route to the exchange",
            ],
            [
              "Demat account",
              "Holds your securities in electronic form",
              "A depository participant (DP), often a broker or a bank",
              "Your shares and other securities",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Stock brokers and depositories were introduced in [Who Are the Market Participants?](/learn/beginner/market-participants/who-are-the-market-participants). A **depository** keeps the electronic record of who owns which securities, and a **depository participant** is the agent through which you reach it. In India there are two depositories, NSDL and CDSL. You do not deal with them directly. You open your demat account with a DP, and the DP's records are connected to the depository.",
        },
        {
          type: "paragraph",
          text: "Many brokers offer a trading account and a demat account together, linked to your bank account, as one package. This is a convenience and the accounts still have separate jobs. Check what your chosen broker offers and requires instead of assuming.",
        },
        {
          type: "paragraph",
          text: "The depository's records show you as the owner of the securities. They are recorded separately from the DP's own assets, so your shares are not the broker's or the DP's property.",
        },
      ],
    },
    {
      heading: "How money and shares move",
      blocks: [
        {
          type: "paragraph",
          text: "Following one purchase and one sale shows how the accounts work together. The steps are simplified.",
        },
        {
          type: "list",
          style: "number",
          items: [
            "You add money to your trading account from your bank account.",
            "You place a buy order through the trading account, using one of the order types from [What Are the Main Order Types?](/learn/beginner/market-orders-and-order-types/what-are-the-main-order-types).",
            "The exchange matches your order and the trade is confirmed. Payment and delivery are then completed through the clearing process.",
            "After settlement, the shares are credited to your demat account. The time this takes depends on the settlement cycle currently in force, so check it with your broker.",
            "When you sell, the shares are debited from your demat account and the sale proceeds are credited to your trading account, from where you can withdraw them to your bank account.",
          ],
        },
        {
          type: "paragraph",
          text: "Shares you hold in the demat account may also bring benefits from the company. Cash dividends are usually paid to the bank account details recorded for you, while bonus shares and similar events are credited to the demat account as shares. A later lesson on corporate actions covers them.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Details change, so check current rules",
          text: "Settlement timing, how money moves between accounts and what facilities brokers offer have changed over the years and can change again. This lesson explains the roles of the accounts. For present arrangements, read your broker's documentation and SEBI's investor pages.",
        },
      ],
    },
    {
      heading: "Opening the accounts",
      blocks: [
        {
          type: "paragraph",
          text: "Opening accounts follows a set process designed to confirm who you are. This is called **KYC**, short for know your customer. You can generally expect to provide the following.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Proof of identity, including your PAN.",
            "Proof of address.",
            "Details of your bank account, often with a cancelled cheque or statement.",
            "A photograph and signature, or an electronic verification process offered by the provider.",
            "A choice about nominations, which name who would receive your holdings if something happens to you.",
          ],
        },
        {
          type: "paragraph",
          text: "Before you choose a provider, check three things.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Registration:** confirm that the broker and the depository participant are registered with SEBI. SEBI publishes a searchable list of registered intermediaries on its website.",
            "**Charges:** account opening, annual maintenance, brokerage per order and charges for other services all vary by provider. Ask for the full schedule in writing.",
            "**Terms you are signing:** read what you authorise, including any power of attorney, and what it lets the provider do with your account.",
          ],
        },
      ],
    },
    {
      heading: "Worked example: what an account costs to hold",
      blocks: [
        {
          type: "paragraph",
          text: "Account charges are usually fixed amounts, so they weigh more on small portfolios. The next formula puts the effect in comparable terms.",
        },
        {
          type: "formula",
          name: "Cost as a percentage of holdings",
          expression: "Cost % = (Total annual cost ÷ Value of holdings) × 100",
          variables: [
            { symbol: "Total annual cost", meaning: "Everything you pay in the year for the accounts and trades, in rupees" },
            { symbol: "Value of holdings", meaning: "What your portfolio is worth, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Neha with a small portfolio and Karan with a large one",
          scenario:
            "Neha holds ₹25,000 of shares and Karan holds ₹5,00,000. Both providers charge the same hypothetical ₹500 a year in total for holding the accounts, including taxes. This figure is invented, and real charges vary by provider. Neha also buys ₹25,000 of shares and sells them within the year, paying a hypothetical flat ₹20 per order. Ignore statutory charges, taxes on gains and price changes.",
          steps: [
            {
              label: "Neha's holding cost",
              detail: "(500 ÷ 25,000) × 100 = 2%.",
            },
            {
              label: "Karan's holding cost",
              detail: "(500 ÷ 5,00,000) × 100 = 0.1%.",
            },
            {
              label: "Compare the two",
              detail:
                "2% ÷ 0.1% = 20. The identical charge is 20 times heavier for Neha because her portfolio is 20 times smaller.",
            },
            {
              label: "Add Neha's trading charges",
              detail:
                "One buy and one sell are 2 orders, so 2 × ₹20 = ₹40. Her total annual cost is ₹500 + ₹40 = ₹540. (540 ÷ 25,000) × 100 = 2.16%.",
            },
            {
              label: "What Neha's costs require",
              detail:
                "Her holdings must grow 2.16% just to cover this year's costs. If they instead fall 10% to ₹22,500, the same ₹540 is (540 ÷ 22,500) × 100 = 2.4% of what is left.",
            },
          ],
          interpretation:
            "Fixed charges are small in rupees but can be a heavy drag on a small portfolio. This does not mean small investors should avoid markets. It means they should compare charge schedules carefully and count every cost, including the spread and statutory charges that this example ignores.",
        },
      ],
    },
    {
      heading: "Keeping your accounts safe",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Never share passwords or OTPs.** Real brokers and exchanges do not ask for them, even on a call that claims to be from your broker.",
            "**Use the provider's official app or website.** Type the address yourself or use the official app store listing, and avoid links in messages.",
            "**Read every confirmation and statement.** Check that each trade and each holding matches what you did, and report differences promptly.",
            "**Be wary of anyone who offers to manage your account or promises returns.** Unregistered advisers and tipsters are a common route for fraud.",
            "**Sign nothing blank.** Understand any form before you sign it, including a power of attorney.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Opening an account does not make trading safe",
          text: "Accounts only give you access to the market. They do not reduce the risk of losing money on trades, and they do not protect you against decisions made on bad advice.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Demat account",
      definition:
        "An account that holds your shares and other securities in electronic form.",
    },
    {
      term: "Trading account",
      definition:
        "An account with a broker through which you place buy and sell orders on the exchange.",
    },
    {
      term: "Depository",
      definition:
        "An organisation that keeps the electronic record of who owns which securities. NSDL and CDSL are the two in India.",
    },
    {
      term: "Depository participant (DP)",
      definition:
        "The agent, often a broker or a bank, through which you open a demat account.",
    },
    {
      term: "KYC",
      definition:
        "Know your customer: the process of verifying your identity and address before opening an account.",
    },
    {
      term: "Nominee",
      definition:
        "A person you name to receive your holdings if something happens to you.",
    },
    {
      term: "Annual maintenance charge",
      definition:
        "A recurring fee a provider may charge for keeping a demat account active.",
    },
  ],
  commonMistakes: [
    "Assuming a trading account holds your shares. Shares are held in the demat account.",
    "Choosing a provider on the lowest brokerage alone, without reading the full charge schedule.",
    "Skipping the check that the broker and the DP are registered with SEBI.",
    "Sharing an OTP or password with someone who claims to be from your broker.",
    "Leaving the nomination blank and not realising why it matters.",
  ],
  keyTakeaways: [
    "The bank account holds money, the trading account places orders and the demat account holds the shares.",
    "NSDL and CDSL are the two depositories in India. You reach them through a depository participant.",
    "Buying moves money out of your trading account and credits shares to your demat account after settlement.",
    "Fixed account charges weigh more on small portfolios. Compare the full charge schedule in writing.",
    "Check SEBI registration, read what you sign and never share OTPs or passwords.",
  ],
  quiz: [
    {
      question: "Which account holds the shares you buy, in electronic form?",
      options: [
        "The trading account",
        "The demat account",
        "The bank account",
        "The exchange's own account",
      ],
      correctIndex: 1,
      explanation:
        "The demat account holds your securities. The trading account is only the route through which you place orders.",
    },
    {
      question: "What is the main job of a trading account?",
      options: [
        "Holding your shares",
        "Recording who owns the company",
        "Placing buy and sell orders through a broker",
        "Paying out dividends",
      ],
      correctIndex: 2,
      explanation:
        "A trading account lets you send orders to the exchange through your broker. It does not hold the shares.",
    },
    {
      question: "Which two depositories operate in India?",
      options: [
        "NSE and BSE",
        "NSDL and CDSL",
        "SEBI and RBI",
        "NISM and AMFI",
      ],
      correctIndex: 1,
      explanation:
        "NSDL and CDSL are the two depositories. NSE and BSE are stock exchanges, and SEBI and RBI are regulators.",
    },
    {
      question:
        "A ₹600 annual charge applies to holdings of ₹30,000. What is the cost as a percentage of holdings?",
      options: ["0.2%", "2%", "5%", "20%"],
      correctIndex: 1,
      explanation:
        "Cost % = (600 ÷ 30,000) × 100 = 2%. The 0.2% option is off by a factor of ten.",
    },
    {
      question:
        "Neha pays ₹500 a year for her accounts and ₹40 in trading charges, on holdings of ₹25,000. What is her total cost as a percentage of holdings?",
      options: ["2%", "2.16%", "2.4%", "21.6%"],
      correctIndex: 1,
      explanation:
        "Total cost = 500 + 40 = ₹540. (540 ÷ 25,000) × 100 = 2.16%. The 2% option leaves out the trading charges.",
    },
    {
      question:
        "Someone phones, says they are from your broker and asks for the OTP you just received. What is the sensible response?",
      options: [
        "Share it, because the caller knows your name",
        "Share it only if the caller sounds professional",
        "Never share it, and contact the broker through its official app or website",
        "Share it but change your password later",
      ],
      correctIndex: 2,
      explanation:
        "Real brokers do not ask for OTPs. Sharing one can give someone access to your account.",
    },
    {
      question:
        "Which organisation keeps the electronic record of who owns your securities?",
      options: [
        "A depository",
        "The company's auditor",
        "The clearing corporation",
        "Your bank's branch",
      ],
      correctIndex: 0,
      explanation:
        "A depository maintains the record of ownership. You reach it through your depository participant.",
    },
  ],
  faqs: [
    {
      question: "Is a demat account the same as a trading account?",
      answer:
        "No. A trading account is used to place orders, and a demat account is used to hold the securities you buy. Many brokers offer both together, but they do different jobs.",
    },
    {
      question: "Can I have more than one demat account?",
      answer:
        "In general, yes. People do keep accounts with different providers, for example for different goals. Each may have its own charges, so more accounts can mean more cost and more statements to keep track of.",
    },
  ],
  related: [
    "beginner/market-participants/who-are-the-market-participants",
    "beginner/market-orders-and-order-types/what-are-the-main-order-types",
    "beginner/trading-vs-investing/trading-vs-investing-explained",
  ],
};