"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Download,
  Factory,
  FileText,
  FolderKanban,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  PackageCheck,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { FaWhatsapp } from "react-icons/fa";
import type { LeadStatus, StoredLead } from "@/lib/lead-store";
import type { AdminRole, SafeAdminUser } from "@/lib/admin-users-store";
import type { NewsletterSubscriber } from "@/lib/newsletter-store";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  FINISH_FILTER_TAGS,
  MATERIAL_FILTER_TAGS,
  ROOM_FILTER_TAGS,
} from "@/data/catalog-data";
import { PROJECTS, SERVICES } from "@/data/site-data";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { buildWhatsAppUrl } from "@/lib/utils";

const STATUSES: LeadStatus[] = ["New", "Contacted", "Quoted", "Won", "Lost"];
const VISIT_TYPES = [
  "Free Consultation",
  "Factory Visit",
  "Site Visit",
] as const;
const TIME_SLOTS = ["11:00 AM", "01:30 PM", "04:00 PM", "06:00 PM"] as const;

const STATUS_TOKENS: Record<LeadStatus, string> = {
  New: "bg-[var(--info)]/12 text-[var(--info)] border-[var(--info)]/30",
  Contacted: "bg-[var(--gold-100)] text-[var(--gold-900)] border-[var(--gold-300)]",
  Quoted: "bg-[var(--plum-50)] text-[var(--plum-700)] border-[var(--plum-300)]",
  Won: "bg-[var(--success)]/12 text-[var(--success)] border-[var(--success)]/30",
  Lost: "bg-[var(--error)]/12 text-[var(--error)] border-[var(--error)]/30",
};

type AdminTab =
  | "overview"
  | "product-enquiries"
  | "consultations"
  | "factory-visits"
  | "leads"
  | "subscribers"
  | "users"
  | "catalog"
  | "integrations";

const ROLE_LABELS: Record<AdminRole, string> = {
  SUPER_ADMIN: "Super Admin",
  OPERATION_HEAD: "Operation Head",
  SALES_MANAGER: "Sales Manager",
  CONTENT_EDITOR: "Content Editor",
};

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
  const [visitFilter, setVisitFilter] = useState<string>("All");
  const [floorPlanOnly, setFloorPlanOnly] = useState(false);
  const [search, setSearch] = useState("");

  // Booking Inspector Modal Draft State
  const [selectedLead, setSelectedLead] = useState<StoredLead | null>(null);
  const [editVisitType, setEditVisitType] = useState<string>("Free Consultation");
  const [editDate, setEditDate] = useState<string>("");
  const [editSlot, setEditSlot] = useState<string>("11:00 AM");
  const [editPlotSize, setEditPlotSize] = useState<string>("");
  const [notesDraft, setNotesDraft] = useState("");
  const [savingBooking, setSavingBooking] = useState(false);

  // Manual Booking Modal State
  const [addBookingOpen, setAddBookingOpen] = useState(false);
  const [creatingBooking, setCreatingBooking] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    city: "",
    visitType: "Factory Visit" as "Free Consultation" | "Factory Visit" | "Site Visit",
    propertyType: "Turnkey Home (Design + Construction)",
    plotSize: "",
    budget: "₹12L – ₹25 Lakhs",
    preferredDate: "",
    preferredSlot: "11:00 AM",
    message: "",
  });

  // Subscribers State
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [subscribersLoading, setSubscribersLoading] = useState(true);

  // Admin Users State
  const [adminUsers, setAdminUsers] = useState<SafeAdminUser[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [creatingUser, setCreatingUser] = useState(false);
  const [newUserForm, setNewUserForm] = useState({
    fullName: "",
    username: "",
    email: "",
    role: "SALES_MANAGER" as AdminRole,
    password: "",
  });
  const [resetTarget, setResetTarget] = useState<SafeAdminUser | null>(null);
  const [resetPasswordVal, setResetPasswordVal] = useState("");
  const knownLeadIdsRef = useRef<Set<string> | null>(null);

  const fetchAll = async () => {
    setLoading(true);
    setSubscribersLoading(true);
    try {
      const [leadsRes, subRes] = await Promise.all([
        fetch("/api/leads", { cache: "no-store" }),
        fetch("/api/newsletter", { cache: "no-store" }),
      ]);
      if (leadsRes.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const leadsJson = await leadsRes.json();
      if (leadsJson.success) {
        const incoming: StoredLead[] = leadsJson.data;
        knownLeadIdsRef.current = new Set(incoming.map((l) => l.id));
        setLeads(incoming);
      }
      if (subRes.ok) {
        const subJson = await subRes.json();
        if (subJson.success) setSubscribers(subJson.data);
      }
    } catch {
      toast.error("Failed to refresh bookings");
    } finally {
      setLoading(false);
      setSubscribersLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const syncLeadsSilently = async (isInitial = false) => {
      try {
        const res = await fetch("/api/leads", { cache: "no-store" });
        if (res.status === 401) {
          router.replace("/admin/login");
          return;
        }
        const json = await res.json();
        if (!active || !json?.success) return;

        const incoming: StoredLead[] = json.data;
        if (knownLeadIdsRef.current && !isInitial) {
          const newlyArrived = incoming.filter(
            (l) => !knownLeadIdsRef.current?.has(l.id)
          );
          if (newlyArrived.length > 0) {
            const latest = newlyArrived[0];
            toast.success(
              `New booking: ${latest.name} (${latest.visitType || "Consultation"})`
            );
          }
        }
        knownLeadIdsRef.current = new Set(incoming.map((l) => l.id));
        setLeads(incoming);
      } catch {
        if (active && isInitial) toast.error("Failed to load leads");
      } finally {
        if (active && isInitial) setLoading(false);
      }
    };

    void syncLeadsSilently(true);

    fetch("/api/newsletter", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.success) setSubscribers(json.data);
      })
      .finally(() => {
        if (active) setSubscribersLoading(false);
      });

    fetch("/api/admin/users", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.success) setAdminUsers(json.data);
      })
      .finally(() => {
        if (active) setUsersLoading(false);
      });

    const pollInterval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void syncLeadsSilently(false);
      }
    }, 5000);

    const onFocusOrVisible = () => {
      if (document.visibilityState === "visible") {
        void syncLeadsSilently(false);
      }
    };
    window.addEventListener("focus", onFocusOrVisible);
    document.addEventListener("visibilitychange", onFocusOrVisible);

    return () => {
      active = false;
      window.clearInterval(pollInterval);
      window.removeEventListener("focus", onFocusOrVisible);
      document.removeEventListener("visibilitychange", onFocusOrVisible);
    };
  }, [router]);

  const openInspector = (lead: StoredLead) => {
    setSelectedLead(lead);
    setEditVisitType(lead.visitType || "Free Consultation");
    setEditDate(lead.preferredDate || "");
    setEditSlot(lead.preferredSlot || "11:00 AM");
    setEditPlotSize(lead.plotSize || "");
    setNotesDraft(lead.notes ?? "");
  };

  const handleCreateManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingBooking(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...bookingForm,
          utmSource: "Admin Manual Booking",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setLeads((prev) => [json.data, ...prev]);
      setAddBookingOpen(false);
      setBookingForm({
        name: "",
        phone: "",
        city: "",
        visitType: "Factory Visit",
        propertyType: "Turnkey Home (Design + Construction)",
        plotSize: "",
        budget: "₹12L – ₹25 Lakhs",
        preferredDate: "",
        preferredSlot: "11:00 AM",
        message: "",
      });
      toast.success(`Booking ${json.data.id} logged successfully`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create booking");
    } finally {
      setCreatingBooking(false);
    }
  };

  const handleCreateAdminUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingUser(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUserForm),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setAdminUsers((prev) => [...prev, json.data]);
      setAddUserOpen(false);
      setNewUserForm({
        fullName: "",
        username: "",
        email: "",
        role: "SALES_MANAGER",
        password: "",
      });
      toast.success("Admin user created successfully");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create user");
    } finally {
      setCreatingUser(false);
    }
  };

  const handleUpdateAdminUser = async (
    id: string,
    updates: { role?: AdminRole; active?: boolean; password?: string }
  ) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...updates }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setAdminUsers((prev) => prev.map((u) => (u.id === id ? json.data : u)));
      toast.success("Admin user updated");
      return true;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update user");
      return false;
    }
  };

  const handleDeleteAdminUser = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setAdminUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success("Admin user removed");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete user");
    }
  };

  const handleDeleteSubscriber = async (email: string) => {
    try {
      const res = await fetch(`/api/newsletter?email=${encodeURIComponent(email)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setSubscribers((prev) => prev.filter((s) => s.email !== email));
      toast.success("Subscriber removed");
    } catch {
      toast.error("Could not remove subscriber");
    }
  };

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
      toast.success(`Booking ${id} marked as ${status}`);
    } catch {
      toast.error("Could not update status");
    }
  };

  const saveBookingChanges = async () => {
    if (!selectedLead) return;
    setSavingBooking(true);
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedLead.id,
          visitType: editVisitType,
          preferredDate: editDate,
          preferredSlot: editSlot,
          plotSize: editPlotSize,
          notes: notesDraft,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      setLeads((prev) => prev.map((l) => (l.id === selectedLead.id ? json.data : l)));
      setSelectedLead(json.data);
      toast.success("Booking schedule & notes updated");
    } catch {
      toast.error("Could not save booking updates");
    } finally {
      setSavingBooking(false);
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
      toast.success(`Booking ${id} removed`);
    } catch {
      toast.error("Could not delete booking");
    }
  };

  const exportCsv = () => {
    const headers = [
      "ID",
      "EnquiryType",
      "ProductSKU",
      "ProductName",
      "ProductCategory",
      "ProductVariant",
      "Name",
      "Phone",
      "City",
      "VisitType",
      "PreferredDate",
      "PreferredSlot",
      "PropertyType",
      "PlotSize",
      "FloorPlan",
      "Budget",
      "Source",
      "Status",
      "Notes",
      "CreatedAt",
    ];
    const rows = leads.map((l) =>
      [
        l.id,
        l.enquiryType ?? (l.productName ? "product" : "general"),
        l.productSku ?? "",
        l.productName ?? "",
        l.productCategory ?? "",
        l.productVariant ?? "",
        l.name,
        l.phone,
        l.city,
        l.visitType ?? "Free Consultation",
        l.preferredDate ?? "",
        l.preferredSlot ?? "",
        l.propertyType,
        l.plotSize ?? "",
        l.floorPlanName ?? "",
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
    a.download = "spacedezain-bookings.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = useMemo(() => {
    const total = leads.length;
    const productEnquiries = leads.filter(
      (l) => l.enquiryType === "product" || Boolean(l.productName)
    ).length;
    const factoryVisits = leads.filter((l) => l.visitType === "Factory Visit").length;
    const consultations = leads.filter(
      (l) => !l.visitType || l.visitType === "Free Consultation" || l.visitType === "Site Visit"
    ).length;
    const floorPlans = leads.filter((l) => Boolean(l.floorPlanName || l.plotSize)).length;
    const wonCount = leads.filter((l) => l.status === "Won").length;
    const rate = total > 0 ? Math.round((wonCount / total) * 100) : 0;
    return { total, productEnquiries, factoryVisits, consultations, floorPlans, wonCount, rate };
  }, [leads]);

  const visibleLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      if (tab === "product-enquiries" && l.enquiryType !== "product" && !l.productName) {
        return false;
      }
      if (tab === "factory-visits" && l.visitType !== "Factory Visit") return false;
      if (
        tab === "consultations" &&
        l.visitType !== "Free Consultation" &&
        l.visitType !== "Site Visit" &&
        Boolean(l.visitType)
      ) {
        return false;
      }
      if (visitFilter !== "All" && (l.visitType || "Free Consultation") !== visitFilter) {
        return false;
      }
      if (floorPlanOnly && !l.floorPlanName && !l.plotSize) return false;
      const matchStatus = filter === "All" || l.status === filter;
      const matchSearch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.city.toLowerCase().includes(q) ||
        (l.productName ?? "").toLowerCase().includes(q) ||
        (l.productSku ?? "").toLowerCase().includes(q) ||
        (l.productCategory ?? "").toLowerCase().includes(q) ||
        (l.productVariant ?? "").toLowerCase().includes(q) ||
        (l.plotSize ?? "").toLowerCase().includes(q) ||
        (l.floorPlanName ?? "").toLowerCase().includes(q) ||
        l.id.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [leads, tab, filter, visitFilter, floorPlanOnly, search]);

  const navItems: { id: AdminTab; label: string; badge?: number; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    {
      id: "product-enquiries",
      label: "Product Enquiries",
      badge: stats.productEnquiries,
      icon: <PackageCheck className="h-4 w-4" />,
    },
    {
      id: "factory-visits",
      label: "Factory Visits",
      badge: stats.factoryVisits,
      icon: <Factory className="h-4 w-4" />,
    },
    {
      id: "consultations",
      label: "Consultations",
      badge: stats.consultations,
      icon: <CalendarCheck className="h-4 w-4" />,
    },
    {
      id: "leads",
      label: "All Leads & Plans",
      badge: stats.total,
      icon: <Users className="h-4 w-4" />,
    },
    {
      id: "subscribers",
      label: "Subscribers",
      badge: subscribers.length,
      icon: <Mail className="h-4 w-4" />,
    },
    { id: "users", label: "Admin Users", icon: <UserCog className="h-4 w-4" /> },
    { id: "catalog", label: "7-Cat Catalog", icon: <FolderKanban className="h-4 w-4" /> },
    { id: "integrations", label: "Integrations", icon: <Settings2 className="h-4 w-4" /> },
  ];

  const isBookingTab =
    tab === "overview" ||
    tab === "product-enquiries" ||
    tab === "factory-visits" ||
    tab === "consultations" ||
    tab === "leads";

  return (
    <div className="min-h-[85vh] bg-[var(--plum-50)]/55 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Plum Command Bar */}
        <div className="rounded-3xl border border-[var(--gold-500)]/40 bg-[var(--plum-900)] text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4">
            <BrandLogo tone="light" compact />
            <div className="border-l border-white/15 pl-4">
              <p className="text-micro text-[var(--gold-300)]">
                Space Dezain Operations CRM
              </p>
              <p className="text-xs text-[var(--plum-100)] mt-0.5">
                Signed in as <strong className="text-white">{operator}</strong> · Consultations, Factory Visits &amp; Floor Plans
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              title="Auto-syncing new leads every 5 seconds"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-[11px] font-semibold text-emerald-200"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Sync
            </span>
            <Button variant="gold" size="sm" onClick={() => setAddBookingOpen(true)}>
              <Plus className="h-3.5 w-3.5" /> Add Booking
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchAll}
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCsv}
              disabled={leads.length === 0}
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const current =
                  adminUsers.find(
                    (u) => u.username.toLowerCase() === operator.toLowerCase()
                  ) ?? adminUsers[0];
                if (!current) {
                  toast.error("Admin account list is still loading. Try again.");
                  return;
                }
                setResetTarget(current);
                setResetPasswordVal("");
              }}
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <KeyRound className="h-3.5 w-3.5" /> Change Password
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="border-[var(--gold-500)]/50 bg-transparent text-[var(--gold-300)] hover:bg-[var(--plum-700)] hover:text-white"
            >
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
              onClick={() => {
                setTab(item.id);
                setVisitFilter("All");
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                tab === item.id
                  ? "bg-[var(--plum-700)] text-white shadow-xs"
                  : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--plum-50)]"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {typeof item.badge === "number" && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    tab === item.id
                      ? "bg-[var(--gold-500)] text-[var(--plum-900)]"
                      : "bg-[var(--plum-50)] text-[var(--plum-700)]"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Overview & Booking KPIs */}
        {isBookingTab && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-xs font-semibold text-[var(--text-muted)]">Total Enquiries</p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1 text-[var(--text)]">
                {stats.total}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--plum-700)] bg-[var(--plum-700)] text-white p-5">
              <p className="text-xs font-semibold text-[var(--gold-300)] flex items-center gap-1.5">
                <Factory className="h-3.5 w-3.5" /> Factory Visits
              </p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1">
                {stats.factoryVisits}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-xs font-semibold text-[var(--plum-700)] flex items-center gap-1.5">
                <CalendarCheck className="h-3.5 w-3.5" /> Consultations
              </p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1 text-[var(--text)]">
                {stats.consultations}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-xs font-semibold text-[var(--gold-700)] flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" /> Plot / Floor Plans
              </p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1 text-[var(--text)]">
                {stats.floorPlans}
              </p>
            </div>
            <div className="col-span-2 lg:col-span-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-xs text-[var(--success)] font-semibold flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" /> Won ({stats.rate}%)
              </p>
              <p className="font-editorial text-3xl font-bold tabular-nums mt-1 text-[var(--text)]">
                {stats.wonCount}
              </p>
            </div>
          </div>
        )}

        {/* Bookings & Leads CRM Table */}
        {isBookingTab && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(["All", ...STATUSES] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setFilter(s)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      filter === s
                        ? "bg-[var(--plum-700)] text-white"
                        : "bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--plum-50)]"
                    }`}
                  >
                    {s}
                  </button>
                ))}

                {tab === "overview" || tab === "leads" ? (
                  <select
                    value={visitFilter}
                    onChange={(e) => setVisitFilter(e.target.value)}
                    aria-label="Filter by booking type"
                    className="rounded-full border border-[var(--plum-300)] bg-[var(--plum-50)] px-3.5 py-1.5 text-xs font-semibold text-[var(--plum-900)]"
                  >
                    <option value="All">All Booking Types</option>
                    {VISIT_TYPES.map((vt) => (
                      <option key={vt} value={vt}>
                        {vt}
                      </option>
                    ))}
                  </select>
                ) : null}

                <button
                  type="button"
                  onClick={() => setFloorPlanOnly((v) => !v)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer border ${
                    floorPlanOnly
                      ? "bg-[var(--gold-500)] text-[var(--plum-900)] border-[var(--gold-500)]"
                      : "bg-[var(--bg)] border-[var(--border)] text-[var(--text)] hover:bg-[var(--gold-50)]"
                  }`}
                >
                  Has Plot / Floor Plan
                </button>
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search client, phone, plot, file..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 py-2 text-xs focus:border-[var(--plum-700)] focus:outline-none"
                />
              </div>
            </div>

            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-[var(--plum-700)]" />
              </div>
            ) : visibleLeads.length === 0 ? (
              <div className="py-12 text-center text-sm text-[var(--text-muted)]">
                No bookings match your current filters.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--plum-900)] text-xs uppercase text-[var(--gold-300)]">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Client</th>
                      <th className="px-4 py-3">Booking &amp; Schedule</th>
                      <th className="px-4 py-3">Scope, Plot &amp; Plan</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {visibleLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-[var(--plum-50)]/40">
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-[var(--plum-700)]">
                          {lead.id}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[var(--text)]">{lead.name}</p>
                          <p className="text-xs text-[var(--text-muted)]">
                            +91 {lead.phone} · {lead.city}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              lead.enquiryType === "product" || lead.productName
                                ? "bg-emerald-700 text-white"
                                : lead.visitType === "Factory Visit"
                                  ? "bg-[var(--plum-700)] text-white"
                                  : "bg-[var(--gold-50)] text-[var(--gold-700)] border border-[var(--gold-100)]"
                            }`}
                          >
                            {lead.enquiryType === "product" || lead.productName
                              ? "Product Enquiry"
                              : lead.visitType || "Free Consultation"}
                          </span>
                          <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-[var(--plum-700)]" />
                            {lead.preferredDate || "Flexible"}
                            {lead.preferredSlot ? ` · ${lead.preferredSlot}` : ""}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          {lead.productName ? (
                            <div className="space-y-0.5">
                              <p className="font-semibold text-[var(--plum-700)] flex items-center gap-1.5">
                                <PackageCheck className="h-3.5 w-3.5 shrink-0 text-[var(--gold-700)]" />
                                <span>
                                  {lead.productSku ? `[${lead.productSku}] ` : ""}
                                  {lead.productName}
                                </span>
                              </p>
                              <p className="text-xs text-[var(--text-muted)]">
                                {lead.productCategory || lead.propertyType}
                                {lead.productVariant ? ` · ${lead.productVariant}` : ""}
                                {lead.productQuantityOrSize ? ` · ${lead.productQuantityOrSize}` : ""}
                              </p>
                            </div>
                          ) : (
                            <>
                              <p className="font-semibold text-[var(--text)]">{lead.propertyType}</p>
                              <p className="text-xs text-[var(--gold-700)]">
                                {lead.budget}
                                {lead.plotSize ? ` · ${lead.plotSize}` : ""}
                              </p>
                            </>
                          )}
                          {lead.floorPlanName && (
                            <p className="text-[11px] text-[var(--plum-700)] font-semibold mt-0.5 flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {lead.floorPlanName}
                            </p>
                          )}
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
                              onClick={() => openInspector(lead)}
                              className="rounded-lg border border-[var(--plum-300)] bg-[var(--plum-50)] px-2.5 py-1 text-xs font-semibold text-[var(--plum-700)] hover:bg-[var(--plum-700)] hover:text-white transition-colors cursor-pointer"
                            >
                              Manage
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.id)}
                              aria-label={`Delete booking ${lead.id}`}
                              className="rounded-lg p-1.5 text-[var(--error)] hover:bg-[var(--error)]/10 cursor-pointer"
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

        {/* Newsletter Subscribers Tab */}
        {tab === "subscribers" && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-micro text-[var(--gold-700)]">Footer Newsletter Signups</p>
                <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
                  Subscribed Contacts ({subscribers.length})
                </h2>
              </div>
            </div>

            {subscribersLoading ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-[var(--plum-700)]" />
              </div>
            ) : subscribers.length === 0 ? (
              <div className="py-12 text-center text-sm text-[var(--text-muted)]">
                No newsletter subscribers recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--plum-900)] text-xs uppercase text-[var(--gold-300)]">
                    <tr>
                      <th className="px-4 py-3">Email Address</th>
                      <th className="px-4 py-3">Subscribed At</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {subscribers.map((sub) => (
                      <tr key={sub.email} className="hover:bg-[var(--plum-50)]/40">
                        <td className="px-4 py-3 font-semibold text-[var(--text)]">{sub.email}</td>
                        <td className="px-4 py-3 text-xs text-[var(--text-muted)]">
                          {new Date(sub.subscribedAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteSubscriber(sub.email)}
                            aria-label={`Remove ${sub.email}`}
                            className="rounded-lg p-1.5 text-[var(--error)] hover:bg-[var(--error)]/10 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Admin Users Tab */}
        {tab === "users" && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-micro text-[var(--gold-700)]">Team &amp; Access Control</p>
                <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
                  Admin Users ({adminUsers.length})
                </h2>
              </div>
              <Button variant="primary" size="sm" onClick={() => setAddUserOpen(true)}>
                <Plus className="h-4 w-4" /> Add Admin User
              </Button>
            </div>

            {usersLoading ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-[var(--plum-700)]" />
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--plum-900)] text-xs uppercase text-[var(--gold-300)]">
                    <tr>
                      <th className="px-4 py-3">User</th>
                      <th className="px-4 py-3">Admin ID</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {adminUsers.map((u) => {
                      const isSelf = u.username.toLowerCase() === operator.toLowerCase();
                      return (
                        <tr key={u.id} className="hover:bg-[var(--plum-50)]/40">
                          <td className="px-4 py-3">
                            <p className="font-semibold text-[var(--text)]">
                              {u.fullName}{" "}
                              {isSelf && (
                                <span className="ml-1 rounded-full bg-[var(--plum-50)] px-2 py-0.5 text-[10px] font-bold text-[var(--plum-700)]">
                                  You
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">{u.email}</p>
                          </td>
                          <td className="px-4 py-3 font-mono text-xs">{u.username}</td>
                          <td className="px-4 py-3">
                            <select
                              value={u.role}
                              onChange={(e) =>
                                handleUpdateAdminUser(u.id, { role: e.target.value as AdminRole })
                              }
                              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-semibold"
                            >
                              {(Object.keys(ROLE_LABELS) as AdminRole[]).map((r) => (
                                <option key={r} value={r}>
                                  {ROLE_LABELS[r]}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => handleUpdateAdminUser(u.id, { active: !u.active })}
                              className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                                u.active
                                  ? "bg-[var(--success)]/12 text-[var(--success)] border-[var(--success)]/30"
                                  : "bg-[var(--error)]/12 text-[var(--error)] border-[var(--error)]/30"
                              }`}
                            >
                              {u.active ? "Active" : "Disabled"}
                            </button>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setResetTarget(u);
                                  setResetPasswordVal("");
                                }}
                                title="Reset Password"
                                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-semibold hover:bg-[var(--plum-50)] cursor-pointer"
                              >
                                <KeyRound className="h-3.5 w-3.5 text-[var(--plum-700)]" />
                                Reset
                              </button>
                              <button
                                type="button"
                                disabled={isSelf}
                                onClick={() => handleDeleteAdminUser(u.id)}
                                aria-label={`Delete user ${u.username}`}
                                className="rounded-lg p-1.5 text-[var(--error)] hover:bg-[var(--error)]/10 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Catalog & SEO Tab */}
        {tab === "catalog" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2">
              <p className="text-micro text-[var(--gold-700)]">Services Tree</p>
              <p className="font-editorial text-3xl font-bold text-[var(--plum-700)]">
                {SERVICES.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Turnkey Home, Commercial, Kitchens, Wardrobes, Custom Furniture, Paneling, Flooring &amp; Elevations.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2">
              <p className="text-micro text-[var(--gold-700)]">7-Category Catalog</p>
              <p className="font-editorial text-3xl font-bold text-[var(--plum-700)]">
                {CATALOG_CATEGORIES.length} / {CATALOG_ITEMS.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                7 product categories across {CATALOG_ITEMS.length} filterable product groups.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2">
              <p className="text-micro text-[var(--gold-700)]">3-Axis Filter Tags</p>
              <p className="font-editorial text-3xl font-bold text-[var(--plum-700)]">
                {ROOM_FILTER_TAGS.length + MATERIAL_FILTER_TAGS.length + FINISH_FILTER_TAGS.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {ROOM_FILTER_TAGS.length} Room · {MATERIAL_FILTER_TAGS.length} Material · {FINISH_FILTER_TAGS.length} Finish tags.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2">
              <p className="text-micro text-[var(--gold-700)]">Portfolio Case Studies</p>
              <p className="font-editorial text-3xl font-bold text-[var(--plum-700)]">
                {PROJECTS.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Full turnkey residential, kitchen &amp; commercial fit-out case studies.
              </p>
            </div>
          </div>
        )}

        {/* Integrations & Health Tab */}
        {tab === "integrations" && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
            <div className="flex items-center gap-2 text-micro text-[var(--plum-700)]">
              <Activity className="h-4 w-4 text-[var(--gold-700)]" />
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
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-[var(--text)]">{ch.name}</p>
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">{ch.hint}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      ch.active
                        ? "bg-[var(--success)]/12 text-[var(--success)]"
                        : "bg-[var(--gold-100)] text-[var(--gold-900)]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {ch.active ? "Configured" : "Not Set"}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--plum-50)] p-4 flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
              <SlidersHorizontal className="h-4 w-4 text-[var(--plum-700)] shrink-0 mt-0.5" />
              <span>
                Environment secrets are verified strictly on the server; values are never exposed to the browser.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Booking Inspector & Reschedule Modal */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--plum-900)]/60 backdrop-blur-xs p-4"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--plum-700)]">
                  {selectedLead.id}
                </p>
                <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
                  {selectedLead.name}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  +91 {selectedLead.phone} · {selectedLead.city} · {selectedLead.propertyType}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-lg p-1.5 hover:bg-[var(--plum-50)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedLead.productName && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-emerald-900">
                  <PackageCheck className="h-4 w-4 text-emerald-700" />
                  <span>Enquired Product Details</span>
                </div>
                <p className="font-semibold text-[var(--text)]">
                  {selectedLead.productSku ? `[${selectedLead.productSku}] ` : ""}
                  {selectedLead.productName}
                </p>
                <p className="text-[var(--text-muted)]">
                  Category: <strong className="text-[var(--text)]">{selectedLead.productCategory || "—"}</strong>
                  {selectedLead.productVariant && (
                    <>
                      {" · "}Option: <strong className="text-[var(--text)]">{selectedLead.productVariant}</strong>
                    </>
                  )}
                  {selectedLead.productQuantityOrSize && (
                    <>
                      {" · "}Size/Qty: <strong className="text-[var(--text)]">{selectedLead.productQuantityOrSize}</strong>
                    </>
                  )}
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-[var(--plum-50)] border border-[var(--plum-100)] p-4 text-xs">
              <div>
                <span className="text-[var(--text-muted)]">Budget</span>
                <p className="font-semibold text-[var(--gold-700)] mt-0.5">{selectedLead.budget}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Floor Plan Attached</span>
                <p className="font-semibold text-[var(--plum-700)] mt-0.5">
                  {selectedLead.floorPlanName || "None uploaded"}
                </p>
                {selectedLead.floorPlanAttachment && (
                  <a
                    href={`/api/leads/attachment?id=${encodeURIComponent(selectedLead.id)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1 text-[11px] font-semibold text-[var(--gold-700)] hover:underline"
                  >
                    <Download className="h-3 w-3" />
                    Download File
                  </a>
                )}
              </div>
              {selectedLead.wishlistItems && selectedLead.wishlistItems.length > 0 && (
                <div className="col-span-2 pt-2 border-t border-[var(--plum-100)]">
                  <span className="text-[var(--text-muted)]">Shortlisted Products</span>
                  <p className="font-semibold text-[var(--text)] mt-0.5">
                    {selectedLead.wishlistItems.join(", ")}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Booking Type</label>
                <select
                  value={editVisitType}
                  onChange={(e) => setEditVisitType(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-semibold"
                >
                  {VISIT_TYPES.map((vt) => (
                    <option key={vt} value={vt}>
                      {vt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Plot Size / Area</label>
                <input
                  value={editPlotSize}
                  onChange={(e) => setEditPlotSize(e.target.value)}
                  placeholder="e.g., 30x50 ft"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Scheduled Date</label>
                <input
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Time Slot</label>
                <select
                  value={editSlot}
                  onChange={(e) => setEditSlot(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-semibold"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold">Internal Engineering &amp; Sales Notes</label>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add factory visit feedback, civil engineer notes, or quote details..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-sm focus:border-[var(--plum-700)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex gap-2">
                <a
                  href={`tel:+91${selectedLead.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--plum-900)] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Phone className="h-3.5 w-3.5" /> Call
                </a>
                <a
                  href={buildWhatsAppUrl(
                    selectedLead.productName
                      ? `Hi ${selectedLead.name}, thank you for enquiring about ${selectedLead.productSku ? `[${selectedLead.productSku}] ` : ""}${selectedLead.productName}${selectedLead.productVariant ? ` (${selectedLead.productVariant})` : ""} with Space Dezain!`
                      : `Hi ${selectedLead.name}, this is Space Dezain confirming your ${editVisitType}${editDate ? ` on ${editDate} at ${editSlot}` : ""} for ${selectedLead.propertyType}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-whatsapp)] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <FaWhatsapp className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </div>

              <Button variant="primary" size="sm" onClick={saveBookingChanges} disabled={savingBooking}>
                {savingBooking ? "Saving..." : "Save Schedule & Notes"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Consultation / Factory Visit Booking Modal */}
      {addBookingOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--plum-900)]/60 backdrop-blur-xs p-4"
          onClick={() => setAddBookingOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarCheck className="h-5 w-5 text-[var(--plum-700)]" />
                <h2 className="font-editorial text-2xl font-bold">
                  New Consultation / Factory Visit
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAddBookingOpen(false)}
                className="rounded-lg p-1.5 hover:bg-[var(--plum-50)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateManualBooking} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Client Name *</label>
                  <input
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    placeholder="Client Full Name"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">10-Digit Mobile *</label>
                  <input
                    required
                    pattern="[6-9][0-9]{9}"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    placeholder="9897891918"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">City / Location *</label>
                  <input
                    required
                    value={bookingForm.city}
                    onChange={(e) => setBookingForm({ ...bookingForm, city: e.target.value })}
                    placeholder="City & Sector"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Booking Type *</label>
                  <select
                    value={bookingForm.visitType}
                    onChange={(e) =>
                      setBookingForm({
                        ...bookingForm,
                        visitType: e.target.value as
                          | "Free Consultation"
                          | "Factory Visit"
                          | "Site Visit",
                      })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  >
                    <option value="Factory Visit">Factory Visit</option>
                    <option value="Free Consultation">Free Consultation</option>
                    <option value="Site Visit">Site Visit</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Project Scope</label>
                  <select
                    value={bookingForm.propertyType}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, propertyType: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  >
                    <option value="Turnkey Home (Design + Construction)">
                      Turnkey Home (Design + Construction)
                    </option>
                    <option value="2 BHK / 3 BHK Interior">2 BHK / 3 BHK Interior</option>
                    <option value="4+ BHK / Independent Villa">4+ BHK / Independent Villa</option>
                    <option value="Modular Kitchen & Wardrobes">Modular Kitchen &amp; Wardrobes</option>
                    <option value="Custom Furniture">Custom Furniture</option>
                    <option value="Wall Paneling, Ceilings & Flooring">
                      Wall Paneling, Ceilings &amp; Flooring
                    </option>
                    <option value="Imported Designer Lighting & Furniture">
                      Imported Designer Lighting &amp; Furniture
                    </option>
                    <option value="Commercial / Office / Salon">Commercial / Office / Salon</option>
                    <option value="Exterior Elevation">Exterior Elevation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Plot Size / Area</label>
                  <input
                    value={bookingForm.plotSize}
                    onChange={(e) => setBookingForm({ ...bookingForm, plotSize: e.target.value })}
                    placeholder="e.g., 30x50 ft"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={bookingForm.preferredDate}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, preferredDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Time Slot</label>
                  <select
                    value={bookingForm.preferredSlot}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, preferredSlot: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={bookingForm.message}
                  onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                  placeholder="Material samples requested, floor plan notes..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full" disabled={creatingBooking}>
                {creatingBooking ? "Saving Booking..." : "Log Consultation / Factory Visit"}
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Add Admin User Modal */}
      {addUserOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--plum-900)]/60 backdrop-blur-xs p-4"
          onClick={() => setAddUserOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[var(--plum-700)]" />
                <h2 className="font-editorial text-2xl font-bold">Add Admin User</h2>
              </div>
              <button
                type="button"
                onClick={() => setAddUserOpen(false)}
                className="rounded-lg p-1.5 hover:bg-[var(--plum-50)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAdminUser} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input
                  required
                  value={newUserForm.fullName}
                  onChange={(e) => setNewUserForm({ ...newUserForm, fullName: e.target.value })}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Admin ID *</label>
                  <input
                    required
                    value={newUserForm.username}
                    onChange={(e) => setNewUserForm({ ...newUserForm, username: e.target.value })}
                    placeholder="team.member"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Role *</label>
                  <select
                    value={newUserForm.role}
                    onChange={(e) =>
                      setNewUserForm({ ...newUserForm, role: e.target.value as AdminRole })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                  >
                    {(Object.keys(ROLE_LABELS) as AdminRole[]).map((r) => (
                      <option key={r} value={r}>
                        {ROLE_LABELS[r]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email *</label>
                <input
                  required
                  type="email"
                  value={newUserForm.email}
                  onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                  placeholder="member@spacedezain.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Password (min 8 chars) *</label>
                <input
                  required
                  type="password"
                  minLength={8}
                  value={newUserForm.password}
                  onChange={(e) => setNewUserForm({ ...newUserForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full" disabled={creatingUser}>
                {creatingUser ? "Creating..." : "Create Admin Account"}
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Modal */}
      {resetTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--plum-900)]/60 backdrop-blur-xs p-4"
          onClick={() => setResetTarget(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-bold">
                Reset Password ({resetTarget.username})
              </h2>
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="rounded-lg p-1 hover:bg-[var(--plum-50)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="password"
              minLength={8}
              value={resetPasswordVal}
              onChange={(e) => setResetPasswordVal(e.target.value)}
              placeholder="New password (min 8 characters)"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
            />
            {health.customAdminPassword && (
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                Tip: Because <code className="font-mono text-[var(--plum-700)]">ADMIN_PASSWORD</code> is set in your environment variables, update it in <code className="font-mono">.env.local</code> / Vercel too so the old password is disabled.
              </p>
            )}
            <Button
              variant="primary"
              className="w-full"
              onClick={async () => {
                if (resetPasswordVal.length < 8) {
                  toast.error("Password must be at least 8 characters");
                  return;
                }
                const ok = await handleUpdateAdminUser(resetTarget.id, {
                  password: resetPasswordVal,
                });
                if (ok) setResetTarget(null);
              }}
            >
              Update Password
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
