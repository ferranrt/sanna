import type { Metadata } from "next"

import { CtaBand } from "@/components/site/cta-band"
import { ImagePlaceholder } from "@/components/site/image-placeholder"
import { PageHero } from "@/components/site/page-hero"
import { productGroups } from "@/lib/content"

export const metadata: Metadata = {
  title: "Cosmètica orgànica i natural Sanna",
  description:
    "Cosmètica natural Sanna: neteja de bambú, oleosèrum, bàlsams per a pell sensible, emulsions facials, protecció solar i cures corporals. Enviaments a casa.",
  alternates: { canonical: "/tractaments/cosmetica/" },
}

export default function CosmeticsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sanna Productes"
        title="Et posaries a la pell alguna cosa que no et podries menjar?"
        description="La línia Sanna combina naturalesa i ciència amb fórmules avançades, respectuoses i amb resultats visibles. Cosmètica orgànica per a la cura diària de la pell, al centre i a casa."
        imageLabel="Línia completa de cosmètica Sanna"
        imageSlot="bellesa.jpg"
      />
      <div className="container-sanna space-y-16 pb-8">
        {productGroups.map((group, index) => (
          <section
            key={group.id}
            className="grid items-start gap-8 md:grid-cols-2"
          >
            <ImagePlaceholder
              label={group.imageLabel}
              slot={
                [
                  "productes-neteja.jpg",
                  "productes-oleoserum.jpg",
                  "productes-sensibles.jpg",
                  "productes-emulsions.jpg",
                  "productes-sol.jpg",
                  "productes-cos.jpg",
                ][index] ?? "bellesa.jpg"
              }
              aspect="portrait"
              className={index % 2 === 1 ? "md:order-2" : undefined}
            />
            <div>
              <h2 className="text-4xl">{group.title}</h2>
              <p className="mt-3 text-muted-foreground">{group.intro}</p>
              <div className="mt-6 space-y-6">
                {group.products.map((product) => (
                  <article key={product.name}>
                    <h3 className="text-2xl">{product.name}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground/80">
                      {product.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="rounded-[1.6rem] border border-border bg-card p-6 md:p-8">
          <h2 className="text-3xl">Enviem bellesa fins a casa teva</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            Fem enviaments dels productes Sanna perquè puguis cuidar-te des
            d&apos;on siguis, amb el mateix assessorament personalitzat que si
            vinguessis al centre de Palamós. T&apos;ajudem a triar la rutina que
            millor s&apos;adapta a la teva pell.
          </p>
        </section>
      </div>
      <CtaBand
        title="Vols assessorament sobre la teva rutina?"
        text="Explica'ns com és la teva pell i t'orientem amb la cosmètica Sanna, al centre o amb enviament."
      />
    </>
  )
}
