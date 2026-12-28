import fs from "fs"
import path from "path"
import { Pool, type PoolClient, type QueryResultRow } from "pg"

const globalForPg = globalThis as typeof globalThis & {
  sannaPool?: Pool
}

function postgresConfig() {
  const connectionString = process.env.DATABASE_URL || ""
  const usesSupabase =
    connectionString.includes("supabase.co") ||
    connectionString.includes("pooler.supabase.com")

  if (!usesSupabase) {
    return { connectionString }
  }

  const cleaned = connectionString
    .replace(/([?&])sslmode=[^&]*/g, "$1")
    .replace(/\?&/, "?")
    .replace(/[?&]$/, "")

  return {
    connectionString: cleaned,
    ssl: {
      rejectUnauthorized: true,
      ca: fs.readFileSync(
        path.resolve(process.cwd(), "certs/prod-ca-2021.crt"),
        "utf8"
      ),
    },
  }
}

export function getPool() {
  if (!globalForPg.sannaPool) {
    globalForPg.sannaPool = new Pool({
      ...postgresConfig(),
      max: 5,
    })
  }
  return globalForPg.sannaPool
}

export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = []
) {
  return getPool().query<T>(text, params)
}

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
) {
  const client = await getPool().connect()
  try {
    await client.query("begin")
    const result = await fn(client)
    await client.query("commit")
    return result
  } catch (error) {
    await client.query("rollback")
    throw error
  } finally {
    client.release()
  }
}
