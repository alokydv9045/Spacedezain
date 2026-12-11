import React from "react";
import { cn } from "@/lib/utils";

export interface ColorCardProps {
  name: string;
  hex: string;
  role: string;
  className?: string;
}

export function ColorCard({ name, hex, role, className }: ColorCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border-stone)] bg-[var(--palette-surface)] p-4 shadow-xs hover:shadow-md transition-shadow",
        className
      )}
    >
      <div
        className="h-20 w-full rounded-xl border border-black/10 mb-3"
        style={{ backgroundColor: hex }}
        aria-label={`${name} swatch ${hex}`}
      />
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-[var(--palette-ink)]">{name}</p>
        <code className="text-xs font-mono text-[var(--palette-slate)]">{hex}</code>
      </div>
      <p className="text-xs text-[var(--palette-slate)] mt-1">{role}</p>
    </div>
  );
}
