"use client";

import { ArrowRight, Clock, Layers } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { AssetBadge } from "@/components/visuals/asset-badge";
import { EXCHANGE_NETWORK_ASSETS } from "@/data/exchange-routes";
import { formatCompactUsd, formatPercent, formatPrice, formatUsd } from "@/lib/formatters";
import { cn } from "@/lib/utils";

export function ExchangeNetwork() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedPair, setSelectedPair] = useState<string>(EXCHANGE_NETWORK_ASSETS[0].pair);
  const [selectedRouteId, setSelectedRouteId] = useState<string>(
    EXCHANGE_NETWORK_ASSETS[0].routes[0].id
  );

  const assetGroup =
    EXCHANGE_NETWORK_ASSETS.find((item) => item.pair === selectedPair) ??
    EXCHANGE_NETWORK_ASSETS[0];

  const activeRoute =
    assetGroup.routes.find((route) => route.id === selectedRouteId) ?? assetGroup.routes[0];

  function handleSelectAsset(pair: string) {
    setSelectedPair(pair);
    const nextGroup = EXCHANGE_NETWORK_ASSETS.find((g) => g.pair === pair);
    if (nextGroup && nextGroup.routes[0]) {
      setSelectedRouteId(nextGroup.routes[0].id);
    }
  }

  const isPositive = activeRoute.estimatedNetProfitUsd >= 0;

  return (
    <div className="overflow-hidden rounded-[16px] border border-border-subtle bg-bg-surface">
      {/* Asset Selector Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-bg-secondary px-4 py-3.5 sm:px-6">
        <div
          role="tablist"
          aria-label="Select cryptocurrency to inspect exchange routes"
          className="flex flex-wrap items-center gap-1.5"
        >
          {EXCHANGE_NETWORK_ASSETS.map((asset) => {
            const selected = asset.pair === assetGroup.pair;
            return (
              <button
                key={asset.pair}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectAsset(asset.pair)}
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-2 rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors",
                  selected
                    ? "border-brand-accent/45 bg-brand-accent-soft text-accent-text"
                    : "border-border-subtle bg-bg-surface text-text-secondary hover:text-text-primary"
                )}
              >
                <AssetBadge symbol={asset.symbol} className="h-5 w-5 rounded-[5px]" />
                <span className="font-mono">{asset.pair}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] text-text-secondary">
          Illustrative routing · Ref. size{" "}
          {formatUsd(activeRoute.tradeSizeUsd, { decimals: 0 })}
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Left/Center: Interactive SVG Exchange Topology */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-[12px] border border-border-subtle bg-bg-primary/50 p-4">
            <svg
              viewBox="0 0 560 250"
              fill="none"
              className="h-auto w-full"
              role="img"
              aria-label={`Exchange network diagram for ${assetGroup.pair} highlighting ${activeRoute.buyExchange} to ${activeRoute.sellExchange} via ${activeRoute.transferNetwork}`}
            >
              {/* Grid lines */}
              <line x1="20" y1="125" x2="540" y2="125" stroke="var(--chart-grid)" strokeDasharray="3 4" />
              <line x1="280" y1="20" x2="280" y2="230" stroke="var(--chart-grid)" strokeDasharray="3 4" />

              {/* Alternative Inactive Route Curves */}
              {assetGroup.routes.map((route, index) => {
                const isSelected = route.id === activeRoute.id;
                const yOffset = index === 0 ? 52 : index === 1 ? 125 : 198;
                const pathD = `M 136 ${yOffset} C 200 ${yOffset}, 212 125, 250 125 L 310 125 C 348 125, 360 ${yOffset}, 424 ${yOffset}`;

                return (
                  <g key={route.id}>
                    <path
                      d={pathD}
                      stroke={isSelected ? "var(--brand-accent)" : "var(--border-strong)"}
                      strokeOpacity={isSelected ? 1 : 0.45}
                      strokeWidth={isSelected ? 2.4 : 1.25}
                      strokeDasharray={isSelected ? undefined : "4 4"}
                    />
                    {isSelected && !prefersReducedMotion ? (
                      <motion.circle
                        r="4"
                        fill="var(--brand-accent)"
                        initial={{ cx: 136, cy: yOffset }}
                        animate={{
                          cx: [136, 210, 280, 350, 424],
                          cy: [yOffset, (yOffset + 125) / 2, 125, (yOffset + 125) / 2, yOffset],
                        }}
                        transition={{
                          duration: 2.4,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    ) : null}

                    {/* Buy Node */}
                    <g
                      onClick={() => setSelectedRouteId(route.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="18"
                        y={yOffset - 20}
                        width="118"
                        height="40"
                        rx="8"
                        fill="var(--bg-surface)"
                        stroke={isSelected ? "var(--brand-accent)" : "var(--border-subtle)"}
                        strokeWidth={isSelected ? 1.7 : 1}
                      />
                      <text
                        x="30"
                        y={yOffset - 3}
                        fill="var(--text-primary)"
                        fontSize="11.5"
                        fontWeight="600"
                        fontFamily="var(--font-sans)"
                      >
                        {route.buyExchange}
                      </text>
                      <text
                        x="30"
                        y={yOffset + 12}
                        fill="var(--text-secondary)"
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                      >
                        {route.buyVenueType} · {formatPrice(route.buyPrice)}
                      </text>
                    </g>

                    {/* Sell Node */}
                    <g
                      onClick={() => setSelectedRouteId(route.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="424"
                        y={yOffset - 20}
                        width="118"
                        height="40"
                        rx="8"
                        fill="var(--bg-surface)"
                        stroke={isSelected ? "var(--status-positive)" : "var(--border-subtle)"}
                        strokeWidth={isSelected ? 1.7 : 1}
                      />
                      <text
                        x="436"
                        y={yOffset - 3}
                        fill="var(--text-primary)"
                        fontSize="11.5"
                        fontWeight="600"
                        fontFamily="var(--font-sans)"
                      >
                        {route.sellExchange}
                      </text>
                      <text
                        x="436"
                        y={yOffset + 12}
                        fill={isSelected ? "var(--status-positive)" : "var(--text-secondary)"}
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                      >
                        {formatPercent(route.estimatedNetReturnPct, { signed: true })} net
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Center Settlement & Fee Bridge Hub */}
              <rect
                x="222"
                y="96"
                width="116"
                height="58"
                rx="10"
                fill="var(--brand-accent-soft)"
                stroke="var(--brand-accent)"
                strokeWidth="1.5"
              />
              <text
                x="280"
                y="117"
                textAnchor="middle"
                fill="var(--accent-text)"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                SETTLEMENT
              </text>
              <text
                x="280"
                y="134"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {activeRoute.transferNetwork.split(" ")[0]}
              </text>
              <text
                x="280"
                y="147"
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                ~{activeRoute.estimatedTransferMinutes} min
              </text>
            </svg>
          </div>

          {/* Route Comparison Selector Cards */}
          <div>
            <div className="mb-2 text-xs font-medium text-text-secondary">
              Compare routes for {assetGroup.pair}
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {assetGroup.routes.map((route) => {
                const isSelected = route.id === activeRoute.id;
                const pos = route.estimatedNetProfitUsd >= 0;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setSelectedRouteId(route.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "rounded-[10px] border p-3 text-left transition-colors",
                      isSelected
                        ? "border-brand-accent bg-brand-accent-soft"
                        : "border-border-subtle bg-bg-primary/50 hover:border-border-strong"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-text-primary">{route.label}</span>
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between font-mono text-xs tabular-nums">
                      <span className={pos ? "font-semibold text-positive" : "font-semibold text-negative"}>
                        {formatPercent(route.estimatedNetReturnPct, { signed: true })}
                      </span>
                      <span className="text-[11px] text-text-secondary">
                        {formatUsd(route.estimatedNetProfitUsd, { signed: true })}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Selected Route Telemetry Details */}
        <div
          className="flex flex-col justify-between gap-5 rounded-[12px] border border-border-subtle bg-bg-elevated p-5 lg:col-span-5"
          aria-live="polite"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
                  Selected route telemetry
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-display text-lg font-semibold text-text-primary">
                  <span>{activeRoute.buyExchange}</span>
                  <ArrowRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span>{activeRoute.sellExchange}</span>
                </div>
              </div>
              <span className="rounded-[6px] border border-border-subtle bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-primary">
                {activeRoute.buyVenueType} → {activeRoute.sellVenueType}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-[8px] border border-border-subtle bg-bg-surface p-3">
                <div className="text-text-secondary">Illustrative buy</div>
                <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-text-primary">
                  {formatPrice(activeRoute.buyPrice)}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-text-muted">
                  Fee {activeRoute.buyFeePct.toFixed(2)}%
                </div>
              </div>
              <div className="rounded-[8px] border border-border-subtle bg-bg-surface p-3">
                <div className="text-text-secondary">Illustrative sell</div>
                <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-text-primary">
                  {formatPrice(activeRoute.sellPrice)}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-text-muted">
                  Fee {activeRoute.sellFeePct.toFixed(2)}%
                </div>
              </div>
            </div>

            <dl className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-text-secondary">Gross price spread</dt>
                <dd className="font-mono font-medium tabular-nums text-text-primary">
                  {formatPercent(activeRoute.grossSpreadPct, { signed: true })}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-text-secondary">Trading fees (buy + sell)</dt>
                <dd className="font-mono tabular-nums text-negative">
                  -{formatUsd(activeRoute.tradingFeesUsd)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-text-secondary">Withdrawal + network fees</dt>
                <dd className="font-mono tabular-nums text-negative">
                  -{formatUsd(activeRoute.withdrawalFeeUsd + activeRoute.networkFeeUsd)}
                </dd>
              </div>
            </dl>

            <div
              className={cn(
                "rounded-[10px] border p-4",
                isPositive
                  ? "border-positive/35 bg-[var(--surface-tint-positive)]"
                  : "border-negative/35 bg-[var(--surface-tint-negative)]"
              )}
            >
              <div className="text-[11px] font-medium uppercase tracking-wider text-text-secondary">
                Estimated net return
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span
                  className={cn(
                    "font-mono text-2xl font-semibold tabular-nums",
                    isPositive ? "text-positive" : "text-negative"
                  )}
                >
                  {formatUsd(activeRoute.estimatedNetProfitUsd, { signed: true })}
                </span>
                <span
                  className={cn(
                    "font-mono text-sm font-semibold tabular-nums",
                    isPositive ? "text-positive" : "text-negative"
                  )}
                >
                  {formatPercent(activeRoute.estimatedNetReturnPct, { signed: true })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Depth: {formatCompactUsd(activeRoute.availableLiquidityUsd)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Clock className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              ~{activeRoute.estimatedTransferMinutes} min ({activeRoute.transferNetwork})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
