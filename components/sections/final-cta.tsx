import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { OFFICIAL_URLS } from "@/data/navigation";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-[#0F172A] py-16 text-[#F8FAFC] dark:bg-[#162126] sm:py-20"
    >
      {/* Subtle quantitative signal-route line illustration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 360"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M720 320 C 860 265, 940 155, 1100 125 C 1180 110, 1240 82, 1300 58"
          stroke="#2DD4BF"
          strokeOpacity="0.65"
          strokeWidth="1.35"
        />
        <path
          d="M660 340 C 820 310, 960 210, 1140 195 C 1210 188, 1260 172, 1310 152"
          stroke="#DCAE99"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="940" cy="180" r="4" fill="#2DD4BF" />
        <circle cx="1100" cy="125" r="3" fill="#FDE4D0" fillOpacity="0.85" />
      </svg>

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2DD4BF]">
            <span className="inline-block h-px w-5 bg-[#2DD4BF]" aria-hidden="true" />
            <span>Start Evaluating</span>
          </div>

          <h2
            id="final-cta-heading"
            className="section-heading mt-4 font-semibold text-[#FFFFFF]"
          >
            <span className="block">The market moves.</span>
            <span className="block">Make every spread count.</span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-[17px]">
            Discover opportunities, understand the costs, and make more informed trading decisions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={OFFICIAL_URLS.signup} external variant="cta-primary" size="lg">
              <span>Explore SoraSignals</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#pricing" variant="cta-outline" size="lg">
              <span>Compare Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
