"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  CheckCircle2,
  Download,
  FolderKanban,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Settings2,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { LeadStatus, StoredLead } from "@/lib/lead-store";
import { LUCKNOW_LOCALITIES, PROJECTS, SERVICES } from "@/data/site-data";
import { Button } from "@/components/ui/button";
import { NodeXLogo } from "@/components/shared/NodeXLogo";
import { buildWhatsAppUrl } from "@/lib/utils";

const STATUSES: LeadStatus[] = ["New", "Contacted", "Quoted", "Won", "Lost"];

const STATUS_TOKENS: Record<LeadStatus, string> = {
  New: "bg-[var(--palette-cerulean)]/12 text-[var(--palette-cerulean)] border-[var(--palette-cerulean)]/30",
  Contacted: "bg-[var(--palette-gold)]/25 text-[var(--palette-ink)] border-[var(--palette-gold)]/50",
  Quoted: "bg-[var(--accent-brass)]/15 text-[var(--accent-brass)] border-[var(--accent-brass)]/40",
  Won: "bg-[var(--accent-sage)]/15 text-[var(--accent-sage)] border-[var(--accent-sage)]/40",
  Lost: "bg-[var(--palette-crimson)]/12 text-[var(--palette-crimson)] border-[var(--palette-crimson)]/30",
};

type AdminTab = "overview" | "leads" | "catalog" | "integrations";

export interface IntegrationHealth {
  whatsappCallMeBot: boolean;
  emailResend: boolean;
  emailWeb3Forms: boolean;
  customAdminPassword: boolean;
}

export function AdminConsole({
  operator,
  health,
}: {
  operator: string;
  health: IntegrationHealth;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"All" | LeadStatus>("All");
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<StoredLead | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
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
      .then((res) => {
        if (res.status === 401) {
          router.replace("/admin/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (active && json?.success) setLeads(json.data);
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
  }, [router]);

  const handleSignOut = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    toast.success("Signed out");
    router.replace("/admin/login");
    router.refresh();
  };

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
      if (selectedLead?.id === id) setSelectedLead({ ...selectedLead, status });
      toast.success(`Lead ${id} marked as ${status}`);
    } catch {
      toast.error("Could not update status");
    }
  };

  const saveLeadNotes = async () => {
    if (!selectedLead) return;
    setSavingNotes(true);
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedLead.id, notes: notesDraft }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setLeads((prev) =>
        prev.map((l) => (l.id === selectedLead.id ? { ...l, notes: notesDraft } : l))
      );
      setSelectedLead({ ...selectedLead, notes: notesDraft });
      toast.success("Internal notes saved");
    } catch {
      toast.error("Could not save notes");
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDeleteLead = async (id: string) => {
    try {
      const res = await fetch(`/api/leads?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
      toast.success(`Lead ${id} removed`);
    } catch {
      toast.error("Could not delete lead");
    }
  };

  const exportCsv = () => {
    const headers = [
      "ID",
      "Name",
      "Phone",
      "City",
      "PropertyType",
      "Budget",
      "Source",
      "Status",
      "Notes",
      "CreatedAt",
    ];
    const rows = leads.map((l) =>
      [
        l.id,
        l.name,
        l.phone,
        l.city,
        l.propertyType,
        l.budget,
        l.source,
        l.status,
        l.notes ?? "",
        l.createdAt,
      ]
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

  const stats = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter((l) => l.status === "New").length;
    const quotedCount = leads.filter((l) => l.status === "Quoted" || l.status === "Contacted").length;
    const wonCount = leads.filter((l) => l.status === "Won").length;
    const rate = total > 0 ? Math.round((wonCount / total) * 100) : 0;
    return { total, newCount, quotedCount, wonCount, rate };
  }, [leads]);

  const visibleLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      const matchStatus = filter === "All" || l.status === filter;
      const matchSearch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.id.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [leads, filter, search]);

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "leads", label: "Leads CRM", icon: <Users className="h-4 w-4" /> },
    { id: "catalog", label: "Catalog & SEO", icon: <FolderKanban className="h-4 w-4" /> },
    { id: "integrations", label: "Integrations", icon: <Settings2 className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-[85vh] bg-[var(--bg-stone)]/40 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Console Bar */}
        <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-4">
            <NodeXLogo tone="dark" />
            <div className="border-l border-[var(--border-stone)] pl-4">
              <p className="text-micro text-[var(--accent-brass)]">Admin Control Panel</p>
              <p className="text-xs text-[var(--text-ladder-grey)]">
                Signed in as <strong className="text-[var(--text-charcoal)]">{operator}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={fetchLeads}>
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </Button>
            <Button variant="brass" size="sm" onClick={exportCsv} disabled={leads.length === 0}>
              <Download className="h-3.5 w-3.5" /> Export CSV
            </Button>
            <Button variant="charcoal" size="sm" onClick={handleSignOut}>
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                tab === item.id
                  ? "bg-[var(--bg-charcoal)] text-white shadow-xs"
                  : "bg-[var(--bg-offwhite)] border border-[var(--border-stone)] text-[var(--text-charcoal)] hover:bg-[var(--bg-stone)]"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {/* Overview KPIs */}
        {(tab === "overview" || tab === "leads") && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-5">
              <p className="text-xs text-[var(--text-ladder-grey)]">Total Leads</p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1">{stats.total}</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-5">
              <p className="text-xs text-[var(--palette-cerulean)] font-semibold">New Inquiries</p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1">{stats.newCount}</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-5">
              <p className="text-xs text-[var(--accent-brass)] font-semibold">Contacted / Quoted</p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1">{stats.quotedCount}</p>
            </div>
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-5">
              <p className="text-xs text-[var(--accent-sage)] font-semibold flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" /> Won ({stats.rate}%)
              </p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1">{stats.wonCount}</p>
            </div>
          </div>
        )}

        {/* Leads CRM Table */}
        {(tab === "overview" || tab === "leads") && (
          <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(["All", ...STATUSES] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setFilter(s)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      filter === s
                        ? "bg-[var(--bg-charcoal)] text-white"
                        : "bg-[var(--bg-stone)] text-[var(--text-charcoal)]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="h-4 w-4 text-[var(--text-ladder-grey)] absolute left-3 top-2.5" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, phone, locality..."
                  className="w-full rounded-xl border border-[var(--border-stone)] bg-white pl-9 pr-3 py-2 text-xs focus:border-[var(--accent-brass)] focus:outline-none"
                />
              </div>
            </div>

            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-[var(--accent-brass)]" />
              </div>
            ) : visibleLeads.length === 0 ? (
              <div className="py-12 text-center text-sm text-[var(--text-ladder-grey)]">
                No leads match your current filter.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[var(--border-stone)] bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--bg-stone)] text-xs uppercase text-[var(--text-ladder-grey)]">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Client</th>
                      <th className="px-4 py-3">Scope &amp; Budget</th>
                      <th className="px-4 py-3">Source</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-stone)]">
                    {visibleLeads.map((lead) => (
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
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedLead(lead);
                                setNotesDraft(lead.notes ?? "");
                              }}
                              className="rounded-lg border border-[var(--border-stone)] px-2.5 py-1 text-xs font-semibold hover:bg-[var(--bg-stone)] cursor-pointer"
                            >
                              Manage
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.id)}
                              aria-label={`Delete lead ${lead.id}`}
                              className="rounded-lg p-1.5 text-[var(--palette-crimson)] hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Catalog & SEO Tab */}
        {tab === "catalog" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-6 space-y-2">
              <p className="text-micro text-[var(--accent-brass)]">Services Tree</p>
              <p className="font-editorial text-3xl font-bold">{SERVICES.length}</p>
              <p className="text-xs text-[var(--text-ladder-grey)]">
                Consolidated across Residential, Kitchens, Commercial &amp; Specialty.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-6 space-y-2">
              <p className="text-micro text-[var(--accent-brass)]">Portfolio Projects</p>
              <p className="font-editorial text-3xl font-bold">{PROJECTS.length}</p>
              <p className="text-xs text-[var(--text-ladder-grey)]">
                Full case studies with Lucknow localities, budgets &amp; materials.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-6 space-y-2">
              <p className="text-micro text-[var(--accent-brass)]">Local SEO Areas</p>
              <p className="font-editorial text-3xl font-bold">{LUCKNOW_LOCALITIES.length}</p>
              <p className="text-xs text-[var(--text-ladder-grey)]">
                Gomti Nagar, Indira Nagar, Aliganj, Hazratganj, Sushant Golf City &amp; Jankipuram.
              </p>
            </div>
          </div>
        )}

        {/* Integrations & Health Tab */}
        {tab === "integrations" && (
          <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-6 space-y-5">
            <div className="flex items-center gap-2 text-micro text-[var(--palette-ink)]">
              <Activity className="h-4 w-4 text-[var(--accent-brass)]" />
              <span>Notification &amp; Security Channel Status</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                {
                  name: "CallMeBot Silent WhatsApp",
                  active: health.whatsappCallMeBot,
                  hint: "CALLMEBOT_PHONE + CALLMEBOT_API_KEY",
                },
                {
                  name: "Resend Email Backup",
                  active: health.emailResend,
                  hint: "RESEND_API_KEY + LEAD_NOTIFY_EMAIL",
                },
                {
                  name: "Web3Forms Email Backup",
                  active: health.emailWeb3Forms,
                  hint: "WEB3FORMS_ACCESS_KEY",
                },
                {
                  name: "Production Admin Password",
                  active: health.customAdminPassword,
                  hint: "ADMIN_USERNAME + ADMIN_PASSWORD",
                },
              ].map((ch) => (
                <div
                  key={ch.name}
                  className="rounded-xl border border-[var(--border-stone)] bg-white p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-[var(--text-charcoal)]">{ch.name}</p>
                    <p className="text-xs font-mono text-[var(--text-ladder-grey)] mt-0.5">{ch.hint}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      ch.active
                        ? "bg-[var(--accent-sage)]/15 text-[var(--accent-sage)]"
                        : "bg-[var(--palette-gold)]/25 text-[var(--palette-ink)]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {ch.active ? "Configured" : "Not Set"}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border-stone)] bg-[var(--palette-surface)] p-4 flex items-start gap-2.5 text-xs text-[var(--palette-slate)]">
              <SlidersHorizontal className="h-4 w-4 text-[var(--accent-brass)] shrink-0 mt-0.5" />
              <span>
                Environment secrets are verified strictly on the server; values are never exposed to the browser.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Lead Inspector Modal */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[var(--accent-brass)]">{selectedLead.id}</p>
                <h2 className="font-editorial text-2xl font-bold">{selectedLead.name}</h2>
                <p className="text-xs text-[var(--text-ladder-grey)]">
                  +91 {selectedLead.phone} · {selectedLead.city}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-lg p-1.5 hover:bg-[var(--bg-stone)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-[var(--bg-stone)]/60 p-4 text-xs">
              <div>
                <span className="text-[var(--text-ladder-grey)]">Project Scope</span>
                <p className="font-semibold mt-0.5">{selectedLead.propertyType}</p>
              </div>
              <div>
                <span className="text-[var(--text-ladder-grey)]">Budget</span>
                <p className="font-semibold text-[var(--accent-brass)] mt-0.5">{selectedLead.budget}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold">Internal Sales Notes</label>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add site visit feedback, quote status, or follow-up date..."
                className="w-full rounded-xl border border-[var(--border-stone)] bg-white p-3 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex gap-2">
                <a
                  href={`tel:+91${selectedLead.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-charcoal)] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Phone className="h-3.5 w-3.5" /> Call
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${selectedLead.name}, this is Gray Ladder Interior following up on your ${selectedLead.propertyType} enquiry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-whatsapp)] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </div>

              <Button variant="brass" size="sm" onClick={saveLeadNotes} disabled={savingNotes}>
                {savingNotes ? "Saving..." : "Save Notes"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
