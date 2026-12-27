import crypto from "node:crypto";
import { cookies } from "next/headers";
import { findAdminByCredentials, type SafeAdminUser } from "@/lib/admin-users-store";

export const ADMIN_COOKIE_NAME = "sd_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

const globalForSecret = globalThis as unknown as { __sdEphemeralSecret?: string };

function getSessionSecret(): string {
  const configured =
    process.env.ADMIN_SESSION_SECRET?.trim() || process.env.ADMIN_PASSWORD?.trim();
  if (configured) return configured;

  if (!globalForSecret.__sdEphemeralSecret) {
    globalForSecret.__sdEphemeralSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalForSecret.__sdEphemeralSecret;
}

function safeCompare(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function authenticateAdmin(
  username: string,
  password: string
): Promise<SafeAdminUser | null> {
  return findAdminByCredentials(username, password);
}

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  return Boolean(await findAdminByCredentials(username, password));
}

export function createAdminSessionToken(username: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ u: username, exp })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): string | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");

  if (!safeCompare(sig, expectedSig)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      u?: string;
      exp?: number;
    };
    if (!decoded.u || !decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return decoded.u;
  } catch {
    return null;
  }
}

export async function getAdminSessionUser(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const user = await getAdminSessionUser();
  return Boolean(user);
}
