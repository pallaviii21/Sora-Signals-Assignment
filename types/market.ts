export type MarketType = "CEX_CEX" | "CEX_DEX" | "DEX_CEX" | "DEX_DEX";

export type MarketFilter = "ALL" | MarketType;

export type VenueKind = "CEX" | "DEX";

export type LiquidityLevel = "High" | "Medium" | "Low";

export type TimeRange = "1H" | "4H" | "24H";

export interface SpreadHistoryPoint {
  time: string;
  spreadPct: number;
}

export interface ArbitrageOpportunity {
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
  grossSpreadPct: number;
  estimatedGrossProfitUsd: number;
  buyFeeUsd: number;
  sellFeeUsd: number;
  tradingFeesUsd: number;
  withdrawalFeeUsd: number;
  networkFeeUsd: number;
  totalFeesUsd: number;
  estimatedNetProfitUsd: number;
  estimatedNetReturnPct: number;
  transferNetwork: string;
  estimatedTransferMinutes: number;
  availableLiquidityUsd: number;
  liquidityLevel: LiquidityLevel;
  orderBookDepthLevels: number;
  spreadHistory: Record<TimeRange, SpreadHistoryPoint[]>;
}

export interface ProfitSimulatorInput {
  tradeAmount: number;
  buyPrice: number;
  sellPrice: number;
  buyFeePct: number;
  sellFeePct: number;
  withdrawalFeeUsd: number;
  networkFeeUsd: number;
}

export interface ProfitCalculationResult {
  isValid: boolean;
  errorMessage?: string;
  quantity: number;
  grossProceeds: number;
  grossSpreadPct: number;
  grossProfit: number;
  buyFee: number;
  sellFee: number;
  tradingFees: number;
  withdrawalCost: number;
  networkCost: number;
  totalFees: number;
  netProfit: number;
  netRoiPct: number;
}

export interface ExchangeVenue {
  id: string;
  name: string;
  kind: VenueKind;
  regionNotes: string;
  restrictedRegions: string[];
  typicalTakerFeePct: number;
}

export interface PairTradingSeriesPoint {
  label: string;
  assetAPrice: number;
  assetBPrice: number;
  zScore: number;
}

export interface PairTradingSetup {
  id: string;
  name: string;
  assetA: string;
  assetB: string;
  currentZScore: number;
  historicalMeanSpread: string;
  upperBand: number;
  lowerBand: number;
  suggestedLegA: "Long" | "Short";
  suggestedLegB: "Long" | "Short";
  windowLabel: string;
  summary: string;
  series: PairTradingSeriesPoint[];
}

export interface AiOpportunityCard {
  pair: string;
  route: string;
  marketTypeLabel: string;
  estimatedNetReturnPct: string;
  estimatedNetUsd: string;
  feesNote: string;
  liquidityNote: string;
}

export interface AiDemoPrompt {
  id: string;
  prompt: string;
  explanation: string;
  contextNote: string;
  opportunities: AiOpportunityCard[];
}

export interface PricingTier {
  id: "explorer" | "starter" | "pro";
  name: string;
  priceMonthly: number;
  priceLabel: string;
  tagline: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

export interface PricingComparisonRow {
  feature: string;
  category: string;
  explorer: string;
  starter: string;
  pro: string;
}

export interface FaqItem {
  id: string;
  category: "Fundamentals" | "Calculations & Data" | "Security & Execution" | "Plans & Alerts";
  question: string;
  answer: string;
}
