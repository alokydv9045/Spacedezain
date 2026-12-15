export type LeadStatus = "New" | "Contacted" | "Quoted" | "Won" | "Lost";

export interface StoredLead {
  id: string;
  name: string;
  phone: string;
  city: string;
  propertyType: string;
  budget: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
  notes?: string;
}

const INITIAL_LEADS: StoredLead[] = [
  {
    id: "GL-1001",
    name: "Anurag Verma",
    phone: "9839011223",
    city: "Gomti Nagar, Lucknow",
    propertyType: "4+ BHK / Villa",
    budget: "₹15L – ₹30 Lakhs",
    source: "Home Hero CTA",
    status: "Won",
    createdAt: "2026-12-08T10:30:00Z",
    notes: "Backlit marble master suite + full home",
  },
  {
    id: "GL-1002",
    name: "Ritu Kapoor",
    phone: "9839044556",
    city: "Hazratganj, Lucknow",
    propertyType: "Salon / Spa / Café",
    budget: "₹7L – ₹15 Lakhs",
    source: "Cost Calculator",
    status: "Quoted",
    createdAt: "2026-12-10T14:15:00Z",
    notes: "6 styling stations + brass LED mirrors",
  },
];

// Global store for dev/preview runtime; replace with Drizzle/Prisma Postgres in production
const globalForLeads = globalThis as unknown as { __grayLadderLeads?: StoredLead[] };

function getStore(): StoredLead[] {
  if (!globalForLeads.__grayLadderLeads) {
    globalForLeads.__grayLadderLeads = [...INITIAL_LEADS];
  }
  return globalForLeads.__grayLadderLeads;
}

export function listLeads(): StoredLead[] {
  return getStore();
}

export function addLead(input: Omit<StoredLead, "id" | "status" | "createdAt">): StoredLead {
  const store = getStore();
  const lead: StoredLead = {
    ...input,
    id: `GL-${1001 + store.length}`,
    status: "New",
    createdAt: new Date().toISOString(),
  };
  store.unshift(lead);
  return lead;
}

export function updateLeadStatus(id: string, status: LeadStatus): StoredLead | null {
  const store = getStore();
  const target = store.find((l) => l.id === id);
  if (!target) return null;
  target.status = status;
  return target;
}

export function updateLeadDetails(
  id: string,
  updates: { status?: LeadStatus; notes?: string }
): StoredLead | null {
  const store = getStore();
  const target = store.find((l) => l.id === id);
  if (!target) return null;
  if (updates.status !== undefined) target.status = updates.status;
  if (updates.notes !== undefined) target.notes = updates.notes;
  return target;
}

export function deleteLead(id: string): boolean {
  const store = getStore();
  const idx = store.findIndex((l) => l.id === id);
  if (idx === -1) return false;
  store.splice(idx, 1);
  return true;
}
