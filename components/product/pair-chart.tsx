"use client";

import type { PairTradingSetup } from "@/types/market";

interface PairChartProps {
  setup: PairTradingSetup;
}

export function PairChart({ setup }: PairChartProps) {
  const width = 640;
  const priceHeight = 160;
  const zHeight = 120;
  const padX = 36;
  const padY = 16;

  const allPrices = setup.series.flatMap((p) => [p.assetAPrice, p.assetBPrice]);
  const minPrice = Math.min(...allPrices) - 0.8;
  const maxPrice = Math.max(...allPrices) + 0.8;
  const priceSpan = Math.max(maxPrice - minPrice, 1);

  const zMin = -2.6;
  const zMax = 2.6;
  const zSpan = zMax - zMin;

  const mapX = (index: number) =>
    padX + (index / (setup.series.length - 1)) * (width - padX * 1.5);

  const mapPriceY = (val: number) =>
    priceHeight - padY - ((val - minPrice) / priceSpan) * (priceHeight - padY * 2);

  const mapZY = (z: number) =>
    zHeight - padY - ((z - zMin) / zSpan) * (zHeight - padY * 2);

  const pathA = setup.series
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${mapX(i).toFixed(1)} ${mapPriceY(pt.assetAPrice).toFixed(1)}`)
    .join(" ");

  const pathB = setup.series
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${mapX(i).toFixed(1)} ${mapPriceY(pt.assetBPrice).toFixed(1)}`)
    .join(" ");

  const zPath = setup.series
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${mapX(i).toFixed(1)} ${mapZY(pt.zScore).toFixed(1)}`)
    .join(" ");

  const upperY = mapZY(setup.upperBand);
  const meanY = mapZY(0);
  const lowerY = mapZY(setup.lowerBand);

  return (
    <div className="space-y-5">
      {/* Top chart: Normalized Two-Asset Price Series */}
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-text-secondary">
            Normalized price relationship (Base = 100.0)
          </span>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-accent-text">
              <span
                className="h-2 w-4 rounded-full bg-[var(--chart-series-primary)]"
                aria-hidden="true"
              />
              {setup.assetA}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--chart-series-secondary)]">
              <span
                className="h-2 w-4 rounded-full bg-[var(--chart-series-secondary)]"
                aria-hidden="true"
              />
              {setup.assetB}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${width} ${priceHeight}`}
          className="w-full"
          role="img"
          aria-label={`Normalized price comparison for ${setup.name} over ${setup.windowLabel}`}
        >
          {[0.25, 0.5, 0.75].map((ratio) => {
            const y = padY + ratio * (priceHeight - padY * 2);
            return (
              <line
                key={ratio}
                x1={padX}
                y1={y}
                x2={width - 14}
                y2={y}
                stroke="var(--chart-grid)"
                strokeDasharray="3 4"
                strokeWidth="1"
              />
            );
          })}

          <path
            d={pathB}
            fill="none"
            stroke="var(--chart-series-secondary)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={pathA}
            fill="none"
            stroke="var(--chart-series-primary)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {setup.series.map((pt, i) => (
            <g key={pt.label}>
              <circle
                cx={mapX(i)}
                cy={mapPriceY(pt.assetAPrice)}
                r="3"
                fill="var(--chart-series-primary)"
              />
              <circle
                cx={mapX(i)}
                cy={mapPriceY(pt.assetBPrice)}
                r="3"
                fill="var(--chart-series-secondary)"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Bottom chart: Spread Z-Score & ±2σ Bands */}
      <div className="border-t border-border-subtle pt-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-text-secondary">
            Spread Z-score &amp; historical deviation bands
          </span>
          <span className="font-mono text-[11px] text-text-secondary">
            Mean: {setup.historicalMeanSpread} · Bands: ±{setup.upperBand.toFixed(1)}σ
          </span>
        </div>

        <svg
          viewBox={`0 0 ${width} ${zHeight}`}
          className="w-full"
          role="img"
          aria-label={`Z-score series for ${setup.name} ending at ${setup.currentZScore.toFixed(2)} standard deviations`}
        >
          {/* Upper & Lower ±2σ bands */}
          <rect
            x={padX}
            y={upperY}
            width={width - padX - 14}
            height={lowerY - upperY}
            fill="var(--surface-tint-accent)"
          />
          <line
            x1={padX}
            y1={upperY}
            x2={width - 14}
            y2={upperY}
            stroke="var(--chart-series-secondary)"
            strokeDasharray="4 4"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <text
            x="4"
            y={upperY + 4}
            fill="var(--text-secondary)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            +2σ
          </text>

          <line
            x1={padX}
            y1={meanY}
            x2={width - 14}
            y2={meanY}
            stroke="var(--chart-grid)"
            strokeWidth="1.2"
          />
          <text
            x="8"
            y={meanY + 4}
            fill="var(--text-secondary)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            0σ
          </text>

          <line
            x1={padX}
            y1={lowerY}
            x2={width - 14}
            y2={lowerY}
            stroke="var(--chart-series-secondary)"
            strokeDasharray="4 4"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <text
            x="4"
            y={lowerY + 4}
            fill="var(--text-secondary)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            -2σ
          </text>

          <path
            d={zPath}
            fill="none"
            stroke="var(--chart-series-primary)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {setup.series.map((pt, i) => {
            const isLast = i === setup.series.length - 1;
            return (
              <circle
                key={`z-${pt.label}`}
                cx={mapX(i)}
                cy={mapZY(pt.zScore)}
                r={isLast ? 4.5 : 2.5}
                fill={isLast ? "var(--chart-series-primary)" : "var(--chart-series-secondary)"}
              />
            );
          })}
        </svg>

        <div className="mt-1 flex items-center justify-between pl-8 pr-2 font-mono text-[10px] text-text-secondary">
          {setup.series.map((pt) => (
            <span key={`lbl-${pt.label}`}>{pt.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
