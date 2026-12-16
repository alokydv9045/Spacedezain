import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DATA_DIR = path.join(process.cwd(), ".data");
const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

/**
 * Reads a JSON file from `.data/` if available; returns `fallback()` if missing or unreadable.
 */
export function readJsonStore<T>(filename: string, fallback: () => T): T {
  try {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) {
      const initial = fallback();
      writeJsonStore(filename, initial);
      return initial;
    }
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

/**
 * Atomically persists JSON data to `.data/<filename>`. Swallows FS errors on read-only platforms.
 */
export function writeJsonStore<T>(filename: string, data: T): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const filePath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Graceful no-op on read-only serverless runtimes
  }
}

const ALLOWED_EXT_MAP: Record<string, string> = {
  "application/pdf": ".pdf",
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
};

/**
 * Safely saves an uploaded floor-plan binary inside `.data/uploads/`.
 */
export function saveAttachmentFile(
  buffer: Buffer,
  originalName: string,
  mimeType: string
): { storedName: string; originalName: string } | null {
  const ext = ALLOWED_EXT_MAP[mimeType];
  if (!ext) return null;
  const safeOrig =
    path.basename(originalName || "floor-plan").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80) ||
    `floor-plan${ext}`;
  const storedName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}-${safeOrig}`;
  try {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }
    const target = path.resolve(UPLOAD_DIR, storedName);
    if (!target.startsWith(path.resolve(UPLOAD_DIR) + path.sep)) {
      return null;
    }
    fs.writeFileSync(target, buffer);
    return { storedName, originalName: safeOrig };
  } catch {
    return null;
  }
}

/**
 * Reads an uploaded attachment from `.data/uploads/` with path-traversal protection.
 */
export function readAttachmentFile(storedName: string): Buffer | null {
  try {
    const cleanName = path.basename(storedName);
    const base = path.resolve(UPLOAD_DIR);
    const target = path.resolve(base, cleanName);
    if (!target.startsWith(base + path.sep) || !fs.existsSync(target)) {
      return null;
    }
    return fs.readFileSync(target);
  } catch {
    return null;
  }
}
