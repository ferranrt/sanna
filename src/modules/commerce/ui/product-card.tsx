import Link from "next/link"

import { formatCents, effectivePriceCents } from "@/shared/domain/money"
import {
  productHref,
  type CatalogProduct,
} from "@/modules/catalog/domain/product"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import { Badge } from "@/shared/ui/badge"

export function ProductCard({ product }: { product: CatalogProduct }) {
  const price = effectivePriceCents(product.priceCents, product.salePriceCents)
  const onSale =
    product.salePriceCents != null && product.salePriceCents < product.priceCents
  const outOfStock = product.stock != null && product.stock <= 0
  const lowStock =
    product.stock != null &&
    product.lowStockThreshold != null &&
    product.stock > 0 &&
    product.stock <= product.lowStockThreshold
  const badge = outOfStock
    ? "Sense estoc"
    : onSale
      ? "Oferta"
      : lowStock
        ? "Queden poques"
        : null
  const category = product.categories[0]?.name
  const detail = product.durationMinutes
    ? `${product.durationMinutes} min`
    : product.summary

  return (
    <Link
      href={productHref(product)}
      className="group flex h-full flex-col gap-3 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="relative overflow-hidden rounded-xl">
        {product.imagePath ? (
          <LandingPicture
            src={product.imagePath}
            alt={product.imageAlt}
            aspect="square"
            className="rounded-xl border-0 transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="aspect-square rounded-xl bg-muted" />
        )}
        {badge ? (
          <Badge className="absolute top-3 left-3" variant="secondary">
            {badge}
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <p className="min-h-5 text-sm text-muted-foreground">
          {category ?? "\u00a0"}
        </p>
        <h2 className="line-clamp-2 font-sans text-base leading-snug font-medium">
          {product.name}
        </h2>
        <div className="mt-auto flex flex-col gap-1 pt-2">
          <p className="line-clamp-1 min-h-5 text-sm text-muted-foreground">
            {detail}
          </p>
          <p className="text-sm font-medium">
            {onSale ? (
              <>
                <span className="mr-2 text-muted-foreground line-through">
                  {formatCents(product.priceCents)}
                </span>
                {formatCents(price)}
              </>
            ) : (
              formatCents(price)
            )}
          </p>
        </div>
      </div>
    </Link>
  )
}
