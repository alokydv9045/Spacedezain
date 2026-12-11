import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  size?: "heading" | "display";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  size = "heading",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-2.5",
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      <p className="text-micro text-[var(--accent-brass)]">{eyebrow}</p>
      <h2
        className={cn(
          "font-editorial text-[var(--text-charcoal)]",
          size === "display" ? "text-display" : "text-heading"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="text-body text-[var(--text-ladder-grey)]">{description}</p>
      )}
    </div>
  );
}
