import type { FaqItem } from "@/types/market";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-arbitrage",
    category: "Fundamentals",
    question: "What is cryptocurrency arbitrage?",
    answer:
      "Cryptocurrency arbitrage is the practice of observing price differences for the same asset across two or more venues — buying on the lower-priced exchange and selling on the higher-priced exchange. Because trading fees, withdrawal costs, gas fees, and price movement during transfers can erode a raw gap, evaluating net profitability first is essential.",
  },
  {
    id: "cex-vs-dex",
    category: "Fundamentals",
    question: "What is the difference between CEX and DEX?",
    answer:
      "A centralized exchange (CEX) such as Binance, Bybit, or OKX matches orders through a custodial order book operated by a company. A decentralized exchange (DEX) such as Uniswap or Raydium settles swaps directly on-chain from your self-custodial wallet through liquidity pools, factoring in blockchain gas and pool fee tiers.",
  },
  {
    id: "net-profit-calc",
    category: "Calculations & Data",
    question: "How is estimated net profit calculated?",
    answer:
      "Estimated net profit starts with the gross price difference for a given trade size, then deducts buy-side and sell-side trading fees, asset withdrawal charges, and blockchain network fees. Order book depth is also inspected so estimated fills reflect available liquidity rather than just the single top bid or ask.",
  },
  {
    id: "order-book-depth",
    category: "Calculations & Data",
    question: "What is order book depth?",
    answer:
      "Order book depth shows how much volume is resting at multiple price levels below the best bid or above the best ask. If an exchange only has $400 available at the headline price, a $5,000 order will eat through worse price levels (slippage). Inspecting up to 50 levels helps estimate realistic execution capacity.",
  },
  {
    id: "profits-guaranteed",
    category: "Calculations & Data",
    question: "Are displayed profits guaranteed?",
    answer:
      "No. Displayed spreads and net return figures are estimates based on observed market snapshots and fee inputs. Realized outcomes can differ due to rapid price changes, order book consumption by other traders, slippage, withdrawal delays, or exchange-specific fee tiers.",
  },
  {
    id: "custody-funds",
    category: "Security & Execution",
    question: "Does SoraSignals hold or access my funds?",
    answer:
      "No. SoraSignals uses a non-custodial architecture. Your capital stays inside your own exchange accounts or self-custody wallets, and no exchange API keys or fund deposits are required to use the intelligence platform.",
  },
  {
    id: "auto-execution",
    category: "Security & Execution",
    question: "Does SoraSignals execute trades automatically?",
    answer:
      "No. SoraSignals is an intelligence, analysis, and alerting platform — it does not place trades on your behalf. Pro users can send webhook notifications to their own external automation workflows if they choose, while retaining full control over execution.",
  },
  {
    id: "refresh-frequency",
    category: "Plans & Alerts",
    question: "How frequently is market data updated?",
    answer:
      "The Starter plan includes a 12-second scanner refresh cadence, and Pro unlocks sub-second webhook API delivery. On-demand price refresh is also available when checking a specific route. See the official pricing and documentation pages for exact tier specifications.",
  },
  {
    id: "telegram-webhook-alerts",
    category: "Plans & Alerts",
    question: "How do Telegram and webhook alerts work?",
    answer:
      "You set custom alert thresholds — such as minimum estimated net profit, preferred assets, exchange exclusions, or transfer time limits. When an opportunity meets your criteria, SoraSignals dispatches a structured message to Telegram, email, or a JSON webhook endpoint depending on your plan.",
  },
  {
    id: "which-plan",
    category: "Plans & Alerts",
    question: "Which subscription plan should I choose?",
    answer:
      "Explorer ($0/month) is suited for learning the platform with top-of-book scanning, three visible opportunities, and Telegram alerts. Starter ($29/month) fits active manual traders needing full order book scanning, unlimited search, and 12-second refresh. Pro ($79/month) is built for power users who need sub-second webhooks, the pair trading engine, and historical spread charts.",
  },
];
