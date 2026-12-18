import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.75"
          y="0.75"
          width="24.5"
          height="24.5"
          rx="6"
          fill="var(--bg-surface)"
          stroke="var(--border-subtle)"
          strokeWidth="1.25"
        />
        <path
          d="M6.5 16.5L11 12L14.5 14.75L19.5 9.25"
          stroke="var(--brand-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19.5" cy="9.25" r="1.9" fill="var(--brand-accent)" />
        <path
          d="M6.5 19.5H19.5"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-text-primary">
        SoraSignals
      </span>
    </span>
  );
}
