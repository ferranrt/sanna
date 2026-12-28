import type { Metadata } from "next"

import { PageHero } from "@/modules/site/ui/page-hero"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { TreatmentList } from "@/modules/site/ui/treatment-list"
import { listProducts } from "@/modules/catalog/infrastructure/catalog-repo"
import { siteImages } from "@/modules/site/domain/images"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"

export const metadata: Metadata = {
  title: "Rituals holístics, DuoRelax i tallers a Palamós",
  description:
    "Rituals Sanna a Palamós: Bio Detox Bamboo, Calma, ayurveda, canyes de bambú, aromateràpia, cabina doble DuoRelax i taller facial. Reserva en línia.",
  alternates: { canonical: "/tractaments/rituals-i-events/" },
}

export default async function RitualsPage() {
  const rituals = await listProducts({ category: "rituals" })

  return (
    <>
      <PageHero
        eyebrow="Rituals i experiències"
        title="Rituals holístics i experiències compartides a Palamós"
        description="Els rituals de Sanna combinen massatge, aromes i textures en sessions més llargues. També hi ha DuoRelax en cabina doble i un taller facial per aprendre la rutina."
        imageLabel="Ritual holístic amb olis, bambú o herbes"
        imageSrc={siteImages.rituals.hero}
      />
      <div className="container-sanna pb-8">
        <TreatmentList title="Rituals holístics" items={rituals} />

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <Card className="gap-0 py-0">
            <LandingPicture
              alt="Cabina doble per a DuoRelax"
              src={siteImages.rituals.duoRelax}
              aspect="video"
              className="rounded-none border-0"
            />
            <CardHeader className="pt-6">
              <CardTitle>
                <h2 className="text-3xl">DuoRelax en cabina doble</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-6">
              <CardDescription className="text-base leading-relaxed">
                DuoRelax és el servei en cabina doble: dues persones poden fer
                un tractament alhora, en el mateix espai. Serveix per compartir
                un massatge o un ritual amb una altra persona.
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="gap-0 py-0">
            <LandingPicture
              alt="Taller facial en grup o en parella"
              src={siteImages.rituals.facialWorkshop}
              aspect="video"
              className="rounded-none border-0"
            />
            <CardHeader className="pt-6">
              <CardTitle>
                <h2 className="text-3xl">Taller facial</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-6">
              <CardDescription className="text-base leading-relaxed">
                Al taller facial observem la pell, definim una rutina diària i
                fas una bio neteja facial amb les teves pròpies mans, amb
                acompanyament al centre.
              </CardDescription>
            </CardContent>
          </Card>
        </section>
      </div>
      <CtaBand title="Reserva un ritual o una experiència compartida" />
    </>
  )
}
