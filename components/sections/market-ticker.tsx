import { AssetBadge } from "@/components/visuals/asset-badge";
import { Container } from "@/components/ui/container";
import { OPPORTUNITIES } from "@/data/opportunities";
import { formatPercent } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { SpreadHistoryPoint } from "@/types/market";

function MiniSparkline({ points, positive }: { points: SpreadHistoryPoint[]; positive: boolean }) {
  const width = 56;
  const height = 18;
  const pad = 2;

  const vals = points.map((p) => p.spreadPct);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = Math.max(max - min, 0.05);

  const d = points
    .map((pt, idx) => {
      const x = pad + (idx / Math.max(points.length - 1, 1)) * (width - pad * 2);
      const y = height - pad - ((pt.spreadPct - min) / span) * (height - pad * 2);
      return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d={d}
        stroke={positive ? "var(--status-positive)" : "var(--status-negative)"}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MarketTickerSection() {
  return (
    <section
      aria-label="Illustrative arbitrage spread ticker"
      className="border-b border-border-subtle bg-bg-secondary py-5"
    >
      <Container>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-text-secondary">
            <span className="font-mono uppercase tracking-[0.14em] text-accent-text">
              Spread Snapshot
            </span>
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <span>Illustrative net spreads after fees (static sample data)</span>
          </div>
          <a
            href="#scanner"
            className="font-mono text-xs font-medium text-accent-text hover:underline"
          >
            Inspect full scanner →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OPPORTUNITIES.map((opp) => {
            const isPositive = opp.estimatedNetReturnPct >= 0;
            return (
              <a
                key={opp.id}
                href="#scanner"
                className="flex flex-col gap-2.5 overflow-hidden rounded-[10px] border border-border-subtle bg-bg-surface px-3.5 py-3 transition-colors hover:border-brand-accent/50"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <AssetBadge symbol={opp.baseAsset} />
                    <span className="truncate font-mono text-xs font-semibold text-text-primary">
                      {opp.pair}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "shrink-0 font-mono text-xs font-semibold tabular-nums",
                      isPositive ? "text-positive" : "text-negative"
                    )}
                  >
                    {formatPercent(opp.estimatedNetReturnPct, { signed: true })}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-border-subtle/70 pt-2">
                  <span className="min-w-0 truncate text-xs text-text-secondary">
                    {opp.buyExchange} → {opp.sellExchange}
                  </span>
                  <MiniSparkline points={opp.spreadHistory["1H"]} positive={isPositive} />
                </div>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
