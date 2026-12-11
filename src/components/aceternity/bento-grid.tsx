import React from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-5 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group/bento rounded-2xl p-6 bg-[var(--bg-offwhite)] border border-[var(--border-stone)] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-1 transition-transform duration-200">
        {icon && <div className="mb-3 text-[var(--accent-brass)]">{icon}</div>}
        <div className="font-editorial text-xl font-semibold text-[var(--text-charcoal)] mb-1.5">
          {title}
        </div>
        <div className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
          {description}
        </div>
      </div>
    </div>
  );
}
