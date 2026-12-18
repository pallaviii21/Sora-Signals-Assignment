import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "cta-primary" | "cta-outline";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-btn-primary-bg text-btn-primary-text hover:bg-btn-primary-hover border border-transparent",
  secondary:
    "bg-bg-surface text-text-primary border border-border-subtle hover:border-border-strong hover:bg-bg-secondary/70",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-secondary/70 border border-transparent",
  "cta-primary":
    "bg-[#2DD4BF] text-[#111418] hover:bg-[#5EEAD4] border border-transparent",
  "cta-outline":
    "bg-transparent text-[#F1F5F9] border border-[#414B58] hover:border-[#A1AAB8] hover:bg-white/5",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[38px] px-3.5 text-sm",
  md: "min-h-[44px] px-5 text-sm sm:text-[15px]",
  lg: "min-h-[46px] px-6 text-[15px]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-[8px] font-medium tracking-[-0.01em] transition-all duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
