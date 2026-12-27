import { queryDb } from "@/lib/db";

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

interface LeadRow {
  id: string;
  name: string;
  phone: string;
  city: string;
  property_type: string;
  visit_type: string | null;
  plot_size: string | null;
  floor_plan_name: string | null;
  attachment_original_name: string | null;
  attachment_stored_name: string | null;
  attachment_mime_type: string | null;
  attachment_size: number | null;
  wishlist_items: string[] | null;
  preferred_date: string | null;
  preferred_slot: string | null;
  budget: string;
  source: string;
  status: LeadStatus;
  created_at: Date | string;
  notes: string | null;
  enquiry_type: "general" | "product" | null;
  product_sku: string | null;
  product_name: string | null;
  product_category: string | null;
  product_variant: string | null;
  product_quantity_or_size: string | null;
}

function rowToLead(r: LeadRow): StoredLead {
  const attachment =
    r.attachment_stored_name && r.attachment_original_name && r.attachment_mime_type
      ? {
          storedName: r.attachment_stored_name,
          originalName: r.attachment_original_name,
          mimeType: r.attachment_mime_type,
          size: Number(r.attachment_size ?? 0),
        }
      : undefined;

  return {
    id: r.id,
    name: r.name,
    phone: r.phone,
    city: r.city,
    propertyType: r.property_type,
    visitType: r.visit_type ?? undefined,
    plotSize: r.plot_size ?? undefined,
    floorPlanName: r.floor_plan_name ?? undefined,
    floorPlanAttachment: attachment,
    wishlistItems: Array.isArray(r.wishlist_items) ? r.wishlist_items : undefined,
    preferredDate: r.preferred_date ?? undefined,
    preferredSlot: r.preferred_slot ?? undefined,
    budget: r.budget,
    source: r.source,
    status: r.status,
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    notes: r.notes ?? undefined,
    enquiryType: r.enquiry_type ?? "general",
    productSku: r.product_sku ?? undefined,
    productName: r.product_name ?? undefined,
    productCategory: r.product_category ?? undefined,
    productVariant: r.product_variant ?? undefined,
    productQuantityOrSize: r.product_quantity_or_size ?? undefined,
  };
}

export async function listLeads(): Promise<StoredLead[]> {
  const { rows } = await queryDb<LeadRow>(
    "SELECT * FROM leads ORDER BY created_at DESC"
  );
  return rows.map(rowToLead);
}

export async function getLeadById(id: string): Promise<StoredLead | null> {
  const { rows } = await queryDb<LeadRow>(
    "SELECT * FROM leads WHERE id = $1 LIMIT 1",
    [id]
  );
  return rows[0] ? rowToLead(rows[0]) : null;
}

export async function addLead(
  input: Omit<StoredLead, "id" | "status" | "createdAt">
): Promise<StoredLead> {
  const { rows: maxRows } = await queryDb<{ max_num: number | null }>(
    `SELECT MAX(NULLIF(regexp_replace(id, '^SD-', ''), '')::int) AS max_num
     FROM leads WHERE id ~ '^SD-[0-9]+$'`
  );
  const nextNum = Math.max(1000, Number(maxRows[0]?.max_num ?? 1000)) + 1;
  const id = `SD-${nextNum}`;

  const { rows } = await queryDb<LeadRow>(
    `INSERT INTO leads (
      id, name, phone, city, property_type, visit_type, plot_size,
      floor_plan_name, attachment_original_name, attachment_stored_name,
      attachment_mime_type, attachment_size, wishlist_items,
      preferred_date, preferred_slot, budget, source, status, notes,
      enquiry_type, product_sku, product_name, product_category,
      product_variant, product_quantity_or_size
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,'New',$18,$19,$20,$21,$22,$23,$24
    ) RETURNING *`,
    [
      id,
      input.name,
      input.phone,
      input.city,
      input.propertyType,
      input.visitType ?? null,
      input.plotSize ?? null,
      input.floorPlanName ?? null,
      input.floorPlanAttachment?.originalName ?? null,
      input.floorPlanAttachment?.storedName ?? null,
      input.floorPlanAttachment?.mimeType ?? null,
      input.floorPlanAttachment?.size ?? null,
      input.wishlistItems ? JSON.stringify(input.wishlistItems) : null,
      input.preferredDate ?? null,
      input.preferredSlot ?? null,
      input.budget,
      input.source,
      input.notes ?? null,
      input.enquiryType ?? "general",
      input.productSku ?? null,
      input.productName ?? null,
      input.productCategory ?? null,
      input.productVariant ?? null,
      input.productQuantityOrSize ?? null,
    ]
  );

  return rowToLead(rows[0]!);
}

export async function saveLeadAttachment(params: {
  storedName: string;
  leadId: string;
  originalName: string;
  mimeType: string;
  size: number;
  content: Buffer;
}): Promise<void> {
  await queryDb(
    `INSERT INTO lead_attachments (stored_name, lead_id, original_name, mime_type, size, content)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      params.storedName,
      params.leadId,
      params.originalName,
      params.mimeType,
      params.size,
      params.content,
    ]
  );
}

export async function readLeadAttachment(storedName: string): Promise<Buffer | null> {
  const { rows } = await queryDb<{ content: Buffer }>(
    "SELECT content FROM lead_attachments WHERE stored_name = $1 LIMIT 1",
    [storedName]
  );
  return rows[0]?.content ?? null;
}

export async function updateLeadDetails(
  id: string,
  updates: {
    status?: LeadStatus;
    notes?: string;
    visitType?: string;
    preferredDate?: string;
    preferredSlot?: string;
    plotSize?: string;
  }
): Promise<StoredLead | null> {
  const sets: string[] = [];
  const params: unknown[] = [];

  if (updates.status !== undefined) {
    params.push(updates.status);
    sets.push(`status = $${params.length}`);
  }
  if (updates.notes !== undefined) {
    params.push(updates.notes);
    sets.push(`notes = $${params.length}`);
  }
  if (updates.visitType !== undefined) {
    params.push(updates.visitType);
    sets.push(`visit_type = $${params.length}`);
  }
  if (updates.preferredDate !== undefined) {
    params.push(updates.preferredDate);
    sets.push(`preferred_date = $${params.length}`);
  }
  if (updates.preferredSlot !== undefined) {
    params.push(updates.preferredSlot);
    sets.push(`preferred_slot = $${params.length}`);
  }
  if (updates.plotSize !== undefined) {
    params.push(updates.plotSize);
    sets.push(`plot_size = $${params.length}`);
  }

  if (sets.length === 0) {
    return getLeadById(id);
  }

  params.push(id);
  const { rows } = await queryDb<LeadRow>(
    `UPDATE leads SET ${sets.join(", ")} WHERE id = $${params.length} RETURNING *`,
    params
  );
  return rows[0] ? rowToLead(rows[0]) : null;
}

export async function deleteLead(id: string): Promise<boolean> {
  const { rowCount } = await queryDb("DELETE FROM leads WHERE id = $1", [id]);
  return Boolean(rowCount && rowCount > 0);
}
