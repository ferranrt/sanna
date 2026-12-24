import type { Metadata } from "next"

import { CtaBand } from "@/components/site/cta-band"
import { ImagePlaceholder } from "@/components/site/image-placeholder"
import { PageHero } from "@/components/site/page-hero"
import { TreatmentList } from "@/components/site/treatment-list"
import { rituals } from "@/lib/content"

export const metadata: Metadata = {
  title: "Rituals holístics, DuoRelax i tallers",
  description:
    "Rituals Sanna a Palamós: Bio Detox Bamboo, Calma, ayurveda, canyes de bamboo, aromateràpia, DuoRelax i taller facial per compartir.",
  alternates: { canonical: "/tractaments/rituals-i-events/" },
}

export default function RitualsPage() {
  return (
    <>
      <PageHero
        eyebrow="Rituals & Events"
        title="Experiències sensorials per sentir les emocions a flor de pell"
        description="Deixa que les aromes i les textures de Sanna et transportin. Rituals holístics per gaudir sol o amb qui més t'estimis, en un servei exclusiu i pausat."
        imageLabel="Ritual holístic amb olis, bambú o herbes"
        imageSlot="rituals.jpg"
      />
      <div className="container-sanna pb-8">
        <TreatmentList title="Rituals holístics" items={rituals} />

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <article className="overflow-hidden rounded-[1.6rem] border border-border bg-card">
            <ImagePlaceholder
              label="Cabina doble per a DuoRelax"
              slot="duorelax.jpg"
              aspect="video"
              className="rounded-none border-0"
            />
            <div className="p-6">
              <h2 className="text-3xl">DuoRelax</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Les cabines dobles et permeten gaudir de qualsevol servei amb la
                companyia de qui més t&apos;estimis. Una experiència per
                compartir calma, conversa i cura.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-[1.6rem] border border-border bg-card">
            <ImagePlaceholder
              label="Taller facial en grup o en parella"
              slot="taller-facial.jpg"
              aspect="video"
              className="rounded-none border-0"
            />
            <div className="p-6">
              <h2 className="text-3xl">Taller facial</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Observem les necessitats de la teva pell, definim una rutina
                diària i gaudeixes d&apos;una bio neteja facial on les teves
                mans són les encarregades de mimar-te.
              </p>
            </div>
          </article>
        </section>
      </div>
      <CtaBand title="Reserva un ritual o una experiència compartida" />
    </>
  )
}
