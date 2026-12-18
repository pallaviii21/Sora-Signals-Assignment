"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQ_ITEMS } from "@/data/faq";
import { OFFICIAL_URLS } from "@/data/navigation";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/market";

type FaqFilter = "All" | FaqItem["category"];

const CATEGORIES: FaqFilter[] = [
  "All",
  "Fundamentals",
  "Calculations & Data",
  "Security & Execution",
  "Plans & Alerts",
];

export function FaqSection() {
  const [category, setCategory] = useState<FaqFilter>("All");

  const visibleItems = FAQ_ITEMS.filter(
    (item) => category === "All" || item.category === category
  ).map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    meta: item.category,
  }));

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-bg-secondary/40 py-14 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <SectionHeading
              id="faq-heading"
              eyebrow="Frequently Asked Questions"
              title="Clarity before you get started."
              description="Plain-language answers covering arbitrage basics, fee deductions, custody, data cadence, and plan tiers."
            />

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter FAQ by topic">
              {CATEGORIES.map((cat) => {
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "min-h-[36px] rounded-[8px] border px-3 text-xs font-medium transition-colors",
                      selected
                        ? "border-brand-accent bg-brand-accent-soft text-accent-text"
                        : "border-border-subtle bg-bg-surface text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-border-subtle pt-4 text-xs text-text-secondary">
              Looking for detailed methodology notes?{" "}
              <a
                href={OFFICIAL_URLS.guides}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-accent-text hover:underline"
              >
                <span>Read official guides</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={visibleItems} defaultOpenId="what-is-arbitrage" />
          </div>
        </div>
      </Container>
    </section>
  );
}
