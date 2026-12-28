import { query, withTransaction } from "@/shared/infrastructure/postgres"
import {
  giftCardCode,
  publicOrderId,
  sha256,
} from "@/shared/infrastructure/crypto"
import { formatCents } from "@/shared/domain/money"
import { site } from "@/modules/site/domain/site"
import {
  clearCart,
  getCartView,
} from "@/modules/commerce/infrastructure/cart-repo"
import { sendCommerceEmail } from "@/modules/commerce/infrastructure/mail"
import { issueReviewInvites } from "@/modules/reviews/application/reviews"
import { stripePayments } from "@/modules/commerce/infrastructure/payments/stripe"
import { upsertGuestCustomer } from "@/modules/accounts/infrastructure/session-repo"

export type CheckoutInput = {
  name: string
  email: string
  phone: string
  paymentMethod: "stripe" | "center"
  fulfillment?: "pickup" | "shipping"
  shippingName?: string
  shippingAddress?: string
  shippingCity?: string
  shippingPostalCode?: string
  gift?: boolean
  giftRecipientName?: string
  giftRecipientEmail?: string
  giftMessage?: string
}

function serverUrl() {
  return (
    process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, "") ||
    "http://localhost:3000"
  )
}

export async function placeOrder(input: CheckoutInput) {
  const cart = await getCartView()
  if (cart.items.length === 0) {
    throw new Error("La cistella és buida.")
  }
  if (!input.name.trim() || !input.email.trim() || !input.phone.trim()) {
    throw new Error("Cal el nom, el correu i el telèfon.")
  }
  if (cart.hasPhysical && input.fulfillment === "shipping") {
    if (
      !input.shippingAddress?.trim() ||
      !input.shippingCity?.trim() ||
      !input.shippingPostalCode?.trim()
    ) {
      throw new Error("Cal l'adreça d'enviament.")
    }
  }
  if (cart.hasBookable) {
    const missingSlot = cart.items.find(
      (item) => item.type === "bookable" && !item.bookingStartsAt
    )
    if (missingSlot) {
      throw new Error("Cada tractament de la cistella necessita un horari.")
    }
  }
  if (
    input.paymentMethod === "center" &&
    (cart.hasPhysical || cart.hasGiftCard || cart.totalCents === 0)
  ) {
    if (cart.hasPhysical || cart.hasGiftCard) {
      throw new Error(
        "El pagament al centre només és possible quan la comanda només té tractaments."
      )
    }
  }
  if (input.paymentMethod === "stripe" && cart.totalCents > 0) {
    if (!process.env.STRIPE_SECRET_KEY?.trim()) {
      throw new Error(
        "El pagament en línia encara no està configurat. Si la comanda només té tractaments, pots reservar i pagar al centre."
      )
    }
  }

  const customerId = await upsertGuestCustomer({
    email: input.email,
    phone: input.phone,
    name: input.name,
  })
  const publicId = publicOrderId()
  const payAtCenter = input.paymentMethod === "center"
  const fullyCovered = cart.totalCents === 0
  const status = payAtCenter
    ? "pay_at_center"
    : fullyCovered
      ? "paid"
      : "pending_payment"

  const orderId = await withTransaction(async (client) => {
    const order = await client.query<{ id: string }>(
      `insert into commerce.orders (
         public_id, customer_id, email, phone, name, status, fulfillment,
         shipping_name, shipping_address, shipping_city, shipping_postal_code,
         gift, gift_recipient_name, gift_recipient_email, gift_message,
         subtotal_cents, shipping_cents, discount_cents, total_cents, payment_method
       ) values (
         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20
       ) returning id::text as id`,
      [
        publicId,
        customerId,
        input.email.toLowerCase(),
        input.phone,
        input.name,
        status,
        cart.hasPhysical ? (input.fulfillment ?? "pickup") : "none",
        input.shippingName ?? "",
        input.shippingAddress ?? "",
        input.shippingCity ?? "",
        input.shippingPostalCode ?? "",
        input.gift ?? cart.gift,
        input.giftRecipientName ?? cart.giftRecipientName,
        input.giftRecipientEmail ?? cart.giftRecipientEmail,
        input.giftMessage ?? cart.giftMessage,
        cart.subtotalCents,
        cart.shippingCents,
        cart.discountCents,
        cart.totalCents,
        fullyCovered ? "gift_card" : input.paymentMethod,
      ]
    )
    const id = Number(order.rows[0].id)
    const reserved: { start: number; end: number }[] = []
    const bookableItems = cart.items.filter(
      (item) => item.type === "bookable" && item.bookingStartsAt
    )
    const resourceIds = new Set<number>()
    for (const item of bookableItems) {
      const product = await client.query<{ resource_id: string | null }>(
        "select resource_id::text as resource_id from commerce.products where id = $1",
        [item.productId]
      )
      const resourceId = Number(product.rows[0]?.resource_id)
      if (!resourceId) {
        throw new Error(`El tractament ${item.name} no es pot reservar ara.`)
      }
      resourceIds.add(resourceId)
    }
    for (const resourceId of [...resourceIds].sort((a, b) => a - b)) {
      await client.query(
        "select id from commerce.resources where id = $1 for update",
        [resourceId]
      )
    }

    for (const item of bookableItems) {
      if (item.bookingStartsAt) {
        const product = await client.query<{
          duration_minutes: number
          resource_id: string
        }>(
          "select duration_minutes, resource_id::text as resource_id from commerce.products where id = $1",
          [item.productId]
        )
        const resourceId = Number(product.rows[0]?.resource_id)
        const starts = new Date(item.bookingStartsAt)
        const ends = new Date(
          starts.getTime() + (product.rows[0]?.duration_minutes ?? 60) * 60_000
        )
        const overlapsOrder = reserved.some(
          (slot) => starts.getTime() < slot.end && ends.getTime() > slot.start
        )
        if (overlapsOrder) {
          throw new Error(
            "Hi ha dues reserves de la cistella que se solapen. Treu-ne una i tria un altre horari."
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
             and cart_id is distinct from $4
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
          [resourceId, starts.toISOString(), ends.toISOString(), cart.id]
        )
        if (conflict.rows[0]) {
          throw new Error(
            `L'horari de ${item.name} ja no està disponible. Torna a triar dia i hora.`
          )
        }
        reserved.push({ start: starts.getTime(), end: ends.getTime() })
      }
    }

    for (const item of cart.items) {
      await client.query(
        `insert into commerce.order_items (
           order_id, product_id, name, product_type, quantity, unit_price_cents, booking_starts_at
         ) values ($1,$2,$3,$4,$5,$6,$7)`,
        [
          id,
          item.productId,
          item.name,
          item.type,
          item.quantity,
          item.unitPriceCents,
          item.bookingStartsAt,
        ]
      )

      if (item.type === "physical") {
        const stock = await client.query<{ stock: number }>(
          `update commerce.inventory
           set stock = stock - $2
           where product_id = $1 and stock >= $2
           returning stock`,
          [item.productId, item.quantity]
        )
        if (!stock.rows[0]) {
          throw new Error(`No hi ha prou estoc de ${item.name}.`)
        }
      }

      if (item.type === "bookable" && item.bookingStartsAt) {
        const product = await client.query<{
          duration_minutes: number
          resource_id: string
        }>(
          "select duration_minutes, resource_id::text as resource_id from commerce.products where id = $1",
          [item.productId]
        )
        const starts = new Date(item.bookingStartsAt)
        const ends = new Date(
          starts.getTime() + (product.rows[0].duration_minutes ?? 60) * 60_000
        )
        await client.query(
          `insert into commerce.bookings (
             order_id, product_id, resource_id, customer_id, starts_at, ends_at, status, payment_status
           ) values ($1,$2,$3,$4,$5,$6,$7,$8)`,
          [
            id,
            item.productId,
            Number(product.rows[0].resource_id),
            customerId,
            starts.toISOString(),
            ends.toISOString(),
            payAtCenter || fullyCovered ? "confirmed" : "held",
            payAtCenter ? "pay_at_center" : fullyCovered ? "paid" : "unpaid",
          ]
        )
      }
    }

    if (cart.discountCents > 0) {
      const cartRow = await client.query<{ gift_card_code_hash: string | null }>(
        "select gift_card_code_hash from commerce.carts where id = $1",
        [cart.id]
      )
      const hash = cartRow.rows[0]?.gift_card_code_hash
      if (hash) {
        const gift = await client.query<{ id: string; balance_cents: number }>(
          `update commerce.gift_cards
           set balance_cents = balance_cents - $2,
               status = case when balance_cents - $2 <= 0 then 'redeemed' else status end
           where code_hash = $1 and status = 'active' and balance_cents >= $2
           returning id::text as id, balance_cents`,
          [hash, cart.discountCents]
        )
        if (!gift.rows[0]) {
          throw new Error("La targeta regal ja no té saldo suficient.")
        }
        await client.query(
          `insert into commerce.gift_card_ledger (gift_card_id, order_id, amount_cents)
           values ($1, $2, $3)`,
          [Number(gift.rows[0].id), id, -cart.discountCents]
        )
      }
    }

    await client.query("delete from commerce.slot_holds where cart_id = $1", [
      cart.id,
    ])
    return id
  })

  await clearCart(cart.id)

  if (payAtCenter || fullyCovered) {
    await fulfillPaidOrder(orderId, { issueGiftCards: true })
    return {
      publicId,
      redirectUrl: `${serverUrl()}/comanda/${publicId}/`,
    }
  }

  const payment = await stripePayments.createCheckout({
    orderPublicId: publicId,
    amountCents: cart.totalCents,
    email: input.email,
    successUrl: `${serverUrl()}/comanda/${publicId}/?pagament=ok`,
    cancelUrl: `${serverUrl()}/checkout/?cancel=1`,
  })

  await query(
    `insert into commerce.payments (order_id, provider, provider_ref, status, amount_cents)
     values ($1, $2, $3, 'pending', $4)`,
    [orderId, payment.provider, payment.providerRef, cart.totalCents]
  )

  return { publicId, redirectUrl: payment.redirectUrl }
}

export async function fulfillPaidOrder(
  orderId: number,
  options?: { issueGiftCards?: boolean }
) {
  const order = await query<{
    id: string
    public_id: string
    email: string
    name: string
    gift: boolean
    gift_recipient_email: string
    gift_recipient_name: string
    gift_message: string
    total_cents: number
    status: string
  }>(
    `select id::text as id, public_id, email, name, gift, gift_recipient_email,
            gift_recipient_name, gift_message, total_cents, status
     from commerce.orders where id = $1`,
    [orderId]
  )
  const row = order.rows[0]
  if (!row) {
    return
  }

  await query(
    `update commerce.orders
     set status = case when status = 'pay_at_center' then status else 'paid' end,
         updated_at = now()
     where id = $1`,
    [orderId]
  )
  await query(
    `update commerce.bookings
     set status = 'confirmed',
         payment_status = case when payment_status = 'pay_at_center' then payment_status else 'paid' end
     where order_id = $1 and status in ('held', 'confirmed')`,
    [orderId]
  )
  await query(
    `update commerce.payments
     set status = 'paid', updated_at = now()
     where order_id = $1 and status = 'pending'`,
    [orderId]
  )

  if (options?.issueGiftCards !== false) {
    const items = await query<{
      product_type: string
      unit_price_cents: number
      quantity: number
    }>(
      "select product_type, unit_price_cents, quantity from commerce.order_items where order_id = $1",
      [orderId]
    )
    for (const item of items.rows) {
      if (item.product_type !== "gift_card") {
        continue
      }
      for (let i = 0; i < item.quantity; i += 1) {
        const code = giftCardCode()
        await query(
          `insert into commerce.gift_cards (
             code_hash, code_last4, code_plain, initial_cents, balance_cents, purchaser_email,
             recipient_email, recipient_name, message, order_id, status
           ) values ($1,$2,$3,$4,$4,$5,$6,$7,$8,$9,'active')`,
          [
            sha256(code),
            code.slice(-4),
            code,
            item.unit_price_cents,
            row.email,
            row.gift_recipient_email || row.email,
            row.gift_recipient_name || row.name,
            row.gift_message,
            orderId,
          ]
        )
        const recipient = row.gift_recipient_email || row.email
        await sendCommerceEmail({
          to: recipient,
          subject: "La teva targeta regal Sanna",
          text: `Hola${row.gift_recipient_name ? ` ${row.gift_recipient_name}` : ""},

Tens una targeta regal de Sanna Benestar per ${formatCents(item.unit_price_cents)}.
Codi: ${code}
${row.gift_message ? `\nMissatge: ${row.gift_message}\n` : ""}
Pots canviar-la a ${site.url}/botiga/ o en una reserva.

${site.legalName}`,
        })
      }
    }
  }

  await sendCommerceEmail({
    to: row.email,
    subject: `Comanda ${row.public_id} · Sanna Benestar`,
    text: `Hola ${row.name},

Hem registrat la comanda ${row.public_id}.
Import: ${formatCents(row.total_cents)}

Si tens cap dubte, escriu-nos a ${site.email} o truca al ${site.phoneDisplay}.

${site.legalName}`,
  })

  const bookings = await query<{ starts_at: Date; name: string }>(
    `select b.starts_at, p.name
     from commerce.bookings b
     left join commerce.products p on p.id = b.product_id
     where b.order_id = $1`,
    [orderId]
  )
  for (const booking of bookings.rows) {
    await sendCommerceEmail({
      to: row.email,
      subject: "Recordatori de la teva cita a Sanna",
      text: `Hola ${row.name},

Et recordem la cita de ${booking.name} el ${new Intl.DateTimeFormat("ca-ES", {
        timeZone: "Europe/Madrid",
        dateStyle: "full",
        timeStyle: "short",
      }).format(booking.starts_at)}.

Si no pots venir, avisa'ns amb un mínim de 24 hores.

${site.legalName}`,
    })
  }

  await issueReviewInvites(orderId)
}

export async function markOrderPaidByProviderRef(providerRef: string) {
  const payment = await query<{ order_id: string }>(
    `select order_id::text as order_id
     from commerce.payments
     where provider_ref = $1`,
    [providerRef]
  )
  if (!payment.rows[0]) {
    return
  }
  await fulfillPaidOrder(Number(payment.rows[0].order_id))
}

export async function getOrderByPublicId(publicId: string) {
  const order = await query<{
    public_id: string
    name: string
    email: string
    status: string
    total_cents: number
    payment_method: string
    fulfillment: string | null
  }>(
    `select public_id, name, email, status, total_cents, payment_method, fulfillment
     from commerce.orders where public_id = $1`,
    [publicId]
  )
  if (!order.rows[0]) {
    return null
  }
  const items = await query<{
    name: string
    quantity: number
    unit_price_cents: number
    booking_starts_at: Date | null
  }>(
    `select oi.name, oi.quantity, oi.unit_price_cents, oi.booking_starts_at
     from commerce.order_items oi
     join commerce.orders o on o.id = oi.order_id
     where o.public_id = $1`,
    [publicId]
  )
  const gifts = await query<{
    code_last4: string
    code_plain: string | null
    initial_cents: number
  }>(
    `select g.code_last4, g.code_plain, g.initial_cents
     from commerce.gift_cards g
     join commerce.orders o on o.id = g.order_id
     where o.public_id = $1`,
    [publicId]
  )
  return {
    ...order.rows[0],
    items: items.rows,
    giftCards: gifts.rows,
  }
}
