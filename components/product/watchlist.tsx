"use client";

import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface WatchlistEntry {
  pair: string;
  targetNetPct: number;
  note: string;
}

const DEFAULT_WATCHLIST: WatchlistEntry[] = [
  { pair: "BTC/USDT", targetNetPct: 0.35, note: "Binance / OKX" },
  { pair: "ETH/USDT", targetNetPct: 0.65, note: "CEX ↔ Arbitrum DEX" },
  { pair: "SOL/USDT", targetNetPct: 0.85, note: "Solana venues" },
];

const SUGGESTED_ADDITIONS: WatchlistEntry[] = [
  { pair: "LINK/USDT", targetNetPct: 0.7, note: "ERC-20 CEX routes" },
  { pair: "ARB/USDT", targetNetPct: 0.6, note: "Arbitrum native pools" },
  { pair: "AVAX/USDT", targetNetPct: 0.55, note: "C-Chain routes" },
];

const STORAGE_KEY = "sorasignals-demo-watchlist-v1";

export function WatchlistPreview() {
  const [items, setItems] = useState<WatchlistEntry[]>(DEFAULT_WATCHLIST);
  const [customPair, setCustomPair] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WatchlistEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      }
    } catch {
      // Fallback to default list
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items, hydrated]);

  function addEntry(entry: WatchlistEntry) {
    setItems((prev) => {
      if (prev.some((i) => i.pair.toUpperCase() === entry.pair.toUpperCase())) {
        return prev;
      }
      return [...prev, entry];
    });
  }

  function handleCustomAdd(event: React.FormEvent) {
    event.preventDefault();
    const cleaned = customPair.trim().toUpperCase();
    if (!cleaned) return;
    const normalized = cleaned.includes("/") ? cleaned : `${cleaned}/USDT`;
    addEntry({ pair: normalized, targetNetPct: 0.6, note: "Custom watchlist item" });
    setCustomPair("");
  }

  function removeEntry(pair: string) {
    setItems((prev) => prev.filter((item) => item.pair !== pair));
  }

  const availableSuggestions = SUGGESTED_ADDITIONS.filter(
    (s) => !items.some((item) => item.pair === s.pair)
  );

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-[14px] border border-border-subtle bg-bg-surface p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-text-primary">
            Watchlist preview
          </h3>
          <span className="font-mono text-[11px] text-text-secondary">
            {items.length} tracked (local)
          </span>
        </div>
        <p className="mt-1 text-xs text-text-secondary">
          Add or remove pairs to test watchlist tracking (saved locally in your browser).
        </p>

        <form onSubmit={handleCustomAdd} className="mt-4 flex gap-2">
          <label htmlFor="watchlist-add-input" className="sr-only">
            Add asset pair to watchlist
          </label>
          <input
            id="watchlist-add-input"
            type="text"
            value={customPair}
            onChange={(e) => setCustomPair(e.target.value)}
            placeholder="Add pair (e.g. OP/USDT)"
            maxLength={16}
            className="h-10 min-w-0 flex-1 rounded-[8px] border border-border-subtle bg-bg-primary px-3 font-mono text-xs text-text-primary placeholder:text-text-secondary focus:border-brand-accent"
          />
          <button
            type="submit"
            className="inline-flex h-10 shrink-0 items-center gap-1 rounded-[8px] bg-btn-primary-bg px-3.5 text-xs font-medium text-btn-primary-text transition-opacity hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </form>

        {availableSuggestions.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-text-secondary">Quick add:</span>
            {availableSuggestions.map((s) => (
              <button
                key={s.pair}
                type="button"
                onClick={() => addEntry(s)}
                className="rounded-[6px] border border-border-subtle bg-bg-primary px-2 py-1 font-mono text-[11px] text-text-secondary transition-colors hover:border-brand-accent hover:text-text-primary"
              >
                + {s.pair}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <ul className="divide-y divide-border-subtle rounded-[10px] border border-border-subtle bg-bg-primary/50">
        {items.length === 0 ? (
          <li className="px-4 py-6 text-center text-xs text-text-secondary">
            Your demo watchlist is empty. Add a pair above to track it.
          </li>
        ) : (
          items.map((item) => (
            <li
              key={item.pair}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
            >
              <div className="min-w-0">
                <div className="font-mono font-medium text-text-primary">{item.pair}</div>
                <div className="truncate text-[11px] text-text-secondary">{item.note}</div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-[11px] text-accent-text">
                  ≥ {item.targetNetPct.toFixed(2)}%
                </span>
                <button
                  type="button"
                  onClick={() => removeEntry(item.pair)}
                  aria-label={`Remove ${item.pair} from watchlist`}
                  className={cn(
                    "inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-text-secondary transition-colors hover:bg-bg-elevated hover:text-negative"
                  )}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
