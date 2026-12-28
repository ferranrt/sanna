import {
  getCurrentCustomer,
  loginCustomer,
  logoutCustomer,
  registerCustomer,
} from "@/modules/accounts/infrastructure/session-repo"
import { query } from "@/shared/infrastructure/postgres"
import { listCustomerReviewInvites } from "@/modules/reviews/application/reviews"

export const runtime = "nodejs"

export async function GET() {
  const customer = await getCurrentCustomer()
  if (!customer) {
    return Response.json({
      ok: true,
      customer: null,
      orders: [],
      bookings: [],
      gifts: [],
      reviews: [],
    })
  }
  const [orders, bookings, gifts, reviews] = await Promise.all([
    query(
      `select public_id, status, total_cents, created_at
       from commerce.orders where customer_id = $1 order by created_at desc`,
      [customer.id]
    ),
    query(
      `select b.starts_at, b.status, p.name
       from commerce.bookings b
       left join commerce.products p on p.id = b.product_id
       where b.customer_id = $1
       order by b.starts_at desc`,
      [customer.id]
    ),
    query(
      `select code_last4, balance_cents, status
       from commerce.gift_cards
       where purchaser_email = $1 or recipient_email = $1
       order by created_at desc`,
      [customer.email]
    ),
    listCustomerReviewInvites(customer.id),
  ])
  return Response.json({
    ok: true,
    customer,
    orders: orders.rows,
    bookings: bookings.rows,
    gifts: gifts.rows,
    reviews,
  })
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: string
      email?: string
      password?: string
      name?: string
      phone?: string
    }
    if (body.action === "logout") {
      await logoutCustomer()
      return Response.json({ ok: true })
    }
    if (body.action === "register") {
      await registerCustomer({
        email: String(body.email ?? ""),
        password: String(body.password ?? ""),
        name: String(body.name ?? ""),
        phone: String(body.phone ?? ""),
      })
      return Response.json({ ok: true })
    }
    await loginCustomer(String(body.email ?? ""), String(body.password ?? ""))
    return Response.json({ ok: true })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut entrar.",
      },
      { status: 400 }
    )
  }
}
