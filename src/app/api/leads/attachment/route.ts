import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listLeads } from "@/lib/lead-store";
import { readAttachmentFile } from "@/lib/file-store";

export async function GET(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { success: false, message: "Lead ID required", data: null, meta: null },
      { status: 400 }
    );
  }

  const lead = listLeads().find((l) => l.id === id);
  if (!lead?.floorPlanAttachment) {
    return NextResponse.json(
      { success: false, message: "No uploaded attachment found for this lead", data: null, meta: null },
      { status: 404 }
    );
  }

  const bytes = readAttachmentFile(lead.floorPlanAttachment.storedName);
  if (!bytes) {
    return NextResponse.json(
      { success: false, message: "Attachment file is unavailable", data: null, meta: null },
      { status: 404 }
    );
  }

  return new NextResponse(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": lead.floorPlanAttachment.mimeType,
      "Content-Disposition": `inline; filename="${lead.floorPlanAttachment.originalName}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
