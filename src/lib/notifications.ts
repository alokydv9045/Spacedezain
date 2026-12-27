import nodemailer from "nodemailer";

export interface LeadNotificationPayload {
  id: string;
  name: string;
  phone: string;
  city: string;
  propertyType: string;
  visitType?: string;
  plotSize?: string;
  floorPlanName?: string;
  budget: string;
  source: string;
  notes?: string;
  preferredDate?: string;
  preferredSlot?: string;
  enquiryType?: "general" | "product";
  productSku?: string;
  productName?: string;
  productCategory?: string;
  productVariant?: string;
  productQuantityOrSize?: string;
}

export interface NotificationChannelResult {
  channel: "whatsapp_callmebot" | "email_gmail_smtp" | "email_resend" | "email_web3forms";
  status: "sent" | "skipped" | "failed";
  detail?: string;
}

const TIMEOUT_MS = 5000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPlainLeadMessage(lead: LeadNotificationPayload): string {
  const lines = [
    `*New Space Dezain Lead (${lead.id})*`,
    `Name: ${lead.name}`,
    `Phone: +91 ${lead.phone}`,
    `Location: ${lead.city}`,
    `Visit Type: ${lead.visitType || "Free Consultation"}`,
    `Scope: ${lead.propertyType}`,
    lead.productName
      ? `Product Enquiry: [${lead.productSku ?? "SKU"}] ${lead.productName}${lead.productVariant ? ` (${lead.productVariant})` : ""}${lead.productQuantityOrSize ? ` · ${lead.productQuantityOrSize}` : ""}`
      : null,
    lead.plotSize ? `Plot Size / Area: ${lead.plotSize}` : null,
    lead.floorPlanName ? `Floor Plan File: ${lead.floorPlanName}` : null,
    `Budget: ${lead.budget}`,
    `Source: ${lead.source}`,
  ].filter(Boolean) as string[];

  if (lead.preferredDate || lead.preferredSlot) {
    lines.push(
      `Preferred Slot: ${lead.preferredDate ?? "Flexible"} ${lead.preferredSlot ?? ""}`.trim()
    );
  }
  if (lead.notes) {
    lines.push(`Notes: ${lead.notes}`);
  }
  lines.push(`Quick Call: tel:+91${lead.phone}`);
  return lines.join("\n");
}

function formatLeadEmailHtml(lead: LeadNotificationPayload): string {
  const safeName = escapeHtml(lead.name);
  const safePhone = escapeHtml(lead.phone);
  const safeCity = escapeHtml(lead.city);
  const safeVisit = escapeHtml(lead.visitType || "Free Consultation");
  const safeScope = escapeHtml(lead.propertyType);
  const safePlot = lead.plotSize ? escapeHtml(lead.plotSize) : "—";
  const safePlan = lead.floorPlanName ? escapeHtml(lead.floorPlanName) : "—";
  const safeBudget = escapeHtml(lead.budget);
  const safeSource = escapeHtml(lead.source);
  const safeNotes = lead.notes ? escapeHtml(lead.notes) : "—";
  const safeSlot =
    lead.preferredDate || lead.preferredSlot
      ? escapeHtml(`${lead.preferredDate ?? "Flexible"} ${lead.preferredSlot ?? ""}`.trim())
      : "—";

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#FCFAFB;border:1px solid #EADFE5;border-radius:12px;overflow:hidden;">
      <div style="background:#33071F;color:#FCFAFB;padding:20px 24px;border-bottom:4px solid #E2A03D;">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#EEC27C;">Space Dezain · Lead Alert</p>
        <h2 style="margin:6px 0 0;font-size:20px;">New Enquiry (${escapeHtml(lead.id)})</h2>
      </div>
      <div style="padding:24px;color:#23272B;font-size:14px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:6px 0;color:#6B5F66;width:140px;">Client Name</td><td style="padding:6px 0;font-weight:600;">${safeName}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Mobile</td><td style="padding:6px 0;font-weight:600;">+91 ${safePhone}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Location</td><td style="padding:6px 0;">${safeCity}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Visit Type</td><td style="padding:6px 0;font-weight:600;color:#5E0E3F;">${safeVisit}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Project Scope</td><td style="padding:6px 0;">${safeScope}</td></tr>
          ${lead.productName ? `<tr><td style="padding:6px 0;color:#6B5F66;">Enquired Product</td><td style="padding:6px 0;font-weight:700;color:#5E0E3F;">[${escapeHtml(lead.productSku ?? "SKU")}] ${escapeHtml(lead.productName)}${lead.productVariant ? ` (${escapeHtml(lead.productVariant)})` : ""}${lead.productQuantityOrSize ? ` · ${escapeHtml(lead.productQuantityOrSize)}` : ""}</td></tr>` : ""}
          <tr><td style="padding:6px 0;color:#6B5F66;">Plot Size / Area</td><td style="padding:6px 0;">${safePlot}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Floor Plan File</td><td style="padding:6px 0;">${safePlan}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Budget</td><td style="padding:6px 0;font-weight:600;color:#8F5E12;">${safeBudget}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Preferred Slot</td><td style="padding:6px 0;">${safeSlot}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Source</td><td style="padding:6px 0;">${safeSource}</td></tr>
          <tr><td style="padding:6px 0;color:#6B5F66;">Notes</td><td style="padding:6px 0;">${safeNotes}</td></tr>
        </table>
        <div style="margin-top:20px;">
          <a href="tel:+91${safePhone}" style="display:inline-block;background:#5E0E3F;color:#FFFFFF;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:600;margin-right:8px;">Call Client</a>
          <a href="https://wa.me/91${safePhone}" style="display:inline-block;background:#25D366;color:#FFFFFF;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:600;">Reply on WhatsApp</a>
        </div>
      </div>
    </div>
  `;
}

async function fetchWithTimeout(url: string, init?: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function sendCallMeBotWhatsApp(
  lead: LeadNotificationPayload
): Promise<NotificationChannelResult> {
  const phone = process.env.CALLMEBOT_PHONE?.trim();
  const apiKey = process.env.CALLMEBOT_API_KEY?.trim();

  if (!phone || !apiKey) {
    return { channel: "whatsapp_callmebot", status: "skipped", detail: "Missing env config" };
  }

  try {
    const text = encodeURIComponent(formatPlainLeadMessage(lead));
    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${text}&apikey=${encodeURIComponent(apiKey)}`;
    const res = await fetchWithTimeout(url, { method: "GET", cache: "no-store" });
    if (!res.ok) {
      return { channel: "whatsapp_callmebot", status: "failed", detail: `HTTP ${res.status}` };
    }
    return { channel: "whatsapp_callmebot", status: "sent" };
  } catch {
    return { channel: "whatsapp_callmebot", status: "failed", detail: "Request failed or timed out" };
  }
}

async function sendGmailSmtpEmail(
  lead: LeadNotificationPayload
): Promise<NotificationChannelResult> {
  const gmailUser =
    process.env.GMAIL_USER?.trim() || process.env.LEAD_NOTIFY_EMAIL?.trim() || "spacedezain123@gmail.com";
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim();
  const toEmail = process.env.LEAD_NOTIFY_EMAIL?.trim() || gmailUser;

  if (!gmailUser || !appPassword || !toEmail) {
    return { channel: "email_gmail_smtp", status: "skipped", detail: "Missing env config" };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: appPassword,
      },
      connectionTimeout: TIMEOUT_MS,
      greetingTimeout: TIMEOUT_MS,
      socketTimeout: TIMEOUT_MS,
    });

    await transporter.sendMail({
      from: `"Space Dezain Website" <${gmailUser}>`,
      to: toEmail,
      subject: `New Space Dezain Lead (${lead.id}): ${lead.name} — ${lead.propertyType}`,
      text: formatPlainLeadMessage(lead),
      html: formatLeadEmailHtml(lead),
    });

    return { channel: "email_gmail_smtp", status: "sent" };
  } catch {
    return {
      channel: "email_gmail_smtp",
      status: "failed",
      detail: "SMTP authentication or delivery failed",
    };
  }
}

async function sendResendEmail(
  lead: LeadNotificationPayload
): Promise<NotificationChannelResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.LEAD_NOTIFY_EMAIL?.trim() || "spacedezain123@gmail.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "Space Dezain Leads <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return { channel: "email_resend", status: "skipped", detail: "Missing env config" };
  }

  try {
    const res = await fetchWithTimeout("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Space Dezain Lead (${lead.id}): ${lead.name} — ${lead.propertyType}`,
        text: formatPlainLeadMessage(lead),
        html: formatLeadEmailHtml(lead),
      }),
    });

    if (!res.ok) {
      return { channel: "email_resend", status: "failed", detail: `HTTP ${res.status}` };
    }
    return { channel: "email_resend", status: "sent" };
  } catch {
    return { channel: "email_resend", status: "failed", detail: "Request failed or timed out" };
  }
}

async function sendWeb3FormsEmail(
  lead: LeadNotificationPayload
): Promise<NotificationChannelResult> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return { channel: "email_web3forms", status: "skipped", detail: "Missing env config" };
  }

  try {
    const res = await fetchWithTimeout("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Space Dezain Lead (${lead.id}): ${lead.name}`,
        from_name: "Space Dezain Website",
        name: lead.name,
        phone: `+91 ${lead.phone}`,
        location: lead.city,
        visitType: lead.visitType || "Free Consultation",
        scope: lead.propertyType,
        plotSize: lead.plotSize || "",
        floorPlanName: lead.floorPlanName || "",
        budget: lead.budget,
        source: lead.source,
        message: formatPlainLeadMessage(lead),
      }),
    });

    if (!res.ok) {
      return { channel: "email_web3forms", status: "failed", detail: `HTTP ${res.status}` };
    }
    return { channel: "email_web3forms", status: "sent" };
  } catch {
    return { channel: "email_web3forms", status: "failed", detail: "Request failed or timed out" };
  }
}

/**
 * Dispatches silent WhatsApp (CallMeBot) and Email (Resend / Web3Forms) lead alerts in parallel.
 * Never throws so external notification outages never block lead capture.
 */
export async function dispatchLeadNotifications(
  lead: LeadNotificationPayload
): Promise<NotificationChannelResult[]> {
  const settled = await Promise.allSettled([
    sendCallMeBotWhatsApp(lead),
    sendGmailSmtpEmail(lead),
    sendResendEmail(lead),
    sendWeb3FormsEmail(lead),
  ]);

  return settled.map((item, index) => {
    if (item.status === "fulfilled") return item.value;
    const channels: NotificationChannelResult["channel"][] = [
      "whatsapp_callmebot",
      "email_gmail_smtp",
      "email_resend",
      "email_web3forms",
    ];
    return {
      channel: channels[index] ?? "whatsapp_callmebot",
      status: "failed",
      detail: "Unexpected dispatch error",
    };
  });
}
