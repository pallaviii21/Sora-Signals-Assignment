"use client";

import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react";
import { formatPercent, formatQuantity, formatUsd } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { ProfitCalculationResult } from "@/types/market";

interface ProfitBreakdownProps {
  result: ProfitCalculationResult;
  tradeAmount: number;
}

export function ProfitBreakdown({ result, tradeAmount }: ProfitBreakdownProps) {
  if (!result.isValid) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-[12px] border border-border-subtle bg-bg-primary/60 p-6 text-center"
      >
        <AlertTriangle className="h-6 w-6 text-warning" aria-hidden="true" />
        <p className="mt-3 font-display text-base font-semibold text-text-primary">
          Adjust simulator inputs
        </p>
        <p className="mt-1 max-w-sm text-sm text-text-secondary">
          {result.errorMessage ?? "Enter valid positive numbers to calculate estimated net profit."}
        </p>
      </div>
    );
  }

  const isPositiveNet = result.netProfit >= 0;

  // Waterfall scaling relative to the largest magnitude bar
  const maxMagnitude = Math.max(
    Math.abs(result.grossProfit),
    result.totalFees,
    Math.abs(result.netProfit),
    1
  );

  // Build progressive waterfall steps
  const steps = [
    {
      id: "gross",
      label: "Gross profit",
      sublabel: `${formatPercent(result.grossSpreadPct, { signed: true })} spread`,
      value: result.grossProfit,
      displayValue: formatUsd(result.grossProfit, { signed: true }),
      tone: "champagne" as const,
      start: 0,
      end: Math.max(result.grossProfit, 0),
    },
    {
      id: "trading",
      label: "Trading fees",
      sublabel: "Buy + sell leg fees",
      value: -result.tradingFees,
      displayValue: `-${formatUsd(result.tradingFees)}`,
      tone: "negative" as const,
      start: Math.max(result.grossProfit - result.tradingFees, 0),
      end: Math.max(result.grossProfit, 0),
    },
    {
      id: "withdrawal",
      label: "Withdrawal fee",
      sublabel: "Exchange exit charge",
      value: -result.withdrawalCost,
      displayValue: `-${formatUsd(result.withdrawalCost)}`,
      tone: "negative" as const,
      start: Math.max(result.grossProfit - result.tradingFees - result.withdrawalCost, 0),
      end: Math.max(result.grossProfit - result.tradingFees, 0),
    },
    {
      id: "network",
      label: "Network fee",
      sublabel: "On-chain transfer gas",
      value: -result.networkCost,
      displayValue: `-${formatUsd(result.networkCost)}`,
      tone: "negative" as const,
      start: Math.max(result.netProfit, 0),
      end: Math.max(result.grossProfit - result.tradingFees - result.withdrawalCost, 0),
    },
    {
      id: "net",
      label: "Estimated net profit",
      sublabel: `${formatPercent(result.netRoiPct, { signed: true })} est. ROI`,
      value: result.netProfit,
      displayValue: formatUsd(result.netProfit, { signed: true }),
      tone: isPositiveNet ? ("positive" as const) : ("negative" as const),
      start: 0,
      end: Math.abs(result.netProfit),
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-6" aria-live="polite">
      {/* Prominent Net Result Header */}
      <div
        className={cn(
          "rounded-[12px] border p-5",
          isPositiveNet
            ? "border-positive/30 bg-[var(--surface-tint-positive)]"
            : "border-negative/30 bg-[var(--surface-tint-negative)]"
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-text-secondary">
              {isPositiveNet ? (
                <TrendingUp className="h-4 w-4 text-positive" aria-hidden="true" />
              ) : (
                <TrendingDown className="h-4 w-4 text-negative" aria-hidden="true" />
              )}
              <span>Estimated net result</span>
            </div>
            <div
              className={cn(
                "mt-2 font-mono text-3xl font-semibold tabular-nums sm:text-4xl",
                isPositiveNet ? "text-positive" : "text-negative"
              )}
            >
              {formatUsd(result.netProfit, { signed: true })}
            </div>
          </div>

          <div className="text-left sm:text-right">
            <div className="text-xs text-text-secondary">Estimated net ROI</div>
            <div
              className={cn(
                "mt-1 font-mono text-xl font-semibold tabular-nums",
                isPositiveNet ? "text-positive" : "text-negative"
              )}
            >
              {formatPercent(result.netRoiPct, { signed: true })}
            </div>
            <div className="mt-1 font-mono text-xs text-text-secondary">
              Qty: {formatQuantity(result.quantity, "units")} on {formatUsd(tradeAmount, { decimals: 0 })}
            </div>
          </div>
        </div>
      </div>

      {/* Waterfall Visualization */}
      <div className="space-y-3" role="region" aria-label="Profit and fee deduction waterfall">
        <div className="flex items-center justify-between text-xs font-medium text-text-secondary">
          <span>Waterfall breakdown</span>
          <span className="font-mono">Gross → Deductions → Net</span>
        </div>

        <div className="space-y-3">
          {steps.map((step) => {
            const widthPct = Math.max(
              Math.min((Math.abs(step.value) / maxMagnitude) * 100, 100),
              step.value === 0 ? 2 : 5
            );
            const leftPct =
              step.id === "gross" || step.id === "net"
                ? 0
                : Math.min((step.start / maxMagnitude) * 100, 95);

            const barColor =
              step.tone === "champagne"
                ? "bg-brand-accent"
                : step.tone === "positive"
                  ? "bg-positive"
                  : "bg-negative/80";

            return (
              <div key={step.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <div>
                    <span className="font-medium text-text-primary">{step.label}</span>
                    <span className="ml-2 text-text-secondary">{step.sublabel}</span>
                  </div>
                  <span
                    className={cn(
                      "font-mono font-medium tabular-nums",
                      step.tone === "champagne"
                        ? "text-accent-text"
                        : step.tone === "positive"
                          ? "text-positive"
                          : "text-negative"
                    )}
                  >
                    {step.displayValue}
                  </span>
                </div>

                <div className="relative h-3 w-full overflow-hidden rounded-[4px] bg-bg-secondary">
                  <div
                    className={cn(
                      "absolute top-0 bottom-0 rounded-[4px] transition-all duration-300",
                      barColor
                    )}
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Numeric Ledger */}
      <dl className="grid grid-cols-2 gap-3 border-t border-border-subtle pt-4 text-xs sm:grid-cols-4">
        <div>
          <dt className="text-text-secondary">Buy fee</dt>
          <dd className="mt-0.5 font-mono font-medium tabular-nums text-text-primary">
            -{formatUsd(result.buyFee)}
          </dd>
        </div>
        <div>
          <dt className="text-text-secondary">Sell fee</dt>
          <dd className="mt-0.5 font-mono font-medium tabular-nums text-text-primary">
            -{formatUsd(result.sellFee)}
          </dd>
        </div>
        <div>
          <dt className="text-text-secondary">Total fees</dt>
          <dd className="mt-0.5 font-mono font-medium tabular-nums text-negative">
            -{formatUsd(result.totalFees)}
          </dd>
        </div>
        <div>
          <dt className="text-text-secondary">Gross spread</dt>
          <dd className="mt-0.5 font-mono font-medium tabular-nums text-accent-text">
            {formatPercent(result.grossSpreadPct, { signed: true })}
          </dd>
        </div>
      </dl>

      <p className="border-t border-border-subtle pt-3 text-xs leading-relaxed text-text-muted">
        Illustrative estimates only. Actual execution may differ due to market movements,
        liquidity, slippage, and exchange conditions.
      </p>
    </div>
  );
}
