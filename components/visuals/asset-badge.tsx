import { cn } from "@/lib/utils";

interface AssetBadgeProps {
  symbol: string;
  className?: string;
}

/**
 * Original geometric SVG asset identifier — avoids stock coin imagery while
 * giving each asset pair a crisp technical monogram in the market ticker.
 */
export function AssetBadge({ symbol, className }: AssetBadgeProps) {
  const code = symbol.toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-border-subtle bg-bg-elevated",
        className
      )}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        {code === "BTC" ? (
          <>
            <polygon
              points="10,2 17,6 17,14 10,18 3,14 3,6"
              stroke="var(--chart-secondary)"
              strokeWidth="1.4"
              fill="none"
            />
            <path d="M8 6.5V13.5M10.5 6.5H7.5M11 10H7.5M11 13.5H7.5" stroke="var(--text-primary)" strokeWidth="1.35" strokeLinecap="round" />
            <circle cx="13.5" cy="8.25" r="1.35" stroke="var(--brand-accent)" strokeWidth="1.2" />
            <circle cx="13.5" cy="11.75" r="1.45" stroke="var(--brand-accent)" strokeWidth="1.2" />
          </>
        ) : code === "ETH" ? (
          <>
            <polygon
              points="10,2.5 15.5,10 10,17.5 4.5,10"
              stroke="var(--brand-accent)"
              strokeWidth="1.4"
              fill="none"
            />
            <path d="M4.5 10L10 12.2L15.5 10" stroke="var(--chart-secondary)" strokeWidth="1.2" />
            <line x1="10" y1="2.5" x2="10" y2="17.5" stroke="var(--border-strong)" strokeWidth="1" />
          </>
        ) : code === "SOL" ? (
          <>
            <path d="M4.5 6.2H14.5L16 4.7H6L4.5 6.2Z" fill="var(--brand-accent)" />
            <path d="M6 10.7H16L14.5 9.2H4.5L6 10.7Z" fill="var(--text-primary)" />
            <path d="M4.5 15.2H14.5L16 13.7H6L4.5 15.2Z" fill="var(--chart-secondary)" />
          </>
        ) : code === "LINK" ? (
          <polygon
            points="10,3 16,6.5 16,13.5 10,17 4,13.5 4,6.5"
            stroke="var(--brand-accent)"
            strokeWidth="2.1"
            fill="none"
          />
        ) : code === "ARB" ? (
          <>
            <polygon
              points="10,2.5 16.5,6.25 16.5,13.75 10,17.5 3.5,13.75 3.5,6.25"
              stroke="var(--border-strong)"
              strokeWidth="1.3"
              fill="none"
            />
            <path d="M7 13.5L10 6.5L13 13.5" stroke="var(--brand-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8.5 11.2H11.5" stroke="var(--chart-secondary)" strokeWidth="1.3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <polygon
              points="10,3 16.5,15.5 3.5,15.5"
              stroke="var(--brand-accent)"
              strokeWidth="1.45"
              fill="none"
            />
            <circle cx="10" cy="11.5" r="1.6" fill="var(--chart-secondary)" />
          </>
        )}
      </svg>
    </span>
  );
}
