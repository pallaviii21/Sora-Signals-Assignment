import { ArrowUpRight } from "lucide-react";
import { ExchangeNetwork } from "@/components/product/exchange-network";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PLATFORM_SPECS, SUPPORTED_EXCHANGES } from "@/data/exchanges";
import { OFFICIAL_URLS } from "@/data/navigation";

export function ExchangesSection() {
  return (
    <section
      id="exchanges"
      aria-labelledby="exchanges-heading"
      className="scroll-mt-20 border-b border-border-subtle bg-bg-secondary/45 py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="exchanges-heading"
          eyebrow="Exchange Network & Coverage"
          title="One view. Multiple markets."
          description="Inspect how centralized and decentralized trading venues connect for each asset — comparing buy/sell prices, settlement networks, and fee-adjusted routes in one place."
          action={
            <a
              href={OFFICIAL_URLS.exchanges}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent-text transition-opacity hover:opacity-80"
            >
              <span>View all supported venues</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        {/* Interactive Exchange Network */}
        <div className="mt-8">
          <ExchangeNetwork />
        </div>

        {/* Clean horizontal typographic exchange strip */}
        <div
          className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-border-subtle bg-border-subtle sm:grid-cols-4 lg:grid-cols-7"
          aria-label="Example supported exchanges"
        >
          {SUPPORTED_EXCHANGES.map((exchange) => (
            <div
              key={exchange.id}
              className="flex flex-col justify-between gap-1.5 bg-bg-surface px-4 py-3.5 sm:px-5"
            >
              <span className="font-display text-[15px] font-semibold tracking-tight text-text-primary">
                {exchange.name}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                {exchange.kind} venue
              </span>
            </div>
          ))}
        </div>

        {/* Three compact credibility indicators */}
        <div className="mt-6 flex flex-col gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {PLATFORM_SPECS.map((spec, index) => (
              <div key={spec.label} className="flex items-center gap-6">
                {index > 0 ? (
                  <span
                    className="hidden h-4 w-px bg-border-subtle sm:inline-block"
                    aria-hidden="true"
                  />
                ) : null}
                <div>
                  <div className="text-sm font-medium text-text-primary">{spec.label}</div>
                  <div className="text-xs text-text-secondary">{spec.detail}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-text-muted">
            Platform-stated specifications. Exchange listings do not imply commercial partnership.
          </p>
        </div>
      </Container>
    </section>
  );
}
