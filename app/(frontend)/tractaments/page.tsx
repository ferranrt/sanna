import type { Metadata } from "next"
import Link from "next/link"

import { imageSlot, siteImages } from "@/modules/site/domain/images"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { ImagePlaceholder } from "@/modules/site/ui/image-placeholder"
import { PageHero } from "@/modules/site/ui/page-hero"

export const metadata: Metadata = {
  title: "Tractaments de benestar, cosmètica i rituals",
  description:
    "Descobreix els tractaments de Sanna a Palamós: massatges i facials, cosmètica orgànica i rituals holístics amb una mirada natural i personalitzada.",
  alternates: { canonical: "/tractaments/" },
}

const areas = [
  {
    href: "/tractaments/benestar/",
    title: "Benestar",
    text: "Massatges corporals, facials Yipsophilia i el massatge Dolça mare per a l'embaràs.",
    slot: imageSlot(siteImages.treatments.wellness),
    label: "Tractament de benestar",
  },
  {
    href: "/tractaments/cosmetica/",
    title: "Cosmètica",
    text: "Neteja, sèrums, emulsions, cures solars i productes corporals de la línia Sanna.",
    slot: imageSlot(siteImages.treatments.cosmetics),
    label: "Cosmètica orgànica Sanna",
  },
  {
    href: "/tractaments/rituals-i-events/",
    title: "Rituals i events",
    text: "Rituals holístics, DuoRelax en cabina doble i tallers facials per compartir.",
    slot: imageSlot(siteImages.treatments.rituals),
    label: "Ritual o experiència Sanna",
  },
]

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tractaments"
        title="La bellesa natural i saludable"
        description="La pell té un paper essencial en l'organisme. A Sanna en respectem l'estructura, el ritme natural i la capacitat de renovar-se, amb cures que acompanyen el cos sense forçar-lo."
        imageLabel="Ambient de cabina o productes de tractament"
        imageSrc={siteImages.treatments.hero}
      />
      <section className="container-sanna grid gap-6 pb-8 md:grid-cols-3">
        {areas.map((area) => (
          <article
            key={area.href}
            className="overflow-hidden rounded-[1.6rem] border border-border bg-card"
          >
            <ImagePlaceholder
              label={area.label}
              slot={area.slot}
              aspect="square"
              className="rounded-none border-0"
            />
            <div className="p-5">
              <h2 className="text-3xl">{area.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {area.text}
              </p>
              <Link
                href={area.href}
                className="mt-4 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Veure {area.title.toLowerCase()}
              </Link>
            </div>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  )
}
