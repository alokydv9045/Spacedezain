"use client";

import React, { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Search } from "lucide-react";
import { FAQS } from "@/data/site-data";

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Answers & Transparency
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-[var(--text-ladder-grey)] absolute left-4 top-3.5" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pricing, timelines, warranty, materials..."
            className="w-full rounded-2xl border border-[var(--border-stone)] bg-white pl-11 pr-4 py-3 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
          />
        </div>

        <Accordion.Root type="single" collapsible className="space-y-3">
          {filtered.map((item) => (
            <Accordion.Item
              key={item.q}
              value={item.q}
              className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/40 overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm sm:text-base font-semibold text-[var(--text-charcoal)] cursor-pointer">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[var(--accent-brass)] transition-transform group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-6 pb-5 text-sm text-[var(--text-ladder-grey)] leading-relaxed">
                {item.a}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </div>
  );
}
