import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AlertsSection } from "@/components/sections/alerts";
import { CommunitySection } from "@/components/sections/community";
import { ExchangesSection } from "@/components/sections/exchanges";
import { FaqSection } from "@/components/sections/faq";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { MarketIntelligenceSection } from "@/components/sections/market-intelligence";
import { MarketTickerSection } from "@/components/sections/market-ticker";
import { PairTradingSection } from "@/components/sections/pair-trading";
import { PricingSection } from "@/components/sections/pricing";
import { ProfitSimulatorSection } from "@/components/sections/profit-simulator";
import { ScannerShowcaseSection } from "@/components/sections/scanner-showcase";
import { SecuritySection } from "@/components/sections/security";
import { SoraPilotSection } from "@/components/sections/sora-pilot";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <MarketTickerSection />
        <ScannerShowcaseSection />
        <ExchangesSection />
        <HowItWorksSection />
        <ProfitSimulatorSection />
        <MarketIntelligenceSection />
        <PairTradingSection />
        <SoraPilotSection />
        <AlertsSection />
        <SecuritySection />
        <PricingSection />
        <CommunitySection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
