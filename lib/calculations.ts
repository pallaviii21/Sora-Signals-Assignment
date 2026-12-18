import type { ProfitCalculationResult, ProfitSimulatorInput } from "@/types/market";

function sanitizeNumber(value: unknown): number {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : NaN;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return NaN;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : NaN;
  }
  return NaN;
}

export function parseNumericInput(raw: string): number {
  const cleaned = raw.replace(/,/g, "").trim();
  if (!cleaned) return NaN;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function emptyResult(errorMessage: string): ProfitCalculationResult {
  return {
    isValid: false,
    errorMessage,
    quantity: 0,
    grossProceeds: 0,
    grossSpreadPct: 0,
    grossProfit: 0,
    buyFee: 0,
    sellFee: 0,
    tradingFees: 0,
    withdrawalCost: 0,
    networkCost: 0,
    totalFees: 0,
    netProfit: 0,
    netRoiPct: 0,
  };
}

/**
 * Computes simplified cross-exchange arbitrage profit metrics.
 * Fee rates are supplied as percentages (e.g. 0.1 for 0.10%) and converted to decimals.
 * Assumes fixed buy/sell prices, sufficient order-book liquidity, and fees paid separately.
 */
export function calculateArbitrageProfit(
  input: Partial<ProfitSimulatorInput>
): ProfitCalculationResult {
  const tradeAmount = sanitizeNumber(input.tradeAmount);
  const buyPrice = sanitizeNumber(input.buyPrice);
  const sellPrice = sanitizeNumber(input.sellPrice);
  const buyFeePct = sanitizeNumber(input.buyFeePct ?? 0);
  const sellFeePct = sanitizeNumber(input.sellFeePct ?? 0);
  const withdrawalFeeUsd = sanitizeNumber(input.withdrawalFeeUsd ?? 0);
  const networkFeeUsd = sanitizeNumber(input.networkFeeUsd ?? 0);

  if (
    Number.isNaN(tradeAmount) ||
    Number.isNaN(buyPrice) ||
    Number.isNaN(sellPrice) ||
    Number.isNaN(buyFeePct) ||
    Number.isNaN(sellFeePct) ||
    Number.isNaN(withdrawalFeeUsd) ||
    Number.isNaN(networkFeeUsd)
  ) {
    return emptyResult("Enter valid numeric values across all fields to simulate returns.");
  }

  if (tradeAmount <= 0) {
    return emptyResult("Trade amount must be greater than $0.");
  }

  if (buyPrice <= 0 || sellPrice <= 0) {
    return emptyResult("Buy and sell prices must be greater than $0.");
  }

  if (buyFeePct < 0 || sellFeePct < 0 || withdrawalFeeUsd < 0 || networkFeeUsd < 0) {
    return emptyResult("Fee amounts and percentages cannot be negative.");
  }

  const buyFeeRate = buyFeePct / 100;
  const sellFeeRate = sellFeePct / 100;

  const quantity = tradeAmount / buyPrice;
  const grossProceeds = quantity * sellPrice;
  const grossSpreadPct = ((sellPrice - buyPrice) / buyPrice) * 100;
  const grossProfit = grossProceeds - tradeAmount;

  const buyFee = tradeAmount * buyFeeRate;
  const sellFee = grossProceeds * sellFeeRate;
  const tradingFees = buyFee + sellFee;
  const withdrawalCost = withdrawalFeeUsd;
  const networkCost = networkFeeUsd;
  const totalFees = buyFee + sellFee + withdrawalCost + networkCost;

  const netProfit = grossProfit - totalFees;
  const netRoiPct = (netProfit / tradeAmount) * 100;

  return {
    isValid: true,
    quantity,
    grossProceeds,
    grossSpreadPct,
    grossProfit,
    buyFee,
    sellFee,
    tradingFees,
    withdrawalCost,
    networkCost,
    totalFees,
    netProfit,
    netRoiPct,
  };
}
