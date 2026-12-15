import crypto from "node:crypto";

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
  __grayLadderAdminUsers?: AdminUserRecord[];
};

function getInitialUsers(): AdminUserRecord[] {
  const defaultUsername = process.env.ADMIN_USERNAME?.trim() || "admin";
  const defaultPassword = process.env.ADMIN_PASSWORD?.trim() || "GrayLadder@2026";

  return [
    {
      id: "USR-101",
      username: defaultUsername,
      fullName: "Primary Administrator",
      email: "admin@grayladderinterirors.com",
      role: "SUPER_ADMIN",
      active: true,
      passwordHash: hashPassword(defaultPassword),
      createdAt: "2026-12-01T09:00:00Z",
    },
    {
      id: "USR-102",
      username: "yash.singh",
      fullName: "Yash Singh",
      email: "yash@grayladderinterirors.com",
      role: "OPERATION_HEAD",
      active: true,
      passwordHash: hashPassword("YashOps@2026"),
      createdAt: "2026-12-05T10:30:00Z",
    },
    {
      id: "USR-103",
      username: "prasoon.singh",
      fullName: "Prasoon Singh",
      email: "prasoon@grayladderinterirors.com",
      role: "CONTENT_EDITOR",
      active: true,
      passwordHash: hashPassword("PrasoonDesign@2026"),
      createdAt: "2026-12-08T11:15:00Z",
    },
  ];
}

function getStore(): AdminUserRecord[] {
  if (!globalForAdminUsers.__grayLadderAdminUsers) {
    globalForAdminUsers.__grayLadderAdminUsers = getInitialUsers();
  }
  return globalForAdminUsers.__grayLadderAdminUsers;
}

export function listAdminUsers(): SafeAdminUser[] {
  return getStore().map(toSafeUser);
}

export function findAdminByCredentials(
  username: string,
  password: string
): SafeAdminUser | null {
  const cleanUser = username.trim().toLowerCase();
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

  const record: AdminUserRecord = {
    id: `USR-${101 + store.length}`,
    username: cleanUsername,
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role,
    active: true,
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  store.push(record);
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
  return toSafeUser(target);
}

export function deleteAdminUser(id: string, currentUsername: string): { ok: boolean; error?: string } {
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
  return { ok: true };
}
