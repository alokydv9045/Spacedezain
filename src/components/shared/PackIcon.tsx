import React from "react";
import { Building2, ChefHat, Home, Layers } from "lucide-react";
import type { ServiceGroup } from "@/data/site-data";
import { cn } from "@/lib/utils";

interface PackIconProps {
  group: ServiceGroup;
  className?: string;
}

const PACK_MAP: Record<
  ServiceGroup,
  { icon: React.ComponentType<{ className?: string }>; bg: string; fg: string }
> = {
  Residential: {
    icon: Home,
    bg: "bg-[var(--bg-stone)]",
    fg: "text-[var(--accent-brass)]",
  },
  Kitchens: {
    icon: ChefHat,
    bg: "bg-[var(--palette-cerulean)]/10",
    fg: "text-[var(--palette-cerulean)]",
  },
  Commercial: {
    icon: Building2,
    bg: "bg-[var(--palette-gold)]/20",
    fg: "text-[var(--palette-ink)]",
  },
  Specialty: {
    icon: Layers,
    bg: "bg-[var(--accent-sage)]/15",
    fg: "text-[var(--accent-sage)]",
  },
};

export function PackIcon({ group, className }: PackIconProps) {
  const entry = PACK_MAP[group];
  const Icon = entry.icon;

  return (
    <span
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-stone)]",
        entry.bg,
        entry.fg,
        className
      )}
    >
      <Icon className="h-5 w-5" />
    </span>
  );
}
