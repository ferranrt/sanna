import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getProductBySlug, listCrossSells } from "@/modules/catalog/infrastructure/catalog-repo"
import { listBookableDays } from "@/modules/booking/application/list-slots"
import { SlotPicker } from "@/modules/booking/ui/slot-picker"
import { ProductCard } from "@/modules/commerce/ui/product-card"
import { listApprovedReviews } from "@/modules/reviews/application/reviews"
import { formatCents, effectivePriceCents } from "@/shared/domain/money"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/accordion"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  return {
    title: product ? `Reservar ${product.name}` : "Reserva",
    description: product
      ? `Reserva ${product.name} a Sanna Benestar, Palamós. Tria dia i hora, i paga en línia o al centre.`
      : "Reserva un tractament a Sanna Benestar, Palamós.",
    alternates: { canonical: `/reserva/${slug}/` },
  }
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product || product.type !== "bookable" || !product.resourceId) {
    notFound()
  }
  const [reviews, crossSells, days] = await Promise.all([
    listApprovedReviews(product.id),
    listCrossSells(product.id),
    listBookableDays(product.resourceId),
  ])

  return (
    <div className="container-sanna py-12">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Reserva</p>
      <h1 className="mt-3 text-4xl">{product.name}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{product.description}</p>
      <p className="mt-3 text-primary">
        {product.durationMinutes} min ·{" "}
        {formatCents(effectivePriceCents(product.priceCents, product.salePriceCents))}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Pots pagar en línia o al centre de Palamós.
      </p>
      <div className="mt-8">
        <SlotPicker slug={product.slug} productId={product.id} days={days} />
      </div>
      {reviews.length > 0 || crossSells.length > 0 ? (
        <Accordion className="mt-12">
          {reviews.length > 0 ? (
            <AccordionItem value="reviews">
              <AccordionTrigger className="font-sans text-base hover:no-underline">
                Valoracions
              </AccordionTrigger>
              <AccordionContent>
                <ul className="flex flex-col gap-3">
                  {reviews.map((review, index) => (
                    <li key={`${review.author_name}-${index}`}>
                      <Card>
                        <CardHeader>
                          <CardTitle>
                            {review.author_name} · {review.rating}/5
                          </CardTitle>
                          <CardDescription>{review.body}</CardDescription>
                        </CardHeader>
                      </Card>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ) : null}
          {crossSells.length > 0 ? (
            <AccordionItem value="cross-sells">
              <AccordionTrigger className="font-sans text-base hover:no-underline">
                Completa la cura a casa
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
                  {crossSells.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ) : null}
        </Accordion>
      ) : null}
    </div>
  )
}
