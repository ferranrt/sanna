import { query } from "@/shared/infrastructure/postgres"
import type { CatalogProduct, ProductType } from "@/modules/catalog/domain/product"
import { ensureCommerce } from "@/modules/commerce/infrastructure/ensure-commerce"

type ProductRow = {
  id: string
  slug: string
  type: ProductType
  name: string
  summary: string
  description: string
  extra_info: string
  price_cents: number
  sale_price_cents: number | null
  duration_minutes: number | null
  resource_id: string | null
  allow_pay_at_center: boolean
  pickup_enabled: boolean
  shipping_enabled: boolean
  published: boolean
  metadata: Record<string, unknown>
  stock: number | null
  low_stock_threshold: number | null
  image_path: string | null
  image_alt: string | null
  categories: { slug: string; name: string }[] | null
}

function mapProduct(row: ProductRow): CatalogProduct {
  return {
    id: Number(row.id),
    slug: row.slug,
    type: row.type,
    name: row.name,
    summary: row.summary,
    description: row.description,
    extraInfo: row.extra_info,
    priceCents: row.price_cents,
    salePriceCents: row.sale_price_cents,
    durationMinutes: row.duration_minutes,
    resourceId: row.resource_id ? Number(row.resource_id) : null,
    allowPayAtCenter: row.allow_pay_at_center,
    pickupEnabled: row.pickup_enabled,
    shippingEnabled: row.shipping_enabled,
    published: row.published,
    metadata: row.metadata ?? {},
    stock: row.stock,
    lowStockThreshold: row.low_stock_threshold,
    imagePath: row.image_path,
    imageAlt: row.image_alt ?? row.name,
    categories: row.categories ?? [],
  }
}

const productSelect = `
  select
    p.id::text as id,
    p.slug,
    p.type,
    p.name,
    p.summary,
    p.description,
    p.extra_info,
    p.price_cents,
    p.sale_price_cents,
    p.duration_minutes,
    p.resource_id::text as resource_id,
    p.allow_pay_at_center,
    p.pickup_enabled,
    p.shipping_enabled,
    p.published,
    p.metadata,
    i.stock,
    i.low_stock_threshold,
    img.path as image_path,
    img.alt as image_alt,
    coalesce(
      json_agg(json_build_object('slug', c.slug, 'name', c.name) order by c.sort_order)
        filter (where c.id is not null),
      '[]'::json
    ) as categories
  from commerce.products p
  left join commerce.inventory i on i.product_id = p.id
  left join lateral (
    select path, alt
    from commerce.product_images
    where product_id = p.id
    order by sort_order, id
    limit 1
  ) img on true
  left join commerce.product_categories pc on pc.product_id = p.id
  left join commerce.categories c on c.id = pc.category_id
`

export async function listProducts(filters?: {
  type?: ProductType
  category?: string
  publishedOnly?: boolean
}) {
  await ensureCommerce()
  const clauses = ["true"]
  const params: unknown[] = []
  if (filters?.publishedOnly !== false) {
    clauses.push("p.published = true")
  }
  if (filters?.type) {
    params.push(filters.type)
    clauses.push(`p.type = $${params.length}`)
  }
  if (filters?.category) {
    params.push(filters.category)
    clauses.push(`exists (
      select 1 from commerce.product_categories pc2
      join commerce.categories c2 on c2.id = pc2.category_id
      where pc2.product_id = p.id and c2.slug = $${params.length}
    )`)
  }

  const result = await query<ProductRow>(
    `${productSelect}
     where ${clauses.join(" and ")}
     group by p.id, i.stock, i.low_stock_threshold, img.path, img.alt
     order by p.name`,
    params
  )
  return result.rows.map(mapProduct)
}

export async function getProductBySlug(slug: string, publishedOnly = true) {
  await ensureCommerce()
  const result = await query<ProductRow>(
    `${productSelect}
     where p.slug = $1 ${publishedOnly ? "and p.published = true" : ""}
     group by p.id, i.stock, i.low_stock_threshold, img.path, img.alt`,
    [slug]
  )
  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function getProductById(id: number) {
  await ensureCommerce()
  const result = await query<ProductRow>(
    `${productSelect}
     where p.id = $1
     group by p.id, i.stock, i.low_stock_threshold, img.path, img.alt`,
    [id]
  )
  return result.rows[0] ? mapProduct(result.rows[0]) : null
}

export async function listCrossSells(productId: number) {
  await ensureCommerce()
  const result = await query<ProductRow>(
    `${productSelect}
     join commerce.product_cross_sells x on x.related_product_id = p.id
     where x.product_id = $1 and p.published = true
     group by p.id, i.stock, i.low_stock_threshold, img.path, img.alt
     order by p.name`,
    [productId]
  )
  if (result.rows.length > 0) {
    return result.rows.map(mapProduct)
  }

  const fallback = await query<ProductRow>(
    `${productSelect}
     where p.published = true
       and p.id <> $1
       and p.type <> (select type from commerce.products where id = $1)
     group by p.id, i.stock, i.low_stock_threshold, img.path, img.alt
     order by p.name
     limit 3`,
    [productId]
  )
  return fallback.rows.map(mapProduct)
}

export async function listCategories() {
  await ensureCommerce()
  const result = await query<{ slug: string; name: string; kind: string }>(
    "select slug, name, kind from commerce.categories order by sort_order, name"
  )
  return result.rows
}
