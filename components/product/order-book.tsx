"use client";

import { useState } from "react";
import { formatCompactUsd, formatPrice } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface DepthLevel {
  level: string;
  bidPrice: number;
  bidVolumeUsd: number;
  askPrice: number;
  askVolumeUsd: number;
}

const DEPTH_LEVELS: DepthLevel[] = [
  { level: "L1", bidPrice: 186.95, bidVolumeUsd: 14200, askPrice: 184.2, askVolumeUsd: 16800 },
  { level: "L5", bidPrice: 186.88, bidVolumeUsd: 28500, askPrice: 184.29, askVolumeUsd: 24900 },
  { level: "L15", bidPrice: 186.74, bidVolumeUsd: 52000, askPrice: 184.42, askVolumeUsd: 49100 },
  { level: "L30", bidPrice: 186.52, bidVolumeUsd: 81400, askPrice: 184.61, askVolumeUsd: 76300 },
  { level: "L50", bidPrice: 186.31, bidVolumeUsd: 118000, askPrice: 184.84, askVolumeUsd: 112500 },
];

const TRADE_SIZES = [5000, 25000, 75000] as const;

export function OrderBookPreview() {
  const [selectedSize, setSelectedSize] = useState<number>(25000);

  const maxDepth = DEPTH_LEVELS[DEPTH_LEVELS.length - 1].bidVolumeUsd;

  const estimatedSlippage =
    selectedSize === 5000 ? "0.02%" : selectedSize === 25000 ? "0.08%" : "0.24%";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-text-secondary">
          SOL/USDT · 50-level depth snapshot
        </span>

        <div
          role="group"
          aria-label="Simulate order fill size"
          className="inline-flex items-center gap-1 rounded-[6px] border border-border-subtle bg-bg-primary p-0.5"
        >
          {TRADE_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              aria-pressed={selectedSize === size}
              className={cn(
                "rounded-[4px] px-2 py-0.5 font-mono text-[11px] transition-colors",
                selectedSize === size
                  ? "bg-brand-accent-soft text-accent-text"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {formatCompactUsd(size)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-[8px] border border-border-subtle bg-bg-primary/60 p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-text-secondary">
            <span>Buy ask (Raydium)</span>
            <span>Cum. depth</span>
          </div>
          <div className="space-y-1.5">
            {DEPTH_LEVELS.map((row) => {
              const pct = Math.round((row.askVolumeUsd / maxDepth) * 100);
              const coversSize = row.askVolumeUsd >= selectedSize;
              return (
                <div key={`ask-${row.level}`} className="relative overflow-hidden rounded-[4px] px-2 py-1">
                  <div
                    className="absolute inset-y-0 left-0 bg-[var(--surface-tint-accent)] transition-all duration-200"
                    style={{ width: `${pct}%` }}
                  />
                  <div className="relative flex items-center justify-between font-mono text-[11px] tabular-nums">
                    <span className={coversSize ? "text-text-primary" : "text-text-secondary"}>
                      {formatPrice(row.askPrice)}
                    </span>
                    <span className="text-text-secondary">{formatCompactUsd(row.askVolumeUsd)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[8px] border border-border-subtle bg-bg-primary/60 p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-text-secondary">
            <span>Sell bid (Gate.io)</span>
            <span>Cum. depth</span>
          </div>
          <div className="space-y-1.5">
            {DEPTH_LEVELS.map((row) => {
              const pct = Math.round((row.bidVolumeUsd / maxDepth) * 100);
              const coversSize = row.bidVolumeUsd >= selectedSize;
              return (
                <div key={`bid-${row.level}`} className="relative overflow-hidden rounded-[4px] px-2 py-1">
                  <div
                    className="absolute inset-y-0 right-0 bg-[var(--surface-tint-positive)] transition-all duration-200"
                    style={{ width: `${pct}%` }}
                  />
                  <div className="relative flex items-center justify-between font-mono text-[11px] tabular-nums">
                    <span className={coversSize ? "text-text-primary" : "text-text-secondary"}>
                      {formatPrice(row.bidPrice)}
                    </span>
                    <span className="text-text-secondary">{formatCompactUsd(row.bidVolumeUsd)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-border-subtle bg-bg-primary/60 px-3 py-2 font-mono text-xs">
        <span className="text-text-secondary">
          Est. impact at {formatCompactUsd(selectedSize)}:
        </span>
        <span className="text-accent-text">{estimatedSlippage} weighted fill slippage</span>
      </div>
    </div>
  );
}
