import { query, withTransaction } from "@/shared/infrastructure/postgres"
import { effectivePriceCents } from "@/shared/domain/money"
import { getProductById } from "@/modules/catalog/infrastructure/catalog-repo"
import type { CartView } from "@/modules/commerce/domain/cart"
import { ensureCommerce } from "@/modules/commerce/infrastructure/ensure-commerce"
import {
  CART_COOKIE,
  getOrCreateCartToken,
  hashToken,
  readCookie,
} from "@/modules/commerce/infrastructure/cookies"
import { sha256 } from "@/shared/infrastructure/crypto"

async function settings() {
  const result = await query<{
    shipping_cents: number
    hold_minutes: number
  }>("select shipping_cents, hold_minutes from commerce.settings where id = 1")
  return result.rows[0] ?? { shipping_cents: 495, hold_minutes: 10 }
}

export async function getOrCreateCart() {
  await ensureCommerce()
  const token = await getOrCreateCartToken()
  const tokenHash = hashToken(token)
  const existing = await query<{ id: string }>(
    "select id::text as id from commerce.carts where token_hash = $1",
    [tokenHash]
  )
  if (existing.rows[0]) {
    return Number(existing.rows[0].id)
  }
  const inserted = await query<{ id: string }>(
    `insert into commerce.carts (token_hash)
     values ($1)
     returning id::text as id`,
    [tokenHash]
  )
  return Number(inserted.rows[0].id)
}

async function refreshCartHolds(cartId: number) {
  const { hold_minutes } = await settings()
  await query("delete from commerce.slot_holds where expires_at < now()")
  await query(
    `update commerce.slot_holds
     set expires_at = now() + ($2 || ' minutes')::interval
     where cart_id = $1 and expires_at > now()`,
    [cartId, String(hold_minutes)]
  )
}

export async function getExistingCartId() {
  await ensureCommerce()
  const token = await readCookie(CART_COOKIE)
  if (!token) {
    return null
  }
  const existing = await query<{ id: string }>(
    "select id::text as id from commerce.carts where token_hash = $1",
    [hashToken(token)]
  )
  return existing.rows[0] ? Number(existing.rows[0].id) : null
}

export async function refreshExistingCartHolds() {
  const cartId = await getExistingCartId()
  if (cartId) {
    await refreshCartHolds(cartId)
  }
  return cartId
}

export async function getCartView(): Promise<CartView> {
  const cartId = await getOrCreateCart()
  await refreshCartHolds(cartId)
  const { shipping_cents } = await settings()
  const cart = await query<{
    fulfillment: "pickup" | "shipping" | null
    gift: boolean
    gift_recipient_name: string
    gift_recipient_email: string
    gift_message: string
    gift_card_code_hash: string | null
  }>(
    `select fulfillment, gift, gift_recipient_name, gift_recipient_email,
            gift_message, gift_card_code_hash
     from commerce.carts where id = $1`,
    [cartId]
  )
  const items = await query<{
    id: string
    product_id: string
    slug: string
    name: string
    type: "physical" | "bookable" | "gift_card"
    quantity: number
    price_cents: number
    sale_price_cents: number | null
    booking_starts_at: Date | null
    duration_minutes: number | null
    image_path: string | null
  }>(
    `select
       ci.id::text as id,
       p.id::text as product_id,
       p.slug,
       p.name,
       p.type,
       ci.quantity,
       p.price_cents,
       p.sale_price_cents,
       ci.booking_starts_at,
       p.duration_minutes,
       img.path as image_path
     from commerce.cart_items ci
     join commerce.products p on p.id = ci.product_id
     left join lateral (
       select path from commerce.product_images
       where product_id = p.id
       order by sort_order, id
       limit 1
     ) img on true
     where ci.cart_id = $1
     order by ci.id`,
    [cartId]
  )

  const mapped = items.rows.map((row) => ({
    id: Number(row.id),
    productId: Number(row.product_id),
    slug: row.slug,
    name: row.name,
    type: row.type,
    quantity: row.quantity,
    unitPriceCents: effectivePriceCents(row.price_cents, row.sale_price_cents),
    bookingStartsAt: row.booking_starts_at
      ? row.booking_starts_at.toISOString()
      : null,
    durationMinutes: row.duration_minutes,
    imagePath: row.image_path,
  }))

  const subtotalCents = mapped.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0
  )
  const hasPhysical = mapped.some((item) => item.type === "physical")
  const fulfillment = cart.rows[0]?.fulfillment ?? (hasPhysical ? "pickup" : null)
  const shippingCents =
    hasPhysical && fulfillment === "shipping" ? shipping_cents : 0

  let discountCents = 0
  let giftCardLast4: string | null = null
  const giftHash = cart.rows[0]?.gift_card_code_hash
  if (giftHash) {
    const gift = await query<{ balance_cents: number; code_last4: string }>(
      `select balance_cents, code_last4
       from commerce.gift_cards
       where code_hash = $1 and status = 'active'`,
      [giftHash]
    )
    if (gift.rows[0]) {
      giftCardLast4 = gift.rows[0].code_last4
      discountCents = Math.min(
        gift.rows[0].balance_cents,
        subtotalCents + shippingCents
      )
    }
  }

  return {
    id: cartId,
    items: mapped,
    fulfillment,
    gift: cart.rows[0]?.gift ?? false,
    giftRecipientName: cart.rows[0]?.gift_recipient_name ?? "",
    giftRecipientEmail: cart.rows[0]?.gift_recipient_email ?? "",
    giftMessage: cart.rows[0]?.gift_message ?? "",
    giftCardLast4,
    subtotalCents,
    shippingCents,
    shippingRateCents: shipping_cents,
    discountCents,
    totalCents: Math.max(0, subtotalCents + shippingCents - discountCents),
    hasPhysical,
    hasBookable: mapped.some((item) => item.type === "bookable"),
    hasGiftCard: mapped.some((item) => item.type === "gift_card"),
  }
}

export async function addCartItem(input: {
  productId: number
  quantity?: number
  bookingStartsAt?: string | null
}) {
  const cartId = await getOrCreateCart()
  const product = await getProductById(input.productId)
  if (!product || !product.published) {
    throw new Error("Aquest producte no està disponible.")
  }

  if (product.type === "physical") {
    const quantity = Math.max(1, input.quantity ?? 1)
    if ((product.stock ?? 0) < quantity) {
      throw new Error("No hi ha prou estoc d'aquest producte.")
    }
    const existing = await query<{ id: string; quantity: number }>(
      `select id::text as id, quantity
       from commerce.cart_items
       where cart_id = $1 and product_id = $2 and booking_starts_at is null`,
      [cartId, product.id]
    )
    if (existing.rows[0]) {
      await query(
        "update commerce.cart_items set quantity = quantity + $2 where id = $1",
        [Number(existing.rows[0].id), quantity]
      )
    } else {
      await query(
        `insert into commerce.cart_items (cart_id, product_id, quantity)
         values ($1, $2, $3)`,
        [cartId, product.id, quantity]
      )
    }
  } else if (product.type === "gift_card") {
    await query(
      `insert into commerce.cart_items (cart_id, product_id, quantity)
       values ($1, $2, 1)`,
      [cartId, product.id]
    )
  } else {
    if (!input.bookingStartsAt) {
      throw new Error("Tria un horari per reservar.")
    }
    if (!product.resourceId) {
      throw new Error("Aquest tractament no es pot reservar ara.")
    }
    await withTransaction(async (client) => {
      await client.query("delete from commerce.slot_holds where expires_at < now()")
      await client.query(
        "select id from commerce.resources where id = $1 for update",
        [product.resourceId]
      )
      const starts = new Date(input.bookingStartsAt as string)
      const ends = new Date(
        starts.getTime() + (product.durationMinutes ?? 60) * 60_000
      )
      const duplicate = await client.query(
        `select 1
         from commerce.cart_items
         where cart_id = $1
           and product_id = $2
           and booking_starts_at = $3`,
        [cartId, product.id, starts.toISOString()]
      )
      if (duplicate.rows[0]) {
        throw new Error("Aquest tractament ja és a la cistella en aquest horari.")
      }
      const cartOverlap = await client.query(
        `select 1
         from commerce.cart_items ci
         join commerce.products p on p.id = ci.product_id
         where ci.cart_id = $1
           and ci.booking_starts_at is not null
           and ci.booking_starts_at < $3
           and ci.booking_starts_at
             + (coalesce(p.duration_minutes, 60) || ' minutes')::interval > $2
         limit 1`,
        [cartId, starts.toISOString(), ends.toISOString()]
      )
      if (cartOverlap.rows[0]) {
        throw new Error(
          "Aquest horari se solapa amb una altra reserva de la cistella."
        )
      }
      const conflict = await client.query(
        `select 1
         from commerce.bookings
         where resource_id = $1
           and status in ('held', 'confirmed')
           and starts_at < $3
           and ends_at > $2
         union all
         select 1
         from commerce.slot_holds
         where resource_id = $1
           and expires_at > now()
           and starts_at < $3
           and ends_at > $2
         union all
         select 1
         from commerce.availability_exceptions
         where resource_id = $1
           and kind = 'closed'
           and starts_at < $3
           and ends_at > $2
         limit 1`,
        [product.resourceId, starts.toISOString(), ends.toISOString()]
      )
      if (conflict.rows[0]) {
        throw new Error("Aquest horari ja no està disponible.")
      }
      const { hold_minutes } = await settings()
      await client.query(
        `update commerce.slot_holds
         set expires_at = now() + ($2 || ' minutes')::interval
         where cart_id = $1 and expires_at > now()`,
        [cartId, String(hold_minutes)]
      )
      await client.query(
        `insert into commerce.cart_items (cart_id, product_id, quantity, booking_starts_at)
         values ($1, $2, 1, $3)`,
        [cartId, product.id, starts.toISOString()]
      )
      await client.query(
        `insert into commerce.slot_holds (
           resource_id, product_id, cart_id, starts_at, ends_at, expires_at
         ) values ($1, $2, $3, $4, $5, now() + ($6 || ' minutes')::interval)`,
        [
          product.resourceId,
          product.id,
          cartId,
          starts.toISOString(),
          ends.toISOString(),
          String(hold_minutes),
        ]
      )
    })
  }

  await query("update commerce.carts set updated_at = now() where id = $1", [
    cartId,
  ])
  return getCartView()
}

export async function updateCartItem(itemId: number, quantity: number) {
  const cartId = await getOrCreateCart()
  const item = await query<{
    id: string
    product_id: string
    type: "physical" | "bookable" | "gift_card"
    booking_starts_at: Date | null
  }>(
    `select ci.id::text as id, ci.product_id::text as product_id, p.type,
            ci.booking_starts_at
     from commerce.cart_items ci
     join commerce.products p on p.id = ci.product_id
     where ci.id = $1 and ci.cart_id = $2`,
    [itemId, cartId]
  )
  const row = item.rows[0]
  if (!row) {
    return getCartView()
  }

  if (row.type === "bookable") {
    if (quantity > 0) {
      throw new Error("Per canviar l'hora d'un tractament, treu-lo i torna a reservar.")
    }
    await withTransaction(async (client) => {
      await client.query(
        "delete from commerce.cart_items where id = $1 and cart_id = $2",
        [itemId, cartId]
      )
      if (row.booking_starts_at) {
        await client.query(
          `delete from commerce.slot_holds
           where cart_id = $1
             and product_id = $2
             and starts_at = $3`,
          [cartId, Number(row.product_id), row.booking_starts_at.toISOString()]
        )
      }
    })
    return getCartView()
  }

  if (quantity <= 0) {
    await query(
      "delete from commerce.cart_items where id = $1 and cart_id = $2",
      [itemId, cartId]
    )
  } else {
    await query(
      `update commerce.cart_items
       set quantity = $3
       where id = $1 and cart_id = $2`,
      [itemId, cartId, quantity]
    )
  }
  return getCartView()
}

export async function updateCartDetails(input: {
  fulfillment?: "pickup" | "shipping"
  gift?: boolean
  giftRecipientName?: string
  giftRecipientEmail?: string
  giftMessage?: string
  giftCardCode?: string
}) {
  const cartId = await getOrCreateCart()
  let giftHash: string | null | undefined
  if (input.giftCardCode !== undefined) {
    const code = input.giftCardCode.trim().toUpperCase()
    giftHash = code ? sha256(code) : null
    if (giftHash) {
      const gift = await query(
        `select 1 from commerce.gift_cards
         where code_hash = $1 and status = 'active' and balance_cents > 0`,
        [giftHash]
      )
      if (!gift.rows[0]) {
        throw new Error("El codi de la targeta regal no és vàlid.")
      }
    }
  }

  await query(
    `update commerce.carts set
       fulfillment = coalesce($2, fulfillment),
       gift = coalesce($3, gift),
       gift_recipient_name = coalesce($4, gift_recipient_name),
       gift_recipient_email = coalesce($5, gift_recipient_email),
       gift_message = coalesce($6, gift_message),
       gift_card_code_hash = case when $7::boolean then $8 else gift_card_code_hash end,
       updated_at = now()
     where id = $1`,
    [
      cartId,
      input.fulfillment ?? null,
      input.gift ?? null,
      input.giftRecipientName ?? null,
      input.giftRecipientEmail ?? null,
      input.giftMessage ?? null,
      input.giftCardCode !== undefined,
      giftHash ?? null,
    ]
  )
  return getCartView()
}

export async function clearCart(cartId: number) {
  await query("delete from commerce.slot_holds where cart_id = $1", [cartId])
  await query("delete from commerce.cart_items where cart_id = $1", [cartId])
}
