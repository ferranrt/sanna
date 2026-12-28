import { Star } from "lucide-react"

import {
  formatGoogleRating,
  googleReviews,
} from "@/modules/site/domain/reviews"
import { buttonVariants } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import { cn } from "@/shared/lib/utils"

function GoogleStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.min(1, Math.max(0, rating - index))

        return (
          <span key={index} className="relative size-5">
            <Star className="size-5 text-border" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star className="size-5 fill-primary text-primary" />
            </span>
          </span>
        )
      })}
    </div>
  )
}

export function GoogleReviews() {
  const ratingLabel = formatGoogleRating(googleReviews.rating)

  return (
    <section className="container-sanna py-16">
      <Card>
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <CardHeader>
              <p className="text-xs tracking-[0.22em] text-primary uppercase">
                Opinions a Google
              </p>
              <CardTitle>
                <h2 className="text-4xl">
                  Opinions de clients de Sanna Benestar
                </h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="max-w-2xl text-base leading-relaxed">
                Les persones que han vingut a Sanna Benestar, a Palamós, deixen la
                seva opinió i la puntuació a Google. Consulta-les per veure com han
                viscut els tractaments i el centre.
              </CardDescription>
              <a
                href={googleReviews.reviewsUrl}
                className={cn(buttonVariants({ size: "lg" }), "mt-6 w-fit")}
                target="_blank"
                rel="noreferrer"
              >
                Veure opinions i puntuació a Google
              </a>
            </CardContent>
          </div>
          <CardContent>
            <a
              href={googleReviews.reviewsUrl}
              className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary"
              target="_blank"
              rel="noreferrer"
              aria-label={`${ratingLabel} de 5 estrelles, ${googleReviews.reviewCount} opinions a Google`}
            >
              <p className="text-sm text-muted-foreground">Puntuació a Google</p>
              <p className="mt-2 font-heading text-5xl text-foreground">
                {ratingLabel}
              </p>
              <div className="mt-3">
                <GoogleStars rating={googleReviews.rating} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {googleReviews.reviewCount} opinions · {googleReviews.listingName}
              </p>
            </a>
          </CardContent>
        </div>
      </Card>
    </section>
  )
}
