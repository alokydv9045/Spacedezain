import crypto from "node:crypto";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";
import { quoteFormSchema } from "@/lib/schemas";
import {
  addLead,
  deleteLead,
  listLeads,
  saveLeadAttachment,
  updateLeadDetails,
  type LeadAttachmentMeta,
} from "@/lib/lead-store";
import { dispatchLeadNotifications } from "@/lib/notifications";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { checkRateLimit, getClientIp, recordRateLimitHit } from "@/lib/rate-limit";

const LEAD_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_LEADS_PER_WINDOW = 15;

const ALLOWED_UPLOAD_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

function matchesAllowedMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  switch (mimeType) {
    case "application/pdf":
      return buffer.subarray(0, 4).toString("ascii") === "%PDF";
    case "image/png":
      return (
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47
      );
    case "image/jpeg":
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case "image/webp":
      return (
        buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
        buffer.subarray(8, 12).toString("ascii") === "WEBP"
      );
    default:
      return false;
  }
}

export async function GET(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  const url = new URL(req.url);
  const statusFilter = url.searchParams.get("status")?.trim();
  const searchFilter = url.searchParams.get("search")?.trim().toLowerCase();
  const rawPage = url.searchParams.get("page");
  const rawLimit = url.searchParams.get("limit");

  let leads = await listLeads();
  if (statusFilter && statusFilter !== "All") {
    leads = leads.filter((l) => l.status === statusFilter);
  }
  if (searchFilter) {
    leads = leads.filter(
      (l) =>
        l.name.toLowerCase().includes(searchFilter) ||
        l.phone.toLowerCase().includes(searchFilter) ||
        l.city.toLowerCase().includes(searchFilter) ||
        (l.productName?.toLowerCase().includes(searchFilter) ?? false)
    );
  }

  const total = leads.length;
  const page = rawPage ? Math.max(1, Number.parseInt(rawPage, 10) || 1) : null;
  const limit = rawLimit
    ? Math.min(200, Math.max(1, Number.parseInt(rawLimit, 10) || 50))
    : null;

  const data =
    page !== null && limit !== null
      ? leads.slice((page - 1) * limit, page * limit)
      : leads;

  return NextResponse.json(
    {
      success: true,
      message: "Leads fetched successfully",
      data,
      meta:
        page !== null && limit !== null
          ? { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) }
          : { total },
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limitKey = `lead-submit:${ip}`;
    const limit = checkRateLimit(limitKey, MAX_LEADS_PER_WINDOW);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait a few minutes before submitting again.",
          data: null,
          meta: null,
        },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
      );
    }
    recordRateLimitHit(limitKey, LEAD_LIMIT_WINDOW_MS);

    const contentType = req.headers.get("content-type") ?? "";
    let rawPayload: Record<string, unknown> = {};
    let attachmentMeta: LeadAttachmentMeta | undefined;
    let pendingAttachment: {
      storedName: string;
      originalName: string;
      mimeType: string;
      size: number;
      content: Buffer;
    } | undefined;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const rawWishlist = form.get("wishlistItems");
      let wishlistItems: string[] | undefined;
      if (typeof rawWishlist === "string" && rawWishlist.trim()) {
        try {
          const parsedList = JSON.parse(rawWishlist);
          if (Array.isArray(parsedList)) wishlistItems = parsedList.map(String);
        } catch {
          // Ignore malformed JSON list
        }
      }

      rawPayload = {
        name: form.get("name"),
        phone: form.get("phone"),
        city: form.get("city"),
        propertyType: form.get("propertyType"),
        visitType: form.get("visitType"),
        plotSize: form.get("plotSize") || undefined,
        floorPlanName: form.get("floorPlanName") || undefined,
        budget: form.get("budget"),
        message: form.get("message") || undefined,
        preferredDate: form.get("preferredDate") || undefined,
        preferredSlot: form.get("preferredSlot") || undefined,
        utmSource: form.get("utmSource") || undefined,
        enquiryType: form.get("enquiryType") || undefined,
        productSku: form.get("productSku") || undefined,
        productName: form.get("productName") || undefined,
        productCategory: form.get("productCategory") || undefined,
        productVariant: form.get("productVariant") || undefined,
        productQuantityOrSize: form.get("productQuantityOrSize") || undefined,
        wishlistItems,
      };

      const uploaded = form.get("file");
      if (uploaded instanceof File && uploaded.size > 0) {
        if (!ALLOWED_UPLOAD_TYPES.has(uploaded.type)) {
          return NextResponse.json(
            {
              success: false,
              message: "Invalid file type. Upload PDF, PNG, JPG, or WEBP only.",
              data: null,
              meta: null,
            },
            { status: 400 }
          );
        }
        if (uploaded.size > MAX_UPLOAD_BYTES) {
          return NextResponse.json(
            {
              success: false,
              message: "Floor plan file must be under 5 MB.",
              data: null,
              meta: null,
            },
            { status: 400 }
          );
        }
        const buffer = Buffer.from(await uploaded.arrayBuffer());
        if (!matchesAllowedMagicBytes(buffer, uploaded.type)) {
          return NextResponse.json(
            {
              success: false,
              message: "Uploaded file content does not match a valid PDF, PNG, JPG, or WEBP file.",
              data: null,
              meta: null,
            },
            { status: 400 }
          );
        }
        const safeOrig =
          path.basename(uploaded.name || "floor-plan").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80) ||
          "floor-plan";
        const storedName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}-${safeOrig}`;
        pendingAttachment = {
          storedName,
          originalName: safeOrig,
          mimeType: uploaded.type,
          size: uploaded.size,
          content: buffer,
        };
        attachmentMeta = {
          originalName: safeOrig,
          storedName,
          mimeType: uploaded.type,
          size: uploaded.size,
        };
        rawPayload.floorPlanName = safeOrig;
      }
    } else {
      rawPayload = (await req.json()) as Record<string, unknown>;
    }

    const parsed = quoteFormSchema.safeParse(rawPayload);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid request payload",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const v = parsed.data;
    const wishlistNote =
      v.wishlistItems && v.wishlistItems.length > 0
        ? `[Shortlisted Products: ${v.wishlistItems.join(", ")}]`
        : "";
    const combinedNotes = [v.message?.trim(), wishlistNote].filter(Boolean).join("\n");

    const lead = await addLead({
      name: v.name,
      phone: v.phone,
      city: v.city,
      propertyType: v.propertyType,
      visitType: v.visitType,
      plotSize: v.plotSize || undefined,
      floorPlanName: v.floorPlanName || undefined,
      floorPlanAttachment: attachmentMeta,
      wishlistItems: v.wishlistItems,
      preferredDate: v.preferredDate || undefined,
      preferredSlot: v.preferredSlot || undefined,
      budget: v.budget,
      source: v.utmSource || "Website Form",
      notes: combinedNotes || undefined,
      enquiryType: v.enquiryType ?? (v.productName || v.productSku ? "product" : "general"),
      productSku: v.productSku || undefined,
      productName: v.productName || undefined,
      productCategory: v.productCategory || undefined,
      productVariant: v.productVariant || undefined,
      productQuantityOrSize: v.productQuantityOrSize || undefined,
    });

    if (pendingAttachment) {
      await saveLeadAttachment({
        storedName: pendingAttachment.storedName,
        leadId: lead.id,
        originalName: pendingAttachment.originalName,
        mimeType: pendingAttachment.mimeType,
        size: pendingAttachment.size,
        content: pendingAttachment.content,
      });
    }

    const notifications = await dispatchLeadNotifications({
      ...lead,
      preferredDate: v.preferredDate,
      preferredSlot: v.preferredSlot,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking request created successfully",
        data: lead,
        meta: { notifications },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your request right now",
        data: null,
        meta: null,
      },
      { status: 500 }
    );
  }
}

const patchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["New", "Contacted", "Quoted", "Won", "Lost"]).optional(),
  notes: z.string().max(1000).optional(),
  visitType: z
    .enum([
      "Free Consultation",
      "Site Visit",
      "Luxurious China Imported",
      "Furniture",
      "2D & 3D Design",
    ])
    .optional(),
  preferredDate: z.string().max(30).optional(),
  preferredSlot: z.string().max(30).optional(),
  plotSize: z.string().max(60).optional(),
});

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid booking update", data: null, meta: null },
        { status: 400 }
      );
    }
    const updated = await updateLeadDetails(parsed.data.id, {
      status: parsed.data.status,
      notes: parsed.data.notes,
      visitType: parsed.data.visitType,
      preferredDate: parsed.data.preferredDate,
      preferredSlot: parsed.data.preferredSlot,
      plotSize: parsed.data.plotSize,
    });
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Booking not found", data: null, meta: null },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Booking updated",
      data: updated,
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update booking", data: null, meta: null },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Booking ID required", data: null, meta: null },
        { status: 400 }
      );
    }
    const removed = await deleteLead(id);
    if (!removed) {
      return NextResponse.json(
        { success: false, message: "Booking not found", data: null, meta: null },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Booking deleted",
      data: { id },
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete booking", data: null, meta: null },
      { status: 500 }
    );
  }
}
