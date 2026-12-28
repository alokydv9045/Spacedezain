"use client";

import React from "react";
import { Compass } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useApp } from "@/components/providers/app-providers";

export function ServiceQuoteButton({
  label,
  context,
  variant = "primary",
}: {
  label: string;
  context: string;
  variant?: ButtonProps["variant"];
}) {
  const { openQuoteDrawer } = useApp();

  return (
    <Button
      variant={variant}
      size="lg"
      className="w-full sm:w-auto"
      onClick={() => openQuoteDrawer(context)}
    >
      <Compass className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </Button>
  );
}
