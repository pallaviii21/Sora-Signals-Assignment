"use client";

import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { OFFICIAL_URLS } from "@/data/navigation";
import { PRICING_COMPARISON_ROWS, PRICING_TIERS } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function PricingSection() {
  const [comparisonOpen, setComparisonOpen] = useState(false);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-bg-secondary/45 py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="pricing-heading"
          eyebrow="Subscription Plans"
          title="The right tools for every level of trading."
          description="Start free with top-of-book scanning, or upgrade for full order book depth, faster refreshes, pair trading, and webhook delivery."
          action={
            <a
              href={OFFICIAL_URLS.pricing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent-text transition-opacity hover:opacity-80"
            >
              <span>Official pricing details</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        {/* Three Aligned Pricing Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={cn(
                "flex flex-col justify-between rounded-[16px] border bg-bg-surface p-6 sm:p-7",
                tier.highlighted
                  ? "border-brand-accent bg-brand-accent-soft/55"
                  : "border-border-subtle"
              )}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-text-primary">
                    {tier.name}
                  </h3>
                  {tier.highlighted ? (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
                      Most versatile
                    </span>
                  ) : null}
                </div>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-semibold tracking-tight text-text-primary">
                    {tier.priceLabel}
                  </span>
                  <span className="text-sm text-text-secondary">/month</span>
                </div>

                <p className="mt-3 min-h-[44px] text-sm leading-relaxed text-text-secondary">
                  {tier.tagline}
                </p>

                <ul className="mt-6 space-y-3 border-t border-border-subtle pt-5 text-sm text-text-primary">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <ButtonLink
                  href={tier.ctaHref}
                  external
                  variant={tier.highlighted ? "primary" : "secondary"}
                  size="lg"
                  className="w-full"
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>

        {/* Expandable Feature Comparison Table */}
        <div className="mt-8 rounded-[14px] border border-border-subtle bg-bg-surface">
          <button
            type="button"
            aria-expanded={comparisonOpen}
            aria-controls="pricing-comparison-table"
            onClick={() => setComparisonOpen((prev) => !prev)}
            className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-bg-elevated/40 sm:px-6"
          >
            <div>
              <span className="font-display text-base font-semibold text-text-primary">
                Compare plan features side by side
              </span>
              <span className="ml-2 hidden text-xs text-text-secondary sm:inline">
                Confirmed plan inclusions with links to full tier terms
              </span>
            </div>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200",
                comparisonOpen && "rotate-180 text-accent-text"
              )}
              aria-hidden="true"
            />
          </button>

          {comparisonOpen ? (
            <div
              id="pricing-comparison-table"
              className="overflow-x-auto border-t border-border-subtle"
            >
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border-subtle bg-bg-primary/60 text-xs uppercase tracking-wider text-text-secondary">
                    <th scope="col" className="px-5 py-3 font-medium sm:px-6">
                      Capability
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Explorer ($0)
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium text-accent-text">
                      Starter ($29)
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium sm:px-6">
                      Pro ($79)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle text-xs sm:text-sm">
                  {PRICING_COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <th
                        scope="row"
                        className="px-5 py-3.5 font-medium text-text-primary sm:px-6"
                      >
                        <div>{row.feature}</div>
                        <div className="text-[11px] font-normal text-text-secondary">
                          {row.category}
                        </div>
                      </th>
                      <td className="px-4 py-3.5 text-text-secondary">{row.explorer}</td>
                      <td className="px-4 py-3.5 font-medium text-text-primary">{row.starter}</td>
                      <td className="px-5 py-3.5 text-text-primary sm:px-6">{row.pro}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
