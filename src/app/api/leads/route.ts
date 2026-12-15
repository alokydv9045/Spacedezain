import { NextResponse } from "next/server";
import { z } from "zod";
import { quoteFormSchema } from "@/lib/schemas";
import {
  addLead,
  deleteLead,
  listLeads,
  updateLeadDetails,
} from "@/lib/lead-store";
import { dispatchLeadNotifications } from "@/lib/notifications";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  const leads = listLeads();
  return NextResponse.json({
    success: true,
    message: "Leads fetched successfully",
    data: leads,
    meta: { total: leads.length },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = quoteFormSchema.safeParse(body);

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
    const lead = addLead({
      name: v.name,
      phone: v.phone,
      city: v.city,
      propertyType: v.propertyType,
      budget: v.budget,
      source: v.utmSource || "Website Form",
      notes: v.message || undefined,
    });

    const notifications = await dispatchLeadNotifications({
      ...lead,
      preferredDate: v.preferredDate,
      preferredSlot: v.preferredSlot,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Consultation request created successfully",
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
        { success: false, message: "Invalid lead update", data: null, meta: null },
        { status: 400 }
      );
    }
    const updated = updateLeadDetails(parsed.data.id, {
      status: parsed.data.status,
      notes: parsed.data.notes,
    });
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Lead not found", data: null, meta: null },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Lead updated",
      data: updated,
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update lead", data: null, meta: null },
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
        { success: false, message: "Lead ID required", data: null, meta: null },
        { status: 400 }
      );
    }
    const removed = deleteLead(id);
    if (!removed) {
      return NextResponse.json(
        { success: false, message: "Lead not found", data: null, meta: null },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Lead deleted",
      data: { id },
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete lead", data: null, meta: null },
      { status: 500 }
    );
  }
}
