import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}

/**
 * Official Space Dezain brand logo (plum/gold on light surfaces, crisp white/gold on plum dark surfaces).
 */
export function BrandLogo({
  className,
  tone = "dark",
  compact = false,
}: BrandLogoProps) {
  const src =
    tone === "light"
      ? "/images/logo/spacedezain-logo-light.png"
      : "/images/logo/spacedezain-logo-primary.png";

  return (
    <div className={cn("inline-flex items-center shrink-0", className)}>
      <Image
        src={src}
        alt="Space Dezain — We shape what you imagine"
        width={compact ? 140 : 170}
        height={compact ? 81 : 98}
        sizes={compact ? "(max-width: 640px) 110px, 140px" : "(max-width: 640px) 130px, 170px"}
        priority
        className={cn(
          "w-auto object-contain",
          compact ? "h-9 sm:h-10" : "h-11 sm:h-12"
        )}
      />
    </div>
  );
}
