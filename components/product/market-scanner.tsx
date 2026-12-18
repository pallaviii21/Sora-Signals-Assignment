"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { OpportunityDetails } from "@/components/product/opportunity-details";
import {
  formatMarketTypeLabel,
  MARKET_FILTER_OPTIONS,
  OPPORTUNITIES,
} from "@/data/opportunities";
import { formatCompactUsd, formatPercent, formatPrice, formatUsd } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { LiquidityLevel, MarketFilter } from "@/types/market";

type SortDirection = "desc" | "asc";

function LiquidityIndicator({ level, amount }: { level: LiquidityLevel; amount: number }) {
  const tone =
    level === "High"
      ? "text-positive"
      : level === "Medium"
        ? "text-warning"
        : "text-negative";

  const bars = level === "High" ? 3 : level === "Medium" ? 2 : 1;

  return (
    <div className="flex items-center gap-1.5">
      <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={cn(
              "w-[3px] rounded-[1px]",
              step === 1 ? "h-2" : step === 2 ? "h-2.5" : "h-3.5",
              step <= bars
                ? level === "High"
                  ? "bg-positive"
                  : level === "Medium"
                    ? "bg-warning"
                    : "bg-negative"
                : "bg-border-subtle"
            )}
          />
        ))}
      </span>
      <span className={cn("font-mono text-xs tabular-nums", tone)}>{level}</span>
      <span className="hidden font-mono text-[11px] text-text-secondary sm:inline">
        ({formatCompactUsd(amount)})
      </span>
    </div>
  );
}

export function MarketScanner() {
  const [marketFilter, setMarketFilter] = useState<MarketFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [selectedId, setSelectedId] = useState<string>(OPPORTUNITIES[2].id);

  const filteredOpportunities = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return OPPORTUNITIES.filter((opp) => {
      const matchesType = marketFilter === "ALL" || opp.marketType === marketFilter;
      const matchesQuery =
        !query ||
        opp.pair.toLowerCase().includes(query) ||
        opp.buyExchange.toLowerCase().includes(query) ||
        opp.sellExchange.toLowerCase().includes(query) ||
        opp.transferNetwork.toLowerCase().includes(query);
      return matchesType && matchesQuery;
    }).sort((a, b) =>
      sortDirection === "desc"
        ? b.estimatedNetReturnPct - a.estimatedNetReturnPct
        : a.estimatedNetReturnPct - b.estimatedNetReturnPct
    );
  }, [marketFilter, searchQuery, sortDirection]);

  const activeOpportunity =
    filteredOpportunities.find((item) => item.id === selectedId) ??
    filteredOpportunities[0] ??
    null;

  return (
    <div
      className="overflow-hidden rounded-[14px] border border-border-subtle bg-bg-surface shadow-sm"
      aria-label="Interactive arbitrage market scanner"
    >
      {/* Terminal Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-bg-secondary px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-sm font-semibold tracking-tight text-text-primary">
            Arbitrage Market Scanner
          </span>
          <span className="rounded-[6px] border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-[11px] text-text-secondary">
            Illustrative data
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="scanner-search" className="sr-only">
            Search pair or exchange
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-secondary"
              aria-hidden="true"
            />
            <input
              id="scanner-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pair, exchange, or network..."
              className="h-9 w-48 rounded-[8px] border border-border-subtle bg-bg-primary pl-8 pr-3 text-xs text-text-primary placeholder:text-text-muted focus:border-brand-accent sm:w-64"
            />
          </div>
        </div>
      </div>

      {/* Market Type Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle px-4 py-2.5 sm:px-6">
        <div
          role="tablist"
          aria-label="Filter opportunities by venue type"
          className="flex flex-wrap items-center gap-1"
        >
          {MARKET_FILTER_OPTIONS.map((option) => {
            const active = marketFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMarketFilter(option.value)}
                className={cn(
                  "min-h-[34px] rounded-[6px] px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "border border-brand-accent/40 bg-brand-accent-soft text-accent-text"
                    : "border border-transparent text-text-secondary hover:text-text-primary"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSortDirection((prev) => (prev === "desc" ? "asc" : "desc"))}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] border border-border-subtle bg-bg-primary px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary md:hidden"
        >
          <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Net return ({sortDirection === "desc" ? "High–Low" : "Low–High"})</span>
        </button>
      </div>

      {/* Desktop Full-Width Data Table */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border-subtle bg-bg-secondary text-[11px] font-medium uppercase tracking-wider text-text-secondary">
              <th scope="col" className="px-4 py-2.5 sm:px-6">
                Pair
              </th>
              <th scope="col" className="px-3 py-2.5">
                Buy venue
              </th>
              <th scope="col" className="px-3 py-2.5">
                Sell venue
              </th>
              <th scope="col" className="hidden px-3 py-2.5 lg:table-cell">
                Transfer network
              </th>
              <th scope="col" className="px-3 py-2.5 text-right">
                Gross spread
              </th>
              <th
                scope="col"
                aria-sort={sortDirection === "desc" ? "descending" : "ascending"}
                className="px-3 py-2.5 text-right"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSortDirection((prev) => (prev === "desc" ? "asc" : "desc"))
                  }
                  className="inline-flex items-center gap-1 font-medium uppercase tracking-wider text-text-primary transition-colors hover:text-accent-text"
                >
                  <span>Est. net</span>
                  {sortDirection === "desc" ? (
                    <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              </th>
              <th scope="col" className="px-4 py-2.5 sm:px-6">
                Liquidity
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-sm">
            {filteredOpportunities.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-sm text-text-secondary">
                  No illustrative opportunities match &ldquo;{searchQuery}&rdquo;. Try clearing your
                  search or switching market tabs.
                </td>
              </tr>
            ) : (
              filteredOpportunities.map((opp) => {
                const isSelected = activeOpportunity?.id === opp.id;
                const isPositive = opp.estimatedNetReturnPct >= 0;

                return (
                  <tr
                    key={opp.id}
                    onClick={() => setSelectedId(opp.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(opp.id);
                      }
                    }}
                    tabIndex={0}
                    aria-selected={isSelected}
                    className={cn(
                      "cursor-pointer transition-colors duration-150 focus-visible:outline-offset-[-2px]",
                      isSelected
                        ? "bg-brand-accent-soft"
                        : "hover:bg-bg-secondary/60"
                    )}
                  >
                    <td className="px-4 py-3 sm:px-6">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "h-4 w-[3px] rounded-full transition-colors",
                            isSelected ? "bg-brand-accent" : "bg-transparent"
                          )}
                          aria-hidden="true"
                        />
                        <div>
                          <div className="font-mono text-[13px] font-semibold text-text-primary">
                            {opp.pair}
                          </div>
                          <div className="font-mono text-[11px] text-text-secondary">
                            {formatMarketTypeLabel(opp.marketType)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-xs">
                      <div className="font-medium text-text-primary">{opp.buyExchange}</div>
                      <div className="font-mono text-[11px] tabular-nums text-text-secondary">
                        {formatPrice(opp.buyPrice)}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-xs">
                      <div className="font-medium text-text-primary">{opp.sellExchange}</div>
                      <div className="font-mono text-[11px] tabular-nums text-text-secondary">
                        {formatPrice(opp.sellPrice)}
                      </div>
                    </td>
                    <td className="hidden px-3 py-3 text-xs text-text-secondary lg:table-cell">
                      <div>{opp.transferNetwork}</div>
                      <div className="font-mono text-[11px] text-text-muted">
                        ~{opp.estimatedTransferMinutes} min · -{formatUsd(opp.totalFeesUsd)} fees
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-xs tabular-nums text-text-secondary">
                      {formatPercent(opp.grossSpreadPct, { signed: true })}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <div
                        className={cn(
                          "font-mono text-sm font-semibold tabular-nums",
                          isPositive ? "text-positive" : "text-negative"
                        )}
                      >
                        {formatUsd(opp.estimatedNetProfitUsd, { signed: true })}
                      </div>
                      <div
                        className={cn(
                          "font-mono text-[11px] font-medium tabular-nums",
                          isPositive ? "text-positive" : "text-negative"
                        )}
                      >
                        {formatPercent(opp.estimatedNetReturnPct, { signed: true })}
                      </div>
                    </td>
                    <td className="px-4 py-3 sm:px-6">
                      <LiquidityIndicator
                        level={opp.liquidityLevel}
                        amount={opp.availableLiquidityUsd}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Opportunity Cards */}
      <div className="divide-y divide-border-subtle md:hidden">
        {filteredOpportunities.length === 0 ? (
          <div className="px-4 py-8 text-center text-sm text-text-secondary">
            No illustrative opportunities match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          filteredOpportunities.map((opp) => {
            const isSelected = activeOpportunity?.id === opp.id;
            const isPositive = opp.estimatedNetReturnPct >= 0;

            return (
              <button
                key={opp.id}
                type="button"
                onClick={() => setSelectedId(opp.id)}
                aria-pressed={isSelected}
                className={cn(
                  "flex w-full flex-col gap-2 px-4 py-3.5 text-left transition-colors",
                  isSelected
                    ? "bg-brand-accent-soft"
                    : "hover:bg-bg-secondary/60"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-text-primary">
                      {opp.pair}
                    </span>
                    <span className="font-mono text-[11px] text-text-secondary">
                      {formatMarketTypeLabel(opp.marketType)}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "font-mono text-sm font-semibold tabular-nums",
                      isPositive ? "text-positive" : "text-negative"
                    )}
                  >
                    {formatUsd(opp.estimatedNetProfitUsd, { signed: true })}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span>
                    {opp.buyExchange} → {opp.sellExchange}
                  </span>
                  <span className="font-mono tabular-nums">
                    Gross {formatPercent(opp.grossSpreadPct, { signed: true })}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <LiquidityIndicator
                    level={opp.liquidityLevel}
                    amount={opp.availableLiquidityUsd}
                  />
                  <span
                    className={cn(
                      "font-mono text-xs font-medium tabular-nums",
                      isPositive ? "text-positive" : "text-negative"
                    )}
                  >
                    {formatPercent(opp.estimatedNetReturnPct, { signed: true })} net
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Selected Opportunity Details Panel */}
      {activeOpportunity ? <OpportunityDetails opportunity={activeOpportunity} /> : null}
    </div>
  );
}
