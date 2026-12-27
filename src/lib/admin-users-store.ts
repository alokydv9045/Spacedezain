import crypto from "node:crypto";
import { queryDb } from "@/lib/db";

export type AdminRole =
  | "SUPER_ADMIN"
  | "OPERATION_HEAD"
  | "SALES_MANAGER"
  | "CONTENT_EDITOR";

export interface SafeAdminUser {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
}

interface AdminUserRow {
  id: string;
  username: string;
  full_name: string;
  email: string;
  role: AdminRole;
  active: boolean;
  password_hash: string;
  created_at: Date | string;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPasswordHash(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function toSafeUser(r: AdminUserRow): SafeAdminUser {
  return {
    id: r.id,
    username: r.username,
    fullName: r.full_name,
    email: r.email,
    role: r.role,
    active: r.active,
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
  };
}

function safeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isEnvAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

export async function listAdminUsers(): Promise<SafeAdminUser[]> {
  const { rows } = await queryDb<AdminUserRow>(
    "SELECT * FROM admin_users ORDER BY created_at ASC"
  );
  return rows.map(toSafeUser);
}

export async function getAdminUserByUsername(username: string): Promise<SafeAdminUser | null> {
  const clean = username.trim().toLowerCase();
  const { rows } = await queryDb<AdminUserRow>(
    "SELECT * FROM admin_users WHERE LOWER(username) = $1 AND active = TRUE LIMIT 1",
    [clean]
  );
  if (rows[0]) return toSafeUser(rows[0]);

  const envUser = (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
  if (clean === envUser && process.env.ADMIN_PASSWORD?.trim()) {
    return {
      id: "USR-ENV",
      username: process.env.ADMIN_USERNAME?.trim() || "admin",
      fullName: "Space Dezain Primary Admin",
      email: "spacedezain123@gmail.com",
      role: "SUPER_ADMIN",
      active: true,
      createdAt: "2026-12-16T07:00:00Z",
    };
  }
  return null;
}

export async function findAdminByCredentials(
  username: string,
  password: string
): Promise<SafeAdminUser | null> {
  const cleanUser = username.trim().toLowerCase();

  // Honor configured environment Super Admin immediately
  const envUser = (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass && safeStringEqual(cleanUser, envUser) && safeStringEqual(password, envPass)) {
    return {
      id: "USR-ENV",
      username: process.env.ADMIN_USERNAME?.trim() || "admin",
      fullName: "Space Dezain Primary Admin",
      email: "spacedezain123@gmail.com",
      role: "SUPER_ADMIN",
      active: true,
      createdAt: "2026-12-16T07:00:00Z",
    };
  }

  const { rows } = await queryDb<AdminUserRow>(
    "SELECT * FROM admin_users WHERE LOWER(username) = $1 AND active = TRUE LIMIT 1",
    [cleanUser]
  );
  const user = rows[0];
  if (!user) return null;
  if (!verifyPasswordHash(password, user.password_hash)) return null;
  return toSafeUser(user);
}

export async function createAdminUser(input: {
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  password: string;
}): Promise<{ user?: SafeAdminUser; error?: string }> {
  const cleanUsername = input.username.trim().toLowerCase();
  const existing = await queryDb(
    "SELECT 1 FROM admin_users WHERE LOWER(username) = $1 LIMIT 1",
    [cleanUsername]
  );
  if (existing.rowCount && existing.rowCount > 0) {
    return { error: "An admin with this ID already exists" };
  }

  const { rows: maxRows } = await queryDb<{ max_num: number | null }>(
    `SELECT MAX(NULLIF(regexp_replace(id, '^USR-', ''), '')::int) AS max_num
     FROM admin_users WHERE id ~ '^USR-[0-9]+$'`
  );
  const nextId = `USR-${Math.max(100, Number(maxRows[0]?.max_num ?? 100)) + 1}`;

  const { rows } = await queryDb<AdminUserRow>(
    `INSERT INTO admin_users (id, username, full_name, email, role, active, password_hash)
     VALUES ($1, $2, $3, $4, $5, TRUE, $6)
     RETURNING *`,
    [
      nextId,
      cleanUsername,
      input.fullName.trim(),
      input.email.trim().toLowerCase(),
      input.role,
      hashPassword(input.password),
    ]
  );

  return { user: toSafeUser(rows[0]!) };
}

export async function updateAdminUser(
  id: string,
  updates: { role?: AdminRole; active?: boolean; password?: string }
): Promise<SafeAdminUser | null> {
  const sets: string[] = [];
  const params: unknown[] = [];

  if (updates.role !== undefined) {
    params.push(updates.role);
    sets.push(`role = $${params.length}`);
  }
  if (updates.active !== undefined) {
    params.push(updates.active);
    sets.push(`active = $${params.length}`);
  }
  if (updates.password) {
    params.push(hashPassword(updates.password));
    sets.push(`password_hash = $${params.length}`);
  }

  if (sets.length === 0) {
    const { rows } = await queryDb<AdminUserRow>(
      "SELECT * FROM admin_users WHERE id = $1 LIMIT 1",
      [id]
    );
    return rows[0] ? toSafeUser(rows[0]) : null;
  }

  params.push(id);
  const { rows } = await queryDb<AdminUserRow>(
    `UPDATE admin_users SET ${sets.join(", ")} WHERE id = $${params.length} RETURNING *`,
    params
  );
  return rows[0] ? toSafeUser(rows[0]) : null;
}

export async function deleteAdminUser(
  id: string,
  currentUsername: string
): Promise<{ ok: boolean; error?: string }> {
  const { rows } = await queryDb<AdminUserRow>(
    "SELECT * FROM admin_users WHERE id = $1 LIMIT 1",
    [id]
  );
  const target = rows[0];
  if (!target) return { ok: false, error: "User not found" };

  if (target.username.toLowerCase() === currentUsername.toLowerCase()) {
    return { ok: false, error: "You cannot delete your own active session account" };
  }

  if (target.role === "SUPER_ADMIN") {
    const { rows: countRows } = await queryDb<{ count: string }>(
      "SELECT COUNT(*)::text AS count FROM admin_users WHERE role = 'SUPER_ADMIN' AND active = TRUE"
    );
    if (Number(countRows[0]?.count ?? 0) <= 1) {
      return { ok: false, error: "At least one active Super Admin is required" };
    }
  }

  await queryDb("DELETE FROM admin_users WHERE id = $1", [id]);
  return { ok: true };
}
