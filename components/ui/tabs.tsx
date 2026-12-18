"use client";

import type { KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export interface TabOption<T extends string> {
  value: T;
  label: string;
}

interface TabsProps<T extends string> {
  options: Array<TabOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: TabsProps<T>) {
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = options[(index + 1) % options.length];
      onChange(next.value);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = options[(index - 1 + options.length) % options.length];
      onChange(prev.value);
    }
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-[10px] border border-border-subtle bg-bg-primary p-1",
        className
      )}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              "min-h-[36px] rounded-[7px] px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-[13px]",
              selected
                ? "border border-brand-accent/40 bg-brand-accent-soft text-accent-text"
                : "border border-transparent text-text-secondary hover:text-text-primary"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
