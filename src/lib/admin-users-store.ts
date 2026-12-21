import crypto from "node:crypto";
import { readJsonStore, writeJsonStore } from "@/lib/file-store";

export type AdminRole =
  | "SUPER_ADMIN"
  | "OPERATION_HEAD"
  | "SALES_MANAGER"
  | "CONTENT_EDITOR";

export interface AdminUserRecord {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  active: boolean;
  passwordHash: string;
  createdAt: string;
}

export interface SafeAdminUser {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
}

const STORE_FILE = "admin-users.json";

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

function toSafeUser(u: AdminUserRecord): SafeAdminUser {
  return {
    id: u.id,
    username: u.username,
    fullName: u.fullName,
    email: u.email,
    role: u.role,
    active: u.active,
    createdAt: u.createdAt,
  };
}

const globalForAdminUsers = globalThis as unknown as {
  __spaceDezainAdminUsers?: AdminUserRecord[];
};

function getInitialUsers(): AdminUserRecord[] {
  const defaultUsername = process.env.ADMIN_USERNAME?.trim() || "admin";
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  const initialPassword =
    envPassword ||
    (process.env.NODE_ENV !== "production" ? "SpaceDezain@2026" : crypto.randomBytes(24).toString("hex"));

  return [
    {
      id: "USR-101",
      username: defaultUsername,
      fullName: "Space Dezain Primary Admin",
      email: "spacedezain123@gmail.com",
      role: "SUPER_ADMIN",
      active: true,
      passwordHash: hashPassword(initialPassword),
      createdAt: "2026-12-16T07:00:00Z",
    },
  ];
}

function getStore(): AdminUserRecord[] {
  if (!globalForAdminUsers.__spaceDezainAdminUsers) {
    globalForAdminUsers.__spaceDezainAdminUsers = readJsonStore<AdminUserRecord[]>(
      STORE_FILE,
      getInitialUsers
    );
  }
  return globalForAdminUsers.__spaceDezainAdminUsers;
}

function persist(store: AdminUserRecord[]): void {
  writeJsonStore(STORE_FILE, store);
}

export function listAdminUsers(): SafeAdminUser[] {
  return getStore().map(toSafeUser);
}

export function getAdminUserByUsername(username: string): SafeAdminUser | null {
  const clean = username.trim().toLowerCase();
  const envUser = (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
  const stored = getStore().find((u) => u.username.toLowerCase() === clean && u.active);
  if (stored) return toSafeUser(stored);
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

function safeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isEnvAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

export function findAdminByCredentials(
  username: string,
  password: string
): SafeAdminUser | null {
  const cleanUser = username.trim().toLowerCase();

  // Always honor configured environment Super Admin first so env updates
  // immediately apply even if .data/admin-users.json was previously seeded.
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

  const user = getStore().find(
    (u) => u.username.toLowerCase() === cleanUser && u.active
  );
  if (!user) return null;
  if (!verifyPasswordHash(password, user.passwordHash)) return null;
  return toSafeUser(user);
}

export function createAdminUser(input: {
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  password: string;
}): { user?: SafeAdminUser; error?: string } {
  const store = getStore();
  const cleanUsername = input.username.trim().toLowerCase();
  if (store.some((u) => u.username.toLowerCase() === cleanUsername)) {
    return { error: "An admin with this ID already exists" };
  }

  const maxId = store.reduce((max, u) => {
    const num = Number(u.id.replace(/^USR-/, ""));
    return Number.isFinite(num) && num > max ? num : max;
  }, 100);

  const record: AdminUserRecord = {
    id: `USR-${maxId + 1}`,
    username: cleanUsername,
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role,
    active: true,
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  store.push(record);
  persist(store);
  return { user: toSafeUser(record) };
}

export function updateAdminUser(
  id: string,
  updates: { role?: AdminRole; active?: boolean; password?: string }
): SafeAdminUser | null {
  const store = getStore();
  const target = store.find((u) => u.id === id);
  if (!target) return null;
  if (updates.role !== undefined) target.role = updates.role;
  if (updates.active !== undefined) target.active = updates.active;
  if (updates.password) target.passwordHash = hashPassword(updates.password);
  persist(store);
  return toSafeUser(target);
}

export function deleteAdminUser(
  id: string,
  currentUsername: string
): { ok: boolean; error?: string } {
  const store = getStore();
  const idx = store.findIndex((u) => u.id === id);
  if (idx === -1) return { ok: false, error: "User not found" };
  const target = store[idx]!;
  if (target.username.toLowerCase() === currentUsername.toLowerCase()) {
    return { ok: false, error: "You cannot delete your own active session account" };
  }
  const activeSuperAdmins = store.filter((u) => u.role === "SUPER_ADMIN" && u.active);
  if (target.role === "SUPER_ADMIN" && activeSuperAdmins.length <= 1) {
    return { ok: false, error: "At least one active Super Admin is required" };
  }
  store.splice(idx, 1);
  persist(store);
  return { ok: true };
}
