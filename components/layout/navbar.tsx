"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { BrandMark } from "@/components/ui/brand-mark";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NAV_PRODUCT_ITEMS, NAV_RESOURCE_ITEMS, OFFICIAL_URLS } from "@/data/navigation";
import { cn } from "@/lib/utils";

type OpenDropdown = "product" | "resources" | null;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdown]);

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-40 w-full bg-bg-surface/95 backdrop-blur-md transition-colors duration-200",
        scrolled ? "border-b border-border-subtle" : "border-b border-border-subtle/60"
      )}
    >
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Link href="#top" className="shrink-0 rounded-[8px] py-1" aria-label="SoraSignals home">
            <BrandMark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {/* Product dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === "product"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "product" ? null : "product"))
                }
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-3.5 text-sm font-medium transition-colors",
                  openDropdown === "product"
                    ? "bg-bg-elevated text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <span>Product</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-150",
                    openDropdown === "product" && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "product" ? (
                <div
                  role="menu"
                  aria-label="Product features"
                  className="absolute left-0 top-full mt-2 w-[320px] rounded-[12px] border border-border-subtle bg-bg-surface p-2 shadow-lg"
                >
                  {NAV_PRODUCT_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-[8px] p-3 transition-colors hover:bg-bg-elevated"
                    >
                      <div className="text-sm font-medium text-text-primary">{item.label}</div>
                      <div className="mt-0.5 text-xs leading-snug text-text-secondary">
                        {item.description}
                      </div>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[40px] items-center rounded-[8px] px-3.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              How it works
            </a>
            <a
              href="#exchanges"
              className="inline-flex min-h-[40px] items-center rounded-[8px] px-3.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              Exchanges
            </a>
            <a
              href="#pricing"
              className="inline-flex min-h-[40px] items-center rounded-[8px] px-3.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              Pricing
            </a>

            {/* Resources dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === "resources"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "resources" ? null : "resources"))
                }
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-3.5 text-sm font-medium transition-colors",
                  openDropdown === "resources"
                    ? "bg-bg-elevated text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <span>Resources</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-150",
                    openDropdown === "resources" && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "resources" ? (
                <div
                  role="menu"
                  aria-label="Resources"
                  className="absolute right-0 top-full mt-2 w-[300px] rounded-[12px] border border-border-subtle bg-bg-surface p-2 shadow-lg"
                >
                  {NAV_RESOURCE_ITEMS.map((item) =>
                    item.external ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-start justify-between gap-2 rounded-[8px] p-3 transition-colors hover:bg-bg-elevated"
                      >
                        <div>
                          <div className="text-sm font-medium text-text-primary">{item.label}</div>
                          <div className="mt-0.5 text-xs leading-snug text-text-secondary">
                            {item.description}
                          </div>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-secondary" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-[8px] p-3 transition-colors hover:bg-bg-elevated"
                      >
                        <div className="text-sm font-medium text-text-primary">{item.label}</div>
                        <div className="mt-0.5 text-xs leading-snug text-text-secondary">
                          {item.description}
                        </div>
                      </a>
                    )
                  )}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <ButtonLink href={OFFICIAL_URLS.login} external variant="ghost" size="sm">
              Log in
            </ButtonLink>
            <ButtonLink href={OFFICIAL_URLS.signup} external variant="primary" size="sm">
              Get started
            </ButtonLink>
          </div>

          <MobileNavigation
            open={mobileOpen}
            onOpen={() => setMobileOpen(true)}
            onClose={() => setMobileOpen(false)}
          />
        </div>
      </Container>
    </header>
  );
}
