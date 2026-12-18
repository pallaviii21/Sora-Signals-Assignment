import { calculateArbitrageProfit } from "@/lib/calculations";

export interface NetworkRouteOption {
  id: string;
  label: string;
  buyExchange: string;
  sellExchange: string;
  buyVenueType: "CEX" | "DEX";
  sellVenueType: "CEX" | "DEX";
  buyPrice: number;
  sellPrice: number;
  tradeSizeUsd: number;
  buyFeePct: number;
  sellFeePct: number;
  tradingFeesUsd: number;
  withdrawalFeeUsd: number;
  networkFeeUsd: number;
  totalFeesUsd: number;
  grossSpreadPct: number;
  estimatedNetProfitUsd: number;
  estimatedNetReturnPct: number;
  transferNetwork: string;
  estimatedTransferMinutes: number;
  availableLiquidityUsd: number;
  isPrimary?: boolean;
}

export interface NetworkAssetGroup {
  pair: string;
  symbol: string;
  name: string;
  routes: NetworkRouteOption[];
}

interface RouteSeed {
  id: string;
  label: string;
  buyExchange: string;
  sellExchange: string;
  buyVenueType: "CEX" | "DEX";
  sellVenueType: "CEX" | "DEX";
  buyPrice: number;
  sellPrice: number;
  tradeSizeUsd: number;
  buyFeePct: number;
  sellFeePct: number;
  withdrawalFeeUsd: number;
  networkFeeUsd: number;
  transferNetwork: string;
  estimatedTransferMinutes: number;
  availableLiquidityUsd: number;
  isPrimary?: boolean;
}

function buildRoute(seed: RouteSeed): NetworkRouteOption {
  const calc = calculateArbitrageProfit({
    tradeAmount: seed.tradeSizeUsd,
    buyPrice: seed.buyPrice,
    sellPrice: seed.sellPrice,
    buyFeePct: seed.buyFeePct,
    sellFeePct: seed.sellFeePct,
    withdrawalFeeUsd: seed.withdrawalFeeUsd,
    networkFeeUsd: seed.networkFeeUsd,
  });

  return {
    ...seed,
    tradingFeesUsd: calc.tradingFees,
    totalFeesUsd: calc.totalFees,
    grossSpreadPct: calc.grossSpreadPct,
    estimatedNetProfitUsd: calc.netProfit,
    estimatedNetReturnPct: calc.netRoiPct,
  };
}

export const EXCHANGE_NETWORK_ASSETS: NetworkAssetGroup[] = [
  {
    pair: "SOL/USDT",
    symbol: "SOL",
    name: "Solana",
    routes: [
      buildRoute({
        id: "sol-raydium-gate",
        label: "Raydium → Gate.io",
        buyExchange: "Raydium",
        sellExchange: "Gate.io",
        buyVenueType: "DEX",
        sellVenueType: "CEX",
        buyPrice: 184.2,
        sellPrice: 186.95,
        tradeSizeUsd: 5000,
        buyFeePct: 0.25,
        sellFeePct: 0.1,
        withdrawalFeeUsd: 0.0,
        networkFeeUsd: 0.12,
        transferNetwork: "Solana Mainnet",
        estimatedTransferMinutes: 1,
        availableLiquidityUsd: 92500,
        isPrimary: true,
      }),
      buildRoute({
        id: "sol-bybit-okx",
        label: "Bybit → OKX",
        buyExchange: "Bybit",
        sellExchange: "OKX",
        buyVenueType: "CEX",
        sellVenueType: "CEX",
        buyPrice: 184.65,
        sellPrice: 186.2,
        tradeSizeUsd: 5000,
        buyFeePct: 0.1,
        sellFeePct: 0.1,
        withdrawalFeeUsd: 1.4,
        networkFeeUsd: 0.12,
        transferNetwork: "Solana Mainnet",
        estimatedTransferMinutes: 2,
        availableLiquidityUsd: 185000,
      }),
      buildRoute({
        id: "sol-htx-uniswap",
        label: "HTX → Uniswap v3",
        buyExchange: "HTX",
        sellExchange: "Uniswap v3",
        buyVenueType: "CEX",
        sellVenueType: "DEX",
        buyPrice: 184.8,
        sellPrice: 186.15,
        tradeSizeUsd: 5000,
        buyFeePct: 0.2,
        sellFeePct: 0.3,
        withdrawalFeeUsd: 2.1,
        networkFeeUsd: 1.8,
        transferNetwork: "Wormhole Bridge",
        estimatedTransferMinutes: 6,
        availableLiquidityUsd: 34000,
      }),
    ],
  },
  {
    pair: "ETH/USDT",
    symbol: "ETH",
    name: "Ethereum",
    routes: [
      buildRoute({
        id: "eth-bybit-uniswap",
        label: "Bybit → Uniswap v3",
        buyExchange: "Bybit",
        sellExchange: "Uniswap v3",
        buyVenueType: "CEX",
        sellVenueType: "DEX",
        buyPrice: 3284.5,
        sellPrice: 3321.8,
        tradeSizeUsd: 5000,
        buyFeePct: 0.1,
        sellFeePct: 0.05,
        withdrawalFeeUsd: 2.8,
        networkFeeUsd: 1.45,
        transferNetwork: "Arbitrum One",
        estimatedTransferMinutes: 2,
        availableLiquidityUsd: 164000,
        isPrimary: true,
      }),
      buildRoute({
        id: "eth-binance-okx",
        label: "Binance → OKX",
        buyExchange: "Binance",
        sellExchange: "OKX",
        buyVenueType: "CEX",
        sellVenueType: "CEX",
        buyPrice: 3288.1,
        sellPrice: 3311.4,
        tradeSizeUsd: 5000,
        buyFeePct: 0.1,
        sellFeePct: 0.1,
        withdrawalFeeUsd: 1.9,
        networkFeeUsd: 0.45,
        transferNetwork: "Arbitrum One",
        estimatedTransferMinutes: 3,
        availableLiquidityUsd: 310000,
      }),
    ],
  },
  {
    pair: "BTC/USDT",
    symbol: "BTC",
    name: "Bitcoin",
    routes: [
      buildRoute({
        id: "btc-binance-okx",
        label: "Binance → OKX",
        buyExchange: "Binance",
        sellExchange: "OKX",
        buyVenueType: "CEX",
        sellVenueType: "CEX",
        buyPrice: 96420.0,
        sellPrice: 97015.0,
        tradeSizeUsd: 10000,
        buyFeePct: 0.1,
        sellFeePct: 0.1,
        withdrawalFeeUsd: 12.5,
        networkFeeUsd: 4.2,
        transferNetwork: "Bitcoin / Lightning-wrapped",
        estimatedTransferMinutes: 14,
        availableLiquidityUsd: 248000,
        isPrimary: true,
      }),
      buildRoute({
        id: "btc-gate-bybit",
        label: "Gate.io → Bybit",
        buyExchange: "Gate.io",
        sellExchange: "Bybit",
        buyVenueType: "CEX",
        sellVenueType: "CEX",
        buyPrice: 96510.0,
        sellPrice: 96890.0,
        tradeSizeUsd: 10000,
        buyFeePct: 0.15,
        sellFeePct: 0.1,
        withdrawalFeeUsd: 11.0,
        networkFeeUsd: 4.2,
        transferNetwork: "Bitcoin Mainnet",
        estimatedTransferMinutes: 18,
        availableLiquidityUsd: 192000,
      }),
    ],
  },
  {
    pair: "LINK/USDT",
    symbol: "LINK",
    name: "Chainlink",
    routes: [
      buildRoute({
        id: "link-htx-bybit",
        label: "HTX → Bybit",
        buyExchange: "HTX",
        sellExchange: "Bybit",
        buyVenueType: "CEX",
        sellVenueType: "CEX",
        buyPrice: 21.42,
        sellPrice: 21.66,
        tradeSizeUsd: 2500,
        buyFeePct: 0.2,
        sellFeePct: 0.1,
        withdrawalFeeUsd: 4.9,
        networkFeeUsd: 1.8,
        transferNetwork: "Ethereum ERC-20",
        estimatedTransferMinutes: 5,
        availableLiquidityUsd: 41200,
        isPrimary: true,
      }),
      buildRoute({
        id: "link-binance-uniswap",
        label: "Binance → Uniswap v3",
        buyExchange: "Binance",
        sellExchange: "Uniswap v3",
        buyVenueType: "CEX",
        sellVenueType: "DEX",
        buyPrice: 21.46,
        sellPrice: 21.65,
        tradeSizeUsd: 2500,
        buyFeePct: 0.1,
        sellFeePct: 0.3,
        withdrawalFeeUsd: 1.1,
        networkFeeUsd: 0.35,
        transferNetwork: "Arbitrum One",
        estimatedTransferMinutes: 2,
        availableLiquidityUsd: 54800,
      }),
    ],
  },
  {
    pair: "ARB/USDT",
    symbol: "ARB",
    name: "Arbitrum",
    routes: [
      buildRoute({
        id: "arb-uniswap-camelot",
        label: "Uniswap v3 → Camelot DEX",
        buyExchange: "Uniswap v3",
        sellExchange: "Camelot DEX",
        buyVenueType: "DEX",
        sellVenueType: "DEX",
        buyPrice: 0.914,
        sellPrice: 0.9235,
        tradeSizeUsd: 2000,
        buyFeePct: 0.05,
        sellFeePct: 0.25,
        withdrawalFeeUsd: 0.0,
        networkFeeUsd: 0.38,
        transferNetwork: "Arbitrum One",
        estimatedTransferMinutes: 1,
        availableLiquidityUsd: 29800,
        isPrimary: true,
      }),
      buildRoute({
        id: "arb-okx-uniswap",
        label: "OKX → Uniswap v3",
        buyExchange: "OKX",
        sellExchange: "Uniswap v3",
        buyVenueType: "CEX",
        sellVenueType: "DEX",
        buyPrice: 0.9155,
        sellPrice: 0.9225,
        tradeSizeUsd: 2000,
        buyFeePct: 0.1,
        sellFeePct: 0.05,
        withdrawalFeeUsd: 0.45,
        networkFeeUsd: 0.22,
        transferNetwork: "Arbitrum One",
        estimatedTransferMinutes: 2,
        availableLiquidityUsd: 64000,
      }),
    ],
  },
];
