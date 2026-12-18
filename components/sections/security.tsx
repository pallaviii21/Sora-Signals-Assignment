"use client";

import { Globe, KeyRound, RefreshCw, Shield, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { ExecutionRoute } from "@/components/product/execution-route";
import { NonCustodialSecurityIllustration } from "@/components/visuals/system-illustrations";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SAMPLE_REGIONS, SUPPORTED_EXCHANGES } from "@/data/exchanges";
import { cn } from "@/lib/utils";

const TRUST_CAPABILITIES = [
  {
    icon: Shield,
    title: "Funds stay in your accounts",
    description:
      "Non-custodial architecture means SoraSignals never holds user deposits or sits between you and your exchanges.",
  },
  {
    icon: KeyRound,
    title: "No exchange API keys required",
    description:
      "As stated by the platform, you can monitor spreads, depth, and routes without connecting private API credentials.",
  },
  {
    icon: SlidersHorizontal,
    title: "Fee, network & depth checks",
    description:
      "Each opportunity pairs supported transfer networks and order book depth with alternative route comparisons.",
  },
] as const;

export function SecuritySection() {
  const [regionCode, setRegionCode] = useState<string>("GLOBAL");
  const [refreshCount, setRefreshCount] = useState<number>(0);

  const visibleVenues = SUPPORTED_EXCHANGES.map((venue) => {
    const isRestricted =
      regionCode !== "GLOBAL" && venue.restrictedRegions.includes(regionCode);
    return { ...venue, isRestricted };
  });

  const activeRegionLabel =
    SAMPLE_REGIONS.find((r) => r.code === regionCode)?.label ?? "All venues";

  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="scroll-mt-20 border-t border-border-subtle py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="security-heading"
          eyebrow="Security & Execution Controls"
          title="Your capital. Your decisions."
          description="SoraSignals provides analytical visibility across routes, fees, and regional availability while leaving custody and trade execution entirely in your hands."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Non-custodial principles */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-[12px] border border-border-subtle bg-bg-surface p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-text-secondary">
                <span>CUSTODY ISOLATION MODEL</span>
                <span className="text-accent-text">Read-only intelligence</span>
              </div>
              <NonCustodialSecurityIllustration />
            </div>

            {TRUST_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-3.5 rounded-[12px] border border-border-subtle bg-bg-surface p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-border-subtle bg-bg-elevated text-accent-text">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="rounded-[12px] border border-border-subtle bg-bg-secondary/60 p-4 text-xs leading-relaxed text-text-secondary">
              <strong className="font-medium text-text-primary">Risk note:</strong> Non-custodial
              intelligence reduces counterparty exposure to the scanner itself, but does not
              eliminate market volatility, transfer congestion, slippage, or exchange-level risks.
            </div>
          </div>

          {/* Right: Execution Route + Regional Filter + On-Demand Refresh Demo */}
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    Execution route &amp; on-demand refresh
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Verify route assumptions before acting in your own accounts.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setRefreshCount((c) => c + 1)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] border border-border-subtle bg-bg-primary px-3 text-xs font-medium text-text-primary transition-colors hover:border-brand-accent"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                  <span>
                    {refreshCount === 0
                      ? "Simulate on-demand refresh"
                      : `Refreshed snapshot (#${refreshCount})`}
                  </span>
                </button>
              </div>

              <ExecutionRoute
                asset="SOL/USDT"
                buyVenue="Raydium (DEX)"
                buyPrice={refreshCount % 2 === 1 ? 184.28 : 184.2}
                network="Solana Mainnet"
                sellVenue="Gate.io (CEX)"
                sellPrice={refreshCount % 2 === 1 ? 187.02 : 186.95}
                estimatedFeesUsd={17.69}
                transferDurationMin={1}
                liquidityUsd={92500}
              />
            </div>

            {/* Regional Filter Demonstration */}
            <div className="rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-text-primary">
                    Country-specific exchange filtering
                  </h3>
                </div>

                <div className="w-full sm:w-64">
                  <label htmlFor="region-filter-select" className="sr-only">
                    Select illustrative region filter
                  </label>
                  <select
                    id="region-filter-select"
                    value={regionCode}
                    onChange={(e) => setRegionCode(e.target.value)}
                    className="h-10 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-3 text-xs text-text-primary focus:border-brand-accent"
                  >
                    {SAMPLE_REGIONS.map((region) => (
                      <option key={region.code} value={region.code}>
                        {region.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {visibleVenues.map((venue) => (
                  <div
                    key={venue.id}
                    className={cn(
                      "rounded-[8px] border px-3 py-2 text-xs transition-colors",
                      venue.isRestricted
                        ? "border-warning/40 bg-[var(--surface-tint-warning)] text-text-secondary"
                        : "border-border-subtle bg-bg-primary/60 text-text-primary"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-medium">{venue.name}</span>
                      <span className="font-mono text-[10px] text-text-secondary">
                        {venue.kind}
                      </span>
                    </div>
                    <div
                      className={cn(
                        "mt-1 font-mono text-[10px]",
                        venue.isRestricted ? "text-warning" : "text-positive"
                      )}
                    >
                      {venue.isRestricted ? "Excluded by filter" : "Eligible"}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-text-muted">
                Filter active: {activeRegionLabel}. Regional restrictions shown here are
                illustrative only unless independently verified against each exchange&rsquo;s current
                terms of service.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
