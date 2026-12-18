import type { AiDemoPrompt } from "@/types/market";

export const AI_DEMO_PROMPTS: AiDemoPrompt[] = [
  {
    id: "cex-dex",
    prompt: "Show opportunities between centralized and decentralized exchanges.",
    explanation:
      "Filtered the illustrative dataset for hybrid CEX ↔ DEX routes with at least $50,000 in top-50-level liquidity and positive estimated net returns after gas and taker fees.",
    contextNote:
      "Hybrid routes typically rely on fast L2 or Solana settlement so transfer windows stay under 3 minutes.",
    opportunities: [
      {
        pair: "SOL/USDT",
        route: "Raydium (DEX) → Gate.io (CEX) via Solana",
        marketTypeLabel: "DEX → CEX",
        estimatedNetReturnPct: "+1.14%",
        estimatedNetUsd: "+$56.95 on $5,000",
        feesNote: "0.25% AMM + 0.10% CEX + $0.12 network",
        liquidityNote: "$92.5k fillable depth (~1 min transfer)",
      },
      {
        pair: "ETH/USDT",
        route: "Bybit (CEX) → Uniswap v3 (DEX) via Arbitrum",
        marketTypeLabel: "CEX → DEX",
        estimatedNetReturnPct: "+0.90%",
        estimatedNetUsd: "+$45.00 on $5,000",
        feesNote: "0.10% CEX + 0.05% pool + $4.25 transfer/gas",
        liquidityNote: "$164.0k pool depth (~2 min transfer)",
      },
    ],
  },
  {
    id: "sol-routes",
    prompt: "Compare estimated net returns across SOL routes.",
    explanation:
      "Comparing three illustrative SOL/USDT routes shows why gross spread alone is misleading: pool fee tiers and withdrawal overhead alter the final net figure.",
    contextNote:
      "All calculations assume a $5,000 reference trade size with separate fee settlement and sufficient depth.",
    opportunities: [
      {
        pair: "SOL/USDT",
        route: "Raydium → Gate.io (Solana Mainnet)",
        marketTypeLabel: "DEX → CEX",
        estimatedNetReturnPct: "+1.14%",
        estimatedNetUsd: "+$56.95 net",
        feesNote: "$17.69 total fees (1.49% gross spread)",
        liquidityNote: "$92.5k available depth",
      },
      {
        pair: "SOL/USDT",
        route: "Bybit → OKX (Solana Mainnet)",
        marketTypeLabel: "CEX → CEX",
        estimatedNetReturnPct: "+0.61%",
        estimatedNetUsd: "+$30.50 net",
        feesNote: "$11.50 total fees (0.84% gross spread)",
        liquidityNote: "$185.0k available depth",
      },
      {
        pair: "SOL/USDT",
        route: "HTX → Uniswap v3 (Wrapped SOL)",
        marketTypeLabel: "CEX → DEX",
        estimatedNetReturnPct: "+0.18%",
        estimatedNetUsd: "+$9.00 net",
        feesNote: "$26.00 total fees + bridge overhead",
        liquidityNote: "$34.0k available depth",
      },
    ],
  },
  {
    id: "transfer-fees",
    prompt: "Explain how transfer fees affect this opportunity.",
    explanation:
      "Fixed withdrawal and network costs stay constant regardless of position size, which means smaller trades absorb a disproportionately large share of the gross spread.",
    contextNote:
      "Example below models LINK/USDT (HTX → Bybit, 1.12% gross spread) with $6.70 in fixed withdrawal + ERC-20 gas costs.",
    opportunities: [
      {
        pair: "LINK/USDT · $500 size",
        route: "HTX → Bybit via Ethereum ERC-20",
        marketTypeLabel: "Fee drag: 1.64%",
        estimatedNetReturnPct: "-0.52%",
        estimatedNetUsd: "-$2.60 net loss",
        feesNote: "$1.50 trading + $6.70 fixed withdrawal/gas",
        liquidityNote: "Fixed costs erase the $5.60 gross spread",
      },
      {
        pair: "LINK/USDT · $2,500 size",
        route: "HTX → Bybit via Ethereum ERC-20",
        marketTypeLabel: "Fee drag: 0.57%",
        estimatedNetReturnPct: "+0.55%",
        estimatedNetUsd: "+$13.78 net",
        feesNote: "$7.53 trading + $6.70 fixed withdrawal/gas",
        liquidityNote: "Spread survives once size scales past break-even",
      },
    ],
  },
];
