import postgres from "postgres";

let sql: ReturnType<typeof postgres> | null = null;
let ready: Promise<void> | null = null;

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  if (!sql) {
    sql = postgres(url, {
      max: 1,
      prepare: false,
      idle_timeout: 20,
      connect_timeout: 8,
      ssl: "require",
    });
  }
  return sql;
}

export async function ensureEnquiriesTable() {
  if (!ready) {
    const db = getDb();
    ready = db`
      CREATE TABLE IF NOT EXISTS enquiries (
        id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        full_name text NOT NULL,
        organisation text NOT NULL,
        job_title text,
        email text NOT NULL,
        telephone text,
        service text NOT NULL,
        category text NOT NULL,
        description text NOT NULL,
        timeline text,
        heard_about text,
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `.then(() => undefined);
  }
  try {
    await ready;
  } catch (error) {
    ready = null;
    throw error;
  }
}
