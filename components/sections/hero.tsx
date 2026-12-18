"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ArbitrageEngine } from "@/components/product/arbitrage-engine";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border-subtle pb-10 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12"
    >
      {/* Subtle quantitative technical grid backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 580"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.42]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="hero-quant-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="var(--chart-grid)"
              strokeWidth="0.6"
              strokeOpacity="0.55"
            />
          </pattern>
        </defs>
        <rect width="1280" height="580" fill="url(#hero-quant-grid)" />
      </svg>

      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.43fr)_minmax(0,0.57fr)] lg:gap-10 xl:gap-12">
          {/* Left column ~43% */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-text">
              REAL-TIME MARKET INTELLIGENCE
            </p>

            <h1 className="hero-heading mt-3 font-semibold text-text-primary">
              <span className="block">Find the spread.</span>
              <span className="mt-1 block text-brand-accent">Know your net return.</span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-text-secondary sm:text-[17px]">
              Discover crypto arbitrage opportunities across centralized and decentralized exchanges.
              Compare market prices, evaluate liquidity, and estimate potential returns after
              trading and transfer fees.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink href="#scanner" variant="primary" size="lg">
                <span>Explore Opportunities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#how-it-works" variant="secondary" size="lg">
                See How It Works
              </ButtonLink>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border-subtle pt-4 text-xs font-medium text-text-secondary sm:text-[13px]">
              <span>19+ CEX &amp; DEX venues</span>
              <span className="text-border-strong" aria-hidden="true">
                |
              </span>
              <span>Up to 50-level order book depth</span>
              <span className="text-border-strong" aria-hidden="true">
                |
              </span>
              <span>Non-custodial architecture</span>
            </div>
          </motion.div>

          {/* Right column ~57% — The Arbitrage Engine */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.05, ease: "easeOut" }}
          >
            <ArbitrageEngine />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
