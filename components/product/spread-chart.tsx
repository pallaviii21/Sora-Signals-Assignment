"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import type { SpreadHistoryPoint, TimeRange } from "@/types/market";

interface SpreadChartProps {
  points: SpreadHistoryPoint[];
  timeRange?: TimeRange;
  onTimeRangeChange?: (range: TimeRange) => void;
  height?: number;
  title?: string;
  className?: string;
}

const TIME_RANGES: TimeRange[] = ["1H", "4H", "24H"];

export function SpreadChart({
  points,
  timeRange,
  onTimeRangeChange,
  height = 96,
  title = "Spread history",
  className,
}: SpreadChartProps) {
  const gradientId = useId();
  const width = 320;
  const padX = 10;
  const padY = 12;

  if (points.length === 0) {
    return null;
  }

  const values = points.map((p) => p.spreadPct);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = Math.max(maxVal - minVal, 0.08);

  const coords = points.map((point, index) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (index / (points.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((point.spreadPct - minVal) / span) * (height - padY * 2);
    return { x, y, ...point };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height} L ${coords[0].x.toFixed(1)} ${height} Z`;

  const latest = points[points.length - 1];
  const first = points[0];
  const delta = latest.spreadPct - first.spreadPct;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-text-secondary">{title}</span>
          <span className="font-mono text-xs font-semibold tabular-nums text-text-primary">
            {latest.spreadPct.toFixed(2)}%
          </span>
          <span
            className={cn(
              "font-mono text-[11px] tabular-nums",
              delta >= 0 ? "text-positive" : "text-negative"
            )}
          >
            ({delta >= 0 ? "+" : ""}
            {delta.toFixed(2)}%)
          </span>
        </div>

        {timeRange && onTimeRangeChange ? (
          <div
            role="group"
            aria-label="Spread chart time range"
            className="inline-flex items-center gap-0.5 rounded-[6px] border border-border-subtle bg-bg-primary p-0.5"
          >
            {TIME_RANGES.map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => onTimeRangeChange(range)}
                aria-pressed={timeRange === range}
                className={cn(
                  "rounded-[4px] px-2 py-0.5 font-mono text-[11px] transition-colors",
                  timeRange === range
                    ? "bg-brand-accent-soft text-accent-text"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {range}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`${title} showing spread moving from ${first.spreadPct.toFixed(2)}% at ${first.time} to ${latest.spreadPct.toFixed(2)}% at ${latest.time}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-series-primary)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--chart-series-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.85].map((ratio) => (
          <line
            key={ratio}
            x1={padX}
            y1={height * ratio}
            x2={width - padX}
            y2={height * ratio}
            stroke="var(--chart-grid)"
            strokeDasharray="2 3"
            strokeWidth="1"
          />
        ))}

        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path
          d={linePath}
          fill="none"
          stroke="var(--chart-series-primary)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {coords.map((pt, index) => (
          <circle
            key={pt.time}
            cx={pt.x}
            cy={pt.y}
            r={index === coords.length - 1 ? 3.5 : 2}
            fill={
              index === coords.length - 1
                ? "var(--chart-series-primary)"
                : "var(--chart-series-secondary)"
            }
          />
        ))}
      </svg>

      <div className="flex items-center justify-between font-mono text-[10px] text-text-secondary">
        <span>{first.time}</span>
        <span>{points[Math.floor(points.length / 2)]?.time}</span>
        <span>{latest.time}</span>
      </div>
    </div>
  );
}
