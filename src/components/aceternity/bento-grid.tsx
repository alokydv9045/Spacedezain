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
        "group/bento rounded-2xl p-6 bg-[var(--surface)] border border-[var(--border)] shadow-sm hover:border-[var(--plum-300)] hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-1 transition-transform duration-200">
        {icon && <div className="mb-3 text-[var(--plum-700)]">{icon}</div>}
        <div className="font-editorial text-xl font-bold text-[var(--text)] mb-1.5">
          {title}
        </div>
        <div className="text-sm text-[var(--text-muted)] leading-relaxed">
          {description}
        </div>
      </div>
    </div>
  );
}
