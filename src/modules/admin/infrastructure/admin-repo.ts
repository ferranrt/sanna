import { query } from "@/shared/infrastructure/postgres"
import { ensureCommerce } from "@/modules/commerce/infrastructure/ensure-commerce"
import { listProducts } from "@/modules/catalog/infrastructure/catalog-repo"
import { issueReviewInvites } from "@/modules/reviews/application/reviews"

export async function getAdminDashboard() {
  await ensureCommerce()
  const [orders, bookings, reviews, lowStock] = await Promise.all([
    query<{ count: string }>(
      "select count(*)::text as count from commerce.orders"
    ),
    query<{ count: string }>(
      "select count(*)::text as count from commerce.bookings where status = 'confirmed'"
    ),
    query<{ count: string }>(
      "select count(*)::text as count from commerce.reviews where status = 'pending'"
    ),
    query<{ count: string }>(
      `select count(*)::text as count
       from commerce.inventory
       where stock <= low_stock_threshold`
    ),
  ])
  return {
    orders: Number(orders.rows[0]?.count ?? 0),
    bookings: Number(bookings.rows[0]?.count ?? 0),
    pendingReviews: Number(reviews.rows[0]?.count ?? 0),
    lowStock: Number(lowStock.rows[0]?.count ?? 0),
  }
}

export async function listAdminProducts() {
  return listProducts({ publishedOnly: false })
}

export async function updateAdminProduct(input: {
  id: number
  priceCents: number
  salePriceCents: number | null
  stock: number | null
  published: boolean
}) {
  await ensureCommerce()
  await query(
    `update commerce.products
     set price_cents = $2,
         sale_price_cents = $3,
         published = $4,
         updated_at = now()
     where id = $1`,
    [input.id, input.priceCents, input.salePriceCents, input.published]
  )
  if (input.stock != null) {
    await query(
      `insert into commerce.inventory (product_id, stock)
       values ($1, $2)
       on conflict (product_id) do update set stock = excluded.stock`,
      [input.id, input.stock]
    )
  }
}

export async function listAdminOrders() {
  await ensureCommerce()
  const result = await query<{
    public_id: string
    name: string
    email: string
    status: string
    total_cents: number
    created_at: Date
  }>(
    `select public_id, name, email, status, total_cents, created_at
     from commerce.orders
     order by created_at desc
     limit 100`
  )
  return result.rows
}

export async function updateOrderStatus(publicId: string, status: string) {
  await ensureCommerce()
  await query(
    "update commerce.orders set status = $2, updated_at = now() where public_id = $1",
    [publicId, status]
  )
  if (status === "fulfilled") {
    await query(
      `update commerce.bookings
       set status = 'completed'
       where order_id = (select id from commerce.orders where public_id = $1)
         and status = 'confirmed'`,
      [publicId]
    )
    const order = await query<{ id: string }>(
      "select id::text as id from commerce.orders where public_id = $1",
      [publicId]
    )
    if (order.rows[0]) {
      await issueReviewInvites(Number(order.rows[0].id))
    }
  }
}

export async function listAdminBookings() {
  await ensureCommerce()
  const result = await query<{
    id: string
    starts_at: Date
    status: string
    payment_status: string
    product_name: string | null
    customer_name: string | null
  }>(
    `select b.id::text as id, b.starts_at, b.status, b.payment_status,
            p.name as product_name, c.name as customer_name
     from commerce.bookings b
     left join commerce.products p on p.id = b.product_id
     left join commerce.customers c on c.id = b.customer_id
     order by b.starts_at desc
     limit 100`
  )
  return result.rows
}

export async function listWeeklyHours() {
  await ensureCommerce()
  const result = await query<{
    weekday: number
    opens_at: string
    closes_at: string
  }>(
    `select weekday, opens_at::text as opens_at, closes_at::text as closes_at
     from commerce.weekly_hours
     order by weekday, opens_at`
  )
  return result.rows
}

export async function replaceWeeklyHours(
  hours: { weekday: number; opensAt: string; closesAt: string }[]
) {
  await ensureCommerce()
  const resource = await query<{ id: string }>(
    "select id::text as id from commerce.resources where slug = 'agenda-sanna'"
  )
  const resourceId = Number(resource.rows[0].id)
  await query("delete from commerce.weekly_hours where resource_id = $1", [
    resourceId,
  ])
  for (const hour of hours) {
    await query(
      `insert into commerce.weekly_hours (resource_id, weekday, opens_at, closes_at)
       values ($1, $2, $3, $4)`,
      [resourceId, hour.weekday, hour.opensAt, hour.closesAt]
    )
  }
}

export async function listPendingReviews() {
  await ensureCommerce()
  const result = await query<{
    id: string
    author_name: string
    rating: number
    body: string
    product_name: string
  }>(
    `select r.id::text as id, r.author_name, r.rating, r.body, p.name as product_name
     from commerce.reviews r
     join commerce.products p on p.id = r.product_id
     where r.status = 'pending'
     order by r.created_at`
  )
  return result.rows
}

export async function moderateReview(id: number, status: "approved" | "rejected") {
  await ensureCommerce()
  await query("update commerce.reviews set status = $2 where id = $1", [
    id,
    status,
  ])
}

export async function listGiftCards() {
  await ensureCommerce()
  const result = await query<{
    code_last4: string
    balance_cents: number
    status: string
    purchaser_email: string
  }>(
    `select code_last4, balance_cents, status, purchaser_email
     from commerce.gift_cards
     order by created_at desc
     limit 100`
  )
  return result.rows
}

export async function getSettings() {
  await ensureCommerce()
  const result = await query<{
    shipping_cents: number
    hold_minutes: number
    cancel_hours: number
  }>("select shipping_cents, hold_minutes, cancel_hours from commerce.settings where id = 1")
  return result.rows[0]
}

export async function updateSettings(input: {
  shippingCents: number
  holdMinutes: number
  cancelHours: number
}) {
  await ensureCommerce()
  await query(
    `update commerce.settings
     set shipping_cents = $1, hold_minutes = $2, cancel_hours = $3
     where id = 1`,
    [input.shippingCents, input.holdMinutes, input.cancelHours]
  )
}
