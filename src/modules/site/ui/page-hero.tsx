import { ImagePlaceholder } from "@/modules/site/ui/image-placeholder"
import { LandingPicture } from "./landing-picture"

type PageHeroProps = {
  eyebrow?: string
  title: string
  description: string
  imageLabel: string
  imageSrc: string
}

export function PageHero({
  eyebrow,
  title,
  description,
  imageLabel,
  imageSrc,
}: PageHeroProps) {
  return (
    <section className="container-sanna grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
      <div>
        {eyebrow ? (
          <p className="mb-3 text-xs tracking-[0.22em] text-primary uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-4xl leading-tight text-balance md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      <LandingPicture
        src={imageSrc}
        alt={imageLabel}
        aspect="portrait"
        className="w-full md:max-w-md md:justify-self-end"
      />
    </section>
  )
}
