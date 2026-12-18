import { ArrowDown, ArrowRight, Clock, Coins, Layers } from "lucide-react";
import { formatCompactUsd, formatPrice, formatUsd } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface ExecutionRouteProps {
  asset?: string;
  buyVenue?: string;
  buyPrice?: number;
  network?: string;
  sellVenue?: string;
  sellPrice?: number;
  estimatedFeesUsd?: number;
  transferDurationMin?: number;
  liquidityUsd?: number;
  compact?: boolean;
  className?: string;
}

export function ExecutionRoute({
  asset = "ETH/USDT",
  buyVenue = "Bybit (CEX)",
  buyPrice = 3284.5,
  network = "Arbitrum One",
  sellVenue = "Uniswap v3 (DEX)",
  sellPrice = 3321.8,
  estimatedFeesUsd = 11.78,
  transferDurationMin = 2,
  liquidityUsd = 164000,
  compact = false,
  className,
}: ExecutionRouteProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-accent-text">
          {asset} · Illustrative route plan
        </span>
        <span className="font-mono text-[11px] text-text-secondary">
          Non-custodial manual execution
        </span>
      </div>

      <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
        <div className="flex-1 rounded-[10px] border border-border-subtle bg-bg-primary/70 p-3">
          <div className="text-[11px] uppercase tracking-wider text-text-secondary">Buy venue</div>
          <div className="mt-1 font-display text-sm font-semibold text-text-primary">
            {buyVenue}
          </div>
          <div className="mt-1 font-mono text-xs tabular-nums text-text-secondary">
            Ask {formatPrice(buyPrice)}
          </div>
        </div>

        <div className="flex items-center justify-center text-accent-text">
          <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
          <ArrowDown className="h-4 w-4 sm:hidden" aria-hidden="true" />
        </div>

        <div className="flex-1 rounded-[10px] border border-brand-accent/45 bg-brand-accent-soft/75 p-3">
          <div className="text-[11px] uppercase tracking-wider text-accent-text">
            Supported network
          </div>
          <div className="mt-1 font-display text-sm font-semibold text-text-primary">
            {network}
          </div>
          <div className="mt-1 font-mono text-xs tabular-nums text-text-secondary">
            ~{transferDurationMin} min settlement
          </div>
        </div>

        <div className="flex items-center justify-center text-accent-text">
          <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
          <ArrowDown className="h-4 w-4 sm:hidden" aria-hidden="true" />
        </div>

        <div className="flex-1 rounded-[10px] border border-border-subtle bg-bg-primary/70 p-3">
          <div className="text-[11px] uppercase tracking-wider text-text-secondary">Sell venue</div>
          <div className="mt-1 font-display text-sm font-semibold text-text-primary">
            {sellVenue}
          </div>
          <div className="mt-1 font-mono text-xs tabular-nums text-text-secondary">
            Bid {formatPrice(sellPrice)}
          </div>
        </div>
      </div>

      {!compact ? (
        <div className="grid grid-cols-1 gap-2 rounded-[10px] border border-border-subtle bg-bg-primary/50 p-3 font-mono text-xs sm:grid-cols-3">
          <div className="flex items-center gap-2 text-text-secondary">
            <Coins className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
            <span>Est. fees: {formatUsd(estimatedFeesUsd)}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary">
            <Clock className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
            <span>Transfer: ~{transferDurationMin} min</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary">
            <Layers className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
            <span>Depth: {formatCompactUsd(liquidityUsd)}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
