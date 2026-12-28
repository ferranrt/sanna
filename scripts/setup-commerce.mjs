import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import pg from "pg"

const dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(dirname, "..")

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
      ca: fs.readFileSync(path.join(root, "certs/prod-ca-2021.crt"), "utf8"),
    },
  }
}

const pool = new pg.Pool(postgresConfig())
const sql = fs.readFileSync(path.join(root, "scripts/commerce-schema.sql"), "utf8")

try {
  await pool.query(sql)
  const tables = await pool.query(
    `select count(*)::int as count
     from information_schema.tables
     where table_schema = 'commerce'`
  )
  const grants = await pool.query(
    `select grantee, privilege_type
     from information_schema.role_table_grants
     where table_schema = 'commerce'
       and grantee in ('anon', 'authenticated')`
  )
  console.log(`commerce tables: ${tables.rows[0].count}`)
  console.log(`anon/authenticated grants: ${grants.rows.length}`)
} finally {
  await pool.end()
}
