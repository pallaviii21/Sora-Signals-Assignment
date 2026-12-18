import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/ui/brand-mark";
import { Container } from "@/components/ui/container";
import { OFFICIAL_URLS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-primary py-14 sm:py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <BrandMark />
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              Non-custodial cryptocurrency arbitrage intelligence across centralized and decentralized
              markets — evaluating spreads, order book depth, and transfer costs together.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-text-secondary">
              <a
                href={OFFICIAL_URLS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-accent-text"
              >
                <span>X (Twitter)</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_URLS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-accent-text"
              >
                <span>Telegram</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_URLS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-accent-text"
              >
                <span>Discord</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                Product
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                <li>
                  <a href="#scanner" className="transition-colors hover:text-text-primary">
                    Arbitrage Screener
                  </a>
                </li>
                <li>
                  <a href="#pair-trading" className="transition-colors hover:text-text-primary">
                    Pair Trading
                  </a>
                </li>
                <li>
                  <a href="#sorapilot" className="transition-colors hover:text-text-primary">
                    SoraPilot AI
                  </a>
                </li>
                <li>
                  <a href="#simulator" className="transition-colors hover:text-text-primary">
                    Profit Simulator
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-text-primary">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#exchanges" className="transition-colors hover:text-text-primary">
                    Exchanges
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                Resources
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                <li>
                  <a
                    href={OFFICIAL_URLS.blog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
                  >
                    <span>Blog</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_URLS.guides}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
                  >
                    <span>Guides</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-text-primary">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#community" className="transition-colors hover:text-text-primary">
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_URLS.referral}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
                  >
                    <span>Referral Program</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                Legal &amp; Trust
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                <li>
                  <a
                    href={OFFICIAL_URLS.privacy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
                  >
                    <span>Privacy Policy</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_URLS.terms}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
                  >
                    <span>Terms and Conditions</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href="#security" className="transition-colors hover:text-text-primary">
                    Risk information
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_URLS.contact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-text-primary"
                  >
                    <span>Contact</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border-subtle pt-6 text-xs leading-relaxed text-text-secondary">
          <p>
            SoraSignals provides market intelligence and estimated opportunity analysis. Cryptocurrency
            trading involves risk, and displayed opportunities do not guarantee realized profits.
          </p>
          <p className="mt-2 text-text-muted">
            © {new Date().getFullYear()} SoraSignals. Interactive landing demonstration built with
            illustrative market data.
          </p>
        </div>
      </Container>
    </footer>
  );
}
