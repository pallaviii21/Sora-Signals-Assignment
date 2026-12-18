"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NAV_PRODUCT_ITEMS, NAV_RESOURCE_ITEMS, OFFICIAL_URLS } from "@/data/navigation";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function MobileNavigation({ open, onClose, onOpen }: MobileNavigationProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <ThemeToggle />
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-border-subtle bg-bg-surface text-text-primary transition-colors hover:border-border-strong"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id="mobile-nav-drawer"
        >
          <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-border-subtle bg-bg-primary p-6">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <Link href="#top" onClick={onClose} aria-label="SoraSignals home">
                <BrandMark />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-border-subtle text-text-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="mt-6 flex-1 space-y-6">
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                  Product
                </p>
                <ul className="space-y-1">
                  {NAV_PRODUCT_ITEMS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={onClose}
                        className="flex min-h-[44px] flex-col justify-center rounded-[8px] px-3 py-2 transition-colors hover:bg-bg-elevated"
                      >
                        <span className="text-sm font-medium text-text-primary">{item.label}</span>
                        <span className="text-xs text-text-secondary">{item.description}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                  Navigate
                </p>
                <ul className="space-y-1">
                  <li>
                    <a
                      href="#how-it-works"
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-text-primary hover:bg-bg-elevated"
                    >
                      How it works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#exchanges"
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-text-primary hover:bg-bg-elevated"
                    >
                      Exchanges
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-text-primary hover:bg-bg-elevated"
                    >
                      Pricing
                    </a>
                  </li>
                </ul>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                  Resources
                </p>
                <ul className="space-y-1">
                  {NAV_RESOURCE_ITEMS.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          className="flex min-h-[44px] items-center justify-between rounded-[8px] px-3 text-sm font-medium text-text-primary hover:bg-bg-elevated"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={item.href}
                          onClick={onClose}
                          className="flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-text-primary hover:bg-bg-elevated"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border-subtle pt-5">
              <ButtonLink href={OFFICIAL_URLS.login} external variant="secondary" size="md">
                Log in
              </ButtonLink>
              <ButtonLink href={OFFICIAL_URLS.signup} external variant="primary" size="md">
                Get started
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
