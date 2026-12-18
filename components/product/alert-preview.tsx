"use client";

import { Check, Copy, Mail, Send, Webhook } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type AlertChannel = "telegram" | "email" | "webhook";

const SAMPLE_ASSETS = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "LINK/USDT", "ARB/USDT"] as const;

export function AlertPreview() {
  const [channel, setChannel] = useState<AlertChannel>("telegram");
  const [minNetPct, setMinNetPct] = useState("0.75");
  const [selectedAsset, setSelectedAsset] = useState<string>("SOL/USDT");
  const [venueMode, setVenueMode] = useState<"All venues" | "CEX only" | "DEX + CEX">("DEX + CEX");
  const [maxTransferMin, setMaxTransferMin] = useState("5");
  const [copied, setCopied] = useState(false);

  const webhookPayload = useMemo(
    () =>
      JSON.stringify(
        {
          event: "arbitrage.threshold_matched",
          illustrative: true,
          pair: selectedAsset,
          buyExchange: selectedAsset === "SOL/USDT" ? "Raydium" : "Bybit",
          sellExchange: selectedAsset === "SOL/USDT" ? "Gate.io" : "OKX",
          estimatedNetProfitPct: 1.14,
          estimatedNetProfitUsd: 56.95,
          availableLiquidityUsd: 92500,
          transferNetwork: selectedAsset === "SOL/USDT" ? "Solana Mainnet" : "Arbitrum One",
          filterCriteria: {
            minEstimatedNetPct: Number(minNetPct) || 0.75,
            venuePreference: venueMode,
            maxTransferMinutes: Number(maxTransferMin) || 5,
          },
        },
        null,
        2
      ),
    [selectedAsset, minNetPct, venueMode, maxTransferMin]
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(webhookPayload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex h-full flex-col justify-between gap-5 rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6">
      {/* Custom Alert Conditions Controls */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-text-primary">
            Alert threshold preview
          </h3>
          <span className="font-mono text-[11px] text-accent-text">Sample configuration</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="alert-min-net" className="block text-[11px] font-medium text-text-secondary">
              Min. est. net (%)
            </label>
            <input
              id="alert-min-net"
              type="number"
              step="0.05"
              min="0"
              value={minNetPct}
              onChange={(e) => setMinNetPct(e.target.value)}
              className="mt-1 h-9 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-2.5 font-mono text-xs text-text-primary focus:border-brand-accent"
            />
          </div>

          <div>
            <label htmlFor="alert-asset" className="block text-[11px] font-medium text-text-secondary">
              Selected asset
            </label>
            <select
              id="alert-asset"
              value={selectedAsset}
              onChange={(e) => setSelectedAsset(e.target.value)}
              className="mt-1 h-9 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-2.5 font-mono text-xs text-text-primary focus:border-brand-accent"
            >
              {SAMPLE_ASSETS.map((asset) => (
                <option key={asset} value={asset}>
                  {asset}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="alert-venues" className="block text-[11px] font-medium text-text-secondary">
              Exchange preference
            </label>
            <select
              id="alert-venues"
              value={venueMode}
              onChange={(e) =>
                setVenueMode(e.target.value as "All venues" | "CEX only" | "DEX + CEX")
              }
              className="mt-1 h-9 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-2.5 text-xs text-text-primary focus:border-brand-accent"
            >
              <option value="DEX + CEX">DEX + CEX</option>
              <option value="CEX only">CEX only</option>
              <option value="All venues">All venues</option>
            </select>
          </div>

          <div>
            <label htmlFor="alert-max-time" className="block text-[11px] font-medium text-text-secondary">
              Max. transfer (min)
            </label>
            <input
              id="alert-max-time"
              type="number"
              min="1"
              max="60"
              value={maxTransferMin}
              onChange={(e) => setMaxTransferMin(e.target.value)}
              className="mt-1 h-9 w-full rounded-[8px] border border-border-subtle bg-bg-primary px-2.5 font-mono text-xs text-text-primary focus:border-brand-accent"
            />
          </div>
        </div>
      </div>

      {/* Channel Switcher Tabs */}
      <div className="space-y-3">
        <div
          role="tablist"
          aria-label="Alert delivery channel previews"
          className="inline-flex flex-wrap items-center gap-1 rounded-[8px] border border-border-subtle bg-bg-primary p-1"
        >
          {(
            [
              { id: "telegram", label: "Telegram", icon: Send },
              { id: "email", label: "Email", icon: Mail },
              { id: "webhook", label: "Webhook", icon: Webhook },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const selected = channel === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setChannel(tab.id)}
                className={cn(
                  "inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] px-3 text-xs font-medium transition-colors",
                  selected
                    ? "border border-brand-accent/40 bg-brand-accent-soft text-accent-text"
                    : "border border-transparent text-text-secondary hover:text-text-primary"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Channel Preview Surface */}
        {channel === "telegram" ? (
          <div className="rounded-[10px] border border-border-subtle bg-bg-primary/70 p-4 font-mono text-xs leading-relaxed">
            <div className="flex items-center justify-between text-[11px] text-text-secondary">
              <span>@SoraSignalsAlertBot · Illustrative preview</span>
              <span className="text-accent-text">Matched ≥ {minNetPct || "0.75"}% net</span>
            </div>
            <div className="mt-3 space-y-1 text-text-primary">
              <div className="font-semibold text-accent-text">
                [{selectedAsset}] Spread Threshold Matched
              </div>
              <div>
                Route: {selectedAsset === "SOL/USDT" ? "Raydium → Gate.io" : "Bybit → OKX"} (
                {venueMode})
              </div>
              <div>Est. Net Return: +1.14% (+$56.95 on $5,000)</div>
              <div>Depth: $92.5k available · Transfer: ~1 min (≤ {maxTransferMin || "5"} min)</div>
            </div>
          </div>
        ) : null}

        {channel === "email" ? (
          <div className="rounded-[10px] border border-border-subtle bg-bg-primary/70 p-4 text-xs">
            <div className="border-b border-border-subtle pb-2.5">
              <div className="text-text-secondary">
                Subject:{" "}
                <span className="font-medium text-text-primary">
                  [SoraSignals] {selectedAsset} est. +1.14% net spread ({venueMode})
                </span>
              </div>
            </div>
            <div className="mt-3 space-y-2 leading-relaxed text-text-secondary">
              <p>
                An illustrative opportunity for{" "}
                <strong className="font-medium text-text-primary">{selectedAsset}</strong> matched
                your alert rule (min net {minNetPct || "0.75"}%, max transfer{" "}
                {maxTransferMin || "5"} min).
              </p>
              <div className="grid grid-cols-2 gap-2 rounded-[8px] border border-border-subtle bg-bg-surface p-2.5 font-mono text-[11px]">
                <div>Buy: {selectedAsset === "SOL/USDT" ? "Raydium ($184.20)" : "Bybit"}</div>
                <div>Sell: {selectedAsset === "SOL/USDT" ? "Gate.io ($186.95)" : "OKX"}</div>
                <div className="text-positive">Est. Net: +1.14% (+$56.95)</div>
                <div>Depth: $92,500</div>
              </div>
            </div>
          </div>
        ) : null}

        {channel === "webhook" ? (
          <div className="overflow-hidden rounded-[10px] border border-border-subtle bg-bg-primary">
            <div className="flex items-center justify-between border-b border-border-subtle px-3.5 py-2">
              <span className="font-mono text-[11px] text-text-secondary">
                POST /your-webhook-endpoint · application/json
              </span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy webhook JSON payload"
                className="inline-flex min-h-[30px] items-center gap-1.5 rounded-[6px] border border-border-subtle bg-bg-surface px-2.5 text-[11px] font-medium text-text-primary transition-colors hover:border-brand-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-positive" aria-hidden="true" />
                    <span className="text-positive">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-56 overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-text-primary">
              <code>{webhookPayload}</code>
            </pre>
            <span className="sr-only" aria-live="polite">
              {copied ? "Webhook JSON payload copied to clipboard." : ""}
            </span>
          </div>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-text-muted">
        Webhook alerts can feed your external automation workflows. SoraSignals delivers signals and
        does not execute trades automatically.
      </p>
    </div>
  );
}

