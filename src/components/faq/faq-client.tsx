"use client";

import React, { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Search } from "lucide-react";
import { FAQS } from "@/data/site-data";

export function FaqClient() {
  const [query, setQuery] = useState("");
  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className="relative">
        <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-4 top-3.5" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search factory visits, turnkey scope, materials, floor plans..."
          className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] pl-11 pr-4 py-3 text-sm focus:border-[var(--plum-700)] focus:outline-none"
        />
      </div>

      <Accordion.Root type="single" collapsible className="space-y-3">
        {filtered.map((item) => (
          <Accordion.Item
            key={item.q}
            value={item.q}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm sm:text-base font-semibold text-[var(--text)] cursor-pointer">
                <span>{item.q}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--plum-700)] transition-transform group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="px-6 pb-5 text-sm text-[var(--text-muted)] leading-relaxed">
              {item.a}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </>
  );
}
