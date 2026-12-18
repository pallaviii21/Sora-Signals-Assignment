"use client";

import { RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { ProfitBreakdown } from "@/components/product/profit-breakdown";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { calculateArbitrageProfit, parseNumericInput } from "@/lib/calculations";
import { cn } from "@/lib/utils";

const AMOUNT_PRESETS = [500, 1000, 5000, 10000] as const;

interface SimulatorFormState {
  tradeAmount: string;
  buyPrice: string;
  sellPrice: string;
  buyFeePct: string;
  sellFeePct: string;
  withdrawalFeeUsd: string;
  networkFeeUsd: string;
}

const DEFAULT_FORM_STATE: SimulatorFormState = {
  tradeAmount: "5000",
  buyPrice: "184.20",
  sellPrice: "186.95",
  buyFeePct: "0.10",
  sellFeePct: "0.10",
  withdrawalFeeUsd: "3.50",
  networkFeeUsd: "1.20",
};

export function ProfitSimulatorSection() {
  const [form, setForm] = useState<SimulatorFormState>(DEFAULT_FORM_STATE);

  const parsedTradeAmount = parseNumericInput(form.tradeAmount);

  const result = useMemo(
    () =>
      calculateArbitrageProfit({
        tradeAmount: parseNumericInput(form.tradeAmount),
        buyPrice: parseNumericInput(form.buyPrice),
        sellPrice: parseNumericInput(form.sellPrice),
        buyFeePct: parseNumericInput(form.buyFeePct),
        sellFeePct: parseNumericInput(form.sellFeePct),
        withdrawalFeeUsd: parseNumericInput(form.withdrawalFeeUsd),
        networkFeeUsd: parseNumericInput(form.networkFeeUsd),
      }),
    [form]
  );

  function updateField(field: keyof SimulatorFormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="scroll-mt-20 border-y border-border-subtle bg-bg-secondary/45 py-14 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="simulator-heading"
          eyebrow="Profit Simulator"
          title="Know what remains after the fees."
          description="A large spread does not always mean a profitable opportunity. Understand how trading and transfer costs affect potential returns."
          action={
            <button
              type="button"
              onClick={() => setForm(DEFAULT_FORM_STATE)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] border border-border-subtle bg-bg-surface px-3.5 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset sample inputs</span>
            </button>
          }
        />

        <div className="mt-10 grid gap-8 rounded-[16px] border border-border-subtle bg-bg-surface p-5 sm:p-8 lg:grid-cols-12">
          {/* Inputs Panel */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sim-trade-amount"
                  className="text-sm font-medium text-text-primary"
                >
                  Trade amount (USD)
                </label>
                <span className="font-mono text-xs text-text-secondary">Presets or custom</span>
              </div>

              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {AMOUNT_PRESETS.map((preset) => {
                  const isActive = parsedTradeAmount === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => updateField("tradeAmount", String(preset))}
                      aria-pressed={isActive}
                      className={cn(
                        "min-h-[38px] rounded-[8px] border font-mono text-xs font-medium transition-colors",
                        isActive
                          ? "border-brand-accent bg-brand-accent-soft text-accent-text"
                          : "border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary"
                      )}
                    >
                      ${preset.toLocaleString("en-US")}
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-2.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-text-secondary"
                >
                  $
                </span>
                <input
                  id="sim-trade-amount"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={form.tradeAmount}
                  onChange={(e) => updateField("tradeAmount", e.target.value)}
                  className="h-11 w-full rounded-[8px] border border-border-subtle bg-bg-primary pl-7 pr-3 font-mono text-sm text-text-primary focus:border-brand-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sim-buy-price" className="block text-xs font-medium text-text-secondary">
                  Buy price (USD)
                </label>
                <input
                  id="sim-buy-price"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={form.buyPrice}
                  onChange={(e) => updateField("buyPrice", e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-3 font-mono text-sm text-text-primary focus:border-brand-accent"
                />
              </div>
              <div>
                <label htmlFor="sim-sell-price" className="block text-xs font-medium text-text-secondary">
                  Sell price (USD)
                </label>
                <input
                  id="sim-sell-price"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={form.sellPrice}
                  onChange={(e) => updateField("sellPrice", e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-3 font-mono text-sm text-text-primary focus:border-brand-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sim-buy-fee" className="block text-xs font-medium text-text-secondary">
                  Buy-side trading fee (%)
                </label>
                <input
                  id="sim-buy-fee"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={form.buyFeePct}
                  onChange={(e) => updateField("buyFeePct", e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-3 font-mono text-sm text-text-primary focus:border-brand-accent"
                />
              </div>
              <div>
                <label htmlFor="sim-sell-fee" className="block text-xs font-medium text-text-secondary">
                  Sell-side trading fee (%)
                </label>
                <input
                  id="sim-sell-fee"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={form.sellFeePct}
                  onChange={(e) => updateField("sellFeePct", e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-3 font-mono text-sm text-text-primary focus:border-brand-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sim-withdrawal-fee" className="block text-xs font-medium text-text-secondary">
                  Withdrawal fee (USD)
                </label>
                <input
                  id="sim-withdrawal-fee"
                  type="number"
                  min="0"
                  step="0.1"
                  inputMode="decimal"
                  value={form.withdrawalFeeUsd}
                  onChange={(e) => updateField("withdrawalFeeUsd", e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-3 font-mono text-sm text-text-primary focus:border-brand-accent"
                />
              </div>
              <div>
                <label htmlFor="sim-network-fee" className="block text-xs font-medium text-text-secondary">
                  Network fee (USD)
                </label>
                <input
                  id="sim-network-fee"
                  type="number"
                  min="0"
                  step="0.1"
                  inputMode="decimal"
                  value={form.networkFeeUsd}
                  onChange={(e) => updateField("networkFeeUsd", e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-3 font-mono text-sm text-text-primary focus:border-brand-accent"
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-text-secondary">
              This simplified demonstration assumes fixed prices, sufficient liquidity, and fees
              settled separately. Actual exchange fee tiers and execution conditions may differ.
            </p>
          </div>

          {/* Waterfall & Result Panel */}
          <div className="border-t border-border-subtle pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <ProfitBreakdown
              result={result}
              tradeAmount={Number.isFinite(parsedTradeAmount) ? parsedTradeAmount : 0}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
