import { ArrowUpRight } from "lucide-react";
import { AlertPreview } from "@/components/product/alert-preview";
import { WatchlistPreview } from "@/components/product/watchlist";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { OFFICIAL_URLS } from "@/data/navigation";

export function AlertsSection() {
  return (
    <section
      id="alerts"
      aria-labelledby="alerts-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-bg-secondary/45 py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="alerts-heading"
          eyebrow="Alerts & Watchlists"
          title="Stay informed without watching every market."
          description="Set thresholds for minimum estimated net profit, preferred venues, and transfer speed — then route notifications to Telegram, email, or your own webhook."
          action={
            <a
              href={OFFICIAL_URLS.alerts}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent-text transition-opacity hover:opacity-80"
            >
              <span>Configure alerts in app</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AlertPreview />
          </div>
          <div className="lg:col-span-5">
            <WatchlistPreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
