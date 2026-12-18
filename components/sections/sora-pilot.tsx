import { ArrowUpRight } from "lucide-react";
import { AiDemo } from "@/components/product/ai-demo";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { OFFICIAL_URLS } from "@/data/navigation";

export function SoraPilotSection() {
  return (
    <section
      id="sorapilot"
      aria-labelledby="sorapilot-heading"
      className="scroll-mt-20 py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="sorapilot-heading"
          eyebrow="SoraPilot AI"
          title="Ask the market a better question."
          description="Explore spreads, fees, and trading routes through natural-language market queries instead of manually configuring every filter."
          action={
            <a
              href={OFFICIAL_URLS.ai}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent-text transition-opacity hover:opacity-80"
            >
              <span>Open SoraPilot in app</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        <div className="mt-10">
          <AiDemo />
        </div>
      </Container>
    </section>
  );
}
