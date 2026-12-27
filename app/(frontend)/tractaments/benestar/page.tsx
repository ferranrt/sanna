import type { Metadata } from "next"

import { bodyTreatments, faceTreatments } from "@/modules/site/domain/content"
import { siteImages } from "@/modules/site/domain/images"
import { PageHero } from "@/modules/site/ui/page-hero"
import { TreatmentList } from "@/modules/site/ui/treatment-list"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { LandingPicture } from "@/modules/site/ui/landing-picture"

export const metadata: Metadata = {
  title: "Massatges i facials de benestar a Palamós",
  description:
    "Massatges relaxants, drenants, reflexologia, anticel·lulític, Dolça mare i facials Yipsophilia a Sanna Benestar, Palamós.",
  alternates: { canonical: "/tractaments/benestar/" },
}

export default function WellnessPage() {
  return (
    <>
      <PageHero
        eyebrow="Sanna Benestar"
        title="Massatges i facials per tornar a l'equilibri"
        description="Tractaments corporals i facials pensats per alliberar tensions, drenar, oxigenar la pell i recuperar una pausa real. Cada sessió s'adapta al moment que vius."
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
            <h2 className="text-4xl">Dolça mare</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Un massatge creat per acompanyar-te durant l&apos;embaràs: alleuja
              l&apos;esquena carregada, les cames inflades i la tensió
              acumulada. Un moment per aturar-te, reconnectar amb tu i amb el
              teu nadó.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Indicat a partir del segon trimestre d&apos;embaràs. 55 min · 65 €
            </p>
            <p className="mt-4 italic">
              Et mereixes aquesta pausa tan preciosa.
            </p>
          </div>
        </section>

        <p className="mt-12 text-center font-heading text-3xl">
          Tanca els ulls, respira. Ha arribat el teu moment.
        </p>
      </div>
      <CtaBand title="Reserva el teu massatge o facial" />
    </>
  )
}
