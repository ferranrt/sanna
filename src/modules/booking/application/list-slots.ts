import { query } from "@/shared/infrastructure/postgres"
import { getProductBySlug } from "@/modules/catalog/infrastructure/catalog-repo"
import { ensureCommerce } from "@/modules/commerce/infrastructure/ensure-commerce"
import { refreshExistingCartHolds } from "@/modules/commerce/infrastructure/cart-repo"

function atZone(date: string, time: string) {
  const wall = time.slice(0, 5)
  for (const offset of ["+01:00", "+02:00"]) {
    const instant = new Date(`${date}T${wall}:00${offset}`)
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(instant)
    const hour = parts.find((part) => part.type === "hour")?.value
    const minute = parts.find((part) => part.type === "minute")?.value
    if (`${hour}:${minute}` === wall) {
      return instant
    }
  }
  return new Date(`${date}T${wall}:00+01:00`)
}

function ymd(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date)
}

function weekdayInMadrid(date: Date) {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Madrid",
    weekday: "short",
  }).format(date)
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday)
}

export async function listSlots(slug: string, day: string) {
  await ensureCommerce()
  const product = await getProductBySlug(slug)
  if (!product || product.type !== "bookable" || !product.resourceId) {
    return []
  }

  await query("delete from commerce.slot_holds where expires_at < now()")
  const cartId = await refreshExistingCartHolds()

  const hours = await query<{ opens_at: string; closes_at: string }>(
    `select opens_at::text as opens_at, closes_at::text as closes_at
     from commerce.weekly_hours
     where resource_id = $1 and weekday = $2
     order by opens_at`,
    [product.resourceId, weekdayInMadrid(atZone(day, "12:00"))]
  )

  const duration = product.durationMinutes ?? 60
  const slots: { startsAt: string; label: string }[] = []

  for (const window of hours.rows) {
    let cursor = atZone(day, window.opens_at.slice(0, 5))
    const close = atZone(day, window.closes_at.slice(0, 5))
    while (cursor.getTime() + duration * 60_000 <= close.getTime()) {
      slots.push({
        startsAt: cursor.toISOString(),
        label: new Intl.DateTimeFormat("ca-ES", {
          timeZone: "Europe/Madrid",
          hour: "2-digit",
          minute: "2-digit",
        }).format(cursor),
      })
      cursor = new Date(cursor.getTime() + 15 * 60_000)
    }
  }

  const rangeStart = atZone(day, "00:00")
  const rangeEnd = new Date(rangeStart.getTime() + 24 * 60 * 60_000)
  const busy = await query<{ starts_at: Date; ends_at: Date }>(
    `select starts_at, ends_at from commerce.bookings
     where resource_id = $1
       and status in ('held', 'confirmed')
       and starts_at < $3 and ends_at > $2
     union all
     select starts_at, ends_at from commerce.slot_holds
     where resource_id = $1
       and expires_at > now()
       and starts_at < $3 and ends_at > $2
     union all
     select starts_at, ends_at from commerce.availability_exceptions
     where resource_id = $1
       and kind = 'closed'
       and starts_at < $3 and ends_at > $2
     union all
     select
       ci.booking_starts_at as starts_at,
       ci.booking_starts_at
         + (coalesce(p.duration_minutes, 60) || ' minutes')::interval as ends_at
     from commerce.cart_items ci
     join commerce.products p on p.id = ci.product_id
     where $4::bigint is not null
       and ci.cart_id = $4
       and p.resource_id = $1
       and ci.booking_starts_at is not null
       and ci.booking_starts_at < $3
       and ci.booking_starts_at
         + (coalesce(p.duration_minutes, 60) || ' minutes')::interval > $2`,
    [
      product.resourceId,
      rangeStart.toISOString(),
      rangeEnd.toISOString(),
      cartId,
    ]
  )

  const now = Date.now()
  return slots.filter((slot) => {
    const start = new Date(slot.startsAt).getTime()
    const end = start + duration * 60_000
    if (start < now + 60 * 60_000) {
      return false
    }
    return !busy.rows.some((block) => {
      const blockStart = new Date(block.starts_at).getTime()
      const blockEnd = new Date(block.ends_at).getTime()
      return start < blockEnd && end > blockStart
    })
  })
}

export function upcomingDays(count = 14) {
  const days: string[] = []
  const now = new Date()
  for (let i = 0; i < count; i += 1) {
    const date = new Date(now.getTime() + i * 24 * 60 * 60_000)
    days.push(ymd(date))
  }
  return days
}

export async function listBookableDays(resourceId: number, count = 21) {
  await ensureCommerce()
  const hours = await query<{ weekday: number }>(
    `select distinct weekday from commerce.weekly_hours where resource_id = $1`,
    [resourceId]
  )
  const open = new Set(hours.rows.map((row) => Number(row.weekday)))
  return upcomingDays(count).filter((day) =>
    open.has(weekdayInMadrid(atZone(day, "12:00")))
  )
}
