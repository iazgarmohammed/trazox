import type { Article } from "@/content/article-types";

export const whatIsPositionSizingArticle: Article = {
  slug: "what-is-position-sizing",
  title: "What Is Position Sizing?",
  description:
    "Learn what position sizing is, how to calculate share or lot quantity from your risk budget and stop-loss distance, and its key limits.",
  category: "risk-and-psychology",
  tags: ["position sizing", "risk management", "stop-loss", "capital allocation", "drawdown"],
  featured: false,
  intro:
    "Position sizing is the process of deciding how many shares, units, or derivative lots to buy or sell on a single trade so that a loss at your planned stop-loss stays within a predefined rupee risk limit. It controls exposure before you enter a trade, though slippage, overnight gaps, and derivative lot minimums can still cause actual losses to exceed planned limits.",
  sections: [
    {
      heading: "What position sizing decides before a trade",
      blocks: [
        {
          type: "paragraph",
          text: "**Position sizing** answers a practical question: given your total trading capital, the maximum rupee amount you are willing to lose if a trade fails, and the distance to your **stop-loss**, how many units should you trade? Rather than picking an arbitrary round number of shares or lots, position sizing links trade size directly to downside risk.",
        },
        {
          type: "paragraph",
          text: "A trade with a wide stop-loss distance requires fewer units to keep the rupee loss constant, whereas a trade with a tighter stop-loss distance allows more units for the exact same rupee risk budget. For broader context on risk limits, see [Position Sizing Explained](/learn/expert/position-sizing/position-sizing-explained) and [How Does a Stop-Loss Work?](/resources/articles/how-does-a-stop-loss-work).",
        },
        {
          type: "callout",
          tone: "info",
          title: "Derivative lot sizes and margin rules vary",
          text: "Exchange derivative lot sizes, minimum contract multipliers, initial and exposure margin rules, and transaction charges vary across segments, exchanges, and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "The fixed-rupee risk position sizing formula",
      blocks: [
        {
          type: "paragraph",
          text: "A common starting method is **fixed-rupee risk sizing** (often derived from a chosen percentage of account capital). You first decide your **rupee risk budget** for the trade, measure your **stop-loss distance** per unit, and divide the two—rounding down to whole shares or whole lots.",
        },
        {
          type: "formula",
          name: "Position size from rupee risk budget and stop distance",
          expression: "Units = Rupee risk budget ÷ |Entry price − Stop-loss price|",
          variables: [
            { symbol: "Rupee risk budget", meaning: "Maximum planned loss for the trade before charges, in rupees" },
            { symbol: "Entry price", meaning: "Planned entry price per share or unit, in rupees" },
            { symbol: "Stop-loss price", meaning: "Planned exit price per share or unit if the trade fails, in rupees" },
          ],
        },
        {
          type: "table",
          caption: "How stop-loss distance changes position size for a fixed ₹2,000 risk budget",
          headers: ["Entry price (₹)", "Stop-loss price (₹)", "Stop distance (₹)", "Calculated units", "Planned loss at stop (₹)"],
          rows: [
            ["200", "195", "5", "400", "2,000"],
            ["200", "190", "10", "200", "2,000"],
            ["200", "180", "20", "100", "2,000"],
          ],
        },
      ],
    },
    {
      heading: "Worked example: sizing a trade and facing an overnight gap",
      blocks: [
        {
          type: "example",
          title: "Sizing a ₹1,00,000 account with a ₹1,500 risk budget on hypothetical shares",
          scenario:
            "Suppose a trader has ₹1,00,000 in trading capital and sets a maximum planned loss of ₹1,500 on one trade. The trader plans to buy shares of a hypothetical company at ₹250 with a stop-loss at ₹238. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Stop-loss distance per share",
              detail: "250 − 238 = ₹12 per share.",
            },
            {
              label: "Maximum whole shares within the ₹1,500 risk budget",
              detail:
                "1,500 ÷ 12 = 125 shares. Total position value = 125 × 250 = ₹31,250.",
            },
            {
              label: "Planned loss if the stop-loss fills at ₹238",
              detail: "125 × (238 − 250) = 125 × (−12) = −₹1,500 before charges.",
            },
            {
              label: "Losing gap-down case if overnight news opens the stock at ₹226",
              detail:
                "If price gaps past ₹238 to open at ₹226 and exits there, actual P&L = 125 × (226 − 250) = 125 × (−24) = −₹3,000—double the ₹1,500 planned risk.",
            },
          ],
          interpretation:
            "Position sizing kept the planned loss at ₹1,500 when the stop held, but an overnight gap to ₹226 still doubled the loss to ₹3,000—showing why sizing must be paired with awareness of gap and leverage risks.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about position sizing",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Using the same share quantity on every stock.** Buying 100 shares of a ₹50 stock and 100 shares of a ₹900 stock creates completely different rupee exposures and risk levels.",
            "**Sizing by available margin instead of stop-loss risk.** Just because broker margin allows a large derivative position does not mean your account can absorb a normal adverse swing.",
            "**Assuming fixed derivative lot sizes fit small accounts cleanly.** In futures and options, minimum lot multipliers can force a single lot's risk above your intended rupee limit; always verify current lot sizes with NSE, BSE, or your broker.",
            "**Believing position sizing eliminates leverage or gap risk.** Futures traders and uncovered option sellers can lose more than initial margin or collected premium on sharp moves, whereas a standalone long option buyer can lose at most the upfront premium paid.",
          ],
        },
      ],
    },
    {
      heading: "Limits of position sizing in practice",
      blocks: [
        {
          type: "paragraph",
          text: "Position sizing calculates planned risk under normal execution, but slippage, circuit limits, illiquid order books, and overnight gaps can push actual losses past the planned stop. Holding multiple correlated positions at once can also multiply total portfolio loss even when each single trade looks modestly sized.",
        },
        {
          type: "paragraph",
          text: "For related concepts on risk planning and drawdown control, read [What Is the Risk-to-Reward Ratio?](/resources/articles/what-is-risk-to-reward-ratio), [Capital Allocation Explained](/learn/expert/capital-allocation/capital-allocation-explained), and [Portfolio Risk Explained](/learn/expert/portfolio-risk/portfolio-risk-explained).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational content only",
          text: "Position sizing helps structure risk, but it does not guarantee profitable trades or prevent losses. For advice suited to your personal finances, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Position sizing calculates how many shares or lots to trade from your rupee risk budget and stop-loss distance.",
    "Wider stop-loss distances require smaller unit sizes so that planned rupee loss remains controlled.",
    "Slippage, overnight gaps, correlated positions, and fixed derivative lot sizes can still cause losses larger than planned.",
    "Verify current lot sizes and margin rules with NSE, BSE, SEBI, or your broker, and consult a SEBI-registered investment adviser for personal guidance.",
  ],
  faqs: [
    {
      question: "Why should position size change when my stop-loss distance changes?",
      answer:
        "Because rupee loss equals units multiplied by the price move against you. Keeping planned rupee loss steady requires reducing units when the stop distance is wide and increasing units only when the stop distance is narrower.",
    },
    {
      question: "Can position sizing prevent overnight gap losses?",
      answer:
        "No. Position sizing caps planned loss at your stop-loss level, but if a security gaps past your stop price overnight, the actual loss on your units will exceed the planned figure.",
    },
    {
      question: "What happens when one derivative lot exceeds my planned risk budget?",
      answer:
        "Because exchange-traded futures and options trade in fixed lot multipliers, a single lot can carry more rupee risk than a small account's risk budget allows, meaning skipping the trade or choosing a different instrument may be necessary.",
    },
  ],
  related: [
    "how-does-a-stop-loss-work",
    "what-is-risk-to-reward-ratio",
    "intraday-vs-swing-trading",
  ],
  lessons: [
    "expert/position-sizing/position-sizing-explained",
    "expert/capital-allocation/capital-allocation-explained",
    "expert/portfolio-risk/portfolio-risk-explained",
    "beginner/stop-loss-orders/how-stop-loss-orders-work",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};