import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
  id,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCenter ? "mx-auto max-w-2xl items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
        className
      )}
    >
      <div className={cn("space-y-3", isCenter ? "w-full" : "max-w-2xl")}>
        <div
          className={cn(
            "flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-text",
            isCenter && "justify-center"
          )}
        >
          <span className="inline-block h-px w-5 bg-brand-accent" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 id={id} className="section-heading font-semibold text-text-primary">
          {title}
        </h2>
        {description ? (
          <p className="text-base leading-relaxed text-text-secondary sm:text-[17px]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
