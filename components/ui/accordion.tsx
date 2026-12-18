"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
  meta?: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  defaultOpenId?: string;
  className?: string;
}

export function Accordion({ items, defaultOpenId, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className={cn("divide-y divide-border-subtle border-y border-border-subtle", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accent-text"
              >
                <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                  {item.meta ? (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
                      {item.meta}
                    </span>
                  ) : null}
                  <span className="font-display text-base font-medium text-text-primary sm:text-[17px]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200",
                    isOpen && "rotate-180 text-accent-text"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm leading-relaxed text-text-secondary sm:text-[15px]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
