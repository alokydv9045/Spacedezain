"use client";

import React from "react";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers/app-providers";

export function ServiceQuoteButton({
  label,
  context,
}: {
  label: string;
  context: string;
}) {
  const { openQuoteDrawer } = useApp();

  return (
    <Button variant="brass" size="lg" onClick={() => openQuoteDrawer(context)}>
      <Compass className="h-4 w-4" />
      {label}
    </Button>
  );
}
