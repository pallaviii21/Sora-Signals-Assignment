import { calculateArbitrageProfit } from "@/lib/calculations";
import type { ArbitrageOpportunity, LiquidityLevel, MarketType, SpreadHistoryPoint, TimeRange, VenueKind } from "@/types/market";

interface RawOpportunitySeed {
  id: string;
  pair: string;
  baseAsset: string;
  quoteAsset: string;
  marketType: MarketType;
  buyExchange: string;
  sellExchange: string;
  buyVenueType: VenueKind;
  sellVenueType: VenueKind;
  buyPrice: number;
  sellPrice: number;
  referenceTradeSizeUsd: number;
  buyFeePct: number;
  sellFeePct: number;
  withdrawalFeeUsd: number;
  networkFeeUsd: number;
  transferNetwork: string;
  estimatedTransferMinutes: number;
  availableLiquidityUsd: number;
  liquidityLevel: LiquidityLevel;
  orderBookDepthLevels: number;
  spreadHistory: Record<TimeRange, SpreadHistoryPoint[]>;
}

function buildOpportunity(seed: RawOpportunitySeed): ArbitrageOpportunity {
  const calc = calculateArbitrageProfit({
    tradeAmount: seed.referenceTradeSizeUsd,
    buyPrice: seed.buyPrice,
    sellPrice: seed.sellPrice,
    buyFeePct: seed.buyFeePct,
    sellFeePct: seed.sellFeePct,
    withdrawalFeeUsd: seed.withdrawalFeeUsd,
    networkFeeUsd: seed.networkFeeUsd,
  });

  return {
    ...seed,
    grossSpreadPct: calc.grossSpreadPct,
    estimatedGrossProfitUsd: calc.grossProfit,
    buyFeeUsd: calc.buyFee,
    sellFeeUsd: calc.sellFee,
    tradingFeesUsd: calc.tradingFees,
    totalFeesUsd: calc.totalFees,
    estimatedNetProfitUsd: calc.netProfit,
    estimatedNetReturnPct: calc.netRoiPct,
  };
}

const SEEDS: RawOpportunitySeed[] = [
  {
    id: "btc-binance-okx",
    pair: "BTC/USDT",
    baseAsset: "BTC",
    quoteAsset: "USDT",
    marketType: "CEX_CEX",
    buyExchange: "Binance",
    sellExchange: "OKX",
    buyVenueType: "CEX",
    sellVenueType: "CEX",
    buyPrice: 96420.0,
    sellPrice: 97015.0,
    referenceTradeSizeUsd: 10000,
    buyFeePct: 0.1,
    sellFeePct: 0.1,
    withdrawalFeeUsd: 12.5,
    networkFeeUsd: 4.2,
    transferNetwork: "Bitcoin / Lightning-wrapped",
    estimatedTransferMinutes: 14,
    availableLiquidityUsd: 248000,
    liquidityLevel: "High",
    orderBookDepthLevels: 50,
    spreadHistory: {
      "1H": [
        { time: "09:10", spreadPct: 0.38 },
        { time: "09:20", spreadPct: 0.44 },
        { time: "09:30", spreadPct: 0.51 },
        { time: "09:40", spreadPct: 0.47 },
        { time: "09:50", spreadPct: 0.58 },
        { time: "10:00", spreadPct: 0.62 },
      ],
      "4H": [
        { time: "06:00", spreadPct: 0.29 },
        { time: "07:00", spreadPct: 0.35 },
        { time: "08:00", spreadPct: 0.41 },
        { time: "09:00", spreadPct: 0.49 },
        { time: "09:30", spreadPct: 0.55 },
        { time: "10:00", spreadPct: 0.62 },
      ],
      "24H": [
        { time: "14:00", spreadPct: 0.22 },
        { time: "18:00", spreadPct: 0.31 },
        { time: "22:00", spreadPct: 0.45 },
        { time: "02:00", spreadPct: 0.39 },
        { time: "06:00", spreadPct: 0.52 },
        { time: "10:00", spreadPct: 0.62 },
      ],
    },
  },
  {
    id: "eth-bybit-uniswap",
    pair: "ETH/USDT",
    baseAsset: "ETH",
    quoteAsset: "USDT",
    marketType: "CEX_DEX",
    buyExchange: "Bybit",
    sellExchange: "Uniswap v3",
    buyVenueType: "CEX",
    sellVenueType: "DEX",
    buyPrice: 3284.5,
    sellPrice: 3321.8,
    referenceTradeSizeUsd: 5000,
    buyFeePct: 0.1,
    sellFeePct: 0.05,
    withdrawalFeeUsd: 2.8,
    networkFeeUsd: 1.45,
    transferNetwork: "Arbitrum One",
    estimatedTransferMinutes: 2,
    availableLiquidityUsd: 164000,
    liquidityLevel: "High",
    orderBookDepthLevels: 50,
    spreadHistory: {
      "1H": [
        { time: "09:10", spreadPct: 0.76 },
        { time: "09:20", spreadPct: 0.89 },
        { time: "09:30", spreadPct: 1.02 },
        { time: "09:40", spreadPct: 0.94 },
        { time: "09:50", spreadPct: 1.08 },
        { time: "10:00", spreadPct: 1.14 },
      ],
      "4H": [
        { time: "06:00", spreadPct: 0.62 },
        { time: "07:00", spreadPct: 0.71 },
        { time: "08:00", spreadPct: 0.84 },
        { time: "09:00", spreadPct: 0.91 },
        { time: "09:30", spreadPct: 1.04 },
        { time: "10:00", spreadPct: 1.14 },
      ],
      "24H": [
        { time: "14:00", spreadPct: 0.54 },
        { time: "18:00", spreadPct: 0.68 },
        { time: "22:00", spreadPct: 0.82 },
        { time: "02:00", spreadPct: 0.77 },
        { time: "06:00", spreadPct: 0.96 },
        { time: "10:00", spreadPct: 1.14 },
      ],
    },
  },
  {
    id: "sol-raydium-gate",
    pair: "SOL/USDT",
    baseAsset: "SOL",
    quoteAsset: "USDT",
    marketType: "DEX_CEX",
    buyExchange: "Raydium",
    sellExchange: "Gate.io",
    buyVenueType: "DEX",
    sellVenueType: "CEX",
    buyPrice: 184.2,
    sellPrice: 186.95,
    referenceTradeSizeUsd: 5000,
    buyFeePct: 0.25,
    sellFeePct: 0.1,
    withdrawalFeeUsd: 0.0,
    networkFeeUsd: 0.12,
    transferNetwork: "Solana Mainnet",
    estimatedTransferMinutes: 1,
    availableLiquidityUsd: 92500,
    liquidityLevel: "High",
    orderBookDepthLevels: 42,
    spreadHistory: {
      "1H": [
        { time: "09:10", spreadPct: 0.95 },
        { time: "09:20", spreadPct: 1.12 },
        { time: "09:30", spreadPct: 1.38 },
        { time: "09:40", spreadPct: 1.29 },
        { time: "09:50", spreadPct: 1.44 },
        { time: "10:00", spreadPct: 1.49 },
      ],
      "4H": [
        { time: "06:00", spreadPct: 0.81 },
        { time: "07:00", spreadPct: 0.94 },
        { time: "08:00", spreadPct: 1.08 },
        { time: "09:00", spreadPct: 1.22 },
        { time: "09:30", spreadPct: 1.39 },
        { time: "10:00", spreadPct: 1.49 },
      ],
      "24H": [
        { time: "14:00", spreadPct: 0.74 },
        { time: "18:00", spreadPct: 0.88 },
        { time: "22:00", spreadPct: 1.15 },
        { time: "02:00", spreadPct: 1.04 },
        { time: "06:00", spreadPct: 1.31 },
        { time: "10:00", spreadPct: 1.49 },
      ],
    },
  },
  {
    id: "link-htx-bybit",
    pair: "LINK/USDT",
    baseAsset: "LINK",
    quoteAsset: "USDT",
    marketType: "CEX_CEX",
    buyExchange: "HTX",
    sellExchange: "Bybit",
    buyVenueType: "CEX",
    sellVenueType: "CEX",
    buyPrice: 21.42,
    sellPrice: 21.66,
    referenceTradeSizeUsd: 2500,
    buyFeePct: 0.2,
    sellFeePct: 0.1,
    withdrawalFeeUsd: 4.9,
    networkFeeUsd: 1.8,
    transferNetwork: "Ethereum ERC-20",
    estimatedTransferMinutes: 5,
    availableLiquidityUsd: 41200,
    liquidityLevel: "Medium",
    orderBookDepthLevels: 35,
    spreadHistory: {
      "1H": [
        { time: "09:10", spreadPct: 0.78 },
        { time: "09:20", spreadPct: 0.85 },
        { time: "09:30", spreadPct: 0.96 },
        { time: "09:40", spreadPct: 1.04 },
        { time: "09:50", spreadPct: 1.09 },
        { time: "10:00", spreadPct: 1.12 },
      ],
      "4H": [
        { time: "06:00", spreadPct: 0.65 },
        { time: "07:00", spreadPct: 0.74 },
        { time: "08:00", spreadPct: 0.89 },
        { time: "09:00", spreadPct: 0.98 },
        { time: "09:30", spreadPct: 1.05 },
        { time: "10:00", spreadPct: 1.12 },
      ],
      "24H": [
        { time: "14:00", spreadPct: 0.58 },
        { time: "18:00", spreadPct: 0.72 },
        { time: "22:00", spreadPct: 0.91 },
        { time: "02:00", spreadPct: 0.84 },
        { time: "06:00", spreadPct: 1.02 },
        { time: "10:00", spreadPct: 1.12 },
      ],
    },
  },
  {
    id: "arb-uniswap-raydium",
    pair: "ARB/USDT",
    baseAsset: "ARB",
    quoteAsset: "USDT",
    marketType: "DEX_DEX",
    buyExchange: "Uniswap v3",
    sellExchange: "Camelot DEX",
    buyVenueType: "DEX",
    sellVenueType: "DEX",
    buyPrice: 0.914,
    sellPrice: 0.9235,
    referenceTradeSizeUsd: 2000,
    buyFeePct: 0.05,
    sellFeePct: 0.25,
    withdrawalFeeUsd: 0.0,
    networkFeeUsd: 0.38,
    transferNetwork: "Arbitrum One",
    estimatedTransferMinutes: 1,
    availableLiquidityUsd: 29800,
    liquidityLevel: "Medium",
    orderBookDepthLevels: 28,
    spreadHistory: {
      "1H": [
        { time: "09:10", spreadPct: 0.71 },
        { time: "09:20", spreadPct: 0.83 },
        { time: "09:30", spreadPct: 0.92 },
        { time: "09:40", spreadPct: 0.88 },
        { time: "09:50", spreadPct: 0.99 },
        { time: "10:00", spreadPct: 1.04 },
      ],
      "4H": [
        { time: "06:00", spreadPct: 0.61 },
        { time: "07:00", spreadPct: 0.72 },
        { time: "08:00", spreadPct: 0.81 },
        { time: "09:00", spreadPct: 0.89 },
        { time: "09:30", spreadPct: 0.95 },
        { time: "10:00", spreadPct: 1.04 },
      ],
      "24H": [
        { time: "14:00", spreadPct: 0.49 },
        { time: "18:00", spreadPct: 0.64 },
        { time: "22:00", spreadPct: 0.78 },
        { time: "02:00", spreadPct: 0.81 },
        { time: "06:00", spreadPct: 0.94 },
        { time: "10:00", spreadPct: 1.04 },
      ],
    },
  },
  {
    id: "avax-okx-uniswap",
    pair: "AVAX/USDT",
    baseAsset: "AVAX",
    quoteAsset: "USDT",
    marketType: "CEX_DEX",
    buyExchange: "OKX",
    sellExchange: "Uniswap v3",
    buyVenueType: "CEX",
    sellVenueType: "DEX",
    buyPrice: 41.15,
    sellPrice: 41.31,
    referenceTradeSizeUsd: 1000,
    buyFeePct: 0.1,
    sellFeePct: 0.3,
    withdrawalFeeUsd: 1.65,
    networkFeeUsd: 0.85,
    transferNetwork: "Avalanche C-Chain",
    estimatedTransferMinutes: 2,
    availableLiquidityUsd: 14500,
    liquidityLevel: "Low",
    orderBookDepthLevels: 20,
    spreadHistory: {
      "1H": [
        { time: "09:10", spreadPct: 0.51 },
        { time: "09:20", spreadPct: 0.47 },
        { time: "09:30", spreadPct: 0.43 },
        { time: "09:40", spreadPct: 0.41 },
        { time: "09:50", spreadPct: 0.4 },
        { time: "10:00", spreadPct: 0.39 },
      ],
      "4H": [
        { time: "06:00", spreadPct: 0.58 },
        { time: "07:00", spreadPct: 0.52 },
        { time: "08:00", spreadPct: 0.48 },
        { time: "09:00", spreadPct: 0.45 },
        { time: "09:30", spreadPct: 0.41 },
        { time: "10:00", spreadPct: 0.39 },
      ],
      "24H": [
        { time: "14:00", spreadPct: 0.64 },
        { time: "18:00", spreadPct: 0.55 },
        { time: "22:00", spreadPct: 0.49 },
        { time: "02:00", spreadPct: 0.44 },
        { time: "06:00", spreadPct: 0.42 },
        { time: "10:00", spreadPct: 0.39 },
      ],
    },
  },
];

export const OPPORTUNITIES: ArbitrageOpportunity[] = SEEDS.map(buildOpportunity);

export const MARKET_FILTER_OPTIONS: Array<{ value: "ALL" | MarketType; label: string }> = [
  { value: "ALL", label: "All markets" },
  { value: "CEX_CEX", label: "CEX → CEX" },
  { value: "CEX_DEX", label: "CEX → DEX" },
  { value: "DEX_CEX", label: "DEX → CEX" },
  { value: "DEX_DEX", label: "DEX → DEX" },
];

export function formatMarketTypeLabel(marketType: MarketType): string {
  switch (marketType) {
    case "CEX_CEX":
      return "CEX → CEX";
    case "CEX_DEX":
      return "CEX → DEX";
    case "DEX_CEX":
      return "DEX → CEX";
    case "DEX_DEX":
      return "DEX → DEX";
  }
}
