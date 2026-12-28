import { Star } from "lucide-react"

import {
  formatGoogleRating,
  googleReviews,
} from "@/modules/site/domain/reviews"
import { buttonVariants } from "@/shared/ui/button"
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
      <div className="grid gap-8 rounded-[1.6rem] border border-border bg-card p-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-8">
        <div>
          <p className="text-xs tracking-[0.22em] text-primary uppercase">
            Opinions a Google
          </p>
          <h2 className="mt-3 text-4xl">Què en diuen de nosaltres</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Les persones que han vingut a Sanna deixen la seva opinió i la
            puntuació a Google. Consulta-les per veure com han viscut el centre
            de Palamós.
          </p>
          <a
            href={googleReviews.reviewsUrl}
            className={cn(buttonVariants({ size: "lg" }), "mt-6")}
            target="_blank"
            rel="noreferrer"
          >
            Veure opinions i puntuació a Google
          </a>
        </div>
        <a
          href={googleReviews.reviewsUrl}
          className="rounded-[1.4rem] border border-border bg-background p-6 transition-colors hover:border-primary"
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
      </div>
    </section>
  )
}
