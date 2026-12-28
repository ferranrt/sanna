export type ProductType = "physical" | "bookable" | "gift_card"

export type CatalogProduct = {
  id: number
  slug: string
  type: ProductType
  name: string
  summary: string
  description: string
  extraInfo: string
  priceCents: number
  salePriceCents: number | null
  durationMinutes: number | null
  resourceId: number | null
  allowPayAtCenter: boolean
  pickupEnabled: boolean
  shippingEnabled: boolean
  published: boolean
  metadata: Record<string, unknown>
  stock: number | null
  lowStockThreshold: number | null
  imagePath: string | null
  imageAlt: string
  categories: { slug: string; name: string }[]
}

export function productHref(product: Pick<CatalogProduct, "slug" | "type">) {
  if (product.type === "bookable") {
    return `/reserva/${product.slug}/`
  }
  return `/botiga/${product.slug}/`
}
