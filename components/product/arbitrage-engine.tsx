"use client";

import { ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { OPPORTUNITIES } from "@/data/opportunities";
import { formatCompactUsd, formatPercent, formatPrice, formatUsd } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const ENGINE_FEATURED_IDS = [
  "sol-raydium-gate",
  "eth-bybit-uniswap",
  "btc-binance-okx",
] as const;

export function ArbitrageEngine() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(ENGINE_FEATURED_IDS[0]);
  const gradId = useId();

  const featuredOpportunities = ENGINE_FEATURED_IDS.map(
    (id) => OPPORTUNITIES.find((item) => item.id === id) ?? OPPORTUNITIES[0]
  );

  const active =
    featuredOpportunities.find((item) => item.id === activeId) ?? featuredOpportunities[0];

  const isPositive = active.estimatedNetProfitUsd >= 0;

  return (
    <div
      className="overflow-hidden rounded-[16px] border border-border-subtle bg-bg-surface shadow-sm"
      aria-label="The Arbitrage Engine interactive architecture visualization"
    >
      {/* Top Engine Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-bg-secondary px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-2.5 w-2.5 rounded-full bg-brand-accent"
            aria-hidden="true"
          />
          <span className="font-display text-sm font-semibold tracking-tight text-text-primary">
            The Arbitrage Engine
          </span>
          <span className="rounded-[6px] border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-[11px] text-text-secondary">
            Illustrative telemetry
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Inspect engine route"
          className="flex flex-wrap items-center gap-1"
        >
          {featuredOpportunities.map((item) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "min-h-[30px] rounded-[6px] px-2.5 font-mono text-[11px] font-medium transition-colors",
                  selected
                    ? "border border-brand-accent/40 bg-brand-accent-soft text-accent-text"
                    : "border border-transparent text-text-secondary hover:text-text-primary"
                )}
              >
                {item.baseAsset}
              </button>
            );
          })}
        </div>
      </div>

      {/* Engine Stage: Non-overlapping Telemetry Panels + Isometric SVG Core */}
      <div className="space-y-3 bg-bg-primary/40 p-4 sm:p-5">
        {/* Top Row HTML Telemetry Panels */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <motion.div
            key={`prices-${active.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[10px] border border-border-subtle bg-bg-surface p-3"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-text-secondary">
              <span className="font-mono font-semibold text-text-primary">{active.pair}</span>
              <span className="font-mono text-accent-text">
                Gross {formatPercent(active.grossSpreadPct, { signed: true })}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-xs">
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-text-muted">Buy</div>
                <div className="truncate font-medium text-text-primary">{active.buyExchange}</div>
                <div className="font-mono text-[11px] tabular-nums text-text-secondary">
                  {formatPrice(active.buyPrice)}
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
              <div className="min-w-0 text-right">
                <div className="text-[10px] uppercase tracking-wider text-text-muted">Sell</div>
                <div className="truncate font-medium text-text-primary">{active.sellExchange}</div>
                <div className="font-mono text-[11px] tabular-nums text-text-secondary">
                  {formatPrice(active.sellPrice)}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            key={`route-${active.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.03 }}
            className="flex flex-col justify-between rounded-[10px] border border-border-subtle bg-bg-surface p-3"
          >
            <div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-text-muted">
                Settlement Bridge &amp; Depth
              </div>
              <div className="mt-1 truncate font-mono text-xs font-medium text-text-primary">
                {active.transferNetwork}
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-border-subtle pt-2 text-[11px] text-text-secondary">
              <span className="inline-flex items-center gap-1">
                <Layers className="h-3 w-3 shrink-0 text-accent-text" aria-hidden="true" />
                <span>{formatCompactUsd(active.availableLiquidityUsd)} (50 lvl)</span>
              </span>
              <span className="shrink-0 font-mono">~{active.estimatedTransferMinutes} min</span>
            </div>
          </motion.div>
        </div>

        {/* Unobstructed Isometric SVG Engine Core */}
        <div className="flex items-center justify-center rounded-[12px] border border-border-subtle/80 bg-bg-surface/60 px-2 py-1">
          <svg
            viewBox="0 0 600 280"
            fill="none"
            className="h-auto max-h-[220px] w-full max-w-[580px]"
            role="img"
            aria-label={`Isometric arbitrage intelligence engine routing ${active.pair} from ${active.buyExchange} through ${active.transferNetwork} to ${active.sellExchange}`}
          >
            <defs>
              <linearGradient id={`${gradId}-metal-top`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--border-strong)" stopOpacity="0.85" />
                <stop offset="50%" stopColor="var(--bg-surface)" />
                <stop offset="100%" stopColor="var(--border-subtle)" />
              </linearGradient>
              <linearGradient id={`${gradId}-metal-left`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--bg-elevated)" />
                <stop offset="100%" stopColor="var(--bg-secondary)" />
              </linearGradient>
              <linearGradient id={`${gradId}-metal-right`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--bg-secondary)" />
                <stop offset="100%" stopColor="var(--border-subtle)" />
              </linearGradient>
              <linearGradient id={`${gradId}-teal-core`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.06" />
              </linearGradient>
            </defs>

            {/* Isometric Floor Lattice */}
            <g stroke="var(--chart-grid)" strokeOpacity="0.65" strokeWidth="0.9">
              <polygon points="300,18 530,140 300,262 70,140" fill="none" />
              <polygon points="300,56 460,140 300,224 140,140" fill="none" strokeDasharray="3 4" />
              <line x1="185" y1="79" x2="415" y2="201" />
              <line x1="415" y1="79" x2="185" y2="201" />
            </g>

            {/* Secondary Reference Pathways (Champagne/Copper muted) */}
            <path
              d="M 136 96 L 245 136 L 300 162 L 464 196"
              stroke="var(--chart-secondary)"
              strokeOpacity="0.5"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <path
              d="M 142 196 L 260 156 L 350 120 L 460 92"
              stroke="var(--border-strong)"
              strokeOpacity="0.6"
              strokeWidth="1.25"
            />

            {/* Active Primary Data Pathway */}
            <path
              d="M 128 88 L 248 130 L 300 144 L 352 158 L 472 200"
              stroke="var(--brand-accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 300 108 L 456 68"
              stroke="var(--brand-accent)"
              strokeOpacity="0.7"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />

            {/* Animated Signal Pulses */}
            {!prefersReducedMotion ? (
              <>
                <motion.circle
                  r="4"
                  fill="var(--brand-accent)"
                  initial={{ cx: 128, cy: 88, opacity: 0.9 }}
                  animate={{
                    cx: [128, 248, 300, 352, 472],
                    cy: [88, 130, 144, 158, 200],
                    opacity: [0.3, 1, 1, 1, 0.3],
                  }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <motion.circle
                  r="3"
                  fill="var(--chart-secondary)"
                  initial={{ cx: 300, cy: 108, opacity: 0.8 }}
                  animate={{
                    cx: [300, 456],
                    cy: [108, 68],
                    opacity: [0.9, 0.2],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              </>
            ) : null}

            {/* Buy Exchange Pedestal */}
            <g transform="translate(88, 56)">
              <polygon
                points="40,0 80,22 40,44 0,22"
                fill={`url(#${gradId}-metal-top)`}
                stroke="var(--brand-accent)"
                strokeWidth="1.3"
              />
              <polygon
                points="0,22 40,44 40,54 0,32"
                fill={`url(#${gradId}-metal-left)`}
                stroke="var(--border-subtle)"
              />
              <polygon
                points="80,22 40,44 40,54 80,32"
                fill={`url(#${gradId}-metal-right)`}
                stroke="var(--border-subtle)"
              />
              <circle cx="40" cy="22" r="5" fill="var(--brand-accent)" />
            </g>

            {/* Settlement Bridge Pedestal */}
            <g transform="translate(420, 48)">
              <polygon
                points="36,0 72,20 36,40 0,20"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <polygon
                points="0,20 36,40 36,49 0,29"
                fill={`url(#${gradId}-metal-left)`}
                stroke="var(--border-subtle)"
              />
              <polygon
                points="72,20 36,40 36,49 72,29"
                fill={`url(#${gradId}-metal-right)`}
                stroke="var(--border-subtle)"
              />
              <circle cx="36" cy="20" r="4" fill="var(--chart-secondary)" />
            </g>

            {/* Depth & Fee Oracle Pedestal */}
            <g transform="translate(106, 176)">
              <polygon
                points="36,0 72,20 36,40 0,20"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <polygon
                points="0,20 36,40 36,49 0,29"
                fill={`url(#${gradId}-metal-left)`}
                stroke="var(--border-subtle)"
              />
              <polygon
                points="72,20 36,40 36,49 72,29"
                fill={`url(#${gradId}-metal-right)`}
                stroke="var(--border-subtle)"
              />
              <circle cx="36" cy="20" r="4" fill="var(--text-secondary)" />
            </g>

            {/* Sell Exchange Pedestal */}
            <g transform="translate(432, 172)">
              <polygon
                points="40,0 80,22 40,44 0,22"
                fill={`url(#${gradId}-metal-top)`}
                stroke="var(--status-positive)"
                strokeWidth="1.4"
              />
              <polygon
                points="0,22 40,44 40,54 0,32"
                fill={`url(#${gradId}-metal-left)`}
                stroke="var(--border-subtle)"
              />
              <polygon
                points="80,22 40,44 40,54 80,32"
                fill={`url(#${gradId}-metal-right)`}
                stroke="var(--border-subtle)"
              />
              <circle cx="40" cy="22" r="5" fill="var(--status-positive)" />
            </g>

            {/* Central Metallic Intelligence Processor */}
            <g transform="translate(216, 72)">
              <polygon
                points="84,32 168,76 84,120 0,76"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
              />
              <polygon
                points="0,76 84,120 84,140 0,96"
                fill={`url(#${gradId}-metal-left)`}
                stroke="var(--border-subtle)"
              />
              <polygon
                points="168,76 84,120 84,140 168,96"
                fill={`url(#${gradId}-metal-right)`}
                stroke="var(--border-subtle)"
              />
              <polygon
                points="84,8 156,46 84,84 12,46"
                fill={`url(#${gradId}-metal-top)`}
                stroke="var(--brand-accent)"
                strokeWidth="1.6"
              />
              <polygon
                points="12,46 84,84 84,99 12,61"
                fill={`url(#${gradId}-metal-left)`}
                stroke="var(--border-strong)"
              />
              <polygon
                points="156,46 84,84 84,99 156,61"
                fill={`url(#${gradId}-metal-right)`}
                stroke="var(--border-strong)"
              />
              <polygon
                points="84,22 128,46 84,70 40,46"
                fill={`url(#${gradId}-teal-core)`}
                stroke="var(--brand-accent)"
                strokeWidth="1.2"
              />
              <path
                d="M 60 47 L 74 39 L 84 50 L 106 37"
                stroke="var(--brand-accent)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="106" cy="37" r="3" fill="var(--chart-secondary)" />
            </g>
          </svg>
        </div>

        {/* Bottom Row HTML Telemetry Panels */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <motion.div
            key={`fees-${active.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.04 }}
            className="rounded-[10px] border border-border-subtle bg-bg-surface p-3"
          >
            <div className="flex items-center justify-between text-[11px] text-text-secondary">
              <span>Est. gross profit</span>
              <span className="font-mono font-medium tabular-nums text-text-primary">
                {formatUsd(active.estimatedGrossProfitUsd, { signed: true })}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px] text-text-secondary">
              <span>Trading + transfer fees</span>
              <span className="font-mono font-medium tabular-nums text-negative">
                -{formatUsd(active.totalFeesUsd)}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-1 border-t border-border-subtle pt-1.5 text-[10px] text-text-muted">
              <ShieldCheck className="h-3 w-3 shrink-0 text-accent-text" aria-hidden="true" />
              <span>Ref. size {formatUsd(active.referenceTradeSizeUsd, { decimals: 0 })}</span>
            </div>
          </motion.div>

          <motion.div
            key={`net-${active.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.06 }}
            className={cn(
              "flex flex-col justify-between rounded-[10px] border bg-bg-surface p-3",
              isPositive ? "border-positive/35" : "border-negative/35"
            )}
          >
            <div className="text-[10px] font-medium uppercase tracking-wider text-text-secondary">
              Estimated net return
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span
                className={cn(
                  "font-mono text-lg font-semibold tabular-nums",
                  isPositive ? "text-positive" : "text-negative"
                )}
              >
                {formatUsd(active.estimatedNetProfitUsd, { signed: true })}
              </span>
              <span
                className={cn(
                  "font-mono text-xs font-semibold tabular-nums",
                  isPositive ? "text-positive" : "text-negative"
                )}
              >
                {formatPercent(active.estimatedNetReturnPct, { signed: true })}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
