import { NextResponse } from "next/server";
import { calculatorLeadSchema } from "@/lib/schemas";
import { addLead } from "@/lib/lead-store";
import { dispatchLeadNotifications } from "@/lib/notifications";
import { formatINR } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = calculatorLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid calculator payload",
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
      city: v.locality,
      propertyType: `${v.bhk} ${v.propertyType}`,
      budget: `${formatINR(v.estimatedMin)} – ${formatINR(v.estimatedMax)}`,
      source: `Cost Calculator (${v.tier})`,
      notes: `${v.carpetArea} sq.ft · Scope: ${v.scope.join(", ")}`,
    });

    const notifications = await dispatchLeadNotifications(lead);

    return NextResponse.json(
      {
        success: true,
        message: "Cost estimate saved and routed to design team",
        data: lead,
        meta: { notifications },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to save cost estimate",
        data: null,
        meta: null,
      },
      { status: 500 }
    );
  }
}
