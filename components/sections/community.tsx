import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { OFFICIAL_URLS } from "@/data/navigation";

const PROGRAM_TERMS = [
  {
    figure: "25%",
    title: "Recurring referral commission",
    detail: "Platform-stated partner share on eligible referred subscriptions.",
  },
  {
    figure: "10%",
    title: "Referred subscriber discount",
    detail: "Subscription discount applied for users joining via a referral link.",
  },
  {
    figure: "5 USDT",
    title: "Verified trade reward",
    detail: "Reward per three approved trade proofs under program guidelines.",
  },
] as const;

export function CommunitySection() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="scroll-mt-20 border-t border-border-subtle py-14 sm:py-20"
    >
      <Container>
        <div className="grid gap-8 rounded-[16px] border border-border-subtle bg-bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-text">
              <span className="inline-block h-px w-5 bg-brand-accent" aria-hidden="true" />
              <span>Community &amp; Rewards</span>
            </div>
            <h2
              id="community-heading"
              className="section-heading font-semibold text-text-primary"
            >
              Better insights. A stronger trading community.
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              Join community discussions to compare market observations, learn how other traders
              evaluate transfer routes and fees, and participate in SoraSignals&rsquo; referral and
              verified trade reward programs.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm font-medium">
              <a
                href={OFFICIAL_URLS.community}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-accent-text transition-opacity hover:opacity-80"
              >
                <span>Open community chat</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_URLS.referral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-text-primary transition-colors hover:text-accent-text"
              >
                <span>View referral program terms</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {PROGRAM_TERMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-border-subtle bg-bg-primary/60 p-4"
                >
                  <div className="font-mono text-xl font-semibold text-accent-text">
                    {item.figure}
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-text-primary">{item.title}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-text-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-text-muted">
              Figures reflect platform-stated program terms and remain subject to eligibility
              verification and official SoraSignals conditions.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
