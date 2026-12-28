/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next"
import Link from "next/link"

import { siteImages } from "@/modules/site/domain/images"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { PageHero } from "@/modules/site/ui/page-hero"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"

export const metadata: Metadata = {
  title: "Tractaments de benestar, cosmètica i rituals a Palamós",
  description:
    "Tractaments de Sanna Benestar a Palamós: massatges i facials, cosmètica orgànica i rituals holístics. Consulta cada àrea i reserva en línia.",
  alternates: { canonical: "/tractaments/" },
}

const areas = [
  {
    href: "/tractaments/benestar/",
    title: "Benestar",
    text: "Massatges corporals, facials Yipsophilia i el massatge Dolça mare, indicat a partir del segon trimestre d'embaràs.",
    slot: siteImages.treatments.wellness,
    label: "Tractament de benestar",
  },
  {
    href: "/tractaments/cosmetica/",
    title: "Cosmètica",
    text: "Facials al centre i línia Sanna de neteja, sèrums, emulsions, cures solars i productes corporals.",
    slot: siteImages.treatments.cosmetics,
    label: "Cosmètica orgànica Sanna",
  },
  {
    href: "/tractaments/rituals-i-events/",
    title: "Rituals i events",
    text: "Rituals holístics, DuoRelax en cabina doble i tallers facials per fer sols o en companyia.",
    slot: siteImages.treatments.rituals,
    label: "Ritual o experiència Sanna",
  },
]

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tractaments a Palamós"
        title="Tractaments de benestar, cosmètica i rituals"
        description="A Sanna Benestar pots reservar massatges i facials, conèixer la cosmètica orgànica de la casa o triar un ritual. Cada àrea explica què s'hi fa i com reservar."
        imageLabel="Ambient de cabina o productes de tractament"
        imageSrc={siteImages.treatments.hero}
      />
      <section className="container-sanna grid gap-6 pb-8 md:grid-cols-3">
        {areas.map((area) => (
          <Link href={area.href} key={area.href} className="h-full">
            <Card className="h-full gap-0 py-0">
              <img
                src={area.slot}
                alt={area.label}
                className="h-42 w-full rounded-none border-0 object-cover"
              />
              <CardHeader className="pt-4">
                <CardTitle>
                  <h2 className="text-xl">{area.title}</h2>
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <CardDescription className="text-sm leading-relaxed">
                  {area.text}
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  )
}
