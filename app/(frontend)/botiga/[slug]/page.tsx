import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { getProductBySlug, listCrossSells } from "@/modules/catalog/infrastructure/catalog-repo"
import { ProductBuyPanel } from "@/modules/commerce/ui/product-buy-panel"
import { ProductCard } from "@/modules/commerce/ui/product-card"
import { listApprovedReviews } from "@/modules/reviews/application/reviews"
import { formatCents, effectivePriceCents } from "@/shared/domain/money"
import { site } from "@/modules/site/domain/site"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import { Badge } from "@/shared/ui/badge"
import { Separator } from "@/shared/ui/separator"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  return {
    title: product?.name ?? "Producte",
    description: product?.summary,
    alternates: { canonical: `/botiga/${slug}/` },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product || product.type === "bookable") {
    notFound()
  }
  const [reviews, crossSells] = await Promise.all([
    listApprovedReviews(product.id),
    listCrossSells(product.id),
  ])
  const price = effectivePriceCents(product.priceCents, product.salePriceCents)
  const onSale =
    product.salePriceCents != null && product.salePriceCents < product.priceCents
  const outOfStock = product.stock != null && product.stock <= 0
  const lowStock =
    product.stock != null &&
    product.lowStockThreshold != null &&
    product.stock > 0 &&
    product.stock <= product.lowStockThreshold
  const priceLabel = formatCents(price)

  return (
    <div className="container-sanna py-8 pb-28 lg:py-12 lg:pb-12">
      <nav aria-label="Camí" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/botiga/" className="hover:text-foreground">
              Botiga
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {product.imagePath ? (
          <LandingPicture
            src={product.imagePath}
            alt={product.imageAlt}
            aspect="square"
            className="rounded-xl border-0"
          />
        ) : (
          <div className="aspect-square rounded-xl bg-muted" />
        )}

        <div className="flex flex-col gap-5 lg:sticky lg:top-24">
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl leading-tight">{product.name}</h1>
            <p className="text-xl">
              {onSale ? (
                <>
                  <span className="mr-2 text-muted-foreground line-through">
                    {formatCents(product.priceCents)}
                  </span>
                  {priceLabel}
                </>
              ) : (
                priceLabel
              )}
            </p>
            <p className="leading-relaxed text-muted-foreground">{product.summary}</p>
          </div>

          {outOfStock ? (
            <Badge variant="destructive">Sense estoc</Badge>
          ) : lowStock ? (
            <Badge variant="secondary">Queden poques unitats</Badge>
          ) : null}

          <ProductBuyPanel
            productId={product.id}
            priceLabel={priceLabel}
            disabled={outOfStock}
          />

          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {product.pickupEnabled ? (
              <li>Recollida gratuïta a {site.address.full}</li>
            ) : null}
            {product.shippingEnabled ? <li>Enviament disponible</li> : null}
            {product.type === "gift_card" ? (
              <li>El codi arriba per correu després del pagament.</li>
            ) : null}
          </ul>
        </div>
      </div>

      <section className="mt-12 max-w-2xl">
        <h2 className="text-2xl">Descripció</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        {product.extraInfo ? (
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {product.extraInfo}
          </p>
        ) : null}
      </section>

      {reviews.length > 0 ? (
        <section className="mt-12">
          <h2 className="text-2xl">Valoracions</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {reviews.map((review, index) => (
              <li key={`${review.author_name}-${index}`}>
                <p className="font-medium">
                  {review.author_name} · {review.rating}/5
                </p>
                <p className="mt-1 text-muted-foreground">{review.body}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {crossSells.length > 0 ? (
        <section className="mt-12">
          <Separator className="mb-8" />
          <h2 className="text-2xl">També et pot anar bé</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
            {crossSells.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
