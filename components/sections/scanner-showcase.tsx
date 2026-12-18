import { MarketScanner } from "@/components/product/market-scanner";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ScannerShowcaseSection() {
  return (
    <section
      id="scanner"
      aria-labelledby="scanner-heading"
      className="scroll-mt-20 border-b border-border-subtle py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="scanner-heading"
          eyebrow="Arbitrage Terminal"
          title="Filter venues. Sort by what remains."
          description="Search pairs or exchanges, filter across centralized and decentralized routes, sort by estimated net return, and inspect full fee and depth breakdowns on any row."
        />

        <div className="mt-8">
          <MarketScanner />
        </div>
      </Container>
    </section>
  );
}
