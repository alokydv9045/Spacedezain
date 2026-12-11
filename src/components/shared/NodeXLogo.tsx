import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface NodeXLogoProps {
  className?: string;
  showWordmark?: boolean;
  tone?: "dark" | "light";
}

/**
 * Transparent Gray Ladder Interior brand logo (dark ink for light surfaces, off-white for dark surfaces).
 */
export function NodeXLogo({
  className,
  tone = "dark",
}: NodeXLogoProps) {
  const src =
    tone === "light"
      ? "/images/logo/grayladder-logo-light.png"
      : "/images/logo/grayladder-logo.png";

  return (
    <div className={cn("inline-flex items-center shrink-0", className)}>
      <Image
        src={src}
        alt="Gray Ladder Interior"
        width={184}
        height={50}
        priority
        className="h-10 sm:h-11 w-auto object-contain"
      />
    </div>
  );
}
