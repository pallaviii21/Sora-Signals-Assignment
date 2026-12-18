"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PairChart } from "@/components/product/pair-chart";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tooltip } from "@/components/ui/tooltip";
import { OFFICIAL_URLS } from "@/data/navigation";
import { PAIR_TRADING_SETUPS } from "@/data/pair-trading";
import { cn } from "@/lib/utils";

export function PairTradingSection() {
  const [selectedId, setSelectedId] = useState<string>(PAIR_TRADING_SETUPS[0].id);

  const activeSetup =
    PAIR_TRADING_SETUPS.find((item) => item.id === selectedId) ?? PAIR_TRADING_SETUPS[0];

  const legAName = activeSetup.assetA.split(" ")[0];
  const legBName = activeSetup.assetB.split(" ")[0];

  return (
    <section
      id="pair-trading"
      aria-labelledby="pair-trading-heading"
      className="scroll-mt-20 border-y border-border-subtle bg-bg-secondary/45 py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="pair-trading-heading"
          eyebrow="Statistical Arbitrage"
          title="Find relationships beyond individual prices."
          description="Pair trading examines relative price movements between two assets whose valuations have historically moved together — tracking when their ratio stretches away from its statistical mean."
          action={
            <a
              href={OFFICIAL_URLS.pairTrading}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent-text transition-opacity hover:opacity-80"
            >
              <span>Explore Pair Trading Engine</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        <div className="mt-10 overflow-hidden rounded-[16px] border border-border-subtle bg-bg-surface">
          {/* Top Pair Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle bg-bg-secondary px-5 py-4">
            <div
              role="tablist"
              aria-label="Sample cointegrated asset pairs"
              className="flex flex-wrap items-center gap-2"
            >
              {PAIR_TRADING_SETUPS.map((pair) => {
                const selected = pair.id === activeSetup.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(pair.id)}
                    className={cn(
                      "min-h-[38px] rounded-[8px] border px-3.5 font-mono text-xs font-medium transition-colors",
                      selected
                        ? "border-brand-accent bg-brand-accent-soft text-accent-text"
                        : "border-border-subtle bg-bg-surface text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {pair.name}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
              <span className="font-mono text-text-primary">4,962</span>
              <span>monitored cointegrated pairs (platform-stated)</span>
              <Tooltip
                label="Explain cointegration and Z-score"
                content="Cointegration tests whether two asset price series maintain a stable long-run statistical relationship despite short-term drift. Z-score measures how many standard deviations the current ratio sits from its historical mean."
              />
            </div>
          </div>

          {/* Full-width Analytical Grid */}
          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <PairChart setup={activeSetup} />
            </div>

            <div className="flex flex-col justify-between gap-5 border-t border-border-subtle pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="space-y-5">
                <div className="rounded-[12px] border border-border-subtle bg-bg-primary/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-text-secondary">
                      Illustrative Z-score
                    </span>
                    <Tooltip
                      label="Explain Z-score reading"
                      content="A Z-score above +2.0 or below -2.0 indicates the spread is outside two standard deviations of its rolling mean. Mean reversion is not guaranteed; divergences can persist or widen."
                    />
                  </div>
                  <div className="mt-1 font-mono text-3xl font-semibold tabular-nums text-accent-text">
                    {activeSetup.currentZScore >= 0 ? "+" : ""}
                    {activeSetup.currentZScore.toFixed(2)}σ
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-text-secondary">
                    {activeSetup.windowLabel}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[10px] border border-border-subtle bg-bg-primary/60 p-3">
                    <div className="text-[11px] text-text-secondary">{legAName} leg</div>
                    <div
                      className={cn(
                        "mt-1 font-mono text-sm font-semibold",
                        activeSetup.suggestedLegA === "Long" ? "text-positive" : "text-negative"
                      )}
                    >
                      {activeSetup.suggestedLegA} {legAName}
                    </div>
                  </div>
                  <div className="rounded-[10px] border border-border-subtle bg-bg-primary/60 p-3">
                    <div className="text-[11px] text-text-secondary">{legBName} leg</div>
                    <div
                      className={cn(
                        "mt-1 font-mono text-sm font-semibold",
                        activeSetup.suggestedLegB === "Long" ? "text-positive" : "text-negative"
                      )}
                    >
                      {activeSetup.suggestedLegB} {legBName}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-text-primary">
                    Understanding mean reversion
                  </h3>
                  <p className="text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                    {activeSetup.summary}
                  </p>
                </div>
              </div>

              <p className="border-t border-border-subtle pt-3 text-[11px] leading-relaxed text-text-muted">
                Illustrative statistical series. Historical cointegration does not guarantee future
                convergence or profitability.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
