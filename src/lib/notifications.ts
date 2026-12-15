export interface LeadNotificationPayload {
  id: string;
  name: string;
  phone: string;
  city: string;
  propertyType: string;
  budget: string;
  source: string;
  notes?: string;
  preferredDate?: string;
  preferredSlot?: string;
}

export interface NotificationChannelResult {
  channel: "whatsapp_callmebot" | "email_resend" | "email_web3forms";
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
    `*New Gray Ladder Lead (${lead.id})*`,
    `Name: ${lead.name}`,
    `Phone: +91 ${lead.phone}`,
    `Locality: ${lead.city}`,
    `Scope: ${lead.propertyType}`,
    `Budget: ${lead.budget}`,
    `Source: ${lead.source}`,
  ];

  if (lead.preferredDate || lead.preferredSlot) {
    lines.push(
      `Consultation: ${lead.preferredDate ?? "Flexible"} ${lead.preferredSlot ?? ""}`.trim()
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
  const safeScope = escapeHtml(lead.propertyType);
  const safeBudget = escapeHtml(lead.budget);
  const safeSource = escapeHtml(lead.source);
  const safeNotes = lead.notes ? escapeHtml(lead.notes) : "—";
  const safeSlot =
    lead.preferredDate || lead.preferredSlot
      ? escapeHtml(`${lead.preferredDate ?? "Flexible"} ${lead.preferredSlot ?? ""}`.trim())
      : "—";

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#FAF8F5;border:1px solid #DDD6CB;border-radius:12px;overflow:hidden;">
      <div style="background:#1E2024;color:#FAF8F5;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#B38B54;">Gray Ladder Interior · Lead Alert</p>
        <h2 style="margin:6px 0 0;font-size:20px;">New Enquiry (${escapeHtml(lead.id)})</h2>
      </div>
      <div style="padding:24px;color:#1E2024;font-size:14px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:6px 0;color:#6B7078;width:130px;">Client Name</td><td style="padding:6px 0;font-weight:600;">${safeName}</td></tr>
          <tr><td style="padding:6px 0;color:#6B7078;">Mobile</td><td style="padding:6px 0;font-weight:600;">+91 ${safePhone}</td></tr>
          <tr><td style="padding:6px 0;color:#6B7078;">Locality</td><td style="padding:6px 0;">${safeCity}</td></tr>
          <tr><td style="padding:6px 0;color:#6B7078;">Project Scope</td><td style="padding:6px 0;">${safeScope}</td></tr>
          <tr><td style="padding:6px 0;color:#6B7078;">Budget</td><td style="padding:6px 0;font-weight:600;color:#B38B54;">${safeBudget}</td></tr>
          <tr><td style="padding:6px 0;color:#6B7078;">Consultation</td><td style="padding:6px 0;">${safeSlot}</td></tr>
          <tr><td style="padding:6px 0;color:#6B7078;">Source</td><td style="padding:6px 0;">${safeSource}</td></tr>
          <tr><td style="padding:6px 0;color:#6B7078;">Notes</td><td style="padding:6px 0;">${safeNotes}</td></tr>
        </table>
        <div style="margin-top:20px;">
          <a href="tel:+91${safePhone}" style="display:inline-block;background:#1E2024;color:#FFFFFF;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:600;margin-right:8px;">Call Client</a>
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

async function sendResendEmail(
  lead: LeadNotificationPayload
): Promise<NotificationChannelResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.LEAD_NOTIFY_EMAIL?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "Gray Ladder Leads <onboarding@resend.dev>";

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
        subject: `New Lead (${lead.id}): ${lead.name} — ${lead.propertyType}`,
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
        subject: `New Gray Ladder Lead (${lead.id}): ${lead.name}`,
        from_name: "Gray Ladder Interior Website",
        name: lead.name,
        phone: `+91 ${lead.phone}`,
        locality: lead.city,
        scope: lead.propertyType,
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
    sendResendEmail(lead),
    sendWeb3FormsEmail(lead),
  ]);

  return settled.map((item, index) => {
    if (item.status === "fulfilled") return item.value;
    const channels: NotificationChannelResult["channel"][] = [
      "whatsapp_callmebot",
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
