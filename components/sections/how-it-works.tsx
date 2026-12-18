import { ArrowDown, ArrowRight } from "lucide-react";
import {
  DataProcessingIllustration,
  ExchangeConnectivityIllustration,
  RoutePlanningIllustration,
} from "@/components/visuals/system-illustrations";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Find price differences for the same asset across multiple centralized and decentralized exchanges.",
    routeTag: "Buy exchange",
    routeDetail: "Spot lowest executable ask across CEX & DEX venues",
    Illustration: ExchangeConnectivityIllustration,
  },
  {
    number: "02",
    title: "Evaluate",
    description:
      "Review trading costs, transfer fees, available liquidity, and estimated net profitability before committing size.",
    routeTag: "Transfer network",
    routeDetail: "Check taker fees, withdrawal cost, gas, and 50-level depth",
    Illustration: DataProcessingIllustration,
  },
  {
    number: "03",
    title: "Plan",
    description:
      "Compare transfer routes and execution conditions before making an informed trading decision in your own accounts.",
    routeTag: "Sell exchange",
    routeDetail: "Verify supported deposit network & target venue bid depth",
    Illustration: RoutePlanningIllustration,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="how-it-works-heading"
          eyebrow="Arbitrage Workflow"
          title="A price difference isn't the whole opportunity."
          description="Buying an asset where it is cheaper and selling where it trades higher only works when the spread survives fees, transfer routes, and order book depth."
        />

        {/* Connected Route Overview Bar */}
        <div className="mt-10 rounded-[14px] border border-border-subtle bg-bg-secondary p-4 sm:p-6">
          <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
            <div className="flex-1 rounded-[10px] border border-border-subtle bg-bg-surface px-4 py-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Origin leg
              </div>
              <div className="mt-1 font-display text-base font-semibold text-text-primary">
                Buy exchange
              </div>
              <div className="mt-0.5 text-xs text-text-secondary">
                Lower ask price + buy-side trading fee
              </div>
            </div>

            <div className="flex items-center justify-center text-accent-text">
              <ArrowRight className="hidden h-5 w-5 md:block" aria-hidden="true" />
              <ArrowDown className="h-5 w-5 md:hidden" aria-hidden="true" />
            </div>

            <div className="flex-1 rounded-[10px] border border-brand-accent/45 bg-brand-accent-soft/75 px-4 py-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
                Settlement bridge
              </div>
              <div className="mt-1 font-display text-base font-semibold text-text-primary">
                Transfer network
              </div>
              <div className="mt-0.5 text-xs text-text-secondary">
                Withdrawal charge, gas cost &amp; transfer duration
              </div>
            </div>

            <div className="flex items-center justify-center text-accent-text">
              <ArrowRight className="hidden h-5 w-5 md:block" aria-hidden="true" />
              <ArrowDown className="h-5 w-5 md:hidden" aria-hidden="true" />
            </div>

            <div className="flex-1 rounded-[10px] border border-border-subtle bg-bg-surface px-4 py-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Destination leg
              </div>
              <div className="mt-1 font-display text-base font-semibold text-text-primary">
                Sell exchange
              </div>
              <div className="mt-0.5 text-xs text-text-secondary">
                Higher bid depth + sell-side trading fee
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Connected Workflow with Custom Technical Illustrations */}
        <ol className="relative mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {WORKFLOW_STEPS.map((step, index) => {
            const StepGraphic = step.Illustration;
            return (
              <li key={step.number} className="relative flex gap-4 md:flex-col md:gap-4">
                {index < WORKFLOW_STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-24px] left-5 top-12 w-px bg-border-subtle md:hidden"
                  />
                ) : null}

                {index < WORKFLOW_STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:left-12 md:right-0 md:top-5 md:block md:h-px md:bg-border-subtle"
                  />
                ) : null}

                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-border-subtle bg-bg-elevated font-mono text-xs font-semibold text-accent-text">
                  {step.number}
                </div>

                <div className="flex-1 space-y-3 pb-2 md:pb-0">
                  <div className="rounded-[10px] border border-border-subtle bg-bg-surface p-3">
                    <StepGraphic />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {step.description}
                  </p>
                  <div className="pt-0.5 font-mono text-xs text-accent-text">
                    {step.routeTag} ·{" "}
                    <span className="text-text-secondary">{step.routeDetail}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
