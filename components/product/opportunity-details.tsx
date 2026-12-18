"use client";

import { ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { SpreadChart } from "@/components/product/spread-chart";
import { formatCompactUsd, formatPercent, formatPrice, formatUsd } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { ArbitrageOpportunity, TimeRange } from "@/types/market";

interface OpportunityDetailsProps {
  opportunity: ArbitrageOpportunity;
}

export function OpportunityDetails({ opportunity }: OpportunityDetailsProps) {
  const [range, setRange] = useState<TimeRange>("1H");
  const isPositive = opportunity.estimatedNetProfitUsd >= 0;

  return (
    <div
      className="border-t border-border-subtle bg-bg-elevated p-4 sm:p-5"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-sm font-semibold text-text-primary sm:text-base">
            {opportunity.pair}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-text-secondary">
            <span>{opportunity.buyExchange}</span>
            <ArrowRight className="h-3 w-3 text-accent-text" aria-hidden="true" />
            <span>{opportunity.sellExchange}</span>
          </span>
        </div>

        <span className="font-mono text-[11px] text-text-secondary">
          Ref. size: {formatUsd(opportunity.referenceTradeSizeUsd, { decimals: 0 })}
        </span>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-12">
        {/* Cost & Profit Breakdown */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:grid-cols-3 lg:col-span-7">
          <div>
            <div className="text-text-secondary">Buy price</div>
            <div className="mt-0.5 font-mono text-sm font-medium tabular-nums text-text-primary">
              {formatPrice(opportunity.buyPrice)}
            </div>
          </div>
          <div>
            <div className="text-text-secondary">Sell price</div>
            <div className="mt-0.5 font-mono text-sm font-medium tabular-nums text-text-primary">
              {formatPrice(opportunity.sellPrice)}
            </div>
          </div>
          <div>
            <div className="text-text-secondary">Est. gross profit</div>
            <div className="mt-0.5 font-mono text-sm font-medium tabular-nums text-text-primary">
              {formatUsd(opportunity.estimatedGrossProfitUsd, { signed: true })}
            </div>
          </div>

          <div>
            <div className="text-text-secondary">Trading fees</div>
            <div className="mt-0.5 font-mono tabular-nums text-negative">
              -{formatUsd(opportunity.tradingFeesUsd)}
            </div>
          </div>
          <div>
            <div className="text-text-secondary">Withdrawal fee</div>
            <div className="mt-0.5 font-mono tabular-nums text-negative">
              -{formatUsd(opportunity.withdrawalFeeUsd)}
            </div>
          </div>
          <div>
            <div className="text-text-secondary">Network fee</div>
            <div className="mt-0.5 font-mono tabular-nums text-negative">
              -{formatUsd(opportunity.networkFeeUsd)}
            </div>
          </div>

          <div className="col-span-2 mt-1 flex items-center justify-between rounded-[8px] border border-border-subtle bg-bg-surface px-3 py-2.5 sm:col-span-3">
            <div>
              <div className="text-[11px] font-medium text-text-secondary">
                Estimated net profit
              </div>
              <div
                className={cn(
                  "font-mono text-[15px] font-semibold tabular-nums",
                  isPositive ? "text-positive" : "text-negative"
                )}
              >
                {formatUsd(opportunity.estimatedNetProfitUsd, { signed: true })} (
                {formatPercent(opportunity.estimatedNetReturnPct, { signed: true })})
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-text-secondary">Transfer route</div>
              <div className="font-mono text-xs text-text-primary">
                {opportunity.transferNetwork}
              </div>
            </div>
          </div>

          <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-text-secondary sm:col-span-3">
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Liquidity: {formatCompactUsd(opportunity.availableLiquidityUsd)} (
              {opportunity.orderBookDepthLevels} levels)
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Est. transfer: ~{opportunity.estimatedTransferMinutes} min
            </span>
          </div>
        </div>

        {/* Spread History Mini Chart */}
        <div className="rounded-[10px] border border-border-subtle bg-bg-surface p-3 lg:col-span-5">
          <SpreadChart
            points={opportunity.spreadHistory[range]}
            timeRange={range}
            onTimeRangeChange={setRange}
            height={82}
            title="Spread history"
          />
        </div>
      </div>
    </div>
  );
}
