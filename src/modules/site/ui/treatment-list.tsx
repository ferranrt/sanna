import Link from "next/link"

import type { CatalogProduct } from "@/modules/catalog/domain/product"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import { formatCents, effectivePriceCents } from "@/shared/domain/money"
import { Button } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"

export function TreatmentList({
  title,
  items,
}: {
  title: string
  items: CatalogProduct[]
}) {
  return (
    <section className="mt-12">
      <h2 className="text-3xl">{title}</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((item) => {
          const price = effectivePriceCents(item.priceCents, item.salePriceCents)
          const onSale =
            item.salePriceCents != null && item.salePriceCents < item.priceCents

          return (
            <li key={item.id} className="h-full">
              <Card className="h-full gap-0 py-0">
                {item.imagePath ? (
                  <LandingPicture
                    src={item.imagePath}
                    alt={item.imageAlt}
                    aspect="video"
                    className="rounded-none border-0"
                  />
                ) : null}
                <CardHeader className="gap-2 pt-6">
                  <CardTitle className="line-clamp-2 text-2xl">
                    {item.name}
                  </CardTitle>
                  <p className="text-sm font-medium text-primary">
                    {item.durationMinutes ? `${item.durationMinutes} min · ` : null}
                    {onSale ? (
                      <>
                        <span className="mr-2 text-muted-foreground line-through">
                          {formatCents(item.priceCents)}
                        </span>
                        {formatCents(price)}
                      </>
                    ) : (
                      formatCents(price)
                    )}
                  </p>
                </CardHeader>
                <CardContent className="flex-1 pt-3">
                  <p className="line-clamp-2 min-h-12 leading-relaxed text-foreground/80">
                    {item.description}
                  </p>
                </CardContent>
                <CardFooter className="mt-auto pb-6">
                  <Button
                    render={<Link href={`/reserva/${item.slug}/`} />}
                    nativeButton={false}
                    size="lg"
                  >
                    Reservar
                  </Button>
                </CardFooter>
              </Card>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
