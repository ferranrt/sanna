import type { Metadata } from "next"

import { siteImages } from "@/modules/site/domain/images"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { GoogleReviews } from "@/modules/site/ui/google-reviews"
import { PageHero } from "@/modules/site/ui/page-hero"
import { LandingPicture } from "@/modules/site/ui/landing-picture"

export const metadata: Metadata = {
  title: "Sobre Sanna Benestar, centre de bellesa orgànica a Palamós",
  description:
    "Sanna Benestar és un centre de Palamós dedicat als massatges, els facials, els rituals i la cosmètica natural. Coneix com treballem i on som.",
  alternates: { canonical: "/sobre-nosaltres/" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre nosaltres"
        title="Sanna Benestar, centre de bellesa orgànica a Palamós"
        description="Sanna uneix benestar i bellesa: massatges, facials, rituals i cosmètica natural. Treballem amb productes respectuosos i una atenció personalitzada al centre de Palamós."
        imageLabel="Equip o espai de rebuda de Sanna"
        imageSrc={siteImages.about.hero}
      />
      <section className="container-sanna grid gap-8 pb-8 md:grid-cols-2">
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <h2 className="text-4xl text-foreground">
            Com treballem a Sanna
          </h2>
          <p>
            A Sanna no ens quedem només en el gest estètic. Observem què
            necessita el cos i la pell, i proposem un massatge, un facial, un
            ritual o una rutina de cosmètica natural.
          </p>
          <p>
            Treballem amb productes naturals, lliures de tòxics, i promovem una
            bellesa orgànica i artesanal. Cada tractament, ritual o rutina es
            pensa per a la persona que tenim davant.
          </p>
          <p>
            El centre és al Carrer Josep Fàbrega i Pou, 32, 17230 Palamós,
            Girona. Pots reservar un tractament en línia, venir a una sessió o
            comprar cosmètica per continuar la cura a casa.
          </p>
        </div>
        <LandingPicture
          alt="Detall de l'espai, plantes o cabina"
          src={siteImages.about.space}

          aspect="portrait"
        />
      </section>
      <GoogleReviews />
      <CtaBand />
    </>
  )
}
