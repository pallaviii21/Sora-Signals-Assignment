"use client";

import { ArrowRight, ArrowUpDown, Bell, Bookmark, Sparkles } from "lucide-react";
import { useState } from "react";
import { ExecutionRoute } from "@/components/product/execution-route";
import { OrderBookPreview } from "@/components/product/order-book";
import { SpreadChart } from "@/components/product/spread-chart";
import { SignalAnalysisIllustration } from "@/components/visuals/system-illustrations";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { OPPORTUNITIES } from "@/data/opportunities";
import { formatPercent, formatUsd } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { TimeRange } from "@/types/market";

const ALT_ROUTES = [
  {
    route: "Raydium → Gate.io",
    network: "Solana Mainnet",
    grossPct: 1.49,
    netPct: 1.14,
    note: "Lowest fee drag",
  },
  {
    route: "Bybit → OKX",
    network: "Solana Mainnet",
    grossPct: 0.84,
    netPct: 0.61,
    note: "Deepest CEX liquidity",
  },
  {
    route: "HTX → Uniswap v3",
    network: "Wrapped Bridge",
    grossPct: 0.72,
    netPct: 0.18,
    note: "Higher gas & bridge fee",
  },
] as const;

export function MarketIntelligenceSection() {
  const [chartRange, setChartRange] = useState<TimeRange>("4H");
  const [screenerSortByNet, setScreenerSortByNet] = useState(true);
  const [screenerVenueFilter, setScreenerVenueFilter] = useState<"ALL" | "HYBRID">("ALL");

  const ethOpp = OPPORTUNITIES[1];

  const miniScreenerRows = OPPORTUNITIES.filter((opp) =>
    screenerVenueFilter === "ALL" ? true : opp.marketType === "CEX_DEX" || opp.marketType === "DEX_CEX"
  )
    .slice()
    .sort((a, b) =>
      screenerSortByNet
        ? b.estimatedNetReturnPct - a.estimatedNetReturnPct
        : b.grossSpreadPct - a.grossSpreadPct
    )
    .slice(0, 4);

  return (
    <section
      id="market-intelligence"
      aria-labelledby="market-intelligence-heading"
      className="scroll-mt-20 py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="market-intelligence-heading"
          eyebrow="Intelligence Suite"
          title="More than a spread scanner."
          description="Every spread is evaluated alongside order book depth, historical behavior, transfer paths, statistical signals, and automated alerts."
        />

        {/* Asymmetric 12-col editorial bento with varied miniature interfaces */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Card 1: Order Book Depth (Wide 7 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-7">
            <div className="mb-5">
              <h3 className="font-display text-xl font-semibold text-text-primary">
                Order book depth
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Inspect up to 50 levels of bid and ask liquidity to estimate realistic fill capacity.
              </p>
            </div>
            <OrderBookPreview />
          </article>

          {/* Card 2: Spread History (5 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-5">
            <div className="mb-5">
              <h3 className="font-display text-xl font-semibold text-text-primary">
                Spread history
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Track whether a price discrepancy is widening or normalizing before entering.
              </p>
            </div>
            <div className="rounded-[10px] border border-border-subtle bg-bg-primary/60 p-4">
              <SpreadChart
                points={ethOpp.spreadHistory[chartRange]}
                timeRange={chartRange}
                onTimeRangeChange={setChartRange}
                height={128}
                title="ETH/USDT · Bybit → Uniswap"
              />
            </div>
          </article>

          {/* Card 3: Fee-Aware Analysis (5 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-5">
            <div className="mb-5">
              <h3 className="font-display text-xl font-semibold text-text-primary">
                Fee-aware breakdowns
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Compare gross spread vs. net return after taker, withdrawal, and gas deductions.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[10px] border border-border-subtle bg-bg-primary/60 p-4">
                <div className="font-mono text-xs text-text-secondary">AVAX/USDT · $1,000</div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">Gross</span>
                  <span className="font-mono text-sm font-medium text-accent-text">+0.39%</span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">Fees</span>
                  <span className="font-mono text-sm text-negative">-{formatUsd(6.51)}</span>
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t border-border-subtle pt-2">
                  <span className="text-xs font-medium text-text-primary">Net</span>
                  <span className="font-mono text-sm font-semibold text-negative">
                    -{formatUsd(2.62)}
                  </span>
                </div>
              </div>

              <div className="rounded-[10px] border border-brand-accent/40 bg-brand-accent-soft/70 p-4">
                <div className="font-mono text-xs text-text-secondary">SOL/USDT · $5,000</div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">Gross</span>
                  <span className="font-mono text-sm font-medium text-accent-text">+1.49%</span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">Fees</span>
                  <span className="font-mono text-sm text-negative">-{formatUsd(17.69)}</span>
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t border-border-subtle pt-2">
                  <span className="text-xs font-medium text-text-primary">Net</span>
                  <span className="font-mono text-sm font-semibold text-positive">
                    +{formatUsd(56.95)}
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Card 4: Execution Planner (Wide 7 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-7">
            <div className="mb-5">
              <h3 className="font-display text-xl font-semibold text-text-primary">
                Execution route planning
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Verify matching deposit networks, transfer durations, and liquidity checkpoints before moving funds.
              </p>
            </div>
            <ExecutionRoute />
          </article>

          {/* Card 5: Pair Trading Mini Module (4 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  Pair trading signals
                </h3>
                <span className="font-mono text-xs font-semibold text-accent-text">+2.18σ</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                Track cointegrated relative-value spreads and ±2σ mean-reversion bands.
              </p>
              <div className="mt-4 rounded-[10px] border border-border-subtle bg-bg-primary/60 p-3">
                <SignalAnalysisIllustration />
              </div>
            </div>
            <a
              href="#pair-trading"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent-text hover:underline"
            >
              <span>Inspect pair trading chart</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>

          {/* Card 6: Alerts & Watchlists Mini Module (4 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  Alerts &amp; watchlists
                </h3>
                <div className="flex items-center gap-1.5 text-accent-text">
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                Route custom threshold notifications to Telegram, email, or JSON webhooks.
              </p>
              <div className="mt-4 space-y-2 rounded-[10px] border border-border-subtle bg-bg-primary/60 p-3 font-mono text-[11px]">
                <div className="flex items-center justify-between text-text-primary">
                  <span>SOL/USDT ≥ 0.85%</span>
                  <span className="text-positive">Matched</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>ETH/USDT ≥ 0.65%</span>
                  <span className="text-accent-text">Webhook</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>BTC/USDT ≥ 0.35%</span>
                  <span>Telegram</span>
                </div>
              </div>
            </div>
            <a
              href="#alerts"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent-text hover:underline"
            >
              <span>Preview alert channels</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>

          {/* Card 7: SoraPilot AI Mini Module (4 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  SoraPilot AI
                </h3>
                <Sparkles className="h-4 w-4 text-accent-text" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                Query routes, fee drag, and CEX ↔ DEX spreads in plain language.
              </p>
              <div className="mt-4 space-y-2 rounded-[10px] border border-border-subtle bg-bg-primary/60 p-3 text-xs">
                <div className="font-mono text-[11px] text-accent-text">
                  &ldquo;Compare net returns across SOL routes&rdquo;
                </div>
                <div className="border-t border-border-subtle pt-2 text-[11px] text-text-secondary">
                  Raydium → Gate.io yields +1.14% net vs. +0.61% on Bybit → OKX.
                </div>
              </div>
            </div>
            <a
              href="#sorapilot"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent-text hover:underline"
            >
              <span>Try SoraPilot demo</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>

          {/* Card 8: Compact Screener Snapshot (6 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4">
              <h3 className="font-display text-xl font-semibold text-text-primary">
                Net-ranked screener view
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Toggle between gross spread and estimated net return ranking across venue types.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-[6px] border border-border-subtle bg-bg-primary p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setScreenerVenueFilter("ALL")}
                    className={cn(
                      "rounded-[4px] px-2.5 py-1 transition-colors",
                      screenerVenueFilter === "ALL"
                        ? "bg-brand-accent-soft text-accent-text"
                        : "text-text-secondary"
                    )}
                  >
                    All routes
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreenerVenueFilter("HYBRID")}
                    className={cn(
                      "rounded-[4px] px-2.5 py-1 transition-colors",
                      screenerVenueFilter === "HYBRID"
                        ? "bg-brand-accent-soft text-accent-text"
                        : "text-text-secondary"
                    )}
                  >
                    CEX ↔ DEX
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setScreenerSortByNet((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-text hover:underline"
                >
                  <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  <span>Sort: {screenerSortByNet ? "Net %" : "Gross %"}</span>
                </button>
              </div>

              <div className="divide-y divide-border-subtle rounded-[10px] border border-border-subtle bg-bg-primary/50">
                {miniScreenerRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-mono font-medium text-text-primary">{row.pair}</div>
                      <div className="text-[11px] text-text-secondary">
                        {row.buyExchange} → {row.sellExchange}
                      </div>
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <div
                        className={cn(
                          "font-semibold",
                          row.estimatedNetReturnPct >= 0 ? "text-positive" : "text-negative"
                        )}
                      >
                        {formatPercent(row.estimatedNetReturnPct, { signed: true })} net
                      </div>
                      <div className="text-[11px] text-text-secondary">
                        {formatPercent(row.grossSpreadPct, { signed: true })} gross
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Card 9: Alternative Routes (6 cols) */}
          <article className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4">
              <h3 className="font-display text-xl font-semibold text-text-primary">
                Alternative routes
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Compare multiple exchange combinations for SOL/USDT on the same snapshot.
              </p>
            </div>

            <div className="space-y-2.5">
              {ALT_ROUTES.map((item, idx) => (
                <div
                  key={item.route}
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-xs",
                    idx === 0
                      ? "border-brand-accent/45 bg-brand-accent-soft/70"
                      : "border-border-subtle bg-bg-primary/50"
                  )}
                >
                  <div>
                    <div className="font-medium text-text-primary">{item.route}</div>
                    <div className="text-[11px] text-text-secondary">
                      {item.network} · {item.note}
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="font-semibold text-positive">
                      {formatPercent(item.netPct, { signed: true })} net
                    </div>
                    <div className="text-[11px] text-text-secondary">
                      {formatPercent(item.grossPct, { signed: true })} gross
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
