import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { isEnvAdminConfigured } from "@/lib/admin-users-store";

const loginSchema = z.object({
  username: z.string().trim().min(1, "Admin ID is required"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid credentials",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const { username, password } = parsed.data;
    if (!verifyAdminCredentials(username, password)) {
      const missingProdEnv =
        process.env.NODE_ENV === "production" && !isEnvAdminConfigured();
      return NextResponse.json(
        {
          success: false,
          message: missingProdEnv
            ? "Admin credentials are not configured on this server. Set ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in environment variables."
            : "Invalid Admin ID or Password",
          data: null,
          meta: null,
        },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(username);
    const res = NextResponse.json({
      success: true,
      message: "Signed in successfully",
      data: { username },
      meta: null,
    });

    const isHttps =
      req.headers.get("x-forwarded-proto") === "https" ||
      new URL(req.url).protocol === "https:";

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return res;
  } catch {
    return NextResponse.json(
      { success: false, message: "Authentication failed", data: null, meta: null },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({
    success: true,
    message: "Signed out",
    data: null,
    meta: null,
  });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
