import { query, withTransaction } from "@/shared/infrastructure/postgres"
import { randomToken, sha256 } from "@/shared/infrastructure/crypto"
import { site } from "@/modules/site/domain/site"
import { ensureCommerce } from "@/modules/commerce/infrastructure/ensure-commerce"
import { sendCommerceEmail } from "@/modules/commerce/infrastructure/mail"

export type ReviewInviteView = {
  productName: string
  productSlug: string
  productType: string
  authorName: string
  used: boolean
}

function publicBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, "") ||
    site.url.replace(/\/$/, "")
  )
}

export function reviewInvitePath(token: string) {
  return `/valoracio/${token}/`
}

export function reviewInviteUrl(token: string) {
  return `${publicBaseUrl()}${reviewInvitePath(token)}`
}

export async function listApprovedReviews(productId: number) {
  await ensureCommerce()
  const result = await query<{
    author_name: string
    rating: number
    body: string
    created_at: Date
  }>(
    `select author_name, rating, body, created_at
     from commerce.reviews
     where product_id = $1 and status = 'approved'
     order by created_at desc`,
    [productId]
  )
  return result.rows
}

function isEligible(input: {
  productType: string
  orderStatus: string
  bookingStatus: string | null
}) {
  if (input.productType === "gift_card") {
    return false
  }
  if (input.productType === "physical") {
    return input.orderStatus === "paid" || input.orderStatus === "fulfilled"
  }
  if (input.productType === "bookable") {
    return (
      input.bookingStatus === "completed" || input.orderStatus === "fulfilled"
    )
  }
  return false
}

export async function issueReviewInvites(orderId: number) {
  await ensureCommerce()
  const order = await query<{
    id: string
    public_id: string
    email: string
    name: string
    status: string
    customer_id: string | null
  }>(
    `select id::text as id, public_id, email, name, status,
            customer_id::text as customer_id
     from commerce.orders
     where id = $1`,
    [orderId]
  )
  const row = order.rows[0]
  if (!row) {
    return
  }

  const items = await query<{
    product_id: string
    name: string
    type: string
    booking_status: string | null
  }>(
    `select distinct on (p.id)
       p.id::text as product_id,
       p.name,
       p.type,
       b.status as booking_status
     from commerce.order_items oi
     join commerce.products p on p.id = oi.product_id
     left join commerce.bookings b
       on b.order_id = oi.order_id and b.product_id = p.id
     where oi.order_id = $1
     order by p.id, b.id desc nulls last`,
    [orderId]
  )

  for (const item of items.rows) {
    if (
      !isEligible({
        productType: item.type,
        orderStatus: row.status,
        bookingStatus: item.booking_status,
      })
    ) {
      continue
    }

    const token = randomToken(24)
    await query(
      `insert into commerce.review_invites (
         token_hash, token_plain, order_id, product_id, customer_id, email, author_name
       ) values ($1,$2,$3,$4,$5,$6,$7)
       on conflict (order_id, product_id) do nothing`,
      [
        sha256(token),
        token,
        orderId,
        Number(item.product_id),
        row.customer_id ? Number(row.customer_id) : null,
        row.email,
        row.name,
      ]
    )
  }

  const pending = await query<{
    token_plain: string
    product_name: string
  }>(
    `select i.token_plain, p.name as product_name
     from commerce.review_invites i
     join commerce.products p on p.id = i.product_id
     where i.order_id = $1
       and i.used_at is null
       and i.email_sent_at is null
     order by p.name`,
    [orderId]
  )
  if (pending.rows.length === 0) {
    return
  }

  const links = pending.rows
    .map(
      (invite) =>
        `- ${invite.product_name}: ${reviewInviteUrl(invite.token_plain)}`
    )
    .join("\n")
  const sent = await sendCommerceEmail({
    to: row.email,
    subject: `Valora la teva compra ${row.public_id} · Sanna Benestar`,
    text: `Hola ${row.name},

Gràcies per la teva compra. Pots valorar cada producte una sola vegada amb aquests enllaços:

${links}

${site.legalName}`,
  })
  if (sent) {
    await query(
      `update commerce.review_invites
       set email_sent_at = now()
       where order_id = $1 and email_sent_at is null`,
      [orderId]
    )
  }
}

export async function getReviewInvite(token: string) {
  await ensureCommerce()
  if (!token.trim()) {
    return null
  }
  const result = await query<{
    author_name: string
    used_at: Date | null
    product_name: string
    product_slug: string
    product_type: string
  }>(
    `select i.author_name, i.used_at, p.name as product_name,
            p.slug as product_slug, p.type as product_type
     from commerce.review_invites i
     join commerce.products p on p.id = i.product_id
     where i.token_hash = $1`,
    [sha256(token)]
  )
  const row = result.rows[0]
  if (!row) {
    return null
  }
  return {
    productName: row.product_name,
    productSlug: row.product_slug,
    productType: row.product_type,
    authorName: row.author_name,
    used: Boolean(row.used_at),
  } satisfies ReviewInviteView
}

export async function listOrderReviewInvites(publicId: string) {
  await ensureCommerce()
  const result = await query<{
    product_name: string
    token_plain: string
    used_at: Date | null
  }>(
    `select p.name as product_name, i.token_plain, i.used_at
     from commerce.review_invites i
     join commerce.orders o on o.id = i.order_id
     join commerce.products p on p.id = i.product_id
     where o.public_id = $1
     order by p.name`,
    [publicId]
  )
  return result.rows.map((row) => ({
    productName: row.product_name,
    href: reviewInvitePath(row.token_plain),
    used: Boolean(row.used_at),
  }))
}

export async function listCustomerReviewInvites(customerId: number) {
  await ensureCommerce()
  const result = await query<{
    product_name: string
    token_plain: string
    public_id: string
  }>(
    `select p.name as product_name, i.token_plain, o.public_id
     from commerce.review_invites i
     join commerce.orders o on o.id = i.order_id
     join commerce.products p on p.id = i.product_id
     where i.customer_id = $1 and i.used_at is null
     order by i.created_at desc`,
    [customerId]
  )
  return result.rows.map((row) => ({
    productName: row.product_name,
    publicId: row.public_id,
    href: reviewInvitePath(row.token_plain),
  }))
}

export async function submitReview(input: {
  token: string
  authorName: string
  rating: number
  body: string
}) {
  await ensureCommerce()
  if (input.rating < 1 || input.rating > 5 || !input.body.trim()) {
    throw new Error("La valoració no és vàlida.")
  }

  let alreadyReviewed = false
  await withTransaction(async (client) => {
    const invite = await client.query<{
      order_id: string
      product_id: string
      customer_id: string | null
      author_name: string
    }>(
      `update commerce.review_invites
       set used_at = now()
       where token_hash = $1 and used_at is null
       returning order_id::text as order_id,
                 product_id::text as product_id,
                 customer_id::text as customer_id,
                 author_name`,
      [sha256(input.token)]
    )
    const row = invite.rows[0]
    if (!row) {
      const existing = await client.query<{ used_at: Date | null }>(
        "select used_at from commerce.review_invites where token_hash = $1",
        [sha256(input.token)]
      )
      if (existing.rows[0]?.used_at) {
        throw new Error("Aquesta valoració ja s'ha enviat.")
      }
      throw new Error("Aquest enllaç de valoració no és vàlid.")
    }

    const already = await client.query(
      `select 1 from commerce.reviews
       where order_id = $1 and product_id = $2`,
      [Number(row.order_id), Number(row.product_id)]
    )
    if (already.rows[0]) {
      alreadyReviewed = true
      return
    }

    await client.query(
      `insert into commerce.reviews (
         product_id, order_id, customer_id, author_name, rating, body, status
       ) values ($1,$2,$3,$4,$5,$6,'pending')`,
      [
        Number(row.product_id),
        Number(row.order_id),
        row.customer_id ? Number(row.customer_id) : null,
        input.authorName.trim() || row.author_name || "Client",
        input.rating,
        input.body.trim(),
      ]
    )
  })
  if (alreadyReviewed) {
    throw new Error("Aquesta valoració ja s'ha enviat.")
  }
}
