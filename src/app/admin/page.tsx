"use client";

import React, { useEffect, useState } from "react";
import { Download, Loader2, RefreshCw, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import type { LeadStatus, StoredLead } from "@/lib/lead-store";
import { Button } from "@/components/ui/button";
import { NodeXLogo } from "@/components/shared/NodeXLogo";

const STATUSES: LeadStatus[] = ["New", "Contacted", "Quoted", "Won", "Lost"];

const STATUS_TOKENS: Record<LeadStatus, string> = {
  New: "bg-[var(--palette-cerulean)]/12 text-[var(--palette-cerulean)] border-[var(--palette-cerulean)]/30",
  Contacted: "bg-[var(--palette-gold)]/25 text-[var(--palette-ink)] border-[var(--palette-gold)]/50",
  Quoted: "bg-[var(--accent-brass)]/15 text-[var(--accent-brass)] border-[var(--accent-brass)]/40",
  Won: "bg-[var(--accent-sage)]/15 text-[var(--accent-sage)] border-[var(--accent-sage)]/40",
  Lost: "bg-[var(--palette-crimson)]/12 text-[var(--palette-crimson)] border-[var(--palette-crimson)]/30",
};

const CONSISTENCY_RECOMMENDATIONS = [
  "Keep all primary CTAs mapped to Button variants (brass / rainbow) and avoid raw unstyled <button> tags.",
  "Always render project imagery via getThemeAsset() or site-data.ts so alt text and aspect ratios remain uniform.",
  "Enforce STATUS_TOKENS across all CRM tables and badges for instant visual scanning.",
];

export default function AdminDashboardPage() {
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"All" | LeadStatus>("All");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      const json = await res.json();
      if (json.success) setLeads(json.data);
    } catch {
      toast.error("Failed to load leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/leads")
      .then((res) => res.json())
      .then((json) => {
        if (active && json.success) setLeads(json.data);
      })
      .catch(() => {
        if (active) toast.error("Failed to load leads");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateStatus = async (id: string, status: LeadStatus) => {
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      toast.success(`Lead ${id} marked as ${status}`);
    } catch {
      toast.error("Could not update status");
    }
  };

  const exportCsv = () => {
    const headers = ["ID", "Name", "Phone", "City", "PropertyType", "Budget", "Source", "Status", "CreatedAt"];
    const rows = leads.map((l) =>
      [l.id, l.name, l.phone, l.city, l.propertyType, l.budget, l.source, l.status, l.createdAt]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "grayladder-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const visible = filter === "All" ? leads : leads.filter((l) => l.status === filter);

  return (
    <div className="py-12 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <NodeXLogo />
            <div>
              <span className="text-micro text-[var(--accent-brass)]">
                Internal CRM Console
              </span>
              <h1 className="text-heading text-[var(--palette-ink)]">
                Leads & Consultations Pipeline
              </h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={fetchLeads}>
              <RefreshCw className="h-4 w-4" /> Refresh
            </Button>
            <Button variant="brass" size="sm" onClick={exportCsv} disabled={leads.length === 0}>
              <Download className="h-4 w-4" /> Export CSV
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", ...STATUSES] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                filter === s
                  ? "bg-[var(--bg-charcoal)] text-white"
                  : "bg-[var(--bg-stone)] text-[var(--text-charcoal)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[var(--accent-brass)]" />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[var(--border-stone)] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--bg-stone)] text-xs uppercase text-[var(--text-ladder-grey)]">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Scope & Budget</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-stone)]">
                {visible.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[var(--bg-offwhite)]">
                    <td className="px-4 py-3 font-mono text-xs">{lead.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{lead.name}</p>
                      <p className="text-xs text-[var(--text-ladder-grey)]">
                        {lead.phone} · {lead.city}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{lead.propertyType}</p>
                      <p className="text-xs text-[var(--accent-brass)]">{lead.budget}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--text-ladder-grey)]">
                      {lead.source}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value as LeadStatus)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${STATUS_TOKENS[lead.status]}`}
                      >
                        {STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Consistency Recommendations */}
        <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--palette-surface)] p-6 space-y-3">
          <div className="flex items-center gap-2 text-micro text-[var(--palette-ink)]">
            <SlidersHorizontal className="h-4 w-4 text-[var(--accent-brass)]" />
            <span>3 Design & Admin Consistency Recommendations</span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[var(--palette-slate)]">
            {CONSISTENCY_RECOMMENDATIONS.map((rec, i) => (
              <li
                key={i}
                className="rounded-xl border border-[var(--border-stone)] bg-white p-4 leading-relaxed"
              >
                <span className="font-bold text-[var(--palette-ink)] mr-1">0{i + 1}.</span>
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
