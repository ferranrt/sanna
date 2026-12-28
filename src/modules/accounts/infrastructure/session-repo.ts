import { query } from "@/shared/infrastructure/postgres"
import {
  hashPassword,
  randomToken,
  verifyPassword,
} from "@/shared/infrastructure/crypto"
import { ensureCommerce } from "@/modules/commerce/infrastructure/ensure-commerce"
import {
  CUSTOMER_COOKIE,
  STAFF_COOKIE,
  clearCookie,
  hashToken,
  readCookie,
  sessionMaxAge,
  writeCookie,
} from "@/modules/commerce/infrastructure/cookies"

export async function upsertGuestCustomer(input: {
  email: string
  phone: string
  name: string
}) {
  await ensureCommerce()
  const result = await query<{ id: string }>(
    `insert into commerce.customers (email, phone, name)
     values ($1, $2, $3)
     on conflict (email) do update
       set phone = excluded.phone,
           name = excluded.name
     returning id::text as id`,
    [input.email.toLowerCase(), input.phone, input.name]
  )
  return Number(result.rows[0].id)
}

export async function registerCustomer(input: {
  email: string
  phone: string
  name: string
  password: string
}) {
  await ensureCommerce()
  const passwordHash = await hashPassword(input.password)
  const result = await query<{ id: string }>(
    `insert into commerce.customers (email, phone, name, password_hash)
     values ($1, $2, $3, $4)
     on conflict (email) do update
       set phone = excluded.phone,
           name = excluded.name,
           password_hash = excluded.password_hash
     returning id::text as id`,
    [input.email.toLowerCase(), input.phone, input.name, passwordHash]
  )
  await createCustomerSession(Number(result.rows[0].id))
}

export async function loginCustomer(email: string, password: string) {
  await ensureCommerce()
  const result = await query<{ id: string; password_hash: string | null }>(
    "select id::text as id, password_hash from commerce.customers where email = $1",
    [email.toLowerCase()]
  )
  const row = result.rows[0]
  if (!row?.password_hash || !(await verifyPassword(password, row.password_hash))) {
    throw new Error("El correu o la contrasenya no són correctes.")
  }
  await createCustomerSession(Number(row.id))
}

async function createCustomerSession(customerId: number) {
  const token = randomToken()
  await query(
    `insert into commerce.customer_sessions (customer_id, token_hash, expires_at)
     values ($1, $2, now() + interval '7 days')`,
    [customerId, hashToken(token)]
  )
  await writeCookie(CUSTOMER_COOKIE, token, sessionMaxAge)
}

export async function getCurrentCustomer() {
  const token = await readCookie(CUSTOMER_COOKIE)
  if (!token) {
    return null
  }
  await ensureCommerce()
  const result = await query<{
    id: string
    email: string
    name: string
    phone: string
  }>(
    `select c.id::text as id, c.email, c.name, c.phone
     from commerce.customer_sessions s
     join commerce.customers c on c.id = s.customer_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [hashToken(token)]
  )
  return result.rows[0]
    ? {
        id: Number(result.rows[0].id),
        email: result.rows[0].email,
        name: result.rows[0].name,
        phone: result.rows[0].phone,
      }
    : null
}

export async function logoutCustomer() {
  const token = await readCookie(CUSTOMER_COOKIE)
  if (token) {
    await query("delete from commerce.customer_sessions where token_hash = $1", [
      hashToken(token),
    ])
  }
  await clearCookie(CUSTOMER_COOKIE)
}

export async function staffCount() {
  await ensureCommerce()
  const result = await query<{ count: string }>(
    "select count(*)::text as count from commerce.staff_users"
  )
  return Number(result.rows[0]?.count ?? 0)
}

export async function createFirstStaff(input: {
  email: string
  name: string
  password: string
}) {
  if ((await staffCount()) > 0) {
    throw new Error("El panell ja té un compte de personal.")
  }
  const passwordHash = await hashPassword(input.password)
  const result = await query<{ id: string }>(
    `insert into commerce.staff_users (email, name, password_hash)
     values ($1, $2, $3)
     returning id::text as id`,
    [input.email.toLowerCase(), input.name, passwordHash]
  )
  await createStaffSession(Number(result.rows[0].id))
}

export async function loginStaff(email: string, password: string) {
  await ensureCommerce()
  const result = await query<{ id: string; password_hash: string }>(
    "select id::text as id, password_hash from commerce.staff_users where email = $1",
    [email.toLowerCase()]
  )
  const row = result.rows[0]
  if (!row || !(await verifyPassword(password, row.password_hash))) {
    throw new Error("El correu o la contrasenya no són correctes.")
  }
  await createStaffSession(Number(row.id))
}

async function createStaffSession(staffId: number) {
  const token = randomToken()
  await query(
    `insert into commerce.staff_sessions (staff_user_id, token_hash, expires_at)
     values ($1, $2, now() + interval '7 days')`,
    [staffId, hashToken(token)]
  )
  await writeCookie(STAFF_COOKIE, token, sessionMaxAge)
}

export async function getCurrentStaff() {
  const token = await readCookie(STAFF_COOKIE)
  if (!token) {
    return null
  }
  await ensureCommerce()
  const result = await query<{ id: string; email: string; name: string }>(
    `select u.id::text as id, u.email, u.name
     from commerce.staff_sessions s
     join commerce.staff_users u on u.id = s.staff_user_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [hashToken(token)]
  )
  return result.rows[0]
    ? {
        id: Number(result.rows[0].id),
        email: result.rows[0].email,
        name: result.rows[0].name,
      }
    : null
}

export async function logoutStaff() {
  const token = await readCookie(STAFF_COOKIE)
  if (token) {
    await query("delete from commerce.staff_sessions where token_hash = $1", [
      hashToken(token),
    ])
  }
  await clearCookie(STAFF_COOKIE)
}
