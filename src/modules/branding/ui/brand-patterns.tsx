import { siteImages } from "@/modules/site/domain/images"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { GoogleReviews } from "@/modules/site/ui/google-reviews"
import { PageHero } from "@/modules/site/ui/page-hero"

export function BrandPatterns() {
  return (
    <div className="flex flex-col gap-10">
      <PageHero
        eyebrow="La nostra mirada"
        title="Un oasi de calma a Palamós"
        description="Sanna neix de la fusió entre bellesa i benestar, amb una mirada personalitzada i productes respectuosos."
        imageLabel="Espai de Sanna Benestar"
        imageSrc={siteImages.branding.hero}
      />
      <div className="container-sanna">
        <p className="font-mono text-xs text-muted-foreground">
          src/modules/site/ui/cta-band.tsx
        </p>
        <h3 className="mt-2 text-2xl">CtaBand</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Tancament de pàgina amb reserva per WhatsApp i enllaç a contacte.
        </p>
      </div>
      <CtaBand />
      <div className="container-sanna">
        <p className="font-mono text-xs text-muted-foreground">
          src/modules/site/ui/google-reviews.tsx
        </p>
        <h3 className="mt-2 text-2xl">GoogleReviews</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Secció d&apos;opinions que mostra la puntuació de Google i enllaça a
          les ressenyes del centre.
        </p>
      </div>
      <GoogleReviews />
    </div>
  )
}
