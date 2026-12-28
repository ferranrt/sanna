import type { Metadata } from "next"

import { listProducts } from "@/modules/catalog/infrastructure/catalog-repo"
import { siteImages } from "@/modules/site/domain/images"
import { PageHero } from "@/modules/site/ui/page-hero"
import { TreatmentList } from "@/modules/site/ui/treatment-list"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import { formatCents, effectivePriceCents } from "@/shared/domain/money"

export const metadata: Metadata = {
  title: "Massatges i facials de benestar a Palamós",
  description:
    "Massatges relaxants, drenants, reflexologia, anticel·lulític, Dolça mare i facials Yipsophilia a Sanna Benestar, Palamós. Reserva dia i hora en línia.",
  alternates: { canonical: "/tractaments/benestar/" },
}

export default async function WellnessPage() {
  const [bodyTreatments, faceTreatments] = await Promise.all([
    listProducts({ category: "benestar-corporal" }),
    listProducts({ category: "benestar-facial" }),
  ])
  const dolcaMare = bodyTreatments.find((item) => item.slug === "dolca-mare")

  return (
    <>
      <PageHero
        eyebrow="Benestar a Palamós"
        title="Massatges i facials a Sanna Benestar"
        description="Al centre de Palamós fem massatges corporals i facials per alliberar tensions, drenar i cuidar la pell. Tria el tractament, consulta durada i preu, i reserva dia i hora."
        imageLabel="Massatge de benestar a Sanna"
        imageSrc={siteImages.wellness.hero}
      />
      <div className="container-sanna pb-8">
        <TreatmentList title="Benestar corporal" items={bodyTreatments} />
        <TreatmentList
          title="Benestar facial Yipsophilia"
          items={faceTreatments}
        />

        <section className="mt-14 grid items-center gap-8 md:grid-cols-2">
          <LandingPicture
            alt="Massatge Dolça mare durant l'embaràs"
            src={siteImages.wellness.dolcaMare}
            aspect="portrait"
          />
          <div>
            <h2 className="text-4xl">Massatge Dolça mare per a l&apos;embaràs</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Dolça mare és un massatge per acompanyar l&apos;embaràs: alleuja
              l&apos;esquena carregada, les cames inflades i la tensió
              acumulada. És una pausa per descansar i cuidar el cos durant
              l&apos;embaràs.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Indicat a partir del segon trimestre d&apos;embaràs.
              {dolcaMare
                ? ` ${dolcaMare.durationMinutes} min · ${formatCents(effectivePriceCents(dolcaMare.priceCents, dolcaMare.salePriceCents))}`
                : ""}
            </p>
            <p className="mt-4 italic">
              Et mereixes aquesta pausa tan preciosa.
            </p>
          </div>
        </section>

        <p className="mt-12 text-center font-heading text-3xl">
          Reserva el massatge o el facial i vine al centre de Palamós.
        </p>
      </div>
      <CtaBand title="Reserva el teu massatge o facial" />
    </>
  )
}
