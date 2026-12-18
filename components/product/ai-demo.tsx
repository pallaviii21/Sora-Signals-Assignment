"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { AI_DEMO_PROMPTS } from "@/data/ai-responses";
import { cn } from "@/lib/utils";

export function AiDemo() {
  const [selectedPromptId, setSelectedPromptId] = useState<string>(AI_DEMO_PROMPTS[0].id);

  const activeResponse =
    AI_DEMO_PROMPTS.find((item) => item.id === selectedPromptId) ?? AI_DEMO_PROMPTS[0];

  return (
    <div className="overflow-hidden rounded-[14px] border border-border-subtle bg-bg-surface">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-secondary px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent-text" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-text-primary">
            SoraPilot AI
          </span>
        </div>
        <span className="rounded-[6px] border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-[11px] text-accent-text">
          Interactive demo · Sample responses
        </span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Suggested Prompts Selector */}
        <div className="border-b border-border-subtle bg-bg-primary/40 p-4 sm:p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
          <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            Select a sample query
          </p>
          <div className="mt-3 space-y-2.5" role="tablist" aria-label="SoraPilot sample prompts">
            {AI_DEMO_PROMPTS.map((item) => {
              const selected = item.id === activeResponse.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedPromptId(item.id)}
                  className={cn(
                    "flex w-full items-start justify-between gap-3 rounded-[10px] border p-3.5 text-left text-sm transition-colors",
                    selected
                      ? "border-brand-accent bg-brand-accent-soft/80 text-text-primary"
                      : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
                  )}
                >
                  <span className="leading-snug">{item.prompt}</span>
                  <ArrowRight
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0 transition-colors",
                      selected ? "text-accent-text" : "text-text-muted"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-text-muted">
            Demonstration mode displays curated sample analyses rather than live LLM or exchange API
            calls.
          </p>
        </div>

        {/* Structured Charcoal Response Pane */}
        <div className="p-4 sm:p-6 lg:col-span-7" aria-live="polite">
          <div className="rounded-[10px] border border-border-subtle bg-bg-elevated/60 px-4 py-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
              Query
            </div>
            <div className="mt-1 text-sm font-medium text-text-primary">
              {activeResponse.prompt}
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <p className="text-sm leading-relaxed text-text-secondary">
              {activeResponse.explanation}
            </p>

            <div className="space-y-2.5">
              {activeResponse.opportunities.map((opp) => (
                <div
                  key={`${opp.pair}-${opp.route}`}
                  className="rounded-[10px] border border-border-subtle bg-bg-primary/60 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-semibold text-text-primary">
                        {opp.pair}
                      </span>
                      <span className="rounded-[5px] border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-[11px] text-text-secondary">
                        {opp.marketTypeLabel}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "font-mono text-sm font-semibold tabular-nums",
                        opp.estimatedNetReturnPct.startsWith("-")
                          ? "text-negative"
                          : "text-positive"
                      )}
                    >
                      {opp.estimatedNetReturnPct} ({opp.estimatedNetUsd})
                    </span>
                  </div>

                  <div className="mt-1.5 text-xs text-text-primary">{opp.route}</div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2 font-mono text-[11px] text-text-secondary">
                    <span>{opp.feesNote}</span>
                    <span>{opp.liquidityNote}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-text-muted">{activeResponse.contextNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
