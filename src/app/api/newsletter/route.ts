import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/schemas";
import {
  addNewsletterSubscriber,
  deleteNewsletterSubscriber,
  listNewsletterSubscribers,
} from "@/lib/newsletter-store";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { checkRateLimit, getClientIp, recordRateLimitHit } from "@/lib/rate-limit";

const NEWSLETTER_WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBSCRIBES_PER_WINDOW = 15;

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  const subscribers = await listNewsletterSubscribers();
  return NextResponse.json({
    success: true,
    message: "Subscribers fetched",
    data: subscribers,
    meta: { total: subscribers.length },
  });
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limitKey = `newsletter:${ip}`;
    const limit = checkRateLimit(limitKey, MAX_SUBSCRIBES_PER_WINDOW);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again shortly.",
          data: null,
          meta: null,
        },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
      );
    }
    recordRateLimitHit(limitKey, NEWSLETTER_WINDOW_MS);

    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid email address",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const { subscriber, alreadySubscribed } = await addNewsletterSubscriber(parsed.data.email);

    return NextResponse.json(
      {
        success: true,
        message: alreadySubscribed
          ? "You're already subscribed to Space Dezain updates!"
          : "Subscribed to Space Dezain factory & design updates!",
        data: subscriber,
        meta: { alreadySubscribed },
      },
      { status: alreadySubscribed ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to subscribe right now",
        data: null,
        meta: null,
      },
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
    const email = searchParams.get("email")?.trim();
    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required", data: null, meta: null },
        { status: 400 }
      );
    }
    const removed = await deleteNewsletterSubscriber(email);
    if (!removed) {
      return NextResponse.json(
        { success: false, message: "Subscriber not found", data: null, meta: null },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Subscriber removed",
      data: { email },
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to remove subscriber", data: null, meta: null },
      { status: 500 }
    );
  }
}
