import fs from "fs"
import path from "path"

import { query } from "@/shared/infrastructure/postgres"
import { seedCategories, seedProducts } from "@/modules/catalog/infrastructure/seed-data"

let ready: Promise<void> | null = null

async function applySchema() {
  const sql = fs.readFileSync(
    path.resolve(process.cwd(), "scripts/commerce-schema.sql"),
    "utf8"
  )
  await query(sql)
}

async function seedIfEmpty() {
  const existing = await query<{ count: string }>(
    "select count(*)::text as count from commerce.products"
  )
  if (Number(existing.rows[0]?.count ?? 0) > 0) {
    return
  }

  const resource = await query<{ id: string }>(
    "select id::text as id from commerce.resources where slug = 'agenda-sanna'"
  )
  const resourceId = Number(resource.rows[0]?.id)

  for (const category of seedCategories) {
    await query(
      `insert into commerce.categories (slug, name, kind, sort_order)
       values ($1, $2, $3, $4)
       on conflict (slug) do nothing`,
      [category.slug, category.name, category.kind, category.sortOrder]
    )
  }

  for (const product of seedProducts) {
    const inserted = await query<{ id: string }>(
      `insert into commerce.products (
         slug, type, name, summary, description, extra_info, price_cents,
         duration_minutes, resource_id, allow_pay_at_center, pickup_enabled,
         shipping_enabled, metadata
       ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::jsonb)
       returning id::text as id`,
      [
        product.slug,
        product.type,
        product.name,
        product.summary,
        product.description,
        product.extraInfo,
        product.priceCents,
        product.durationMinutes,
        product.type === "bookable" ? resourceId : null,
        product.allowPayAtCenter,
        product.pickupEnabled,
        product.shippingEnabled,
        JSON.stringify(product.metadata),
      ]
    )
    const productId = Number(inserted.rows[0]?.id)
    await query(
      `insert into commerce.product_images (product_id, path, alt, sort_order)
       values ($1, $2, $3, 0)`,
      [productId, product.imagePath, product.imageAlt]
    )
    if (product.stock != null) {
      await query(
        `insert into commerce.inventory (product_id, stock, low_stock_threshold)
         values ($1, $2, 3)`,
        [productId, product.stock]
      )
    }
    for (const categorySlug of product.categorySlugs) {
      await query(
        `insert into commerce.product_categories (product_id, category_id)
         select $1, id from commerce.categories where slug = $2
         on conflict do nothing`,
        [productId, categorySlug]
      )
    }
  }

  const hours = [
    [2, "10:00", "19:00"],
    [3, "10:00", "19:00"],
    [4, "10:00", "19:00"],
    [5, "10:00", "19:00"],
    [6, "10:00", "14:00"],
  ] as const
  for (const [weekday, opens, closes] of hours) {
    await query(
      `insert into commerce.weekly_hours (resource_id, weekday, opens_at, closes_at)
       values ($1, $2, $3, $4)
       on conflict do nothing`,
      [resourceId, weekday, opens, closes]
    )
  }
}

async function syncSeedImages() {
  for (const product of seedProducts) {
    await query(
      `update commerce.product_images as img
       set path = $2,
           alt = $3
       from commerce.products as p
       where img.product_id = p.id
         and p.slug = $1
         and img.sort_order = 0
         and (img.path is distinct from $2 or img.alt is distinct from $3)`,
      [product.slug, product.imagePath, product.imageAlt]
    )
  }
}

export async function ensureCommerce() {
  if (!ready) {
    ready = (async () => {
      await applySchema()
      await seedIfEmpty()
      await syncSeedImages()
    })().catch((error) => {
      ready = null
      throw error
    })
  }
  await ready
}
