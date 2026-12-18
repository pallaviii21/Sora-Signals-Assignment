import { useId } from "react";
import { cn } from "@/lib/utils";

interface IllustrationProps {
  className?: string;
}

/**
 * 1. Exchange Connectivity — technical node topology linking CEX/DEX liquidity pools
 */
export function ExchangeConnectivityIllustration({ className }: IllustrationProps) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 220 92"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <linearGradient id={`${id}-silver`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--border-strong)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="var(--border-subtle)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path
        d="M28 46 H84 L110 22 L136 46 H192"
        stroke="var(--brand-accent)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <path
        d="M28 46 L110 70 L192 46"
        stroke="var(--chart-secondary)"
        strokeOpacity="0.7"
        strokeWidth="1.25"
      />
      <rect x="12" y="34" width="32" height="24" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" />
      <rect x="94" y="10" width="32" height="24" rx="5" fill={`url(#${id}-silver)`} stroke="var(--brand-accent)" />
      <rect x="94" y="58" width="32" height="24" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="176" y="34" width="32" height="24" rx="5" fill="var(--bg-surface)" stroke="var(--brand-accent)" />
      <circle cx="28" cy="46" r="3" fill="var(--text-secondary)" />
      <circle cx="110" cy="22" r="3.5" fill="var(--brand-accent)" />
      <circle cx="110" cy="70" r="3" fill="var(--chart-secondary)" />
      <circle cx="192" cy="46" r="3.5" fill="var(--brand-accent)" />
    </svg>
  );
}

/**
 * 2. Market Data Processing — normalizing order books & fee tables into net estimates
 */
export function DataProcessingIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 92"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <rect x="12" y="16" width="54" height="14" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="12" y="39" width="54" height="14" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="12" y="62" width="54" height="14" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <path d="M66 23 C84 23, 84 46, 98 46" stroke="var(--border-strong)" strokeWidth="1.25" />
      <path d="M66 46 H98" stroke="var(--brand-accent)" strokeWidth="1.5" />
      <path d="M66 69 C84 69, 84 46, 98 46" stroke="var(--chart-secondary)" strokeWidth="1.25" />
      <polygon
        points="116,24 136,35 136,57 116,68 96,57 96,35"
        fill="var(--brand-accent-soft)"
        stroke="var(--brand-accent)"
        strokeWidth="1.4"
      />
      <circle cx="116" cy="46" r="4.5" fill="var(--brand-accent)" />
      <path d="M136 46 H162" stroke="var(--brand-accent)" strokeWidth="1.5" />
      <rect x="162" y="28" width="46" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--brand-accent)" />
      <path d="M171 50 L179 42 L186 47 L198 36" stroke="var(--status-positive)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 3. Execution Route Planning — multi-hop settlement verification across venues
 */
export function RoutePlanningIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 92"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <line x1="20" y1="68" x2="200" y2="68" stroke="var(--chart-grid)" strokeWidth="1" />
      <path
        d="M28 52 C 66 20, 92 20, 110 40 C 128 60, 154 22, 192 38"
        stroke="var(--brand-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M28 52 C 74 62, 146 62, 192 38"
        stroke="var(--chart-secondary)"
        strokeDasharray="3 3"
        strokeWidth="1.2"
      />
      <circle cx="28" cy="52" r="5" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
      <circle cx="110" cy="40" r="6" fill="var(--brand-accent-soft)" stroke="var(--brand-accent)" strokeWidth="1.6" />
      <circle cx="192" cy="38" r="5" fill="var(--bg-surface)" stroke="var(--status-positive)" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * 4. Non-Custodial Security — isolated intelligence layer vs user-held exchange wallets
 */
export function NonCustodialSecurityIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 100"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      {/* Left: User-held exchange accounts */}
      <rect x="12" y="18" width="76" height="64" rx="8" fill="var(--bg-primary)" stroke="var(--border-strong)" />
      <rect x="22" y="30" width="56" height="14" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="22" y="52" width="56" height="14" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <circle cx="32" cy="37" r="2.5" fill="var(--status-positive)" />
      <circle cx="32" cy="59" r="2.5" fill="var(--status-positive)" />

      {/* Center: Isolation boundary (No API keys / Read-only telemetry) */}
      <line x1="120" y1="10" x2="120" y2="90" stroke="var(--brand-accent)" strokeDasharray="3 4" strokeWidth="1.5" />
      <rect x="104" y="38" width="32" height="24" rx="6" fill="var(--brand-accent-soft)" stroke="var(--brand-accent)" />
      <path d="M115 50 H125 M120 45 V55" stroke="var(--brand-accent)" strokeWidth="1.4" strokeLinecap="round" transform="rotate(45 120 50)" />

      {/* Right: SoraSignals Intelligence Engine */}
      <rect x="152" y="18" width="76" height="64" rx="8" fill="var(--bg-surface)" stroke="var(--brand-accent)" />
      <path d="M166 58 L180 44 L192 52 L212 34" stroke="var(--brand-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="212" cy="34" r="3" fill="var(--chart-secondary)" />
    </svg>
  );
}

/**
 * 5. Financial Signal Analysis — spread deviation bands and statistical thresholds
 */
export function SignalAnalysisIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 92"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <rect x="12" y="24" width="196" height="44" rx="4" fill="var(--brand-accent-soft)" fillOpacity="0.6" />
      <line x1="12" y1="24" x2="208" y2="24" stroke="var(--chart-secondary)" strokeDasharray="3 3" strokeWidth="1" />
      <line x1="12" y1="46" x2="208" y2="46" stroke="var(--chart-grid)" strokeWidth="1" />
      <line x1="12" y1="68" x2="208" y2="68" stroke="var(--chart-secondary)" strokeDasharray="3 3" strokeWidth="1" />
      <path
        d="M16 54 C 44 62, 68 30, 96 42 C 122 54, 148 16, 176 28 C 190 34, 200 22, 206 18"
        stroke="var(--brand-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="152" cy="24" r="3.5" fill="var(--chart-secondary)" />
      <circle cx="206" cy="18" r="3.5" fill="var(--brand-accent)" />
    </svg>
  );
}
