import { readJsonStore, writeJsonStore } from "@/lib/file-store";

export type LeadStatus = "New" | "Contacted" | "Quoted" | "Won" | "Lost";
export type VisitType =
  | "Free Consultation"
  | "Site Visit"
  | "Luxurious China Imported"
  | "Furniture"
  | "2D & 3D Design";

export interface LeadAttachmentMeta {
  originalName: string;
  storedName: string;
  mimeType: string;
  size: number;
}

export interface StoredLead {
  id: string;
  name: string;
  phone: string;
  city: string;
  propertyType: string;
  visitType?: string;
  plotSize?: string;
  floorPlanName?: string;
  floorPlanAttachment?: LeadAttachmentMeta;
  wishlistItems?: string[];
  preferredDate?: string;
  preferredSlot?: string;
  budget: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
  notes?: string;
  enquiryType?: "general" | "product";
  productSku?: string;
  productName?: string;
  productCategory?: string;
  productVariant?: string;
  productQuantityOrSize?: string;
}

const STORE_FILE = "leads.json";

const INITIAL_LEADS: StoredLead[] = [
  {
    id: "SD-1001",
    name: "Sample Site Visit",
    phone: "9897891918",
    city: "Rudrapur",
    propertyType: "Turnkey Home (Design + Construction)",
    visitType: "Site Visit",
    plotSize: "30x50 ft (1,500 sq.ft)",
    floorPlanName: "ground-floor-layout.pdf",
    preferredDate: "2026-12-20",
    preferredSlot: "11:00 AM",
    budget: "₹12L – ₹25 Lakhs",
    source: "Mega Menu: Free Consultation",
    status: "New",
    createdAt: "2026-12-16T07:00:00Z",
    notes: "Client wants turnkey residential consultation, modular kitchen & wardrobe scope.",
  },
  {
    id: "SD-1002",
    name: "Sample Consultation Booking",
    phone: "6397525154",
    city: "Commercial Complex",
    propertyType: "Commercial / Office / Salon",
    visitType: "Free Consultation",
    plotSize: "2,200 sq.ft",
    preferredDate: "2026-12-21",
    preferredSlot: "04:00 PM",
    budget: "₹25L – ₹50 Lakhs",
    source: "Hero: Get a free consultation",
    status: "Quoted",
    createdAt: "2026-12-16T07:15:00Z",
    notes: "Executive office desks, acoustic wall paneling, gypsum ceiling & exterior elevation.",
  },
];

const globalForLeads = globalThis as unknown as { __spaceDezainLeads?: StoredLead[] };

function getStore(): StoredLead[] {
  const diskData = readJsonStore<StoredLead[]>(
    STORE_FILE,
    () => globalForLeads.__spaceDezainLeads ?? [...INITIAL_LEADS]
  );
  globalForLeads.__spaceDezainLeads = diskData;
  return diskData;
}

function persist(store: StoredLead[]): void {
  globalForLeads.__spaceDezainLeads = store;
  writeJsonStore(STORE_FILE, store);
}

export function listLeads(): StoredLead[] {
  return getStore();
}

export function addLead(input: Omit<StoredLead, "id" | "status" | "createdAt">): StoredLead {
  const store = getStore();
  const maxNum = store.reduce((max, item) => {
    const parsed = Number(item.id.replace(/^SD-/, ""));
    return Number.isFinite(parsed) && parsed > max ? parsed : max;
  }, 1000);

  const lead: StoredLead = {
    ...input,
    id: `SD-${maxNum + 1}`,
    status: "New",
    createdAt: new Date().toISOString(),
  };
  store.unshift(lead);
  persist(store);
  return lead;
}

export function updateLeadDetails(
  id: string,
  updates: {
    status?: LeadStatus;
    notes?: string;
    visitType?: string;
    preferredDate?: string;
    preferredSlot?: string;
    plotSize?: string;
  }
): StoredLead | null {
  const store = getStore();
  const target = store.find((l) => l.id === id);
  if (!target) return null;
  if (updates.status !== undefined) target.status = updates.status;
  if (updates.notes !== undefined) target.notes = updates.notes;
  if (updates.visitType !== undefined) target.visitType = updates.visitType;
  if (updates.preferredDate !== undefined) target.preferredDate = updates.preferredDate;
  if (updates.preferredSlot !== undefined) target.preferredSlot = updates.preferredSlot;
  if (updates.plotSize !== undefined) target.plotSize = updates.plotSize;
  persist(store);
  return target;
}

export function deleteLead(id: string): boolean {
  const store = getStore();
  const idx = store.findIndex((l) => l.id === id);
  if (idx === -1) return false;
  store.splice(idx, 1);
  persist(store);
  return true;
}
