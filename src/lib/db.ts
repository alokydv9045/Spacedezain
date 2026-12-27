import { Pool, type QueryResult, type QueryResultRow } from "pg";
import crypto from "node:crypto";

const globalForDb = globalThis as unknown as {
  __sdPgPool?: Pool;
  __sdPgSchemaPromise?: Promise<void>;
};

export function getDbPool(): Pool {
  if (!globalForDb.__sdPgPool) {
    const connectionString = process.env.DATABASE_URL?.trim();
    if (!connectionString) {
      throw new Error("DATABASE_URL is not configured.");
    }
    globalForDb.__sdPgPool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
  }
  return globalForDb.__sdPgPool;
}

function hashSeedPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function initSchema(): Promise<void> {
  const pool = getDbPool();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      property_type TEXT NOT NULL,
      visit_type TEXT,
      plot_size TEXT,
      floor_plan_name TEXT,
      attachment_original_name TEXT,
      attachment_stored_name TEXT,
      attachment_mime_type TEXT,
      attachment_size INTEGER,
      wishlist_items JSONB,
      preferred_date TEXT,
      preferred_slot TEXT,
      budget TEXT NOT NULL,
      source TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New'
        CHECK (status IN ('New', 'Contacted', 'Quoted', 'Won', 'Lost')),
      notes TEXT,
      enquiry_type TEXT DEFAULT 'general'
        CHECK (enquiry_type IN ('general', 'product')),
      product_sku TEXT,
      product_name TEXT,
      product_category TEXT,
      product_variant TEXT,
      product_quantity_or_size TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
    CREATE INDEX IF NOT EXISTS idx_leads_enquiry_type ON leads (enquiry_type);

    CREATE TABLE IF NOT EXISTS lead_attachments (
      stored_name TEXT PRIMARY KEY,
      lead_id TEXT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
      original_name TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size INTEGER NOT NULL,
      content BYTEA NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL
        CHECK (role IN ('SUPER_ADMIN', 'OPERATION_HEAD', 'SALES_MANAGER', 'CONTENT_EDITOR')),
      active BOOLEAN NOT NULL DEFAULT TRUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      email TEXT PRIMARY KEY,
      subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // Seed initial SUPER_ADMIN only if table is empty
  const { rows } = await pool.query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM admin_users"
  );
  if (Number(rows[0]?.count ?? 0) === 0) {
    const defaultUsername = (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD?.trim();
    const initialPassword =
      envPassword ||
      (process.env.NODE_ENV !== "production"
        ? "SpaceDezain@2026"
        : crypto.randomBytes(24).toString("hex"));

    await pool.query(
      `INSERT INTO admin_users (id, username, full_name, email, role, active, password_hash)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (username) DO NOTHING`,
      [
        "USR-101",
        defaultUsername,
        "Space Dezain Primary Admin",
        "spacedezain123@gmail.com",
        "SUPER_ADMIN",
        true,
        hashSeedPassword(initialPassword),
      ]
    );
  }
}

export async function ensureDbSchema(): Promise<void> {
  if (!globalForDb.__sdPgSchemaPromise) {
    globalForDb.__sdPgSchemaPromise = initSchema().catch((err) => {
      globalForDb.__sdPgSchemaPromise = undefined;
      throw err;
    });
  }
  return globalForDb.__sdPgSchemaPromise;
}

export async function queryDb<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  await ensureDbSchema();
  return getDbPool().query<T>(text, params);
}
